-- LIVE LANGUAGE COACH - schema v19 (run AFTER schema_v18.sql; safe to run more than once)
-- 1. Tamil students' portal: its own login and registration, with flipbooks, videos, assessments and quizzes
--    in general English. Nothing here is part of the research: Tamil accounts have no research profile,
--    and their work never appears in the research steps, statistics or the research Google Sheet tabs.
-- 2. Live quiz (own pace): students can move to the next question by themselves as soon as they answer.

-- ================================================================ 1. a new role: tamil
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check check(role in ('student','teacher','researcher','guide','tamil'));

create table if not exists public.tamil_students(
  user_id uuid primary key references auth.users(id) on delete cascade,
  roll_no text, department text, year int check(year is null or year between 1 and 5),
  created_at timestamptz default now());
alter table public.tamil_students enable row level security;
drop policy if exists tamil_students_select on public.tamil_students;
create policy tamil_students_select on public.tamil_students for select to authenticated using(user_id=auth.uid() or public.is_instructor());
revoke all on public.tamil_students from anon;
grant select on public.tamil_students to authenticated;

-- sign-ups from the Tamil portal become role 'tamil' (anything else stays exactly as before)
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
declare m jsonb:=coalesce(new.raw_user_meta_data,'{}'::jsonb); r text; b_year int;
begin
  select role into r from public.role_invites where lower(email)=lower(new.email);
  -- Tamil students' portal sign-up: role 'tamil', no research profile
  if r is null and m->>'portal'='tamil' then
    insert into public.profiles(id,display_name,full_name,email,mobile,role)
      values(new.id,coalesce(m->>'full_name',''),m->>'full_name',new.email,nullif(m->>'mobile',''),'tamil') on conflict(id) do nothing;
    insert into public.tamil_students(user_id,roll_no,department,year)
      values(new.id,nullif(upper(trim(m->>'roll_no')),''),nullif(trim(m->>'department'),''),case when (m->>'year') ~ '^[1-5]$' then (m->>'year')::int end)
      on conflict(user_id) do nothing;
    return new;
  end if;
  b_year:=case when (m->>'birth_year') ~ '^(19[5-9][0-9]|20(0[0-9]|1[0-5]))$' then (m->>'birth_year')::int end;
  insert into public.profiles(id,display_name,full_name,email,mobile,role)
    values(new.id,coalesce(m->>'full_name',''),m->>'full_name',new.email,m->>'mobile',coalesce(r,'student')) on conflict(id) do nothing;
  insert into public.student_profiles(user_id,age,birth_year,place,gender,year,college,student_no,subject,study_level,locality,consent_email,consent_whatsapp,consent_research)
    values(new.id,
      coalesce(case when (m->>'age') ~ '^\d{1,2}$' then (m->>'age')::int end, case when b_year is not null then extract(year from now())::int-b_year end),
      b_year, m->>'place', m->>'gender',
      case when (m->>'year') ~ '^[123]$' then (m->>'year')::int end, m->>'college', m->>'student_no',
      nullif(trim(m->>'subject'),''), coalesce(nullif(m->>'study_level',''),'UG'), nullif(m->>'locality',''),
      coalesce((m->>'consent_email')='true',true), coalesce((m->>'consent_whatsapp')='true',false), coalesce((m->>'consent_research')='true',false))
    on conflict(user_id) do nothing;
  if r is not null then delete from public.role_invites where lower(email)=lower(new.email); end if;
  return new;
end $$;

-- tell the researcher and professors when a Tamil student registers
create or replace function public.trg_inbox_newstudent() returns trigger language plpgsql security definer set search_path=public as $$
begin
  if new.role='student' then perform public.notify(public.ids_of(array['teacher','researcher']),'student','New student registered: '||coalesce(new.full_name,new.email),'See them under Students.',jsonb_build_object('tab','overview')); end if;
  if new.role='tamil' then perform public.notify(public.ids_of(array['teacher','researcher']),'student','New Tamil student registered: '||coalesce(new.full_name,new.email),'See them under Tamil portal.',jsonb_build_object('tab','tamil')); end if;
  return new;
