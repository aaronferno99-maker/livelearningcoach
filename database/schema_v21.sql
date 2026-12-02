-- LIVE LANGUAGE COACH - schema v21: CEFR level test for the Tamil Unit I pilot study
-- Run AFTER schema_v20.sql. Safe to run more than once. Changes nothing that already works.
--   * purpose 'tamil_cefr' : two matched forms (A = pre-test, B = post-test); each question tagged level A1-C2 and skill
--   * level by level      : a student reaches a level when they score at least pass_pct (default 60%) on that level's
--                           questions AND on every level below; below A1 = 'Pre-A1'. Worked out on the server when the test is submitted.
--   * tamil_cefr_settings : which form is the pre-test / post-test, open or closed, whether students see their level, pass mark
--   * the researcher can correct an answer key or a level tag after students have taken the test; every attempt is re-marked

-- ================================================================ 1. purpose, consent, settings
alter table public.activities drop constraint if exists activities_purpose_check;
alter table public.activities add constraint activities_purpose_check check(purpose in ('anxiety','pre_questionnaire','pretest','intervention','posttest','post_questionnaire','practice','live','general','tamil_assessment','tamil_quiz','tamil_cefr'));
alter table public.tamil_students add column if not exists cefr_consent_at timestamptz;
alter table public.activities add column if not exists cefr_skill text;           -- which skill a level test checks; null = all four
alter table public.activities drop constraint if exists activities_cefr_skill_check;
alter table public.activities add constraint activities_cefr_skill_check check(cefr_skill is null or cefr_skill in ('grammar','vocabulary','reading','listening'));

create table if not exists public.tamil_cefr_settings(
  id int primary key default 1 check(id=1),
  pre_form uuid references public.activities(id) on delete set null,
  post_form uuid references public.activities(id) on delete set null,
  pre_open boolean not null default false,
  post_open boolean not null default false,
  show_level boolean not null default true,
  pass_pct int not null default 60 check(pass_pct between 30 and 100),
  updated_at timestamptz default now());
insert into public.tamil_cefr_settings(id) values(1) on conflict do nothing;
alter table public.tamil_cefr_settings enable row level security;
drop policy if exists tamil_cefr_settings_select on public.tamil_cefr_settings;
drop policy if exists tamil_cefr_settings_update on public.tamil_cefr_settings;
create policy tamil_cefr_settings_select on public.tamil_cefr_settings for select to authenticated using(public.is_instructor() or public.auth_role()='tamil');
create policy tamil_cefr_settings_update on public.tamil_cefr_settings for update to authenticated using(public.is_instructor()) with check(public.is_instructor());
revoke all on public.tamil_cefr_settings from anon;
grant select,update on public.tamil_cefr_settings to authenticated;

-- ================================================================ 2. the level rule
create or replace function public.cefr_from(p_by_level jsonb,p_pass numeric) returns text language plpgsql immutable as $$
declare l text; r text:='Pre-A1'; c int; n int;
begin
  foreach l in array array['A1','A2','B1','B2','C1','C2'] loop
    n:=coalesce((p_by_level->l->>'n')::int,0); c:=coalesce((p_by_level->l->>'c')::int,0);
    if n=0 or 100.0*c/n<p_pass then exit; end if;
    r:=l;
  end loop;
  return r;
end $$;

-- mark (or re-mark) one CEFR attempt from the answers given and the current keys and tags
create or replace function public.tamil_cefr_grade(p_attempt uuid) returns void language plpgsql security definer set search_path=public as $$
declare t public.activity_attempts; a public.activities; ks jsonb; n int; i int; s int:=0; ok_ jsonb:='[]'::jsonb; c boolean; q jsonb; lv text; sk text;
  bl jsonb:='{}'::jsonb; bs jsonb:='{}'::jsonb; sl jsonb:='{}'::jsonb; cs jsonb:='{}'::jsonb; pass int;
