-- LIVE LANGUAGE COACH - schema v22: WRITING in the CEFR level test (Tamil Unit I pilot)
-- Run AFTER schema_v21.sql. Safe to run more than once. Changes nothing that already works.
--   * skill 'writing' for level-test questions
--   * two kinds of writing question:
--       - multiple choice (type mcq, skill writing): marked automatically, level by level, like the other skills
--       - writing task (type write): the student writes; the researcher rates it A1-C2 (or Pre-A1) against a rubric
--   * the writing level = the researcher's rating (median of the rated tasks; the lower middle one if there are two);
--     until every task in a test is rated, the writing level is "waiting for rating"
--   * a test that checks only writing and has writing tasks: the student's level is the writing rating;
--     any test: the multiple-choice level is kept alongside (cefr_auto)

-- ================================================================ 1. writing as a skill
alter table public.activities drop constraint if exists activities_cefr_skill_check;
alter table public.activities add constraint activities_cefr_skill_check check(cefr_skill is null or cefr_skill in ('grammar','vocabulary','reading','listening','writing'));

create table if not exists public.tamil_cefr_ratings(
  attempt_id uuid not null references public.activity_attempts(id) on delete cascade,
  idx int not null,
  level text not null check(level in ('Pre-A1','A1','A2','B1','B2','C1','C2')),
  note text,
  rated_by uuid references auth.users(id) on delete set null default auth.uid(),
  rated_at timestamptz not null default now(),
  primary key(attempt_id,idx));
alter table public.tamil_cefr_ratings enable row level security;
drop policy if exists tamil_cefr_ratings_staff on public.tamil_cefr_ratings;
create policy tamil_cefr_ratings_staff on public.tamil_cefr_ratings for select to authenticated using(public.is_instructor());
revoke all on public.tamil_cefr_ratings from anon;
grant select on public.tamil_cefr_ratings to authenticated;

-- ================================================================ 2. checks for one question (multiple choice or writing task)
create or replace function public.tamil_cefr_check(p_q jsonb,p_k jsonb) returns void language plpgsql immutable set search_path=public as $$
begin
  if coalesce(p_q->>'level','') not in ('A1','A2','B1','B2','C1','C2') then raise exception 'Every question needs a CEFR level (A1 to C2)'; end if;
  if coalesce(p_q->>'skill','') not in ('grammar','vocabulary','reading','listening','writing') then raise exception 'Every question needs a skill: grammar, vocabulary, reading, listening or writing'; end if;
  if coalesce(trim(p_q->>'q'),'')='' then raise exception 'A question has no text'; end if;
  if coalesce(p_q->>'type','mcq')='write' then
    if p_q->>'skill'<>'writing' then raise exception 'A writing task must have the skill "writing"'; end if;
    return;
  end if;
  if jsonb_typeof(p_q->'options')<>'array' or jsonb_array_length(p_q->'options')<2 then raise exception 'Every question needs at least two options'; end if;
  if coalesce((p_k->>'answer')::int,-1) not between 0 and jsonb_array_length(p_q->'options')-1 then raise exception 'Every question needs its correct option'; end if;
end $$;

-- ================================================================ 3. marking: multiple choice automatically, writing tasks from the ratings
create or replace function public.tamil_cefr_grade(p_attempt uuid) returns void language plpgsql security definer set search_path=public as $$
declare t public.activity_attempts; a public.activities; ks jsonb; n int; nm int:=0; i int; s int:=0; ok_ jsonb:='[]'::jsonb; c boolean; q jsonb; lv text; sk text;
  bl jsonb:='{}'::jsonb; bs jsonb:='{}'::jsonb; sl jsonb:='{}'::jsonb; cs jsonb:='{}'::jsonb; pass int;
  wn int:=0; ranks int[]:='{}'; lvls text[]:=array['Pre-A1','A1','A2','B1','B2','C1','C2']; r text; wr text; auto_ text; fin text;
