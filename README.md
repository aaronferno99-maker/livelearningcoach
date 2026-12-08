# Live Language Coach v2

Static website (index.html, styles.css, app.js) + Supabase backend (schema.sql) + your Neithal Word Coach chatbot popup.

## Setup (about 10 minutes)
1. Supabase Dashboard > SQL Editor: paste all of `schema.sql` and Run (safe to re-run). It also removes a v1 weakness: users could edit their own role.
2. Authentication > URL Configuration: add your site URL. Decide whether to require email confirmation.
3. Open the site, register your own account (student form), then in SQL Editor run:
   `update public.profiles set role='researcher' where email='YOU@example.com';`
   same for the guide with role 'guide'. Then log in again.
4. Researcher > Cohort: register teachers first (normal sign-up), then grant "Teacher" by email; verify students (assigns research IDs); assign teachers.
5. Researcher > Setup: set phase (Pre-test / Intervention / Post-test) and week.
6. Serve over HTTP (`python -m http.server 8000`) or host on Netlify / Vercel / Cloudflare Pages.

## Roles
Student: tests, materials, feedback, live join. Teacher: assigned students' performance, materials, unlock skills, rubric scoring, live activities. Researcher: everything plus cohort, setup, charts, statistics, exports, audit. Guide: read-only research dashboard, cohort, exports.

## Before real data collection
- Replace the sample item banks (BANK) and the placeholder anxiety items (ANX) in app.js with your validated instruments and official scoring. The app shows totals only, no clinical categories.
- MCQ scoring runs in the browser (answer keys are visible in app.js). For high-stakes tests move scoring to a Supabase Edge Function.
- Email/WhatsApp: feedback creates queued rows in `notifications` for consenting students. Sending needs an Edge Function plus an email provider and the WhatsApp Business API (not included). Mobile OTP needs Supabase phone auth with an SMS provider (not enabled).
- Run a 300-user load test and a pilot; check Supabase plan limits. Get ethics approval and consent text reviewed.
- Chatbot: popup uses `...exec?type=popup`.

## Registration day tips (Supabase limits)
- Sign-ups and logins are limited to 30 per 5 minutes per IP address. A whole class on one Wi-Fi shares one IP: register about 25 students per 5 minutes, or use mobile data.
- Email confirmation is OFF in the current project (Auth > Sign In / Providers > Confirm email). Turn it on only after setting up custom SMTP (Auth > Emails > SMTP Settings); the built-in sender allows 2 emails per hour.
- Live classes with the whole cohort: Supabase Free allows 200 realtime connections, Pro allows 500.

## v4 update: video lectures, live class, materials removal
1. Supabase → SQL Editor → paste `schema_v3.sql` → Run (once; safe to repeat). Do this BEFORE publishing the new site files.
2. Publish the site files as before.
3. Researcher portal → Video lectures → add a YouTube link + exactly 10 quiz lines (`Question | A | B | C | D | correct letter`).
4. Live class tab → paste a Zoom or Google Meet link → Save → Go live.
Only three portals remain: Student, Professor, Researcher.

## v6 update: research journey, activity builder, attendance, forum, live quiz, statistics
1. Supabase → SQL Editor → paste `schema_v6.sql` → Run (once; safe to repeat). Do this BEFORE publishing the new site files.
2. Publish the site files (index.html, app.js, styles.css) as before.
3. Researcher or Professor → **My library**: create the anxiety questionnaire, the six pre-tests (50 questions each), the interventions (25 questions each, with a segment and media link), the post-test and the final questionnaire. Publish each one.
4. **Research control**: open each stage when the class is ready.
5. Researcher → **Setup** → Google Sheet: download the sync script and follow the four steps.
6. Researcher → **Statistics**: on-screen results plus SPSS data and syntax downloads.

Import format (one question per line):
    MCQ | question | A | B | C | D | answer letter | explanation
    TF | statement | T or F | explanation
    AR | assertion | reason | answer letter | explanation
    MATCH | instruction | left=right; left=right | explanation
Questionnaire statements: one per line; add `| R` for positively worded (reverse-scored) statements.