begin
  select * into t from public.activity_attempts where id=p_attempt and status='done'; if not found then return; end if;
  select * into a from public.activities where id=t.activity_id; if a.purpose<>'tamil_cefr' then return; end if;
  select keys into ks from public.activity_keys where activity_id=a.id;
  select pass_pct into pass from public.tamil_cefr_settings where id=1;
  n:=jsonb_array_length(a.questions);
  for i in 0..n-1 loop
    q:=a.questions->i; c:=public.q_correct(ks->i,nullif(t.answers->i,'null'::jsonb)); if c then s:=s+1; end if; ok_:=ok_||to_jsonb(c);
    lv:=coalesce(q->>'level','?'); sk:=coalesce(q->>'skill','other');
    bl:=jsonb_set(bl,array[lv],jsonb_build_object('c',coalesce((bl->lv->>'c')::int,0)+c::int,'n',coalesce((bl->lv->>'n')::int,0)+1));
    bs:=jsonb_set(bs,array[sk],jsonb_build_object('c',coalesce((bs->sk->>'c')::int,0)+c::int,'n',coalesce((bs->sk->>'n')::int,0)+1));
    if not sl ? sk then sl:=jsonb_set(sl,array[sk],'{}'::jsonb); end if;
    sl:=jsonb_set(sl,array[sk,lv],jsonb_build_object('c',coalesce((sl->sk->lv->>'c')::int,0)+c::int,'n',coalesce((sl->sk->lv->>'n')::int,0)+1));
  end loop;
  for sk in select jsonb_object_keys(sl) loop cs:=jsonb_set(cs,array[sk],to_jsonb(public.cefr_from(sl->sk,coalesce(pass,60)))); end loop;
  update public.activity_attempts set score=s,total=n,pct=round(100.0*s/nullif(n,0),2),
    detail=jsonb_build_object('correct',ok_,'by_skill',bs,'by_level',bl,'skill_level',sl,'cefr',public.cefr_from(bl,coalesce(pass,60)),'cefr_skill',cs,'pass',coalesce(pass,60))
    where id=t.id;
end $$;
revoke all on function public.tamil_cefr_grade(uuid) from public,anon,authenticated;

create or replace function public.tamil_cefr_after_done() returns trigger language plpgsql security definer set search_path=public as $$
begin
  if new.status='done' and old.status='open' and exists(select 1 from public.activities where id=new.activity_id and purpose='tamil_cefr') then
    perform public.tamil_cefr_grade(new.id);
  end if;
  return null;
end $$;
drop trigger if exists trg_tamil_cefr_done on public.activity_attempts;
create trigger trg_tamil_cefr_done after update of status on public.activity_attempts for each row execute function public.tamil_cefr_after_done();

-- ================================================================ 3. starting a test
create or replace function public.start_activity(p_activity uuid,p_context text,p_conf int) returns json language plpgsql security definer set search_path=public as $$
declare a public.activities; t public.activity_attempts; cs public.tamil_cefr_settings; me uuid:=auth.uid(); ctx text:=coalesce(p_context,''); anx uuid; single boolean; n int;
begin
  select * into a from public.activities where id=p_activity and status='published'; if not found then raise exception 'This activity is not available'; end if;
  -- Tamil students' portal: general English only, kept apart from the research steps
  if a.purpose in ('tamil_assessment','tamil_quiz','tamil_cefr') then
    if public.auth_role()<>'tamil' then raise exception 'This is only for the Tamil students'' portal'; end if;
    if a.kind not in ('quiz','reading') then raise exception 'This activity has no test'; end if;
    single:=a.purpose<>'tamil_quiz';
    if a.purpose='tamil_cefr' then   -- the CEFR level test: opened and closed by the researcher; post-test only after the pre-test
      select * into cs from public.tamil_cefr_settings where id=1;
      if a.id=cs.pre_form then
        if not cs.pre_open then raise exception 'The level test (pre-test) is not open yet'; end if;
      elsif a.id=cs.post_form then
        if not cs.post_open then raise exception 'The level test (post-test) is not open yet'; end if;
        if not exists(select 1 from public.activity_attempts where student_id=me and activity_id=cs.pre_form and status='done') then raise exception 'Take the level pre-test first'; end if;
      else raise exception 'This level test is not in use'; end if;
      if jsonb_array_length(a.questions)=0 then raise exception 'This level test has no questions yet'; end if;
      if (select cefr_consent_at from public.tamil_students where user_id=me) is null then raise exception 'Please read the information and agree before the test'; end if;
    end if;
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