end $$;

-- ================================================================ 2. assessments and quizzes (built in My library > Tamil students)
do $$ declare c text; begin
  for c in select conname from pg_constraint where conrelid='public.activities'::regclass and contype='c' and pg_get_constraintdef(oid) like '%purpose%' loop
    execute format('alter table public.activities drop constraint %I',c);
  end loop;
end $$;
alter table public.activities add constraint activities_purpose_check check(purpose in ('anxiety','pre_questionnaire','pretest','intervention','posttest','post_questionnaire','practice','live','general','tamil_assessment','tamil_quiz'));

create or replace function public.trg_inbox_activity() returns trigger language plpgsql security definer set search_path=public as $$
begin
  if new.status='published' and (tg_op='INSERT' or old.status<>'published') and new.purpose in ('tamil_assessment','tamil_quiz') then
    perform public.notify(public.ids_of(array['tamil']),'activity','New: '||new.title,
      case when new.purpose='tamil_assessment' then 'Find it under Assessments.' else 'Find it under Quizzes.' end,
      jsonb_build_object('tab',case when new.purpose='tamil_assessment' then 'tassess' else 'tquiz' end));
    return new;
  end if;
  if new.status='published' and (tg_op='INSERT' or old.status<>'published') and new.purpose not in ('anxiety','live') then
    perform public.notify(public.ids_of(array['student']),'activity','New: '||new.title,
      case when new.purpose='practice' then 'Find it under Practice.' when new.purpose='general' then 'Find it under Normal quizzes.' else 'Find it in the Research tab.' end,
      jsonb_build_object('tab',case when new.purpose='practice' then 'practice' when new.purpose='general' then 'general' else 'dash' end));
  end if; return new;
end $$;

