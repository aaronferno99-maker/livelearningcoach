-- v28 (8 Dec 2026): Tamil General English Portal
--   * K-level locks the researcher opens and closes (K1-K6 and the unit test, per unit)
--   * step-by-step order: read the book, then K1, K2 ... K6, then the unit test
--   * "I have finished reading" for each unit book
--   * acceptance: new Tamil students wait until the researcher accepts them
--   * one device at a time: a new login signs the older device out
--   * K-level report for the charts
-- Safe to run again.

alter table public.tamil_students
  add column if not exists approved_at timestamptz,
  add column if not exists approved_by uuid references auth.users(id) on delete set null,
  add column if not exists active_sid text,
  add column if not exists sid_at timestamptz,
  add column if not exists logins integer not null default 0;

create table if not exists public.tamil_settings(
  id integer primary key default 1 check (id=1),
  need_approval boolean not null default true,
  sequential boolean not null default true,
  one_login boolean not null default true,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null);
insert into public.tamil_settings(id) values(1) on conflict do nothing;

create table if not exists public.tamil_gates(
  unit text not null,
  level text not null,
  open boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null,
  primary key(unit,level));

create table if not exists public.tamil_reads(
  student_id uuid not null references auth.users(id) on delete cascade,
  media_id uuid not null references public.tamil_media(id) on delete cascade,
  read_at timestamptz not null default now(),
  primary key(student_id,media_id));
create index if not exists tamil_reads_media on public.tamil_reads(media_id);
create index if not exists tamil_responses_student on public.tamil_responses(student_id);
create index if not exists tamil_students_pending on public.tamil_students(created_at) where approved_at is null;

alter table public.tamil_settings enable row level security;
alter table public.tamil_gates enable row level security;
alter table public.tamil_reads enable row level security;
drop policy if exists tamil_settings_select on public.tamil_settings;
create policy tamil_settings_select on public.tamil_settings for select to authenticated using(true);
drop policy if exists tamil_gates_select on public.tamil_gates;
create policy tamil_gates_select on public.tamil_gates for select to authenticated using(true);
drop policy if exists tamil_reads_select on public.tamil_reads;
create policy tamil_reads_select on public.tamil_reads for select to authenticated using(student_id=(select auth.uid()) or (select public.is_instructor()));

-- faster row checks (Supabase advisor: auth functions evaluated once per query, not per row)
drop policy if exists tamil_students_select on public.tamil_students;
create policy tamil_students_select on public.tamil_students for select to authenticated using(user_id=(select auth.uid()) or (select public.is_instructor()));
drop policy if exists tamil_responses_select on public.tamil_responses;
create policy tamil_responses_select on public.tamil_responses for select to authenticated using(student_id=(select auth.uid()) or (select public.is_instructor()));

-- ---------------------------------------------------------------- helpers
create or replace function public.tamil_approved(p_user uuid) returns boolean
language sql stable security definer set search_path=public as $$
  select coalesce((select not need_approval from public.tamil_settings where id=1),false)
      or exists(select 1 from public.tamil_students where user_id=p_user and approved_at is not null)
$$;

-- every Tamil-student action passes through here: accepted? still the latest login?
create or replace function public.tamil_guard() returns void
language plpgsql security definer set search_path=public as $$
declare me uuid:=auth.uid(); cur text; s text; one boolean;
begin
  if me is null or public.auth_role()<>'tamil' then return; end if;
  if not public.tamil_approved(me) then
    raise exception 'Your registration is waiting for acceptance. You can start as soon as your teacher accepts it.';
  end if;
  select one_login into one from public.tamil_settings where id=1;
  if coalesce(one,true) then
    cur:=auth.jwt()->>'session_id';
    if cur is not null then
      select active_sid into s from public.tamil_students where user_id=me;
      if s is null then update public.tamil_students set active_sid=cur,sid_at=now() where user_id=me;
      elsif s<>cur then raise exception 'Your account was opened on another phone or computer, so you have been signed out here.';
      end if;
    end if;
  end if;
end $$;