-- ================================================================ 4. student: consent and own status
create or replace function public.tamil_cefr_consent() returns void language plpgsql security definer set search_path=public as $$
begin
  if public.auth_role()<>'tamil' then raise exception 'This is only for the Tamil students'' portal'; end if;
  update public.tamil_students set cefr_consent_at=coalesce(cefr_consent_at,now()) where user_id=auth.uid();
end $$;

create or replace function public.tamil_cefr_state() returns json language plpgsql stable security definer set search_path=public as $$
declare me uuid:=auth.uid(); cs public.tamil_cefr_settings;
  f_one json; f_two json;
begin
  if coalesce(public.auth_role(),'') not in ('tamil','teacher','researcher') then raise exception 'This is only for the Tamil students'' portal'; end if;
  select * into cs from public.tamil_cefr_settings where id=1;
  select json_build_object('id',a.id,'title',a.title,'intro',a.intro,'skill',a.cefr_skill,'n',jsonb_array_length(a.questions),
     'status',coalesce((select t.status from public.activity_attempts t where t.activity_id=a.id and t.student_id=me order by t.attempt_no desc limit 1),'none'),
     'finished_at',(select t.finished_at from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1),
     'level',case when cs.show_level then (select t.detail->>'cefr' from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1) end,
     'skills',case when cs.show_level then (select t.detail->'cefr_skill' from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1) end)
    into f_one from public.activities a where a.id=cs.pre_form and a.status='published';
  select json_build_object('id',a.id,'title',a.title,'intro',a.intro,'skill',a.cefr_skill,'n',jsonb_array_length(a.questions),
     'status',coalesce((select t.status from public.activity_attempts t where t.activity_id=a.id and t.student_id=me order by t.attempt_no desc limit 1),'none'),
     'finished_at',(select t.finished_at from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1),
     'level',case when cs.show_level then (select t.detail->>'cefr' from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1) end,
     'skills',case when cs.show_level then (select t.detail->'cefr_skill' from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1) end)
    into f_two from public.activities a where a.id=cs.post_form and a.status='published';
  return json_build_object('pre_open',cs.pre_open,'post_open',cs.post_open,'show_level',cs.show_level,
    'consent',(select cefr_consent_at from public.tamil_students where user_id=me),'pre',f_one,'post',f_two);
end $$;

-- ================================================================ 5. researcher: report, re-marking, correcting an item
create or replace function public.tamil_cefr_report() returns json language plpgsql stable security definer set search_path=public as $$
declare cs public.tamil_cefr_settings;
begin
  if not public.is_instructor() then raise exception 'Only the researcher or a professor can see this'; end if;
  select * into cs from public.tamil_cefr_settings where id=1;
  return json_build_object('settings',row_to_json(cs),
    'forms',coalesce((select json_agg(json_build_object('id',a.id,'title',a.title,'status',a.status,'skill',a.cefr_skill,'intro',a.intro,'questions',a.questions,'keys',k.keys,
        'taken',(select count(*) from public.activity_attempts t where t.activity_id=a.id and t.status='done')) order by a.created_at)
      from public.activities a left join public.activity_keys k on k.activity_id=a.id where a.purpose='tamil_cefr'),'[]'::json),
    'students',coalesce((select json_agg(json_build_object('id',p.id,'name',p.full_name,'roll',s.roll_no,'dept',s.department,'year',s.year,'consent',s.cefr_consent_at,
        'pre',(select json_build_object('score',t.score,'total',t.total,'pct',t.pct,'detail',t.detail,'answers',t.answers,'at',t.finished_at) from public.activity_attempts t where t.activity_id=cs.pre_form and t.student_id=p.id and t.status='done' limit 1),
        'post',(select json_build_object('score',t.score,'total',t.total,'pct',t.pct,'detail',t.detail,'answers',t.answers,'at',t.finished_at) from public.activity_attempts t where t.activity_id=cs.post_form and t.student_id=p.id and t.status='done' limit 1),
        'open',(select json_agg(a2.title) from public.activity_attempts t join public.activities a2 on a2.id=t.activity_id where a2.purpose='tamil_cefr' and t.student_id=p.id and t.status='open'))
        order by p.full_name) from public.profiles p join public.tamil_students s on s.user_id=p.id where p.role='tamil'),'[]'::json));