-- assessment = one attempt, answers checked at the end; quiz = repeatable, answer and explanation after each question
create or replace function public.start_activity(p_activity uuid,p_context text,p_conf int) returns json language plpgsql security definer set search_path=public as $$
declare a public.activities; t public.activity_attempts; me uuid:=auth.uid(); ctx text:=coalesce(p_context,''); anx uuid; single boolean; n int;
begin
  select * into a from public.activities where id=p_activity and status='published'; if not found then raise exception 'This activity is not available'; end if;
  -- Tamil students' portal: general English only, kept apart from the research steps
  if a.purpose in ('tamil_assessment','tamil_quiz') then
    if public.auth_role()<>'tamil' then raise exception 'This is only for the Tamil students'' portal'; end if;
    if a.kind not in ('quiz','reading') then raise exception 'This activity has no test'; end if;
    single:=a.purpose='tamil_assessment';
    select * into t from public.activity_attempts where student_id=me and activity_id=a.id and context='' and status='open' order by attempt_no desc limit 1;
    if not found then
      select count(*) into n from public.activity_attempts where student_id=me and activity_id=a.id and context='';
      if single and n>0 then raise exception 'You have already completed this assessment'; end if;
      insert into public.activity_attempts(student_id,activity_id,context,attempt_no) values(me,a.id,'',n+1) returning * into t;
    end if;
    return json_build_object('attempt',t.id,'answers',t.answers,'learn',not single,
      'activity',json_build_object('id',a.id,'kind',a.kind,'purpose',a.purpose,'title',a.title,'skill',a.skill,'segment',a.segment,'media_url',a.media_url,'intro',a.intro,'passage',a.passage,'questions',a.questions));
  end if;
  if public.auth_role()<>'student' then raise exception 'Students only'; end if;
  if a.kind='flashcards' then raise exception 'Flashcards have no test'; end if;
  if a.purpose<>'practice' and (select consent_at from public.research_progress where student_id=me) is null then raise exception 'Please read the research process and give your consent first'; end if;
  select id into anx from public.activities where purpose='anxiety' and status='published' order by created_at limit 1;
  if a.purpose='anxiety' then
    if ctx='pre' then if not public.stage_open('pre_questionnaire') then raise exception 'The questionnaire is not open yet'; end if;
    elsif ctx='post' then if not public.stage_open('posttest') or not public.stage_done(me,'pretest') then raise exception 'This questionnaire opens with the post-test'; end if;
    elsif ctx like 'int:%' then
      if not public.stage_open('intervention') or not public.stage_done(me,'pretest') then raise exception 'Interventions are not open yet'; end if;
      if not exists(select 1 from public.activities where id::text=substr(ctx,5) and purpose='intervention' and status='published') then raise exception 'Unknown intervention'; end if;
    else raise exception 'Unknown questionnaire time point'; end if;
  else
    ctx:='';
    if a.purpose='pre_questionnaire' and not public.stage_open('pre_questionnaire') then raise exception 'The questionnaire is not open yet'; end if;
    if a.purpose='pretest' then
      if not public.stage_open('pretest') then raise exception 'The pre-test is not open yet'; end if;
      if not public.stage_done(me,'pre_questionnaire') then raise exception 'Complete the questionnaire before the pre-test'; end if;
    end if;
    if a.purpose='intervention' then
      if not public.stage_open('intervention') then raise exception 'Interventions are not open yet'; end if;
      if not public.stage_done(me,'pretest') then raise exception 'Complete every pre-test first'; end if;
      if anx is not null and not public.has_done(me,anx,'int:'||a.id::text) then raise exception 'Answer the short anxiety questionnaire before this session'; end if;
    end if;
    if a.purpose='posttest' then
      if not public.stage_open('posttest') then raise exception 'The post-test is not open yet'; end if;
      if not public.stage_done(me,'pretest') then raise exception 'Complete every pre-test first'; end if;
      if anx is not null and not public.has_done(me,anx,'post') then raise exception 'Answer the anxiety questionnaire before the post-test'; end if;
    end if;
    if a.purpose='post_questionnaire' then
      if not public.stage_open('post_questionnaire') then raise exception 'This questionnaire is not open yet'; end if;
      if not public.stage_done(me,'posttest') then raise exception 'This questionnaire opens after the post-test'; end if;
    end if;
  end if;
  single:=a.purpose not in ('intervention','practice');
  select * into t from public.activity_attempts where student_id=me and activity_id=a.id and context=ctx and status='open' order by attempt_no desc limit 1;
  if not found then
    select count(*) into n from public.activity_attempts where student_id=me and activity_id=a.id and context=ctx;
    if single and n>0 then raise exception 'You have already completed this'; end if;
    if a.kind in ('quiz','reading') and (p_conf is null or p_conf not between 1 and 10) then raise exception 'Set the confidence meter first'; end if;
    insert into public.activity_attempts(student_id,activity_id,context,attempt_no,conf_before)
      values(me,a.id,ctx,n+1,case when a.kind in ('quiz','reading') then p_conf end) returning * into t;
  end if;
  return json_build_object('attempt',t.id,'answers',t.answers,'learn',not single,
    'activity',json_build_object('id',a.id,'kind',a.kind,'purpose',a.purpose,'title',a.title,'skill',a.skill,'segment',a.segment,'media_url',a.media_url,'intro',a.intro,'passage',a.passage,'questions',a.questions));
end $$;

create or replace function public.answer_question(p_attempt uuid,p_idx int,p_answer jsonb) returns json language plpgsql security definer set search_path=public as $$
declare t public.activity_attempts; a public.activities; k jsonb; ans jsonb;
begin
  select * into t from public.activity_attempts where id=p_attempt and student_id=auth.uid() and status='open'; if not found then raise exception 'Attempt not found'; end if;
  select * into a from public.activities where id=t.activity_id;
  if a.purpose not in ('intervention','practice','tamil_quiz') or a.kind not in ('quiz','reading') then raise exception 'Answers are checked at the end of this test'; end if;
  if p_idx<0 or p_idx>=jsonb_array_length(a.questions) then raise exception 'Bad question number'; end if;
  select keys->p_idx into k from public.activity_keys where activity_id=a.id;
  if t.answers ? p_idx::text then ans:=t.answers->p_idx::text;
  else ans:=p_answer; update public.activity_attempts set answers=answers||jsonb_build_object(p_idx::text,p_answer) where id=t.id; end if;
  return json_build_object('correct',public.q_correct(k,ans),'answer',k->'answer','explanation',k->>'explanation','given',ans);
