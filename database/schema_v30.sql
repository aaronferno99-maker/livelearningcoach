-- v30 (8 Dec 2026): support for visually impaired students. Safe to run again.
--   * student_access: a student can ask for support; the researcher grants extra time on timed tests
--   * the extra time is applied by the server (start_activity sends it; finish_activity and answer_question use it)

create table if not exists public.student_access(
  user_id uuid primary key references auth.users(id) on delete cascade,
  extra_time numeric(3,2) not null default 1 check (extra_time between 1 and 3),
  needs text check (needs is null or length(needs)<=400),
  requested_at timestamptz,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null);
alter table public.student_access enable row level security;
drop policy if exists student_access_select on public.student_access;
create policy student_access_select on public.student_access for select to authenticated
  using(user_id=(select auth.uid()) or (select public.is_instructor()));

create or replace function public.time_factor(p_user uuid) returns numeric
language sql stable security definer set search_path=public as $$
  select coalesce((select extra_time from public.student_access where user_id=p_user),1)
$$;
revoke all on function public.time_factor(uuid) from public, anon, authenticated;

-- a student asks for support (screen reader, low vision, extra time ...)
create or replace function public.access_request(p_needs text) returns void
language plpgsql security definer set search_path=public as $$
declare me uuid:=auth.uid(); n text:=nullif(left(trim(coalesce(p_needs,'')),400),'');
begin
  if me is null then raise exception 'Sign in first'; end if;
  insert into public.student_access(user_id,needs,requested_at,updated_at) values(me,coalesce(n,'Visually impaired'),now(),now())
    on conflict(user_id) do update set needs=coalesce(n,student_access.needs,'Visually impaired'),requested_at=now(),updated_at=now();
  perform public.notify(public.ids_of(array['researcher']),'activity','Support requested',
    coalesce((select full_name from public.profiles where id=me),'A student')||' asked for accessibility support: '||coalesce(n,'visually impaired'),
    jsonb_build_object('tab','tamil'));
end $$;

-- the researcher sets extra time (1 = none, 1.25, 1.5, 2 ...) and can edit the note
create or replace function public.access_set(p_user uuid, p_factor numeric, p_needs text) returns void
language plpgsql security definer set search_path=public as $$
begin
  if public.auth_role()<>'researcher' then raise exception 'Only the researcher can set extra time'; end if;
  if p_factor is null or p_factor<1 or p_factor>3 then raise exception 'Extra time must be between 1x and 3x'; end if;
  insert into public.student_access(user_id,extra_time,needs,updated_at,updated_by) values(p_user,p_factor,nullif(left(trim(coalesce(p_needs,'')),400),''),now(),auth.uid())
    on conflict(user_id) do update set extra_time=excluded.extra_time,needs=coalesce(excluded.needs,student_access.needs),updated_at=now(),updated_by=auth.uid();
  insert into public.audit_logs(actor,action,detail) values(auth.uid(),'access_set',jsonb_build_object('user',p_user,'factor',p_factor));
end $$;
revoke all on function public.access_request(text) from public, anon;
revoke all on function public.access_set(uuid,numeric,text) from public, anon;
grant execute on function public.access_request(text), public.access_set(uuid,numeric,text) to authenticated;

do $do$
declare d text;
begin
  d:=pg_get_functiondef('public.start_activity(uuid,text,integer)'::regprocedure);
  if position('time_factor' in d)=0 then
    d:=replace(d,$n$'time_limit',a.time_limit,$n$,$n$'time_limit',a.time_limit,'time_factor',public.time_factor(t.student_id),$n$);
    if position('time_factor' in d)=0 then raise exception 'start_activity: anchor not found'; end if;
    execute d;
  end if;
  d:=pg_get_functiondef('public.finish_activity(uuid,jsonb)'::regprocedure);
  if position('time_factor' in d)=0 then
    d:=replace(d,'make_interval(mins=>a.time_limit)','make_interval(secs=>a.time_limit*60*public.time_factor(t.student_id))');
    if position('time_factor' in d)=0 then raise exception 'finish_activity: anchor not found'; end if;
    execute d;
  end if;
  d:=pg_get_functiondef('public.answer_question(uuid,integer,jsonb)'::regprocedure);
  if position('time_factor' in d)=0 then
    d:=replace(d,'make_interval(mins=>a.time_limit)','make_interval(secs=>a.time_limit*60*public.time_factor(t.student_id))');
    if position('time_factor' in d)=0 then raise exception 'answer_question: anchor not found'; end if;
    execute d;
  end if;
end $do$;