-- called by the site right after every login or sign-up (does nothing for other roles)
create or replace function public.tamil_claim_session() returns json
language plpgsql security definer set search_path=public, auth as $$
declare me uuid:=auth.uid(); cur text:=auth.jwt()->>'session_id';
begin
  if me is null or public.auth_role()<>'tamil' then return json_build_object('tamil',false); end if;
  update public.tamil_students set active_sid=cur,sid_at=now(),logins=logins+1 where user_id=me;
  if cur is not null and coalesce((select one_login from public.tamil_settings where id=1),true) then
    begin delete from auth.sessions where user_id=me and id::text<>cur; exception when others then null; end;
  end if;
  return json_build_object('tamil',true,'approved',public.tamil_approved(me));
end $$;

-- light check the site makes every couple of minutes
create or replace function public.tamil_ping() returns json
language plpgsql security definer set search_path=public as $$
declare me uuid:=auth.uid(); cur text:=auth.jwt()->>'session_id'; s text; one boolean;
begin
  if me is null or public.auth_role()<>'tamil' then return json_build_object('tamil',false,'approved',true,'elsewhere',false); end if;
  select one_login into one from public.tamil_settings where id=1;
  select active_sid into s from public.tamil_students where user_id=me;
  if coalesce(one,true) and cur is not null and s is null then update public.tamil_students set active_sid=cur,sid_at=now() where user_id=me; s:=cur; end if;
  return json_build_object('tamil',true,'approved',public.tamil_approved(me),
    'elsewhere',coalesce(one,true) and cur is not null and s is not null and s<>cur);
end $$;

-- step status for one student: Read, K1 ... K6, Unit test in every unit
create or replace function public.tamil_steps(p_student uuid) returns jsonb
language sql stable security definer set search_path=public as $$
with st(step,ord) as (values ('Read',0),('K1',1),('K2',2),('K3',3),('K4',4),('K5',5),('K6',6),('Unit test',7)),
items as (
  select m.unit, 'Read'::text step, exists(select 1 from public.tamil_reads r where r.student_id=p_student and r.media_id=m.id) done
    from public.tamil_media m where m.status='published' and m.section<>'video' and m.unit is not null
  union all
  select a.unit, a.level, exists(select 1 from public.activity_attempts t where t.student_id=p_student and t.activity_id=a.id and t.status='done')
    from public.activities a where a.status='published' and a.purpose in ('tamil_quiz','tamil_assessment') and a.unit is not null and a.level in (select step from st)
  union all
  select k.unit, k.level, exists(select 1 from public.tamil_responses r where r.task_id=k.id and r.student_id=p_student and r.status in ('submitted','reviewed'))
    from public.tamil_tasks k where k.status='published' and k.unit is not null and k.level in (select step from st)
),
agg as (select i.unit, i.step, st.ord, count(*)::int n, (count(*) filter (where i.done))::int d from items i join st on st.step=i.step group by 1,2,3),
cfg as (select coalesce((select sequential from public.tamil_settings where id=1),true) seq),
x as (select a.*, (a.step='Read' or coalesce(g.open,false)) gate,
        (select min(b.ord) from agg b where b.unit=a.unit and b.ord<a.ord and b.d<b.n) blocker
      from agg a left join public.tamil_gates g on g.unit=a.unit and g.level=a.step)
select coalesce(jsonb_agg(jsonb_build_object('unit',x.unit,'step',x.step,'n',x.n,'d',x.d,'gate',x.gate,
    'open',x.gate and (not cfg.seq or x.blocker is null),
    'wait',case when cfg.seq and x.blocker is not null then (select step from st where ord=x.blocker) end) order by x.unit,x.ord),'[]'::jsonb)
from x, cfg
$$;

-- raises a clear message when a step is still locked for the signed-in Tamil student
create or replace function public.tamil_need_step(p_unit text, p_level text) returns void
language plpgsql security definer set search_path=public as $$
declare e jsonb;
begin
  if public.auth_role()<>'tamil' or p_unit is null or p_level is null
     or p_level not in ('K1','K2','K3','K4','K5','K6','Unit test') then return; end if;
  select x into e from jsonb_array_elements(public.tamil_steps(auth.uid())) x where x->>'unit'=p_unit and x->>'step'=p_level;
  if e is null or (e->>'open')::boolean then return; end if;
  if not (e->>'gate')::boolean then raise exception '% is locked. Your teacher will open it soon.', p_level; end if;
  raise exception 'Finish % first. Then % opens.', case when e->>'wait'='Read' then 'reading the unit book' else e->>'wait' end, p_level;
