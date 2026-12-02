"""CEFR level test for the Tamil Unit I pilot: two matched forms (A = pre-test, B = post-test).
Writes database/content_cefr.sql and database/cefr_items.csv (for content-validity review).
Run:  python3 database/build_cefr.py

Each form: 52 questions, original items written for this study, general English only.
  per level    A1 A2 B1 B2 = 10 (grammar 3, vocabulary 3, reading 2, listening 2)
               C1 C2       =  6 (grammar 2, vocabulary 2, reading 1, listening 1)
Each question in Form A has a partner in Form B: same level, same skill, same point tested.
The first option written is the correct one; options are shuffled with a fixed seed."""
import csv, json, os, random

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G, V, R, L = "grammar", "vocabulary", "reading", "listening"

# ------------------------------------------------------------------ shared texts
A = {
 "r_a1": "Hi, I am Kavya. I live in Madurai with my parents and my brother. My brother is twelve. I go to college by bus. I like music, and I play the veena on Saturdays.",
 "l_a1": "Good morning, class. Today we have English at ten o'clock in Room 4. Please bring your notebook and a pencil.",
 "r_a2": "COLLEGE LIBRARY. Open Monday to Friday, 8 a.m. to 6 p.m. Saturday: 9 a.m. to 1 p.m. Closed on Sundays. Students can borrow three books for two weeks. Please keep your phone on silent.",
 "l_a2": "Hello, this is Ravi. I'm sorry, I can't come to the meeting at three today because my bus is late. Can we meet tomorrow morning at eleven instead? Please call me back.",
 "r_b1": "Many students now study with apps on their phones. The apps are cheap, and students can use them anywhere. However, teachers say that some students spend more time on games and social media than on their lessons. Teachers suggest that students switch off notifications and set a fixed study time each day.",
 "l_b1": "Good afternoon. Because of repair work, the computer lab will be closed from Monday to Wednesday next week. Students who need to submit online assignments can use the computers in the main library, which will stay open until eight p.m. on those days.",
 "r_b2": "Remote work was once seen as a privilege for a few. Today, many companies offer it as a normal option. Supporters argue that it saves travel time and allows people to balance work and family. Critics, however, point out that employees may feel isolated and that teamwork can suffer when colleagues rarely meet. Some firms have therefore chosen a 'hybrid' model, in which staff work from home on certain days and come to the office on others.",
 "l_b2": "In today's seminar, I'd like to focus on one common mistake in job interviews. Many candidates memorise long answers and repeat them word for word. The problem is that they then sound unnatural and fail to listen to the actual question. A better approach is to prepare key points and examples, and then speak naturally.",
 "r_c1": "While digital libraries have made information more accessible than ever, they have also created a paradox: readers today have access to vast amounts of text, yet often struggle to read deeply. Researchers attribute this partly to the habit of skimming, which, though efficient for locating facts, may weaken the sustained attention that complex arguments require.",
 "l_c1": "Although the survey suggests that most students are satisfied with the new timetable, we should be cautious about drawing firm conclusions. Only a third of students responded, and those who did were largely from the morning batch, whose classes were least affected by the change.",
 "r_c2": "The author's tone throughout the essay is ostensibly neutral, yet her careful selection of examples, each one depicting the policy's failures, betrays a scepticism she never states outright.",
 "l_c2": "I wouldn't go so far as to say the plan is unworkable, but I'd be lying if I said I had no reservations about the timeline.",
}
B = {
 "r_a1": "My name is Arun. I am nineteen, and I live in Tiruchirappalli. I have one sister. She is a nurse. Every evening I play football with my friends. On Sundays I help my mother in the kitchen.",
 "l_a1": "Hello, everyone. The college bus leaves at eight o'clock tomorrow morning from the main gate. Please bring your ID card and some water.",
 "r_a2": "CANTEEN TIMINGS. Breakfast: 7.30 a.m. to 9 a.m. Lunch: 12.30 p.m. to 2 p.m. Snacks: 4 p.m. to 5.30 p.m. The canteen is closed on the second Saturday of every month. Please pay at the counter before you order.",
 "l_a2": "Hi Meena, it's Priya. I'm calling about our project. I can't meet you at the library at four because I have a dentist appointment. Can we meet on Friday at two o'clock instead? Send me a message, okay?",
 "r_b1": "Many colleges now ask students to do an internship before they graduate. An internship gives students real work experience and helps them understand what employers expect. However, some students find it hard to balance an internship with their studies. Career advisers recommend choosing an internship during the holidays and keeping a weekly plan.",
 "l_b1": "Attention, please. Because of the heavy rain, today's sports day has been moved to next Friday. Students who registered for events do not need to register again. Your names will remain on the list.",
 "r_b2": "Online shopping has changed the way people buy goods. Customers can compare prices quickly and have products delivered to their homes. Yet small shopkeepers often struggle to compete with large online companies, which can offer heavy discounts. Some local shops have responded by creating their own websites and offering same-day delivery to nearby customers.",
 "l_b2": "Today I want to talk about a common problem in group projects. Often one or two members end up doing most of the work, while the others contribute very little. To avoid this, groups should divide the tasks clearly at the start and agree on a deadline for each person.",
 "r_c1": "Although social media allows people to stay in constant contact, many users report feeling lonelier than before. Psychologists suggest that this is because online interactions, though frequent, are often shallow, and may replace rather than supplement the face-to-face conversations that build close relationships.",
 "l_c1": "The pilot programme appears to have improved attendance, but it would be premature to give it all the credit. The same term also saw a new bus route to the campus, which may well have contributed to the improvement.",
 "r_c2": "On the surface, the review praises the novel's ambition; read closely, however, its repeated references to the book's 'considerable length' and 'many characters' amount to a polite but unmistakable complaint.",
 "l_c2": "It's not that I'm against the merger as such; it's just that I'd want to see far more detail on how the staff would be affected before I could put my name to it.",
}