begin
  select * into t from public.activity_attempts where id=p_attempt and status='done'; if not found then return; end if;
  select * into a from public.activities where id=t.activity_id; if a.purpose<>'tamil_cefr' then return; end if;
  select keys into ks from public.activity_keys where activity_id=a.id;
  select pass_pct into pass from public.tamil_cefr_settings where id=1; pass:=coalesce(pass,60);
  n:=jsonb_array_length(a.questions);
  for i in 0..n-1 loop
    q:=a.questions->i;
    if coalesce(q->>'type','mcq')='write' then
      wn:=wn+1; ok_:=ok_||'null'::jsonb;
      select level into r from public.tamil_cefr_ratings where attempt_id=t.id and idx=i;
      if r is not null then ranks:=ranks||array_position(lvls,r); end if;
      continue;
    end if;
    nm:=nm+1;
    c:=public.q_correct(ks->i,nullif(t.answers->i,'null'::jsonb)); if c then s:=s+1; end if; ok_:=ok_||to_jsonb(c);
    lv:=coalesce(q->>'level','?'); sk:=coalesce(q->>'skill','other');
    bl:=jsonb_set(bl,array[lv],jsonb_build_object('c',coalesce((bl->lv->>'c')::int,0)+c::int,'n',coalesce((bl->lv->>'n')::int,0)+1));
    bs:=jsonb_set(bs,array[sk],jsonb_build_object('c',coalesce((bs->sk->>'c')::int,0)+c::int,'n',coalesce((bs->sk->>'n')::int,0)+1));
    if not sl ? sk then sl:=jsonb_set(sl,array[sk],'{}'::jsonb); end if;
    sl:=jsonb_set(sl,array[sk,lv],jsonb_build_object('c',coalesce((sl->sk->lv->>'c')::int,0)+c::int,'n',coalesce((sl->sk->lv->>'n')::int,0)+1));
  end loop;
  for sk in select jsonb_object_keys(sl) loop cs:=jsonb_set(cs,array[sk],to_jsonb(public.cefr_from(sl->sk,pass))); end loop;
  if wn>0 and coalesce(array_length(ranks,1),0)=wn then
    select lvls[x] into wr from (select x from unnest(ranks) x order by x) o offset (wn-1)/2 limit 1;
    cs:=jsonb_set(cs,'{writing}',to_jsonb(wr));
  end if;
  auto_:=case when nm>0 then public.cefr_from(bl,pass) end;
  fin:=case when a.cefr_skill='writing' and wn>0 then wr else auto_ end;
  update public.activity_attempts set score=s,total=nm,pct=round(100.0*s/nullif(nm,0),2),
    detail=jsonb_build_object('correct',ok_,'by_skill',bs,'by_level',bl,'skill_level',sl,'cefr',fin,'cefr_auto',auto_,'cefr_skill',cs,'pass',pass,
      'written',wn,'rated',coalesce(array_length(ranks,1),0),'writing_rating',wr,'pending',wn>coalesce(array_length(ranks,1),0))
    where id=t.id;
end $$;
revoke all on function public.tamil_cefr_grade(uuid) from public,anon,authenticated;

-- the researcher rates one writing task (p_level null removes the rating)
create or replace function public.tamil_cefr_rate(p_attempt uuid,p_idx int,p_level text,p_note text default null) returns json language plpgsql security definer set search_path=public as $$
declare t public.activity_attempts; a public.activities;
begin
  if not public.is_instructor() then raise exception 'Only the researcher or a professor can rate writing'; end if;
  select * into t from public.activity_attempts where id=p_attempt and status='done'; if not found then raise exception 'This test has not been submitted'; end if;
  select * into a from public.activities where id=t.activity_id and purpose='tamil_cefr'; if not found then raise exception 'Not a level test'; end if;
  if coalesce(a.questions->p_idx->>'type','')<>'write' then raise exception 'That question is not a writing task'; end if;
  if p_level is null then delete from public.tamil_cefr_ratings where attempt_id=t.id and idx=p_idx;
  else
    if p_level not in ('Pre-A1','A1','A2','B1','B2','C1','C2') then raise exception 'Choose a level'; end if;
    insert into public.tamil_cefr_ratings(attempt_id,idx,level,note) values(t.id,p_idx,p_level,nullif(trim(p_note),''))
      on conflict(attempt_id,idx) do update set level=excluded.level,note=excluded.note,rated_by=auth.uid(),rated_at=now();
  end if;
  perform public.tamil_cefr_grade(t.id);
  return (select json_build_object('cefr',detail->>'cefr','writing',detail->>'writing_rating','pending',detail->'pending') from public.activity_attempts where id=t.id);