end $$;

create or replace function public.tamil_cefr_regrade() returns int language plpgsql security definer set search_path=public as $$
declare r record; n int:=0;
begin
  if not public.is_instructor() then raise exception 'Not allowed'; end if;
  for r in select t.id from public.activity_attempts t join public.activities a on a.id=t.activity_id where a.purpose='tamil_cefr' and t.status='done' loop
    perform public.tamil_cefr_grade(r.id); n:=n+1;
  end loop;
  return n;
end $$;

-- shared checks for one question
create or replace function public.tamil_cefr_check(p_q jsonb,p_k jsonb) returns void language plpgsql immutable as $$
begin
  if coalesce(p_q->>'level','') not in ('A1','A2','B1','B2','C1','C2') then raise exception 'Every question needs a CEFR level (A1 to C2)'; end if;
  if coalesce(p_q->>'skill','') not in ('grammar','vocabulary','reading','listening') then raise exception 'Every question needs a skill: grammar, vocabulary, reading or listening'; end if;
  if coalesce(trim(p_q->>'q'),'')='' then raise exception 'A question has no text'; end if;
  if jsonb_typeof(p_q->'options')<>'array' or jsonb_array_length(p_q->'options')<2 then raise exception 'Every question needs at least two options'; end if;
  if coalesce((p_k->>'answer')::int,-1) not between 0 and jsonb_array_length(p_q->'options')-1 then raise exception 'Every question needs its correct option'; end if;
end $$;

-- create a level test, or change its title, introduction and the skill it checks
create or replace function public.tamil_cefr_form(p_id uuid,p_title text,p_skill text,p_intro text,p_drop_other boolean default false) returns uuid language plpgsql security definer set search_path=public as $$
declare a public.activities; sk text:=nullif(p_skill,''); keep int[]; qs jsonb:='[]'::jsonb; ks jsonb:='[]'::jsonb; oldk jsonb; i int;
begin
  if not public.is_instructor() then raise exception 'Only the researcher or a professor can set up the level test'; end if;
  if coalesce(trim(p_title),'')='' then raise exception 'Give the test a title'; end if;
  if p_id is null then
    insert into public.activities(kind,purpose,title,intro,questions,status,sort,created_by,cefr_skill)
      values('quiz','tamil_cefr',trim(p_title),nullif(trim(p_intro),''),'[]'::jsonb,'published',9,auth.uid(),sk) returning * into a;
    insert into public.activity_keys(activity_id,keys) values(a.id,'[]'::jsonb);
    return a.id;
  end if;
  select * into a from public.activities where id=p_id and purpose='tamil_cefr'; if not found then raise exception 'Test not found'; end if;
  if sk is not distinct from a.cefr_skill then null;
  elsif exists(select 1 from public.activity_attempts where activity_id=a.id) then raise exception 'Students have already taken this test, so the skill it checks cannot change';
  elsif sk is not null and exists(select 1 from jsonb_array_elements(a.questions) q where q->>'skill'<>sk) then
    if not p_drop_other then raise exception 'This test has questions on other skills. Remove them first, or keep "All four skills".'; end if;
    select keys into oldk from public.activity_keys where activity_id=a.id;
    for i in 0..jsonb_array_length(a.questions)-1 loop
      if a.questions->i->>'skill'=sk then qs:=qs||jsonb_build_array(a.questions->i); ks:=ks||jsonb_build_array(oldk->i); end if;
    end loop;
    update public.activities set questions=qs where id=a.id; update public.activity_keys set keys=ks where activity_id=a.id;
  end if;
  update public.activities set title=trim(p_title),intro=nullif(trim(p_intro),''),cefr_skill=sk,updated_at=now() where id=a.id;
  return a.id;