end $$;

-- "I have finished reading"
create or replace function public.tamil_mark_read(p_media uuid) returns jsonb
language plpgsql security definer set search_path=public as $$
declare me uuid:=auth.uid();
begin
  if public.auth_role()<>'tamil' then raise exception 'This is only for the Tamil students'' portal'; end if;
  perform public.tamil_guard();
  if not exists(select 1 from public.tamil_media where id=p_media and status='published' and section<>'video') then raise exception 'This book is not available'; end if;
  insert into public.tamil_reads(student_id,media_id) values(me,p_media) on conflict do nothing;
  return public.tamil_steps(me);
end $$;

-- ---------------------------------------------------------------- student state (now with steps, reads and settings)
create or replace function public.tamil_state() returns json
language plpgsql security definer set search_path=public as $$
declare me uuid:=auth.uid();
begin
  if me is null then raise exception 'Sign in first'; end if;
  if coalesce(public.auth_role(),'') not in ('tamil','teacher','researcher') then raise exception 'This is only for the Tamil students'' portal'; end if;
  perform public.tamil_guard();
  return json_build_object(
    'student',(select row_to_json(t) from (select user_id,roll_no,department,year,created_at,cefr_consent_at,approved_at from public.tamil_students where user_id=me) t),
    'activities',coalesce((select json_agg(json_build_object('id',a.id,'kind',a.kind,'purpose',a.purpose,'title',a.title,'skill',a.skill,'segment',a.segment,'intro',a.intro,
        'n',jsonb_array_length(a.questions),'unit',a.unit,'level',a.level,
        'attempts',coalesce((select json_agg(json_build_object('id',t.id,'context',t.context,'status',t.status,'attempt_no',t.attempt_no,'score',t.score,'total',t.total,'pct',t.pct,
            'finished_at',t.finished_at) order by t.started_at) from public.activity_attempts t where t.activity_id=a.id and t.student_id=me),'[]'::json),'created_at',a.created_at)
        order by a.sort,a.created_at) from public.activities a where a.status='published' and a.purpose in ('tamil_assessment','tamil_quiz')),'[]'::json),
    'media',coalesce((select json_agg(json_build_object('id',m.id,'section',m.section,'title',m.title,'intro',m.intro,'url',m.url,'storage_path',m.storage_path,'created_at',m.created_at,'unit',m.unit,'book_url',m.book_url) order by m.sort,m.created_at)
        from public.tamil_media m where m.status='published'),'[]'::json),
    'tasks',coalesce((select json_agg(json_build_object('id',k.id,'unit',k.unit,'level',k.level,'title',k.title,'intro',k.intro,'kind',k.kind,'mode',k.mode,'minutes',k.minutes,
        'guide',k.guide,'questions',k.questions,'created_at',k.created_at,
        'response',(select row_to_json(x) from (select r.answers,r.status,r.feedback,r.score,r.submitted_at,r.reviewed_at,r.updated_at from public.tamil_responses r where r.task_id=k.id and r.student_id=me) x))
        order by k.sort,k.created_at) from public.tamil_tasks k where k.status='published'),'[]'::json),
    'vocab',coalesce((select json_agg(json_build_object('id',v.id,'unit',v.unit,'word',v.word,'ipa',v.ipa,'pos',v.pos,'meaning',v.meaning,'example',v.example,'usage',v.usage,'audio_path',v.audio_path) order by v.unit,v.sort,v.word)
        from public.tamil_vocab v),'[]'::json),
    'reads',coalesce((select json_agg(media_id) from public.tamil_reads where student_id=me),'[]'::json),
    'steps',public.tamil_steps(me),
    'settings',(select row_to_json(s) from (select need_approval,sequential,one_login from public.tamil_settings where id=1) s));
end $$;

