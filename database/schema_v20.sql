-- LIVE LANGUAGE COACH - schema v20 (Tamil students' portal, part 2)
-- Run AFTER schema_v19.sql. Safe to run more than once. Changes nothing that already works.
--   1. tamil_media.book_url : a book made of text pages (turns like paper; words can be tapped)
--   2. tamil_vocab          : words with meaning, pronunciation, example, how to use, and the teacher's own recording
--   3. tamil_tasks.kind     : adds 'format' (K6 Creating: notice, memo, email, letter, resume, report)
--   4. tamil_state()        : also returns book_url and the words

-- ================================================================ 1. text books
alter table public.tamil_media add column if not exists book_url text;

-- ================================================================ 2. words
create table if not exists public.tamil_vocab(
  id uuid primary key default gen_random_uuid(),
  unit text not null,
  word text not null,
  ipa text, pos text,
  meaning text, example text, usage text,
  audio_path text,                         -- the teacher's own recording, in the materials bucket
  sort int not null default 0,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(unit,word));
alter table public.tamil_vocab enable row level security;
drop policy if exists tamil_vocab_select on public.tamil_vocab;
drop policy if exists tamil_vocab_write on public.tamil_vocab;
create policy tamil_vocab_select on public.tamil_vocab for select to authenticated using(public.is_instructor() or public.auth_role()='tamil');
create policy tamil_vocab_write on public.tamil_vocab for all to authenticated using(public.is_instructor()) with check(public.is_instructor());
revoke all on public.tamil_vocab from anon;
grant select,insert,update,delete on public.tamil_vocab to authenticated;

-- ================================================================ 3. K6 format tasks
do $$ declare c text; begin
  select conname into c from pg_constraint where conrelid='public.tamil_tasks'::regclass and contype='c' and pg_get_constraintdef(oid) ilike '%kind%';
  if c is not null then execute format('alter table public.tamil_tasks drop constraint %I',c); end if;
end $$;
alter table public.tamil_tasks add constraint tamil_tasks_kind_check check(kind in ('write','checklist','format'));

-- ================================================================ 4. what the portal shows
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
    'media',coalesce((select json_agg(json_build_object('id',m.id,'section',m.section,'title',m.title,'intro',m.intro,'url',m.url,'storage_path',m.storage_path,'created_at',m.created_at,'unit',m.unit,'book_url',m.book_url) order by m.sort,m.created_at)
        from public.tamil_media m where m.status='published'),'[]'::json),
    'tasks',coalesce((select json_agg(json_build_object('id',k.id,'unit',k.unit,'level',k.level,'title',k.title,'intro',k.intro,'kind',k.kind,'mode',k.mode,'minutes',k.minutes,
        'guide',k.guide,'questions',k.questions,'created_at',k.created_at,
        'response',(select row_to_json(x) from (select r.answers,r.status,r.feedback,r.score,r.submitted_at,r.reviewed_at,r.updated_at from public.tamil_responses r where r.task_id=k.id and r.student_id=me) x))
        order by k.sort,k.created_at) from public.tamil_tasks k where k.status='published'),'[]'::json),
    'vocab',coalesce((select json_agg(json_build_object('id',v.id,'unit',v.unit,'word',v.word,'ipa',v.ipa,'pos',v.pos,'meaning',v.meaning,'example',v.example,'usage',v.usage,'audio_path',v.audio_path) order by v.unit,v.sort,v.word)
        from public.tamil_vocab v),'[]'::json));
end $$;