end $$;

-- replace all the questions of a test (from a CSV file or the sample questions). Only before anyone has taken it.
create or replace function public.tamil_cefr_import(p_activity uuid,p_qs jsonb,p_ks jsonb) returns int language plpgsql security definer set search_path=public as $$
declare a public.activities; i int; qs jsonb:='[]'::jsonb; q jsonb;
begin
  if not public.is_instructor() then raise exception 'Only the researcher or a professor can edit the test'; end if;
  select * into a from public.activities where id=p_activity and purpose='tamil_cefr'; if not found then raise exception 'Test not found'; end if;
  if exists(select 1 from public.activity_attempts where activity_id=a.id) then raise exception 'Students have already taken this test, so its questions are locked. Make a new test instead.'; end if;
  if jsonb_typeof(p_qs)<>'array' or jsonb_typeof(p_ks)<>'array' or jsonb_array_length(p_qs)<>jsonb_array_length(p_ks) then raise exception 'Questions and answers do not match'; end if;
  for i in 0..jsonb_array_length(p_qs)-1 loop
    q:=p_qs->i||jsonb_build_object('type','mcq');
    if a.cefr_skill is not null and q->>'skill'<>a.cefr_skill then raise exception 'Question % is %, but this test checks only %',i+1,q->>'skill',a.cefr_skill; end if;
    perform public.tamil_cefr_check(q,p_ks->i); qs:=qs||jsonb_build_array(q);
  end loop;
  update public.activities set questions=qs,updated_at=now() where id=a.id;
  update public.activity_keys set keys=p_ks where activity_id=a.id;
  return jsonb_array_length(qs);
end $$;

-- add (p_idx = -1) or change one question. A new question goes after the last question of its level, so the test runs from easy to hard.
-- After students have taken the test only the answer key, the level and the skill can change; every attempt is then re-marked.
create or replace function public.tamil_cefr_save_item(p_activity uuid,p_idx int,p_q jsonb,p_k jsonb) returns int language plpgsql security definer set search_path=public as $$
declare a public.activities; oldq jsonb; taken boolean; n int:=0; q jsonb:=p_q||jsonb_build_object('type','mcq'); pos int:=0; lv text[]:=array['A1','A2','B1','B2','C1','C2']; i int;
begin
  if not public.is_instructor() then raise exception 'Only the researcher or a professor can edit the test'; end if;
  select * into a from public.activities where id=p_activity and purpose='tamil_cefr'; if not found then raise exception 'Test not found'; end if;
  if a.cefr_skill is not null then q:=q||jsonb_build_object('skill',a.cefr_skill); end if;
  perform public.tamil_cefr_check(q,p_k);
  taken:=exists(select 1 from public.activity_attempts where activity_id=a.id);
  if p_idx=-1 then
    if taken then raise exception 'Students have already taken this test, so no questions can be added. Make a new test instead.'; end if;
    for i in 0..jsonb_array_length(a.questions)-1 loop
      if array_position(lv,a.questions->i->>'level')<=array_position(lv,q->>'level') then pos:=i+1; end if;
    end loop;
    update public.activities set questions=jsonb_insert(questions,array[pos::text],q),updated_at=now() where id=a.id;
    update public.activity_keys set keys=jsonb_insert(keys,array[pos::text],p_k) where activity_id=a.id;
    return 0;
  end if;
  if p_idx<0 or p_idx>=jsonb_array_length(a.questions) then raise exception 'Bad question number'; end if;
  oldq:=a.questions->p_idx;
  if taken and (oldq-'level'-'skill'-'point'-'type')<>(q-'level'-'skill'-'point'-'type') then
    raise exception 'Students have already taken this test, so the wording and options are locked. You can still correct the answer, the level and the skill.';
  end if;
  update public.activities set questions=jsonb_set(questions,array[p_idx::text],q),updated_at=now() where id=a.id;
  update public.activity_keys set keys=jsonb_set(keys,array[p_idx::text],p_k) where activity_id=a.id;
  if taken then select public.tamil_cefr_regrade() into n; end if;
  return n;