## v16 update: fixes from the first classroom test (26 Nov 2026)
1. Supabase → SQL Editor → paste `database/schema_v16.sql` (or the shorter `schema_v16_phone.sql`) → Run. Safe to run again.
2. What changes:
   - **One name = one player.** A student who presses Join again goes back into the same place. Names are matched without capitals or spaces (25uta104 = 25UTA 104). Ask students to type their roll number.
   - **Play audio** now shows in the live quiz for questions that have an audio script.
   - **Results** (My library) shows every live run of the quiz: joined, answered, average / highest / lowest marks, question-by-question % right, every participant with S.No, and a CSV.
   - **Select and remove players** from a live run (All · No answers · Repeated names · Remove selected), and × to remove someone from the waiting room.
   - **Cohort → Remove** deletes a registered student who is not part of the research (account and all saved data). Researcher only.
   - **S.No** column in Results, guest data report, cohort, the professor's live table and the CSVs.

## v17: the researcher sees every live quiz in Guest Live Quiz data
Supabase → SQL Editor → paste `database/schema_v17.sql` → Run. Quizzes hosted from another login (supervisor or professor) now show for the researcher too.

## v18: each student's answers, and live quizzes in the Google Sheet
1. Supabase → SQL Editor → paste `database/schema_v18.sql` → Run. Safe to run again.
2. What changes:
   - **Results (My library)** and **Guest Live Quiz data**: tap a student's name to see every question with their answer, the correct answer, right / wrong / no answer and the confidence they chose. Matching questions also show how many pairs were right (for example 3 of 4). Tick **Show only wrong and unanswered questions** to shorten the list.
   - **Download answers (detailed)** beside Download CSV: one row per student per question.
   - **Google Sheet sync** gets two new tabs, **Live quiz students** and **Live quiz answers**. A sheet that already syncs picks them up at the next sync (within 5 minutes); nothing to change in Google.

## v19: Tamil students' portal, and "Move on automatically" in live quizzes
1. Supabase → SQL Editor → paste `database/schema_v19.sql` → Run. Safe to run again. Do this BEFORE publishing the new site files.
2. What changes:
   - **Tamil students' portal.** On the **Join live** page, a **Tamil students** box sits below the live quiz box, with **Log in** and **Register** (name, roll number, department, year, email, year of birth; the password is last name + year of birth). These accounts get the role `tamil`: no research profile, no research steps, and nothing in the research statistics or Google Sheet tabs.
   - Tamil students see **Home, Flipbooks, Videos, Assessments, Quizzes, Live quiz, Account**. A PDF flipbook turns page by page (swipe or arrows, works on phones); other links (Google Drive, FlipHTML5, Heyzine, Canva) open inside the page. Assessments allow one attempt; quizzes can be repeated and show the answer and explanation after each question.
   - Researcher and professors: **Tamil portal** tab → Students (CSV, Remove), Flipbooks & videos (add link or upload PDF/MP4, hide, remove, preview), Assessments & quizzes (built in **My library → Tamil students**), Results (CSV).
   - **Live quiz, own pace:** tick **Move on automatically** when starting the quiz, or in the waiting room / host screen. As soon as a student answers, their next question opens (after the confidence pick, if that is on). Untick it any time to bring back the Next button.

### Tamil portal: units, K1–K5 levels and writing tasks (still v19)
- `database/schema_v19.sql` now also adds units and levels, **writing tasks** (students type answers, save drafts, submit; professors give feedback and a score out of 10 under **Tamil portal → Writing tasks**).
- **Unit I: Professional Communication**: run `database/content_unit1.sql` in the SQL Editor after schema_v19.sql (safe to run again). It adds the eTextbook flipbook (`content/unit1-professional-communication.pdf`, no answer keys), Activity 1 (matching), Activity 2 (fill in the blanks), K1 and K2 quizzes, a one-attempt Unit I test, and 13 writing tasks (Activities 3–4, K3, K4, K5, the group project, practicals 1–6, self-assessment checklist).
- To change the unit's content, edit `database/build_unit1.py` and run `python3 database/build_unit1.py` to rebuild the SQL.

## v21: CEFR level test (Tamil Unit I pilot study)
- Run `database/schema_v21.sql`, then `database/content_cefr.sql` (both safe to re-run).
- Two matched forms, 52 questions each (Form A = pre-test, Form B = post-test): grammar, vocabulary, reading, listening; every question is tagged A1–C2.
  Items: `database/build_cefr.py` (review copy: `database/cefr_items.csv`).