# (level, skill, point tested, Form A (question, [correct, distractors...], text key), Form B (...))
ITEMS = [
 # ---------------- A1
 ("A1", G, "be: is/are/am", ("My sister ___ a teacher.", ["is", "are", "am", "be"]), ("We ___ students at St. Joseph's College.", ["are", "is", "am", "be"])),
 ("A1", G, "questions: be / do", ("___ there a bank near your house?", ["Is", "Are", "Do", "Does"]), ("___ your father work in a bank?", ["Does", "Do", "Is", "Are"])),
 ("A1", G, "present simple", ("They ___ cricket every Sunday.", ["play", "plays", "playing", "is play"]), ("She ___ to college every day.", ["walks", "walk", "walking", "is walk"])),
 ("A1", V, "everyday objects", ("You use a ___ to write on paper.", ["pen", "plate", "chair", "shoe"]), ("You drink water from a ___.", ["glass", "spoon", "pencil", "bed"])),
 ("A1", V, "basic opposites", ("The opposite of 'big' is ___.", ["small", "tall", "long", "old"]), ("The opposite of 'hot' is ___.", ["cold", "warm", "wet", "soft"])),
 ("A1", V, "time words", ("Monday, Tuesday and Wednesday are ___ of the week.", ["days", "months", "years", "hours"]), ("January, February and March are ___ of the year.", ["months", "days", "weeks", "hours"])),
 ("A1", R, "specific detail", ("How does Kavya go to college?", ["By bus", "By train", "On foot", "By bike"], "r_a1"), ("What is Arun's sister's job?", ["She is a nurse.", "She is a teacher.", "She is a student.", "She is a cook."], "r_a1")),
 ("A1", R, "specific detail (time)", ("When does Kavya play the veena?", ["On Saturdays", "Every day", "On Mondays", "In the morning"], "r_a1"), ("What does Arun do every evening?", ["He plays football.", "He cooks.", "He reads.", "He watches TV."], "r_a1")),
 ("A1", L, "time in an announcement", ("What time is the English class?", ["At ten o'clock", "At four o'clock", "At two o'clock", "At nine o'clock"], "l_a1"), ("When does the bus leave?", ["At eight o'clock", "At nine o'clock", "At six o'clock", "At ten o'clock"], "l_a1")),
 ("A1", L, "what to bring", ("What should the students bring?", ["A notebook and a pencil", "A book and a pen", "A bag and a ruler", "A laptop"], "l_a1"), ("What should the students bring?", ["Their ID card and some water", "A pen and paper", "Lunch and a cap", "Money and a phone"], "l_a1")),
 # ---------------- A2
 ("A2", G, "past simple (irregular)", ("Yesterday I ___ to the market with my mother.", ["went", "go", "goes", "have go"]), ("Last week we ___ a film at the new cinema.", ["saw", "see", "sees", "have see"])),
 ("A2", G, "comparative adjectives", ("This bag is ___ than that one.", ["heavier", "heavy", "more heavy", "heaviest"]), ("My room is ___ than my brother's room.", ["bigger", "big", "more big", "biggest"])),
 ("A2", G, "present continuous", ("Look! The children ___ in the rain.", ["are playing", "plays", "play", "played"]), ("Be quiet! The baby ___.", ["is sleeping", "sleeps", "sleep", "slept"])),
 ("A2", V, "jobs", ("A person who treats sick animals is a ___.", ["vet", "chef", "pilot", "lawyer"]), ("A person who flies a plane is a ___.", ["pilot", "driver", "farmer", "tailor"])),
 ("A2", V, "weather", ("It's ___ today. Take your raincoat.", ["rainy", "sunny", "dry", "bright"]), ("It's very ___ today. Drink plenty of water.", ["hot", "cold", "wet", "foggy"])),
 ("A2", V, "common phrasal verbs (look)", ("I can't find my keys. Can you help me ___ them?", ["look for", "look at", "look after", "look like"]), ("Can you ___ my bag while I buy the tickets?", ["look after", "look for", "look up", "look into"])),
 ("A2", R, "reading a notice (times)", ("When can students visit the library on Saturday?", ["9 a.m. to 1 p.m.", "8 a.m. to 6 p.m.", "All day", "It is closed."], "r_a2"), ("When is lunch served?", ["12.30 p.m. to 2 p.m.", "7.30 a.m. to 9 a.m.", "4 p.m. to 5.30 p.m.", "All day"], "r_a2")),
 ("A2", R, "reading a notice (rules)", ("How many books can a student borrow?", ["Three", "Two", "Four", "One"], "r_a2"), ("What must students do before they order?", ["Pay at the counter", "Show their ID card", "Book a table", "Wash their plates"], "r_a2")),
 ("A2", L, "phone message: reason", ("Why can't Ravi come to the meeting?", ["His bus is late.", "He is ill.", "He has an exam.", "He forgot."], "l_a2"), ("Why can't Priya meet at four?", ["She has a dentist appointment.", "Her bus is late.", "She is at the library.", "She has a class."], "l_a2")),
 ("A2", L, "phone message: new arrangement", ("When does Ravi want to meet?", ["Tomorrow at eleven", "Today at three", "Today at eleven", "Tomorrow at three"], "l_a2"), ("When does Priya want to meet?", ["On Friday at two", "Today at four", "On Friday at four", "Today at two"], "l_a2")),
 # ---------------- B1
 ("B1", G, "present perfect with since", ("I ___ in Chennai since 2020.", ["have lived", "lived", "am living", "live"]), ("We ___ each other since we were children.", ["have known", "knew", "are knowing", "know"])),
 ("B1", G, "first conditional", ("If it rains tomorrow, we ___ the match.", ["will cancel", "would cancel", "cancelled", "had cancelled"]), ("If the bus is late, I ___ a taxi.", ["will take", "would take", "took", "had taken"])),
 ("B1", G, "past simple passive", ("The new library ___ by the Principal last week.", ["was opened", "opened", "is opening", "has opened"]), ("The results ___ on the website yesterday.", ["were published", "published", "are publishing", "have published"])),
 ("B1", V, "lend / borrow", ("Could you ___ me your notes? I'll return them tomorrow.", ["lend", "borrow", "keep", "take"]), ("Can I ___ your pen for a minute?", ["borrow", "lend", "give", "keep"])),
 ("B1", V, "feelings adjectives", ("She was very ___ when she heard she had passed the exam.", ["relieved", "bored", "ashamed", "jealous"]), ("He felt ___ after working for twelve hours without a break.", ["exhausted", "excited", "confident", "curious"])),
 ("B1", V, "phrasal verbs (meaning)", ("We had to ___ the trip because of the heavy rain.", ["put off", "put on", "put up", "put out"]), ("Our car ___ on the way to the airport, so we missed the flight.", ["broke down", "broke up", "broke in", "broke out"])),
 ("B1", R, "main advantage stated", ("What is one advantage of study apps mentioned in the text?", ["They can be used anywhere.", "They have no games.", "They replace teachers.", "They set exams."], "r_b1"), ("What is one benefit of an internship mentioned in the text?", ["It gives real work experience.", "It is always paid.", "It replaces exams.", "It is very short."], "r_b1")),
 ("B1", R, "advice given", ("What do teachers suggest?", ["Setting a fixed study time each day", "Deleting all apps", "Studying only at college", "Buying a new phone"], "r_b1"), ("What do career advisers recommend?", ["Choosing an internship during the holidays", "Avoiding internships", "Leaving college early", "Working at night"], "r_b1")),
 ("B1", L, "announcement: reason", ("Why will the computer lab be closed?", ["Because of repair work", "Because of an exam", "Because of a holiday", "Because of cleaning"], "l_b1"), ("Why has sports day been moved?", ["Because of heavy rain", "Because of exams", "Because the ground is being repaired", "Because of a holiday"], "l_b1")),
 ("B1", L, "announcement: what to do", ("What can students do instead?", ["Use the computers in the main library", "Submit their assignments late", "Use the lab on Wednesday", "Email the teacher"], "l_b1"), ("What must students who registered do?", ["Nothing; their names stay on the list", "Register again", "Pay a fee", "Meet the coach"], "l_b1")),
 # ---------------- B2
 ("B2", G, "third conditional", ("If I had known about the test, I ___ harder.", ["would have studied", "would study", "had studied", "will study"]), ("If she had left earlier, she ___ the train.", ["would have caught", "would catch", "had caught", "will catch"])),
 ("B2", G, "modal passive", ("The report must ___ by Friday.", ["be submitted", "submit", "submitted", "have submit"]), ("All mobile phones should ___ off during the exam.", ["be switched", "switch", "switched", "have switch"])),
 ("B2", G, "wish + past", ("I wish I ___ more time to finish this project.", ["had", "have", "will have", "am having"]), ("I wish my house ___ closer to the college.", ["were", "is", "will be", "has been"])),
 ("B2", V, "academic verbs", ("The manager asked us to ___ the problem carefully before making a decision.", ["assess", "assist", "access", "assume"]), ("Before signing the contract, you should ___ all the terms carefully.", ["review", "revive", "reveal", "revolve"])),
 ("B2", V, "collocation: deadline / target", ("Despite the difficulties, the team managed to ___ the deadline.", ["meet", "fill", "win", "gain"]), ("The company failed to ___ its sales target this year.", ["achieve", "perform", "succeed", "win"])),
 ("B2", V, "compound adjectives (character)", ("Her presentation was so ___ that everyone understood the topic easily.", ["well-organised", "short-tempered", "absent-minded", "far-fetched"]), ("He is very ___; he always plans everything in detail.", ["methodical", "hot-headed", "easy-going", "careless"])),
 ("B2", R, "a viewpoint in an argument", ("According to critics, what is a problem with remote work?", ["Employees may feel isolated.", "It costs too much.", "It wastes travel time.", "Families dislike it."], "r_b2"), ("What problem do small shopkeepers face?", ["Competing with large online discounts", "Finding customers who can read", "Delivering goods abroad", "Paying high taxes"], "r_b2")),
 ("B2", R, "meaning from context", ("What does 'hybrid' model mean in the text?", ["Working partly at home and partly at the office", "Working only at home", "Working for two companies", "Working at night"], "r_b2"), ("What does 'heavy discounts' mean in the text?", ["Large price reductions", "Expensive products", "Big, heavy parcels", "Slow deliveries"], "r_b2")),
 ("B2", L, "talk: problem described", ("What mistake does the speaker describe?", ["Memorising and repeating long answers", "Arriving late", "Wearing informal clothes", "Asking too many questions"], "l_b2"), ("What problem does the speaker describe?", ["A few members do most of the work.", "Groups are too large.", "Projects are too short.", "Teachers give low marks."], "l_b2")),
 ("B2", L, "talk: recommendation", ("What does the speaker recommend?", ["Preparing key points and examples", "Memorising more answers", "Speaking very fast", "Avoiding examples"], "l_b2"), ("What does the speaker suggest?", ["Dividing tasks clearly and agreeing deadlines", "Working alone", "Letting one leader do everything", "Meeting only once"], "l_b2")),
 # ---------------- C1
 ("C1", G, "negative inversion", ("Never ___ such a well-organised event.", ["have I attended", "I have attended", "I attended", "did I attended"]), ("Rarely ___ such a clear explanation of the topic.", ["have I heard", "I have heard", "I heard", "did I heard"])),
 ("C1", G, "cleft sentence (what)", ("___ I need is a few more days to finish the report.", ["What", "That", "Which", "It"]), ("___ surprised me most was how calm she remained.", ["What", "That", "Which", "It"])),
 ("C1", V, "formal verbs", ("The committee decided to ___ the proposal until more data was available.", ["shelve", "shove", "shell", "shield"]), ("The government plans to ___ the old law and replace it with a new one.", ["repeal", "repel", "reveal", "repair"])),
 ("C1", V, "evaluative compound adjectives", ("His argument was ___; it ignored all the evidence against it.", ["one-sided", "two-faced", "open-minded", "well-founded"]), ("Her claim was ___; there was plenty of evidence to support it.", ["well-founded", "far-fetched", "short-lived", "ill-advised"])),
 ("C1", R, "inference: an abstract idea", ("What is the 'paradox' the writer mentions?", ["More access to text, but less deep reading", "Fewer books, but more readers", "Better libraries, but higher costs", "More facts, but fewer researchers"], "r_c1"), ("Why, according to psychologists, do some users feel lonelier?", ["Online contact often replaces deeper face-to-face conversation.", "They have fewer online friends.", "Social media is too expensive.", "They spend too little time online."], "r_c1")),
 ("C1", L, "speaker's reasoning", ("Why does the speaker urge caution?", ["The responses may not represent all students.", "The survey questions were unclear.", "The timetable has not started.", "Most students were unhappy."], "l_c1"), ("Why does the speaker say it is premature to give the programme all the credit?", ["Another change may also have improved attendance.", "Attendance actually fell.", "The programme has not started.", "Students disliked the programme."], "l_c1")),
 # ---------------- C2
 ("C2", G, "conditional inversion", ("___ it not for her timely advice, the project would have failed.", ["Were", "Had", "Was", "If"]), ("___ he known the truth, he would never have signed the agreement.", ["Had", "Were", "Did", "If"])),
 ("C2", G, "no sooner / hardly correlatives", ("No sooner had the meeting started ___ the power went off.", ["than", "when", "then", "as"]), ("Hardly had we sat down ___ the bell rang.", ["when", "than", "then", "as"])),
 ("C2", V, "nuanced vocabulary (stance)", ("The minister's reply was deliberately ___, leaving journalists unsure of his actual position.", ["equivocal", "eloquent", "emphatic", "explicit"]), ("The professor's comments were rather ___, so the students could not tell whether he approved of their work.", ["cryptic", "candid", "emphatic", "explicit"])),
 ("C2", V, "low-frequency collocation", ("After years of hard work, her efforts finally came to ___.", ["fruition", "fusion", "friction", "fraction"]), ("The scandal ___ the minister's reputation beyond repair.", ["tarnished", "polished", "varnished", "furnished"])),
 ("C2", R, "implied attitude", ("What does the text suggest about the author?", ["She is quietly critical of the policy.", "She openly supports the policy.", "She has no opinion.", "She openly attacks the policy."], "r_c2"), ("What does the text suggest about the review?", ["It politely criticises the novel.", "It strongly praises the novel.", "It openly attacks the novel.", "It says nothing about the novel."], "r_c2")),
 ("C2", L, "hedged stance", ("What is the speaker's attitude to the plan?", ["Doubts about the timeline, but does not reject the plan", "Thinks the plan is impossible", "Fully supports the plan", "Has not read the plan"], "l_c2"), ("What is the speaker's position on the merger?", ["Not opposed, but wants more detail before agreeing", "Strongly opposed", "Fully in favour", "Has already signed it"], "l_c2")),
]

