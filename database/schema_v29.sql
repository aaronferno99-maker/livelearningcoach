-- v29 (8 Dec 2026): time limit for every test; students' CEFR level hidden by default. Safe to run again.
--   * activities.time_limit (minutes, empty = no limit), set in My library and in Level test (CEFR)
--   * start_activity sends the time limit, the attempt's start time and the server time, so the timer
--     carries on from where it was when a student reopens the test (closing the page does not reset it)
--   * finish_activity accepts unanswered questions once the time is up (the site submits by itself)
--   * answer_question refuses answers after the time is up
--   * one attempt: pre-tests, post-tests, assessments, unit tests and level tests already allow only one
--     attempt (start_activity); a reopened test continues the same attempt and the same clock

alter table public.activities add column if not exists time_limit integer;
do $c$ begin
  alter table public.activities add constraint activities_time_limit_chk check (time_limit is null or time_limit between 1 and 300);
exception when duplicate_object then null; end $c$;

-- researcher or professor sets the time limit of any test (used by the level test screen)
create or replace function public.activity_set_time(p_id uuid, p_minutes integer) returns void
language plpgsql security definer set search_path=public as $$
begin
  if not public.is_instructor() then raise exception 'Only the researcher or a professor can set the time limit'; end if;
  if p_minutes is not null and p_minutes not between 1 and 300 then raise exception 'The time limit must be between 1 and 300 minutes'; end if;
  update public.activities set time_limit=p_minutes,updated_at=now() where id=p_id;
end $$;
revoke all on function public.activity_set_time(uuid,integer) from public, anon;
grant execute on function public.activity_set_time(uuid,integer) to authenticated;

do $do$
declare d text; p int; needle text;
begin
  -- save_activity: store the time limit from the editor
  d:=pg_get_functiondef('public.save_activity(uuid,jsonb,jsonb)'::regprocedure);
  if position('time_limit' in d)=0 then
    needle:=E'  return a.id;\nend';
    p:=position(needle in d); if p=0 then raise exception 'save_activity: anchor not found'; end if;
    d:=overlay(d placing E'  if p_data ? ''time_limit'' then\n    update public.activities set time_limit=case when (p_data->>''time_limit'') ~ ''^\\d{1,3}$'' and (p_data->>''time_limit'')::int between 1 and 300 then (p_data->>''time_limit'')::int end where id=a.id;\n  end if;\n'||needle from p for length(needle));
    execute d;
  end if;
  -- start_activity: send the clock with the activity
  d:=pg_get_functiondef('public.start_activity(uuid,text,integer)'::regprocedure);
  if position('server_now' in d)=0 then
    d:=replace(d,$n$'activity',json_build_object('id',a.id,$n$,$n$'activity',json_build_object('time_limit',a.time_limit,'started_at',t.started_at,'server_now',now(),'id',a.id,$n$);
    if position('server_now' in d)=0 then raise exception 'start_activity: anchor not found'; end if;
    execute d;
  end if;
  -- finish_activity: unanswered questions are allowed once the time is up
  d:=pg_get_functiondef('public.finish_activity(uuid,jsonb)'::regprocedure);
  if position('timeup' in d)=0 then
    d:=overlay(d placing 'declare timeup boolean:=false; ' from position('declare ' in d) for length('declare '));
    needle:=$n$learn:=a.purpose in ('intervention','practice','tamil_quiz');$n$;
    p:=position(needle in d); if p=0 then raise exception 'finish_activity: anchor 1 not found'; end if;
    d:=overlay(d placing needle||E'\n  timeup:=a.time_limit is not null and now()>=t.started_at+make_interval(mins=>a.time_limit)-interval ''30 seconds'';' from p for length(needle));
    d:=replace(d,'if not learn and (jsonb_typeof(p_answers)','if not learn and not timeup and (jsonb_typeof(p_answers)');
    d:=replace(d,$n$if not learn then raise exception 'Answer every question'; end if;$n$,$n$if not learn and not timeup then raise exception 'Answer every question'; end if;$n$);
    if position('not timeup and (jsonb_typeof' in d)=0 or position($n$if not learn and not timeup then raise$n$ in d)=0 then raise exception 'finish_activity: anchor 2 not found'; end if;
    execute d;
  end if;
  -- answer_question: no answers after the time is up
  d:=pg_get_functiondef('public.answer_question(uuid,integer,jsonb)'::regprocedure);
  if position('time_limit' in d)=0 then
    needle:='select * into a from public.activities where id=t.activity_id;';
    p:=position(needle in d); if p=0 then raise exception 'answer_question: anchor not found'; end if;
    d:=overlay(d placing needle||E'\n  if a.time_limit is not null and now()>t.started_at+make_interval(mins=>a.time_limit)+interval ''30 seconds'' then raise exception ''Time is up for this test''; end if;' from p for length(needle));
    execute d;
  end if;
end $do$;

-- students do not see their CEFR level unless the researcher switches it on
update public.tamil_cefr_settings set show_level=false where id=1;