-- ---------------------------------------------------------------- researcher controls
create or replace function public.tamil_set_gate(p_unit text, p_levels text[], p_open boolean) returns void
language plpgsql security definer set search_path=public as $$
declare l text;
begin
  if public.auth_role()<>'researcher' then raise exception 'Only the researcher can open or lock K levels'; end if;
  foreach l in array p_levels loop
    if l not in ('K1','K2','K3','K4','K5','K6','Unit test') then raise exception 'Unknown level %', l; end if;
    insert into public.tamil_gates(unit,level,open,updated_at,updated_by) values(p_unit,l,coalesce(p_open,false),now(),auth.uid())
      on conflict(unit,level) do update set open=excluded.open,updated_at=now(),updated_by=auth.uid();
  end loop;
  insert into public.audit_logs(actor,action,detail) values(auth.uid(),'tamil_gate',jsonb_build_object('unit',p_unit,'levels',p_levels,'open',p_open));
end $$;

create or replace function public.tamil_set_settings(p_need_approval boolean, p_sequential boolean, p_one_login boolean) returns void
language plpgsql security definer set search_path=public as $$
begin
  if public.auth_role()<>'researcher' then raise exception 'Only the researcher can change these settings'; end if;
  update public.tamil_settings set need_approval=coalesce(p_need_approval,need_approval),sequential=coalesce(p_sequential,sequential),
    one_login=coalesce(p_one_login,one_login),updated_at=now(),updated_by=auth.uid() where id=1;
end $$;

create or replace function public.tamil_approve(p_users uuid[], p_on boolean) returns integer
language plpgsql security definer set search_path=public as $$
declare n int;
begin
  if public.auth_role()<>'researcher' then raise exception 'Only the researcher can accept students'; end if;
  update public.tamil_students set approved_at=case when p_on then coalesce(approved_at,now()) end,approved_by=case when p_on then auth.uid() end
    where user_id=any(p_users);
  get diagnostics n=row_count;
  insert into public.audit_logs(actor,action,detail) values(auth.uid(),case when p_on then 'tamil_accept' else 'tamil_unaccept' end,jsonb_build_object('n',n));
  return n;
end $$;

-- everything the K-level charts need, in one call
create or replace function public.tamil_klevel_report() returns json
language plpgsql stable security definer set search_path=public as $$
begin
  if not public.is_instructor() then raise exception 'Staff only'; end if;
  return json_build_object(
    'students',coalesce((select json_agg(json_build_object('id',p.id,'name',p.full_name,'email',p.email,'mobile',p.mobile,'roll',t.roll_no,'dept',t.department,'year',t.year,
        'created',p.created_at,'approved',t.approved_at,'logins',t.logins,'last_login',t.sid_at) order by t.roll_no nulls last,p.full_name)
      from public.profiles p join public.tamil_students t on t.user_id=p.id where p.role='tamil'),'[]'::json),
    'items',coalesce((select json_agg(x order by x.unit,x.level,x.sort,x.created_at) from (
        select a.id,'quiz'::text kind,a.unit,a.level,a.title,a.sort,a.created_at,jsonb_array_length(a.questions) n from public.activities a
          where a.status='published' and a.purpose in ('tamil_quiz','tamil_assessment') and a.unit is not null and a.level in ('K1','K2','K3','K4','K5','K6','Unit test')
        union all
        select k.id,'task',k.unit,k.level,k.title,k.sort,k.created_at,jsonb_array_length(coalesce(k.questions,'[]'::jsonb)) from public.tamil_tasks k
          where k.status='published' and k.unit is not null and k.level in ('K1','K2','K3','K4','K5','K6','Unit test')
        union all
        select m.id,'read',m.unit,'Read',m.title,m.sort,m.created_at,0 from public.tamil_media m
          where m.status='published' and m.section<>'video' and m.unit is not null) x),'[]'::json),
    'quiz',coalesce((select json_agg(json_build_array(q.student_id,q.activity_id,q.first_pct,q.best_pct,q.n,q.first_at)) from (
        select t.student_id,t.activity_id,(array_agg(t.pct order by t.attempt_no))[1] first_pct,max(t.pct) best_pct,count(*) n,min(t.finished_at) first_at
          from public.activity_attempts t join public.activities a on a.id=t.activity_id
          where t.status='done' and a.purpose in ('tamil_quiz','tamil_assessment') group by 1,2) q),'[]'::json),
    'open',coalesce((select json_agg(json_build_array(t.student_id,t.activity_id)) from public.activity_attempts t join public.activities a on a.id=t.activity_id
          where t.status='open' and a.purpose in ('tamil_quiz','tamil_assessment')),'[]'::json),
    'task',coalesce((select json_agg(json_build_array(r.student_id,r.task_id,r.status,r.score,r.submitted_at)) from public.tamil_responses r),'[]'::json),
    'read',coalesce((select json_agg(json_build_array(r.student_id,r.media_id,r.read_at)) from public.tamil_reads r),'[]'::json),
    'gates',coalesce((select json_agg(json_build_object('unit',g.unit,'level',g.level,'open',g.open,'updated_at',g.updated_at)) from public.tamil_gates g),'[]'::json),
    'settings',(select row_to_json(s) from (select need_approval,sequential,one_login,updated_at from public.tamil_settings where id=1) s),
    'can',public.auth_role()='researcher');