def build(form, texts, idx):
    rnd = random.Random(f"cefr-{form}")
    qs, ks, rows = [], [], []
    for n, it in enumerate(ITEMS):
        level, skill, point, fa, fb = it
        f = (fa, fb)[idx]
        text, opts, key = f[0], list(f[1]), (f[2] if len(f) > 2 else None)
        right = opts[0]; rnd.shuffle(opts); ans = opts.index(right)
        q = {"type": "mcq", "q": text, "options": opts, "level": level, "skill": skill, "point": point}
        if key and key.startswith("r_"): q["passage"] = texts[key]
        if key and key.startswith("l_"): q["say"] = texts[key]
        qs.append(q); ks.append({"answer": ans, "explanation": f"{level} {skill}: {point}. Correct: {right}"})
        rows.append([form, n + 1, level, skill, point, text, texts.get(key, "") if key else "", *f[1], right])
    return qs, ks, rows

def lit(v): return "'" + json.dumps(v, ensure_ascii=False).replace("'", "''") + "'::jsonb"

out = ["""-- LIVE LANGUAGE COACH - CEFR level test (Tamil Unit I pilot)
-- Run AFTER schema_v21.sql. Safe to run more than once: anything that already exists is left as it is.
-- Creates:
--   * "Level pre-test" and "Level post-test": EMPTY, set as the pre-test and post-test, both closed. The researcher adds the questions.
--   * "Sample questions - Form A / Form B": 52 draft questions each, as drafts (students never see them). They can be copied
--     into a test with "Use the sample questions" (only the questions of the skill that test checks are copied).
do $$ declare me uuid; fa uuid; fb uuid; tp uuid; tq uuid; begin
  select id into me from public.profiles where role='researcher' order by created_at limit 1;"""]