- Level rule (server): a student reaches a level when they score at least the pass mark (default 60%) on that level's questions and on every level below; otherwise Pre-A1.
- Researcher: Tamil portal → Level test (CEFR): open/close each test, pass mark, show level to students, class pre/post levels, per-student detail,
  item analysis (facility, discrimination, KR-20), question editor (answer/level/skill can be corrected after testing; everyone is re-marked), CSV for SPSS.

## v22: writing in the level test; Tamil portal Progress page
- Run `database/schema_v22.sql`, then `database/content_cefr_writing.sql` (both safe to re-run; already applied on the live database).
- Level test: skill "writing". Multiple-choice writing questions are marked automatically; writing tasks (type `write`) are rated by the researcher A1–C2 under Level test → Rate writing (rubric shown). Writing level = median rating (lower middle if two); a writing-only test shows "waiting for rating" until every task is rated.
- Tamil students: Library replaced by Progress (step buttons Read, Videos, Vocabulary, K1–K6, Unit test, Practical, Reflection, Other; done / in progress / to do). Units show a Videos step. Side bar "Recently added" can be minimised (remembered per device).

## v28 (8 Dec 2026): K-level locks, acceptance, one device per student, K-level data
`database/schema_v28.sql` is already applied on the live database (safe to run again).
- **Tamil portal → K-level locks** (researcher): open or lock K1–K6 and the unit test, per unit, per level across all units, or everything at once. Everything starts locked.
  Settings: *Students need my acceptance*, *One step after another* (book → K1 → … → K6 → unit test), *One device at a time*.
- Students tap **I have finished reading** at the end of the unit book (the button wakes up on the last page). Locked items show a lock and the reason; the server refuses them too.
- **Tamil portal → Students → Acceptance**: new registrations wait on a waiting page until you accept them (one by one, selected, or all waiting). The waiting page opens by itself once accepted.
- **One device at a time**: a new login signs the older device out within seconds of its next action (or two minutes).
- **Tamil portal → K-level data**: average score and completion per K level, where the students are, score bands, units × K levels, a student table (all levels, or one level item by item), CSV downloads. Quiz score: first or best attempt; writing tasks count once reviewed (score × 10).

## v29 (8 Dec 2026): time limits, students' level hidden
`database/schema_v29.sql` is already applied on the live database (safe to run again).
- **Time limit for every test**: *My library* editor → Settings → **Time limit in minutes** (quizzes and reading tests); *Level test (CEFR)* → the test's title box → **Time limit in minutes**. Empty = no limit.
  Students see a countdown (orange in the last minute, red in the last 10 seconds). At 0:00 the test submits itself with the answers given; unanswered questions count as wrong. The clock starts when the attempt starts on the server, so closing or reloading the page does not reset it. Answers after the time are refused.
- **One attempt**: pre-tests, post-tests, assessments, unit tests and level tests allow one attempt only; reopening continues the same attempt and the same clock.
- **Students' CEFR level** is now hidden. Switch it on or off under *Tamil portal → K-level locks → Settings → Show students their English level* (or in Level test (CEFR) → Settings).

## v30 (8 Dec 2026): accessibility, show password, refresh, notification fix
`database/schema_v30.sql` is already applied (safe to run again).
- **Notifications on laptops**: the side menu clipped the panel, so the bell seemed dead. The panel now opens on top of the page; Esc closes it.
- **Show password**: an eye button in every password box.
- **Refresh** button at the top of every Tamil portal page (students and staff): loads the latest data, and the newest version of the site if one was published. Shortcut Alt + R.
- **Accessibility** (button on every Tamil portal page, a hidden "Skip to main content" link, Alt + A anywhere):
  read questions aloud (English voice of the phone/computer, slow/normal/fast), read the whole page aloud (Alt + P),
  larger text, high contrast, less movement, strong focus outlines, keyboard answering in tests (1–4 / A–D, N, P, R repeat, T passage, Q time left),
  spoken announcements for page changes, right/wrong feedback, and 5 min / 1 min / 10 s left, and **Speak to type** microphone buttons under writing boxes (Chrome/Edge/Android).
- **Support and extra time**: students tick "I am visually impaired…" at registration or send a request from Accessibility; the researcher sees them in Tamil portal → Students → Accessibility support and gives +25 %, +50 % or double time. The server applies it to every timed test.