end $$;

create or replace function public.finish_activity(p_attempt uuid,p_answers jsonb) returns json language plpgsql security definer set search_path=public as $$
declare t public.activity_attempts; a public.activities; ks jsonb; n int; i int; s int:=0; ok_ jsonb:='[]'::jsonb; ans jsonb; given jsonb:='[]'::jsonb; c boolean;
  by_skill jsonb:='{}'::jsonb; sk text; v int; learn boolean; q jsonb;
begin
  select * into t from public.activity_attempts where id=p_attempt and student_id=auth.uid() and status='open'; if not found then raise exception 'Attempt not found or already submitted'; end if;
  select * into a from public.activities where id=t.activity_id;
  n:=jsonb_array_length(a.questions); learn:=a.purpose in ('intervention','practice','tamil_quiz');
  if a.kind='questionnaire' then
    if jsonb_typeof(p_answers)<>'array' or jsonb_array_length(p_answers)<>n then raise exception 'Answer every statement'; end if;
    for i in 0..n-1 loop
      if jsonb_typeof(p_answers->i)<>'number' or (p_answers->>i)::int not between 1 and 5 then raise exception 'Answer every statement'; end if;
      v:=(p_answers->>i)::int; if coalesce((a.questions->i->>'reverse')::boolean,false) then v:=6-v; end if; s:=s+v;
    end loop;
    update public.activity_attempts set status='done',answers=p_answers,score=s,total=5*n,pct=round(100.0*(s-n)/nullif(4*n,0),2),
      detail=jsonb_build_object('mean',round(s::numeric/nullif(n,0),3)),finished_at=now() where id=t.id;
    return json_build_object('done',true);
  end if;
  select keys into ks from public.activity_keys where activity_id=a.id;
  if not learn and (jsonb_typeof(p_answers)<>'array' or jsonb_array_length(p_answers)<>n) then raise exception 'Answer every question'; end if;
  for i in 0..n-1 loop
    if learn then ans:=t.answers->i::text; else ans:=p_answers->i; end if;
    if ans is null or ans='null'::jsonb then
      if not learn then raise exception 'Answer every question'; end if;
      ans:='null'::jsonb;
    end if;
    c:=public.q_correct(ks->i,nullif(ans,'null'::jsonb)); if c then s:=s+1; end if;
    ok_:=ok_||to_jsonb(c); given:=given||jsonb_build_array(ans);
    q:=a.questions->i; sk:=coalesce(q->>'skill',a.skill);
    if sk is not null then
      by_skill:=jsonb_set(by_skill,array[sk],jsonb_build_object('c',coalesce((by_skill->sk->>'c')::int,0)+case when c then 1 else 0 end,'n',coalesce((by_skill->sk->>'n')::int,0)+1));
    end if;
  end loop;
  update public.activity_attempts set status='done',answers=given,score=s,total=n,pct=round(100.0*s/nullif(n,0),2),
    detail=jsonb_build_object('correct',ok_,'by_skill',by_skill),finished_at=now() where id=t.id;
  if learn then return json_build_object('score',s,'total',n,'correct',ok_,'keys',ks,'given',given);
  else return json_build_object('score',s,'total',n); end if;
end $$;

-- ================================================================ 3. flipbooks and videos
create table if not exists public.tamil_media(
  id uuid primary key default gen_random_uuid(),
  section text not null check(section in ('flipbook','video')),
  title text not null, intro text, url text, storage_path text,
  status text not null default 'published' check(status in ('draft','published')),
  sort int not null default 0,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  created_at timestamptz default now());