allrows = []
for form, texts, idx, var in (("A", A, 0, "fa"), ("B", B, 1, "fb")):
    qs, ks, rows = build(form, texts, idx); allrows += rows
    title = f"Sample questions - Form {form}"
    out.append(f"""  select id into {var} from public.activities where purpose='tamil_cefr' and title='{title}';
  if {var} is null then
    insert into public.activities(kind,purpose,title,intro,questions,status,sort,created_by)
      values('quiz','tamil_cefr','{title}','Draft questions for review: grammar, vocabulary, reading and listening, A1 to C2.',{lit(qs)},'draft',{20 if form=='A' else 21},me) returning id into {var};
    insert into public.activity_keys(activity_id,keys) values({var},{lit(ks)});
  end if;""")
for var, title, sort in (("tp", "Level pre-test", 1), ("tq", "Level post-test", 2)):
    out.append(f"""  select id into {var} from public.activities where purpose='tamil_cefr' and title='{title}';
  if {var} is null then
    insert into public.activities(kind,purpose,title,intro,questions,status,sort,created_by)
      values('quiz','tamil_cefr','{title}','Choose the best answer for every question. The questions start easy and get harder.','[]'::jsonb,'published',{sort},me) returning id into {var};
    insert into public.activity_keys(activity_id,keys) values({var},'[]'::jsonb);
  end if;""")
out.append("""  update public.tamil_cefr_settings set pre_form=coalesce(pre_form,tp),post_form=coalesce(post_form,tq),updated_at=now() where id=1;
end $$;
""")
open(os.path.join(ROOT, "database", "content_cefr.sql"), "w", encoding="utf-8").write("\n".join(out))
with open(os.path.join(ROOT, "database", "cefr_items.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f); w.writerow(["form", "no", "level", "skill", "point tested", "question", "passage / listening script", "correct option (as written)", "distractor 1", "distractor 2", "distractor 3", "correct answer"])
    w.writerows(allrows)
from collections import Counter
print(Counter((i[0], i[1]) for i in ITEMS))
print(len(ITEMS), "items per form")
