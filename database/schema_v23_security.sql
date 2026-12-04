-- schema_v23_security.sql  (4 Dec 2026)
-- Security audit fixes. Safe to run more than once.
--
-- CRITICAL: auth_role() returned NULL for logged-out callers. In PL/pgSQL,
--   if public.auth_role()<>'researcher' then raise ...
-- is skipped when auth_role() is NULL, so a visitor who was not logged in could call
-- set_role / verify_student / assign_teacher over the public API and, for example,
-- make their own newly-registered account a researcher. Returning '' makes every such
-- check fail closed.

create or replace function public.auth_role()
 returns text language sql stable security definer set search_path to 'public'
as $function$ select coalesce((select role from public.profiles where id=auth.uid()),'') $function$;

-- Defence in depth: logged-out visitors (anon) cannot run admin or helper functions.
-- Guest quiz/poll functions (get_public_session, get_poll_results, submit_session_response,
-- live_lookup, live_join_guest, live_state, live_self_step, live_answer_guest) and
-- sheet_export (Google Sheet script) stay open.
do $$
declare f text;
begin
  foreach f in array array[
    'public.assign_teacher(uuid,uuid)','public.auth_role()','public.can_see_student(uuid)','public.has_done(uuid,uuid,text)',
    'public.is_instructor()','public.is_research()','public.score_attempt(uuid,jsonb,numeric,text,text)','public.set_role(uuid,text)',
    'public.set_unlock(uuid,text,boolean)','public.staff_reset_password(uuid,text)','public.stage_done(uuid,text)','public.stage_open(text)',
    'public.thread_visible(uuid)','public.verify_student(uuid)',
    'public.queue_notifications()','public.trg_inbox_activity()','public.trg_inbox_content()','public.trg_inbox_feedback()',
    'public.trg_inbox_forum()','public.trg_inbox_live()','public.trg_inbox_newstudent()','public.trg_inbox_stage()'
  ] loop
    execute format('revoke execute on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated, service_role', f);
  end loop;
end $$;

-- Sign-up trigger: only the auth system needs it.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.handle_new_user() to supabase_auth_admin, service_role;

-- Pin search_path on helper functions flagged by the Supabase advisor.
alter function public.q_correct(jsonb,jsonb) set search_path = public;
alter function public.short_name(text) set search_path = public;
alter function public.name_key(text) set search_path = public;
alter function public.q_text(jsonb) set search_path = public;
alter function public.pairs_right(jsonb,jsonb) set search_path = public;

-- live_answers had an index identical to its primary key; it only slowed answer inserts.
drop index if exists public.live_answers_game_player_q;

-- Cap student voice-recording uploads at 20 MB so one file cannot fill the free 1 GB storage.
update storage.buckets set file_size_limit = 20971520 where id = 'recordings';