alter table public.tamil_media enable row level security;
drop policy if exists tamil_media_select on public.tamil_media;
drop policy if exists tamil_media_write on public.tamil_media;
create policy tamil_media_select on public.tamil_media for select to authenticated using(public.is_instructor() or (status='published' and public.auth_role()='tamil'));
create policy tamil_media_write on public.tamil_media for all to authenticated using(public.is_instructor()) with check(public.is_instructor());
revoke all on public.tamil_media from anon;
grant select,insert,update,delete on public.tamil_media to authenticated;

-- units and levels (Unit I, K1 to K5 ...) for Tamil material
alter table public.activities add column if not exists unit text;
alter table public.activities add column if not exists level text;
alter table public.tamil_media add column if not exists unit text;

-- ================================================================ 3b. writing tasks (answers the professor reads and comments on)
create table if not exists public.tamil_tasks(
  id uuid primary key default gen_random_uuid(),
  unit text, level text,
  title text not null, intro text,
  kind text not null default 'write' check(kind in ('write','checklist')),
  mode text not null default 'Individual',
  minutes int,
  guide jsonb not null default '[]'::jsonb,       -- [{"h":"Instructions","items":["..."]}]
  questions jsonb not null default '[]'::jsonb,   -- ["prompt for answer box 1", ...] or checklist statements
  status text not null default 'published' check(status in ('draft','published')),
  sort int not null default 0,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  created_at timestamptz default now());