end $$;

create or replace function public.tamil_cefr_delete_item(p_activity uuid,p_idx int) returns void language plpgsql security definer set search_path=public as $$
declare a public.activities;
begin
  if not public.is_instructor() then raise exception 'Only the researcher or a professor can edit the test'; end if;
  select * into a from public.activities where id=p_activity and purpose='tamil_cefr'; if not found then raise exception 'Test not found'; end if;
  if exists(select 1 from public.activity_attempts where activity_id=a.id) then raise exception 'Students have already taken this test, so its questions cannot be removed'; end if;
  update public.activities set questions=questions-p_idx,updated_at=now() where id=a.id;
  update public.activity_keys set keys=keys-p_idx where activity_id=a.id;
end $$;

create or replace function public.tamil_cefr_delete_form(p_activity uuid) returns void language plpgsql security definer set search_path=public as $$
begin
  if not public.is_instructor() then raise exception 'Not allowed'; end if;
  if exists(select 1 from public.activity_attempts where activity_id=p_activity) then raise exception 'Students have already taken this test, so it cannot be deleted'; end if;
  delete from public.activities where id=p_activity and purpose='tamil_cefr';
end $$;

-- copy questions from another level test (e.g. the sample questions) into an empty test; only questions of the skill the test checks are copied
create or replace function public.tamil_cefr_copy(p_from uuid,p_to uuid) returns int language plpgsql security definer set search_path=public as $$
declare f public.activities; t public.activities; fk jsonb; qs jsonb:='[]'::jsonb; ks jsonb:='[]'::jsonb; i int;
begin
  if not public.is_instructor() then raise exception 'Not allowed'; end if;
  select * into f from public.activities where id=p_from and purpose='tamil_cefr'; select * into t from public.activities where id=p_to and purpose='tamil_cefr';
  if f.id is null or t.id is null then raise exception 'Test not found'; end if;
  select keys into fk from public.activity_keys where activity_id=f.id;
  for i in 0..jsonb_array_length(f.questions)-1 loop
    if t.cefr_skill is null or f.questions->i->>'skill'=t.cefr_skill then qs:=qs||jsonb_build_array(f.questions->i); ks:=ks||jsonb_build_array(fk->i); end if;
  end loop;
  return public.tamil_cefr_import(t.id,qs,ks);
end $$;

-- ================================================================ 6. tighten: fixed search path, no access for visitors who are not signed in
alter function public.cefr_from(jsonb,numeric) set search_path=public;
alter function public.tamil_cefr_check(jsonb,jsonb) set search_path=public;
revoke all on function public.tamil_cefr_after_done() from public,anon,authenticated;
revoke execute on function public.tamil_cefr_consent(),public.tamil_cefr_state(),public.tamil_cefr_report(),public.tamil_cefr_regrade(),
  public.tamil_cefr_form(uuid,text,text,text,boolean),public.tamil_cefr_import(uuid,jsonb,jsonb),public.tamil_cefr_save_item(uuid,int,jsonb,jsonb),
  public.tamil_cefr_delete_item(uuid,int),public.tamil_cefr_delete_form(uuid),public.tamil_cefr_copy(uuid,uuid) from public,anon;
grant execute on function public.tamil_cefr_consent(),public.tamil_cefr_state(),public.tamil_cefr_report(),public.tamil_cefr_regrade(),
  public.tamil_cefr_form(uuid,text,text,text,boolean),public.tamil_cefr_import(uuid,jsonb,jsonb),public.tamil_cefr_save_item(uuid,int,jsonb,jsonb),
  public.tamil_cefr_delete_item(uuid,int),public.tamil_cefr_delete_form(uuid),public.tamil_cefr_copy(uuid,uuid) to authenticated;