end $$;

-- ================================================================ 4. saving questions keeps the type (multiple choice or writing task)
create or replace function public.tamil_cefr_import(p_activity uuid,p_qs jsonb,p_ks jsonb) returns int language plpgsql security definer set search_path=public as $$
declare a public.activities; i int; qs jsonb:='[]'::jsonb; q jsonb;
begin
  if not public.is_instructor() then raise exception 'Only the researcher or a professor can edit the test'; end if;
  select * into a from public.activities where id=p_activity and purpose='tamil_cefr'; if not found then raise exception 'Test not found'; end if;
  if exists(select 1 from public.activity_attempts where activity_id=a.id) then raise exception 'Students have already taken this test, so its questions are locked. Make a new test instead.'; end if;
  if jsonb_typeof(p_qs)<>'array' or jsonb_typeof(p_ks)<>'array' or jsonb_array_length(p_qs)<>jsonb_array_length(p_ks) then raise exception 'Questions and answers do not match'; end if;
  for i in 0..jsonb_array_length(p_qs)-1 loop
    q:=p_qs->i||jsonb_build_object('type',coalesce(p_qs->i->>'type','mcq'));
    if a.cefr_skill is not null and q->>'skill'<>a.cefr_skill then raise exception 'Question % is %, but this test checks only %',i+1,q->>'skill',a.cefr_skill; end if;
    perform public.tamil_cefr_check(q,p_ks->i); qs:=qs||jsonb_build_array(q);
  end loop;
  update public.activities set questions=qs,updated_at=now() where id=a.id;
  update public.activity_keys set keys=p_ks where activity_id=a.id;
  return jsonb_array_length(qs);
end $$;

create or replace function public.tamil_cefr_save_item(p_activity uuid,p_idx int,p_q jsonb,p_k jsonb) returns int language plpgsql security definer set search_path=public as $$
declare a public.activities; oldq jsonb; taken boolean; n int:=0; q jsonb:=p_q||jsonb_build_object('type',coalesce(p_q->>'type','mcq')); pos int:=0; lv text[]:=array['A1','A2','B1','B2','C1','C2']; i int;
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
  if taken and coalesce(oldq->>'type','mcq')<>q->>'type' then raise exception 'Students have already taken this test, so the question type cannot change'; end if;
  update public.activities set questions=jsonb_set(questions,array[p_idx::text],q),updated_at=now() where id=a.id;
  update public.activity_keys set keys=jsonb_set(keys,array[p_idx::text],p_k) where activity_id=a.id;
  if taken then select public.tamil_cefr_regrade() into n; end if;
  return n;
end $$;