create table if not exists public.tamil_responses(
  task_id uuid not null references public.tamil_tasks(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  answers jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check(status in ('draft','submitted','reviewed')),
  feedback text, score int check(score is null or score between 0 and 10),
  submitted_at timestamptz, reviewed_at timestamptz, reviewed_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz default now(),
  primary key(task_id,student_id));
alter table public.tamil_tasks enable row level security;
alter table public.tamil_responses enable row level security;
drop policy if exists tamil_tasks_select on public.tamil_tasks;
drop policy if exists tamil_tasks_write on public.tamil_tasks;
drop policy if exists tamil_responses_select on public.tamil_responses;
create policy tamil_tasks_select on public.tamil_tasks for select to authenticated using(public.is_instructor() or (status='published' and public.auth_role()='tamil'));
create policy tamil_tasks_write on public.tamil_tasks for all to authenticated using(public.is_instructor()) with check(public.is_instructor());
create policy tamil_responses_select on public.tamil_responses for select to authenticated using(student_id=auth.uid() or public.is_instructor());
revoke all on public.tamil_tasks,public.tamil_responses from anon;
grant select,insert,update,delete on public.tamil_tasks to authenticated;
grant select on public.tamil_responses to authenticated;

-- a student saves a draft or submits (answers can be changed until the professor has reviewed them)
create or replace function public.tamil_task_save(p_task uuid,p_answers jsonb,p_submit boolean) returns json language plpgsql security definer set search_path=public as $$
declare me uuid:=auth.uid(); t public.tamil_tasks; r public.tamil_responses;
begin
  if public.auth_role()<>'tamil' then raise exception 'This is only for the Tamil students'' portal'; end if;
  select * into t from public.tamil_tasks where id=p_task and status='published'; if not found then raise exception 'This task is not available'; end if;
  if jsonb_typeof(p_answers)<>'array' or jsonb_array_length(p_answers)>40 or length(p_answers::text)>60000 then raise exception 'Your answer is too long'; end if;
  select * into r from public.tamil_responses where task_id=p_task and student_id=me;
  if found and r.status='reviewed' then raise exception 'Your professor has already reviewed this task'; end if;
  insert into public.tamil_responses(task_id,student_id,answers,status,submitted_at,updated_at)
    values(p_task,me,p_answers,case when p_submit then 'submitted' else 'draft' end,case when p_submit then now() end,now())
  on conflict(task_id,student_id) do update set answers=excluded.answers,updated_at=now(),
    status=case when p_submit then 'submitted' else tamil_responses.status end,
    submitted_at=case when p_submit then now() else tamil_responses.submitted_at end
  returning * into r;
  if p_submit then perform public.notify(public.ids_of(array['teacher','researcher']),'activity','Tamil task submitted: '||t.title,'Read it under Tamil portal > Writing tasks.',jsonb_build_object('tab','tamil')); end if;
  return row_to_json(r);
end $$;

-- the professor or researcher comments on a response
create or replace function public.tamil_task_review(p_task uuid,p_student uuid,p_feedback text,p_score int) returns void language plpgsql security definer set search_path=public as $$
declare t public.tamil_tasks;
begin
  if not public.is_instructor() then raise exception 'Only professors and the researcher can review'; end if;
  select * into t from public.tamil_tasks where id=p_task; if not found then raise exception 'Task not found'; end if;
  update public.tamil_responses set feedback=nullif(trim(p_feedback),''),score=p_score,status='reviewed',reviewed_at=now(),reviewed_by=auth.uid(),updated_at=now()
    where task_id=p_task and student_id=p_student and status in ('submitted','reviewed');
  if not found then raise exception 'There is no submitted answer to review'; end if;
  perform public.notify(array[p_student],'activity','Feedback on: '||t.title,'Your professor has commented on your work.',jsonb_build_object('tab','ttasks'));
end $$;

-- everything a Tamil student's portal shows, in one call
create or replace function public.tamil_state() returns json language plpgsql stable security definer set search_path=public as $$
declare me uuid:=auth.uid();
begin
  if me is null then raise exception 'Sign in first'; end if;
  if coalesce(public.auth_role(),'') not in ('tamil','teacher','researcher') then raise exception 'This is only for the Tamil students'' portal'; end if;
  return json_build_object(
    'student',(select row_to_json(t) from public.tamil_students t where t.user_id=me),
    'activities',coalesce((select json_agg(json_build_object('id',a.id,'kind',a.kind,'purpose',a.purpose,'title',a.title,'skill',a.skill,'segment',a.segment,'intro',a.intro,
        'n',jsonb_array_length(a.questions),'unit',a.unit,'level',a.level,
        'attempts',coalesce((select json_agg(json_build_object('id',t.id,'context',t.context,'status',t.status,'attempt_no',t.attempt_no,'score',t.score,'total',t.total,'pct',t.pct,
            'finished_at',t.finished_at) order by t.started_at) from public.activity_attempts t where t.activity_id=a.id and t.student_id=me),'[]'::json),'created_at',a.created_at)
        order by a.sort,a.created_at) from public.activities a where a.status='published' and a.purpose in ('tamil_assessment','tamil_quiz')),'[]'::json),
    'media',coalesce((select json_agg(json_build_object('id',m.id,'section',m.section,'title',m.title,'intro',m.intro,'url',m.url,'storage_path',m.storage_path,'created_at',m.created_at,'unit',m.unit) order by m.sort,m.created_at)
        from public.tamil_media m where m.status='published'),'[]'::json),
    'tasks',coalesce((select json_agg(json_build_object('id',k.id,'unit',k.unit,'level',k.level,'title',k.title,'intro',k.intro,'kind',k.kind,'mode',k.mode,'minutes',k.minutes,
        'guide',k.guide,'questions',k.questions,'created_at',k.created_at,
        'response',(select row_to_json(x) from (select r.answers,r.status,r.feedback,r.score,r.submitted_at,r.reviewed_at,r.updated_at from public.tamil_responses r where r.task_id=k.id and r.student_id=me) x))
        order by k.sort,k.created_at) from public.tamil_tasks k where k.status='published'),'[]'::json));
end $$;

-- the researcher removes a Tamil student's account (and everything saved for it)
create or replace function public.tamil_remove(p_user uuid) returns void language plpgsql security definer set search_path=public,auth as $$
declare p public.profiles;
begin
  if public.auth_role()<>'researcher' then raise exception 'Only the researcher can remove an account'; end if;
  select * into p from public.profiles where id=p_user; if not found or p.role<>'tamil' then raise exception 'Tamil student not found'; end if;
  insert into public.audit_logs(actor,action,detail) values(auth.uid(),'tamil_remove',jsonb_build_object('user',p_user,'name',p.full_name,'email',p.email));
  delete from auth.users where id=p_user;
end $$;

-- ================================================================ 4. live quiz: move on by themselves after answering
alter table public.live_games add column if not exists auto_next boolean not null default false;
create or replace function public.live_set_auto(p_game uuid,p_on boolean) returns void language plpgsql security definer set search_path=public as $$
begin
  update public.live_games set auto_next=coalesce(p_on,false) where id=p_game and (host_id=auth.uid() or public.auth_role()='researcher');
  if not found then raise exception 'Live quiz not found'; end if;
end $$;

create or replace function public.live_state(p_game uuid,p_player uuid default null,p_token text default null) returns json language plpgsql stable security definer set search_path=public as $$
declare g public.live_games; me uuid; mp public.live_players; qs jsonb;
begin
  select * into g from public.live_games where id=p_game; if not found then return null; end if;
  if p_player is not null then select player_id into me from public.live_players where game_id=g.id and player_id=p_player and guest_token=p_token;
  elsif auth.uid() is not null then select player_id into me from public.live_players where game_id=g.id and student_id=auth.uid(); end if;
  select * into mp from public.live_players where game_id=g.id and player_id=me;
  if g.self_paced then select questions into qs from public.activities where id=g.activity_id; end if;
  return (with sc as (
      select p.player_id,p.name,p.is_guest,
        p.score-coalesce((select a.points from public.live_answers a where a.game_id=g.id and a.player_id=p.player_id and g.phase='question'
          and a.q_index=case when g.self_paced then p.q_index else g.q_index end),0) as score
      from public.live_players p where p.game_id=g.id)
    select json_build_object(
    'game',json_build_object('id',g.id,'code',g.code,'title',g.title,'q_index',g.q_index,'n',g.n,'seconds',g.seconds,'phase',g.phase,'q_started_at',g.q_started_at,
      'current',case when g.self_paced then null else g.current end,'reveal',g.reveal,'ask_confidence',g.ask_confidence,'collect_profile',g.collect_profile,'self_paced',g.self_paced,
      'paused_at',g.paused_at,'auto_next',g.auto_next),
    'server_now',now(),
    'count',(select count(*) from sc),
    'players',coalesce((select json_agg(x) from (select player_id,public.short_name(name) as name,score,is_guest,player_id=me as me from sc order by score desc,name limit 10) x),'[]'::json),
    'me',(select json_build_object('player_id',s.player_id,'name',public.short_name(s.name),'score',s.score,'rank',(select count(*)+1 from sc q where q.score>s.score)) from sc s where s.player_id=me),
    'mine',coalesce((select json_agg(json_build_object('q_index',a.q_index,'answer',a.answer,'has_conf',a.confidence is not null,
        'correct',case when open_ then null else a.correct end,'points',case when open_ then null else a.points end))
      from (select a.*,(g.phase='question' and a.q_index=case when g.self_paced then mp.q_index else g.q_index end) as open_ from public.live_answers a where a.game_id=g.id and a.player_id=me) a),'[]'::json),
    'my_q',case when g.self_paced and me is not null then json_build_object('q_index',mp.q_index,'started_at',mp.q_started_at,
      'current',case when mp.q_index<g.n then qs->mp.q_index else null end) else null end));
end $$;

-- ================================================================ permissions
do $$ declare f text; begin
  foreach f in array array['tamil_state()','tamil_task_save(uuid,jsonb,boolean)','tamil_task_review(uuid,uuid,text,int)','tamil_remove(uuid)','live_set_auto(uuid,boolean)','start_activity(uuid,text,int)','answer_question(uuid,int,jsonb)','finish_activity(uuid,jsonb)'] loop
    execute format('revoke all on function public.%s from public,anon',f);
    execute format('grant execute on function public.%s to authenticated',f);
  end loop;
end $$;
revoke all on function public.live_state(uuid,uuid,text) from public;
grant execute on function public.live_state(uuid,uuid,text) to anon,authenticated;

notify pgrst, 'reload schema';
