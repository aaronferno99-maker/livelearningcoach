-- LIVE LANGUAGE COACH - schema v18 (run AFTER schema_v17.sql; safe to run more than once)
-- 1. Tap a student's name in Results to see every question: their answer, the correct answer,
--    right / wrong / no answer, and the confidence they chose (matching: pairs right out of 4).
-- 2. The Google Sheet sync gets two more tabs: "Live quiz students" and "Live quiz answers".
--    An existing sync script picks them up by itself at the next sync; nothing to change in Google.

-- ================================================================ 1. readable answers
create or replace function public.ans_text(q jsonb,a jsonb) returns text language sql immutable set search_path=public as $$
  select case
    when a is null or jsonb_typeof(a)='null' or q is null then null
    when q->>'type'='match' then case when jsonb_typeof(a)='array' then (
        select string_agg(coalesce(q->'left'->>i,'?')||' = '||coalesce(q->'right'->>((a->>i)::int),'?'),'; ' order by i)
        from generate_series(0,jsonb_array_length(a)-1) i) else a::text end
    when jsonb_typeof(a) not in ('number','string') or (a#>>'{}')!~'^[0-9]+$' then a#>>'{}'
    when q->>'type'='tf' then case a#>>'{}' when '0' then 'True' when '1' then 'False' else a#>>'{}' end
    when q->>'type'='ar' then case a#>>'{}'
        when '0' then 'A. Both true, reason explains' when '1' then 'B. Both true, reason does not explain'
        when '2' then 'C. Assertion true, reason false' when '3' then 'D. Assertion false, reason true' else a#>>'{}' end
    else chr(65+(a#>>'{}')::int)||'. '||coalesce(q->'options'->>((a#>>'{}')::int),'')
  end $$;

create or replace function public.q_text(q jsonb) returns text language sql immutable as $$
  select case when q->>'type'='ar' then 'Assertion: '||coalesce(q->>'assertion','')||' | Reason: '||coalesce(q->>'reason','')
              else coalesce(q->>'q','') end $$;

-- matching: how many pairs agree with the key
create or replace function public.pairs_right(a jsonb,k jsonb) returns int language sql immutable as $$
  select case when jsonb_typeof(a)='array' and jsonb_typeof(k)='array' then
    (select count(*)::int from generate_series(0,jsonb_array_length(k)-1) i where (a->>i)=(k->>i)) end $$;

-- ================================================================ 2. one row per player per question (internal)
create or replace function public.live_answer_rows(p_game uuid default null) returns table(
  game_id uuid, player_id uuid, quiz text, code text, quiz_date timestamptz, player text, research_id text, is_guest boolean,
  q_no int, q_type text, skill text, question text, student_answer text, correct_answer text, result text,
  confidence int, pairs_right int, pairs_total int, answered_at timestamptz
) language sql stable security definer set search_path=public as $$
  select g.id, p.player_id, coalesce(act.title,g.title,'Live quiz'), g.code, g.created_at, p.name,
    coalesce(sp.research_id::text, sp.student_no::text), p.is_guest,
    i+1, x.q->>'type', x.q->>'skill', public.q_text(x.q),
    public.ans_text(x.q,a.answer), public.ans_text(x.q,x.k->'answer'),
    case when a.q_index is null then 'No answer' when a.correct then 'Right' else 'Wrong' end,
    a.confidence,
    case when x.q->>'type'='match' then public.pairs_right(a.answer,x.k->'answer') end,
    case when x.q->>'type'='match' then jsonb_array_length(x.q->'left') end,
    a.created_at
  from public.live_games g
  join public.activities act on act.id=g.activity_id
  left join public.activity_keys ak on ak.activity_id=g.activity_id
  join public.live_players p on p.game_id=g.id
  left join public.student_profiles sp on sp.user_id=p.student_id
  cross join lateral generate_series(0,coalesce(nullif(g.n,0),jsonb_array_length(act.questions))-1) i
  cross join lateral (select act.questions->i as q, ak.keys->i as k) x
  left join public.live_answers a on a.game_id=g.id and a.player_id=p.player_id and a.q_index=i
  where p_game is null or g.id=p_game
$$;
revoke all on function public.live_answer_rows(uuid) from public,anon,authenticated;

-- ================================================================ 3. what the website calls (host of the quiz or research team)
create or replace function public.live_answer_detail(p_game uuid,p_player uuid default null) returns json
language plpgsql stable security definer set search_path=public as $$
begin
  if not exists(select 1 from public.live_games g where g.id=p_game and (g.host_id=auth.uid() or public.is_research())) then
    raise exception 'Not allowed';
  end if;
  return coalesce((select json_agg(r order by public.name_key(r.player),r.q_no)
    from public.live_answer_rows(p_game) r where p_player is null or r.player_id=p_player),'[]'::json);
end $$;
revoke all on function public.live_answer_detail(uuid,uuid) from public,anon;
grant execute on function public.live_answer_detail(uuid,uuid) to authenticated;

-- ================================================================ 4. Google Sheet sync: same tabs as before + two live quiz tabs
create or replace function public.sheet_export(p_secret text) returns json language plpgsql security definer set search_path=public as $$
begin
  if p_secret is null or p_secret<>(select value from public.app_secrets where key='sheet') then raise exception 'Not allowed'; end if;
  return json_build_object(
   'Students',(select coalesce(json_agg(json_build_object('Research ID',s.research_id,'Name',p.full_name,'Student no',s.student_no,'Email',p.email,'Mobile',p.mobile,'Year',s.year,'College',s.college,
       'Gender',s.gender,'Age',s.age,'Place',s.place,'Verified',s.verified,'Consent given',r.consent_at) order by p.full_name),'[]'::json)
     from public.profiles p join public.student_profiles s on s.user_id=p.id left join public.research_progress r on r.student_id=p.id where p.role='student'),
   'Attendance',(select coalesce(json_agg(json_build_object('Class',c.title,'Class date',c.started_at,'Mode',c.mode,'Name',p.full_name,'Student no',s.student_no,'Research ID',s.research_id,
       'Status',coalesce(t.status,'absent'),'Joined at',t.joined_at) order by c.started_at,p.full_name),'[]'::json)
     from public.class_sessions c cross join public.profiles p join public.student_profiles s on s.user_id=p.id
     left join public.attendance t on t.session_id=c.id and t.student_id=p.id where p.role='student'),
   'Test scores',(select coalesce(json_agg(json_build_object('Name',p.full_name,'Student no',s.student_no,'Research ID',s.research_id,'Stage',a.purpose,'Activity',a.title,'Skill',a.skill,'Segment',a.segment,
       'Attempt',t.attempt_no,'Score',t.score,'Out of',t.total,'Percent',t.pct,'Confidence before',t.conf_before,'Confidence after',t.conf_after,'By skill',t.detail->'by_skill',
       'Started',t.started_at,'Finished',t.finished_at) order by t.finished_at),'[]'::json)
     from public.activity_attempts t join public.activities a on a.id=t.activity_id join public.profiles p on p.id=t.student_id join public.student_profiles s on s.user_id=p.id
     where t.status='done' and a.kind in ('quiz','reading')),
   'Questionnaires',(select coalesce(json_agg(json_build_object('Name',p.full_name,'Student no',s.student_no,'Research ID',s.research_id,'Questionnaire',a.title,'Type',a.purpose,'Time point',t.context,
       'Total',t.score,'Maximum',t.total,'Mean (1-5)',t.detail->'mean','Answers',t.answers,'Finished',t.finished_at) order by t.finished_at),'[]'::json)
     from public.activity_attempts t join public.activities a on a.id=t.activity_id join public.profiles p on p.id=t.student_id join public.student_profiles s on s.user_id=p.id
     where t.status='done' and a.kind='questionnaire'),
   'Video quizzes',(select coalesce(json_agg(json_build_object('Name',p.full_name,'Student no',s.student_no,'Research ID',s.research_id,'Video',v.title,'Score',q.score,'Out of',q.total,'Attempted at',q.created_at,
       'Video completed at',g.completed_at) order by q.created_at),'[]'::json)
     from public.video_quiz_attempts q join public.videos v on v.id=q.video_id join public.profiles p on p.id=q.student_id join public.student_profiles s on s.user_id=p.id
     left join public.video_progress g on g.video_id=q.video_id and g.student_id=q.student_id),
   'Live quiz students',(select coalesce(json_agg(json_build_object('Quiz',x.quiz,'Code',x.code,'Quiz date',x.quiz_date,'Name / roll no',x.player,'Research ID',x.research_id,
       'Guest',case when x.is_guest then 'Yes' else 'No' end,'Answered',x.answered,'Marks',x.marks,'Total',x.total,'Percent',x.pct,'Avg confidence (1-10)',x.avg_conf,
       'Confident but wrong (8-10)',x.conf_wrong,'Subject',x.g_subject,'Study level',x.g_study_level,'Year',x.g_year,'Rural/Urban',x.g_locality,'Gender',x.g_gender,
       'Native',x.g_native,'Consent',case when x.g_consent is null then null when x.g_consent then 'Yes' else 'No' end) order by x.quiz_date,public.name_key(x.player)),'[]'::json)
     from (select r.quiz,r.code,r.quiz_date,r.player,r.research_id,r.is_guest,
             count(*) filter(where r.result<>'No answer') as answered,count(*) filter(where r.result='Right') as marks,count(*) as total,
             round(100.0*count(*) filter(where r.result='Right')/nullif(count(*),0),1) as pct,round(avg(r.confidence),1) as avg_conf,
             count(*) filter(where r.result='Wrong' and r.confidence>=8) as conf_wrong,
             p.g_subject,p.g_study_level,p.g_year,p.g_locality,p.g_gender,p.g_native,p.g_consent
           from public.live_answer_rows(null) r join public.live_players p on p.game_id=r.game_id and p.player_id=r.player_id
           group by r.game_id,r.player_id,r.quiz,r.code,r.quiz_date,r.player,r.research_id,r.is_guest,
             p.g_subject,p.g_study_level,p.g_year,p.g_locality,p.g_gender,p.g_native,p.g_consent) x),
   'Live quiz answers',(select coalesce(json_agg(json_build_object('Quiz',r.quiz,'Code',r.code,'Quiz date',r.quiz_date,'Name / roll no',r.player,'Research ID',r.research_id,
       'Q no',r.q_no,'Type',upper(r.q_type),'Skill',r.skill,'Question',r.question,'Student answer',r.student_answer,'Correct answer',r.correct_answer,
       'Result',r.result,'Confidence (1-10)',r.confidence,'Pairs right',r.pairs_right,'Pairs total',r.pairs_total,'Answered at',r.answered_at)
       order by r.quiz_date,public.name_key(r.player),r.q_no),'[]'::json)
     from public.live_answer_rows(null) r));
end $$;
revoke all on function public.sheet_export(text) from public;
grant execute on function public.sheet_export(text) to anon,authenticated;