-- ================================================================ 5. what students and the researcher see
create or replace function public.tamil_cefr_state() returns json language plpgsql stable security definer set search_path=public as $$
declare me uuid:=auth.uid(); cs public.tamil_cefr_settings; f_one json; f_two json;
begin
  if coalesce(public.auth_role(),'') not in ('tamil','teacher','researcher') then raise exception 'This is only for the Tamil students'' portal'; end if;
  select * into cs from public.tamil_cefr_settings where id=1;
  select json_build_object('id',a.id,'title',a.title,'intro',a.intro,'skill',a.cefr_skill,'n',jsonb_array_length(a.questions),
     'written',(select count(*) from jsonb_array_elements(a.questions) x where x->>'type'='write'),
     'status',coalesce((select t.status from public.activity_attempts t where t.activity_id=a.id and t.student_id=me order by t.attempt_no desc limit 1),'none'),
     'finished_at',(select t.finished_at from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1),
     'pending',(select coalesce((t.detail->>'pending')::boolean,false) from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1),
     'level',case when cs.show_level then (select t.detail->>'cefr' from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1) end,
     'skills',case when cs.show_level then (select t.detail->'cefr_skill' from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1) end)
    into f_one from public.activities a where a.id=cs.pre_form and a.status='published';
  select json_build_object('id',a.id,'title',a.title,'intro',a.intro,'skill',a.cefr_skill,'n',jsonb_array_length(a.questions),
     'written',(select count(*) from jsonb_array_elements(a.questions) x where x->>'type'='write'),
     'status',coalesce((select t.status from public.activity_attempts t where t.activity_id=a.id and t.student_id=me order by t.attempt_no desc limit 1),'none'),
     'finished_at',(select t.finished_at from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1),
     'pending',(select coalesce((t.detail->>'pending')::boolean,false) from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1),
     'level',case when cs.show_level then (select t.detail->>'cefr' from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1) end,
     'skills',case when cs.show_level then (select t.detail->'cefr_skill' from public.activity_attempts t where t.activity_id=a.id and t.student_id=me and t.status='done' limit 1) end)
    into f_two from public.activities a where a.id=cs.post_form and a.status='published';
  return json_build_object('pre_open',cs.pre_open,'post_open',cs.post_open,'show_level',cs.show_level,
    'consent',(select cefr_consent_at from public.tamil_students where user_id=me),'pre',f_one,'post',f_two);
end $$;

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
        'pre',(select json_build_object('id',t.id,'score',t.score,'total',t.total,'pct',t.pct,'detail',t.detail,'answers',t.answers,'at',t.finished_at,
            'ratings',(select json_object_agg(r.idx,json_build_object('level',r.level,'note',r.note)) from public.tamil_cefr_ratings r where r.attempt_id=t.id))
          from public.activity_attempts t where t.activity_id=cs.pre_form and t.student_id=p.id and t.status='done' limit 1),
        'post',(select json_build_object('id',t.id,'score',t.score,'total',t.total,'pct',t.pct,'detail',t.detail,'answers',t.answers,'at',t.finished_at,
            'ratings',(select json_object_agg(r.idx,json_build_object('level',r.level,'note',r.note)) from public.tamil_cefr_ratings r where r.attempt_id=t.id))
          from public.activity_attempts t where t.activity_id=cs.post_form and t.student_id=p.id and t.status='done' limit 1),
        'open',(select json_agg(a2.title) from public.activity_attempts t join public.activities a2 on a2.id=t.activity_id where a2.purpose='tamil_cefr' and t.student_id=p.id and t.status='open'))
        order by p.full_name) from public.profiles p join public.tamil_students s on s.user_id=p.id where p.role='tamil'),'[]'::json));
end $$;

-- ================================================================ 6. access
revoke execute on function public.tamil_cefr_rate(uuid,int,text,text),public.tamil_cefr_state(),public.tamil_cefr_report(),
  public.tamil_cefr_import(uuid,jsonb,jsonb),public.tamil_cefr_save_item(uuid,int,jsonb,jsonb) from public,anon;
grant execute on function public.tamil_cefr_rate(uuid,int,text,text),public.tamil_cefr_state(),public.tamil_cefr_report(),
  public.tamil_cefr_import(uuid,jsonb,jsonb),public.tamil_cefr_save_item(uuid,int,jsonb,jsonb) to authenticated;
-- re-mark everything once with the new rules (written tasks and pending flags)
do $$ declare r record; begin
  for r in select t.id from public.activity_attempts t join public.activities a on a.id=t.activity_id where a.purpose='tamil_cefr' and t.status='done' loop
    perform public.tamil_cefr_grade(r.id);
  end loop;
end $$;