end $$;

-- ---------------------------------------------------------------- hook the checks into the existing functions
do $do$
declare d text; p int; needle text; addition text;
begin
  -- start_activity: Tamil quizzes and tests (accepted, latest login, step open)
  d:=pg_get_functiondef('public.start_activity(uuid,text,integer)'::regprocedure);
  if position('tamil_guard' in d)=0 then
    needle:=$n$if public.auth_role()<>'tamil' then raise exception 'This is only for the Tamil students'' portal'; end if;$n$;
    addition:=E'\n    perform public.tamil_guard();\n    if a.purpose<>''tamil_cefr'' then perform public.tamil_need_step(a.unit,a.level); end if;';
    p:=position(needle in d); if p=0 then raise exception 'start_activity: anchor not found'; end if;
    d:=overlay(d placing needle||addition from p for length(needle)); execute d;
  end if;
  -- tamil_task_save: writing tasks (K3-K6)
  d:=pg_get_functiondef('public.tamil_task_save(uuid,jsonb,boolean)'::regprocedure);
  if position('tamil_guard' in d)=0 then
    needle:=$n$if not found then raise exception 'This task is not available'; end if;$n$;
    addition:=E'\n  perform public.tamil_guard();\n  perform public.tamil_need_step(t.unit,t.level);';
    p:=position(needle in d); if p=0 then raise exception 'tamil_task_save: anchor not found'; end if;
    d:=overlay(d placing needle||addition from p for length(needle)); execute d;
  end if;
  -- answer_question and finish_activity: only the latest login can go on answering
  d:=pg_get_functiondef('public.answer_question(uuid,integer,jsonb)'::regprocedure);
  if position('tamil_guard' in d)=0 then
    p:=position(E'\nbegin\n' in d); if p=0 then raise exception 'answer_question: anchor not found'; end if;
    d:=overlay(d placing E'\nbegin\n  perform public.tamil_guard();\n' from p for 7); execute d;
  end if;
  d:=pg_get_functiondef('public.finish_activity(uuid,jsonb)'::regprocedure);
  if position('tamil_guard' in d)=0 then
    p:=position(E'\nbegin\n' in d); if p=0 then raise exception 'finish_activity: anchor not found'; end if;
    d:=overlay(d placing E'\nbegin\n  perform public.tamil_guard();\n' from p for 7); execute d;
  end if;
end $do$;

-- ---------------------------------------------------------------- who may call what
revoke all on function public.tamil_approved(uuid) from public, anon, authenticated;
revoke all on function public.tamil_guard() from public, anon, authenticated;
revoke all on function public.tamil_steps(uuid) from public, anon, authenticated;
revoke all on function public.tamil_need_step(text,text) from public, anon, authenticated;
revoke all on function public.tamil_claim_session() from public, anon;
revoke all on function public.tamil_ping() from public, anon;
revoke all on function public.tamil_mark_read(uuid) from public, anon;
revoke all on function public.tamil_state() from public, anon;
revoke all on function public.tamil_set_gate(text,text[],boolean) from public, anon;
revoke all on function public.tamil_set_settings(boolean,boolean,boolean) from public, anon;
revoke all on function public.tamil_approve(uuid[],boolean) from public, anon;
revoke all on function public.tamil_klevel_report() from public, anon;
grant execute on function public.tamil_claim_session(), public.tamil_ping(), public.tamil_mark_read(uuid), public.tamil_state(),
  public.tamil_set_gate(text,text[],boolean), public.tamil_set_settings(boolean,boolean,boolean), public.tamil_approve(uuid[],boolean),
  public.tamil_klevel_report() to authenticated;
