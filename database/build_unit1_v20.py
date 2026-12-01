"""Builds database/content_unit1_v20.sql and adds the K6 section to content/unit1/book.json.
Run AFTER content/build_book.py:  python3 database/build_unit1_v20.py
Adds: the text book link, 25 words (pronunciation, part of speech, how to use),
      2 word quizzes (meanings, use in context), 6 K6 Creating tasks in document formats."""
import json, os, random, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
U = "Unit I: Professional Communication"
BOOK = os.path.join(ROOT, "content", "unit1", "book.json")
random.seed(20)

# word: (IPA, part of speech, how to use it)  -- meaning and example come from the unit text
EXTRA = {
 "Professional communication": ("/prəˈfeʃənl kəˌmjuːnɪˈkeɪʃn/", "noun phrase", "Uncountable: say 'professional communication', not 'a professional communication'. Often with: good, clear, effective professional communication."),
 "Notice": ("/ˈnəʊtɪs/", "noun", "We issue, display or put up a notice on the notice board. A notice is written for many readers, in the third person."),
 "Memo (Memorandum)": ("/ˈmeməʊ/ · /ˌmeməˈrændəm/", "noun", "We send or circulate a memo to staff within the same organisation. Plural: memos (or memoranda)."),
 "Email": ("/ˈiːmeɪl/", "noun, verb", "Send something by email (no 'the'). As a verb: 'Please email me the report.'"),
 "Subject line": ("/ˈsʌbdʒɪkt laɪn/", "noun", "Keep the subject line short and specific: 'Request for a mock interview session', not just 'Request'."),
 "Salutation": ("/ˌsæljuˈteɪʃn/", "noun", "Formal salutations: 'Dear Sir/Madam,' 'Dear Dr Kumar,'. Put a comma after the salutation."),
 "Recipient": ("/rɪˈsɪpiənt/", "noun", "The recipient of an email or letter is the person who receives it. Check the recipient's name and address before sending."),
 "Courtesy": ("/ˈkɜːtəsi/", "noun", "Show courtesy; a courtesy call or visit. Courteous (adjective) language uses 'please', 'kindly' and 'thank you'."),
 "Resume": ("/ˈrezjumeɪ/", "noun", "Prepare, update or submit your resume. Also written résumé; in Britain often called a CV."),
 "Cover letter": ("/ˈkʌvə ˌletə/", "noun", "A cover letter goes with a resume: attach or enclose a cover letter with your application."),
 "Interview etiquette": ("/ˈɪntəvjuː ˈetɪket/", "noun phrase", "Etiquette is uncountable: 'good interview etiquette' (not 'etiquettes'). It covers punctuality, greeting, posture and listening."),
 "Professional attire": ("/prəˈfeʃənl əˈtaɪə/", "noun phrase", "Uncountable: 'wear professional attire' (not 'a professional attire')."),
 "Body language": ("/ˈbɒdi ˌlæŋɡwɪdʒ/", "noun", "Uncountable: positive, open or confident body language; 'His body language showed interest.'"),
 "Active listening": ("/ˈæktɪv ˈlɪsnɪŋ/", "noun phrase", "Practise active listening: look at the speaker, nod, and ask questions to check that you understood."),
 "Interpersonal skills": ("/ˌɪntəˈpɜːsənl skɪlz/", "noun phrase", "Usually plural: 'strong interpersonal skills'. A common phrase in resumes and job advertisements."),
 "Feedback": ("/ˈfiːdbæk/", "noun", "Uncountable: give, receive or ask for feedback; constructive feedback. Never 'feedbacks'; say 'a piece of feedback'."),
 "Report": ("/rɪˈpɔːt/", "noun, verb", "Prepare, write or submit a report on an event. A report uses headings and the past tense for what happened."),
 "Recommendation": ("/ˌrekəmenˈdeɪʃn/", "noun", "Make a recommendation to do something; the report's recommendations come at the end. Verb: recommend that ..."),
 "Conclusion": ("/kənˈkluːʒn/", "noun", "In conclusion, ... ; come to or reach a conclusion. The conclusion sums up; it does not add new facts."),
 "Proofreading": ("/ˈpruːfriːdɪŋ/", "noun", "Proofread (verb) a letter before sending it. Proofreading checks spelling, grammar, names, dates and numbers."),
 "Draft": ("/drɑːft/", "noun, verb", "Prepare a draft; draft (verb) a notice. 'First draft' and 'final draft'. Not the same as 'draught'."),
 "Circulate": ("/ˈsɜːkjəleɪt/", "verb", "Circulate a notice or memo to all departments or among the staff."),
 "Delegate": ("/ˈdelɪɡeɪt/ (verb) · /ˈdelɪɡət/ (noun)", "verb, noun", "Delegate a task to someone. As a noun, a delegate is a person sent to represent others at a meeting."),
 "Agenda": ("/əˈdʒendə/", "noun", "Items on the agenda; set or prepare the agenda for a meeting. Plural: agendas."),
 "Minutes": ("/ˈmɪnɪts/", "plural noun", "Always plural in this sense: take, record or prepare the minutes of a meeting."),
}

book = json.load(open(BOOK, encoding="utf-8"))
words = [b for b in book["blocks"] if b["t"] == "vocab"]
assert len(words) == 25, len(words)
VOC = [dict(word=w["w"], meaning=w["m"], example=w["e"], ipa=EXTRA[w["w"]][0], pos=EXTRA[w["w"]][1], usage=EXTRA[w["w"]][2], sort=i + 1) for i, w in enumerate(words)]

# ---------------------------------------------------------------- word quizzes
def mcq(q, opts, ans, why):
    return {"type": "mcq", "q": q, "options": opts}, {"answer": opts.index(ans), "explanation": why}

def head(w): return re.sub(r"\s*\(.*\)", "", w)

Q1 = []
for v in VOC:
    wrong = random.sample([x["meaning"] for x in VOC if x is not v], 3)
    opts = [v["meaning"]] + wrong; random.shuffle(opts)
    Q1.append(mcq(f"What does '{head(v['word'])}' mean?", opts, v["meaning"], f"{head(v['word'])}: {v['meaning']}."))

def blank(v):
    alts = sorted({head(v["word"]), "memorandum" if v["word"].startswith("Memo") else head(v["word"])}, key=len, reverse=True)
    for a in alts:
        m = re.search(r"\b" + re.escape(a) + r"\w*", v["example"], re.I)
        if m:
            return v["example"][:m.start()] + "_____" + v["example"][m.end():], m.group(0)
    raise SystemExit("no blank for " + v["word"])

# distractors come from a different group, so only one answer can fit the sentence
GROUP = {"docs": ["Notice", "Memo (Memorandum)", "Email", "Resume", "Cover letter", "Report", "Draft", "Agenda", "Minutes"],
         "verbs": ["Circulate", "Delegate"],
         "parts": ["Subject line", "Salutation", "Recipient", "Recommendation", "Conclusion", "Feedback"],
         "skills": ["Professional communication", "Courtesy", "Interview etiquette", "Professional attire", "Body language", "Active listening", "Interpersonal skills", "Proofreading"]}
GOF = {w: g for g, L in GROUP.items() for w in L}
assert set(GOF) == {v["word"] for v in VOC}
WRONG = {"Conclusion": ["salutation", "recipient", "subject line"], "Recommendation": ["salutation", "recipient", "courtesy"],
         "Feedback": ["salutation", "subject line", "agenda"], "Professional communication": ["salutation", "minutes", "recipient"],
         "Active listening": ["professional attire", "salutation", "minutes"], "Body language": ["minutes", "agenda", "proofreading"],
         "Proofreading": ["body language", "salutation", "agenda"], "Courtesy": ["proofreading", "minutes", "draft"],
         "Circulate": ["salutation", "resume", "courtesy"], "Delegate": ["salutation", "agenda", "courtesy"]}
Q2 = []
for v in VOC:
    s, hit = blank(v)
    wrong = WRONG.get(v["word"]) or random.sample([head(x["word"]).lower() for x in VOC if GOF[x["word"]] != GOF[v["word"]]], 3)
    right = head(v["word"]).lower()
    opts = [right] + wrong; random.shuffle(opts)
    Q2.append(mcq(f"Choose the word that fits: {s}", opts, right, f"'{hit}' fits: {v['example']}"))

ACTS = [
 dict(title="Words 1: What does it mean?", intro="25 words from the unit. Choose the right meaning. Tap a word in the book or the word bank if you need help.", qs=Q1, sort=130),
 dict(title="Words 2: Use it in a sentence", intro="Choose the word that completes each workplace sentence.", qs=Q2, sort=140),
]

# ---------------------------------------------------------------- K6 Creating: write in the format
def guide(steps, look):
    return [{"h": "How to do it", "items": steps}, {"h": "What your teacher looks for", "items": look}]

K6 = [
 dict(title="K6 Create 1: Write a notice", fmt="notice", minutes=20,
  intro="Your college is holding a one-day workshop on professional email writing for final-year students.",
  prompt="As the Secretary of the English Association, write a notice for the workshop. Choose the date, time, venue and resource person, and say how students can register.",
  look=["Name of the institution, the word NOTICE, date and a clear heading", "What, when, where, who and how to register are all given", "Short, formal and in the third person", "Issuing authority's name and designation at the end"]),
 dict(title="K6 Create 2: Write a memo", fmt="memo", minutes=20,
  intro="The HR Manager wants each department to nominate two staff members for the staff development programme.",
  prompt="As the HR Manager, write a memo to all Heads of Department asking for two names, what details to send, and the deadline.",
  look=["MEMORANDUM heading with To, From, Date and Subject", "The task, the details required and the deadline are clear", "Direct, polite and brief; no salutation or long closing", "Initials of the sender"]),
 dict(title="K6 Create 3: Write a professional email", fmt="email", minutes=20,
  intro="Your class wants practice before the campus placement drive.",
  prompt="As the class representative, write an email to your Head of Department requesting a mock interview session. Suggest two possible dates and say how many students will take part.",
  look=["A short, specific subject line", "Formal salutation and courteous language", "Purpose first, then details, then a clear request", "Proper closing with name and class"]),
 dict(title="K6 Create 4: Write a cover letter", fmt="letter", minutes=25,
  intro="A company in Tiruchirappalli has advertised for an Office Coordinator.",
  prompt="Write a cover letter applying for the post of Office Coordinator. Mention where you saw the advertisement, two strengths that suit the job, and that your resume is enclosed.",
  look=["Sender's address, date, recipient's address and subject line", "Opening paragraph names the post and the source of the advertisement", "Body links your skills and experience to the job", "Courteous close, signature and 'Encl.: Resume'"]),
 dict(title="K6 Create 5: Prepare your resume", fmt="resume", minutes=30,
  intro="The post of Administrative Assistant asks for good communication, computer and organising skills.",
  prompt="Prepare your own resume for the post of Administrative Assistant. Write each item on its own line, most recent first.",
  look=["Name and contact details at the top", "A clear career objective that suits the job", "Education, skills, experience and achievements under headings", "Short, factual points with no spelling mistakes"]),
 dict(title="K6 Create 6: Write a report", fmt="report", minutes=30,
  intro="Your department held a workshop on professional communication last week.",
  prompt="As the Student Secretary, write a report on the workshop for the college newsletter: what happened, what participants said, and your recommendations.",
  look=["Title, name of the writer and date", "Introduction with purpose, date, venue and resource person", "Activities and findings in the past tense, in a logical order", "Conclusion and practical recommendations"]),
]
TASKS = [dict(title=k["title"], level="K6", intro=k["intro"], kind="format", mode="Individual", minutes=k["minutes"], sort=260 + i,
              guide=guide(["Read the situation and the task.", "Fill in each part of the format.", "Watch your document take shape as you type (below the form on a phone).", "Proofread, then save a draft or submit."], k["look"]),
              questions=[{"format": k["fmt"], "prompt": k["prompt"]}]) for i, k in enumerate(K6)]

# ---------------------------------------------------------------- K6 section in the book (after K5)
book["blocks"] = [b for b in book["blocks"] if not b.get("k6")]
k6 = [
 {"t": "h3", "x": "K6 Creating", "k6": 1},
 {"t": "p", "h": "Create your own workplace documents in the correct format. In the portal, open <b>Tasks → K6 Creating</b>: you fill in each part, and the page shows how your document looks as you type.", "k6": 1},
 {"t": "ol", "items": [k["prompt"] for k in K6], "k6": 1},
 {"t": "h3", "x": "The formats at a glance", "k6": 1},
 {"t": "table", "head": ["Document", "Parts, in order"], "rows": [
   ["Notice", "Institution · NOTICE · date · heading · body (what, when, where, who) · name and designation"],
   ["Memo", "Institution · MEMORANDUM · To · From · Date · Subject · message · initials"],
   ["Email", "To · Cc · Subject · salutation · message · closing · name and designation"]], "k6": 1},
 {"t": "table", "head": ["Document", "Parts, in order"], "rows": [
   ["Letter", "Your address · date · recipient's address · subject · salutation · body · close · name · Encl."],
   ["Resume", "Name and contacts · objective · education · skills · experience · projects · achievements · languages"],
   ["Report", "Title · prepared by · date · introduction · activities · findings · conclusion · recommendations"]], "k6": 1},
]
at = next(i for i, b in enumerate(book["blocks"]) if b["t"] == "h2" and b["x"].startswith("Practical Activity"))
book["blocks"][at:at] = k6
json.dump(book, open(BOOK, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

# ---------------------------------------------------------------- SQL
def lit(v):
    if v is None: return "null"
    if isinstance(v, (dict, list)): return "'" + json.dumps(v, ensure_ascii=False).replace("'", "''") + "'::jsonb"
    if isinstance(v, int): return str(v)
    return "'" + str(v).replace("'", "''") + "'"

out = [f"""-- LIVE LANGUAGE COACH - Tamil portal content, part 2: {U}
-- Run AFTER schema_v20.sql and content_unit1.sql. Safe to run more than once.
-- Adds: the text book (pages that turn), 25 words, 2 word quizzes, 6 K6 Creating tasks.
-- Words keep any recording or edits already made by staff (only empty fields are filled).
do $$ declare me uuid; a uuid; begin
  select id into me from public.profiles where role='researcher' order by created_at limit 1;
  update public.tamil_media set book_url='content/unit1/book.json',
    intro='The full unit: model text, vocabulary, exercises K1 to K6, practical activities and reflection. Tap an underlined word to hear it.'
    where unit={lit(U)} and section='flipbook' and url='content/unit1-professional-communication.pdf';
"""]
for v in VOC:
    out.append(f"""  insert into public.tamil_vocab(unit,word,ipa,pos,meaning,example,usage,sort,created_by) values({lit(U)},{lit(v['word'])},{lit(v['ipa'])},{lit(v['pos'])},{lit(v['meaning'])},{lit(v['example'])},{lit(v['usage'])},{v['sort']},me)
    on conflict(unit,word) do update set ipa=coalesce(tamil_vocab.ipa,excluded.ipa),pos=coalesce(tamil_vocab.pos,excluded.pos),meaning=coalesce(tamil_vocab.meaning,excluded.meaning),
      example=coalesce(tamil_vocab.example,excluded.example),usage=coalesce(tamil_vocab.usage,excluded.usage);""")
for x in ACTS:
    qs = [q for q, _ in x["qs"]]; ks = [k for _, k in x["qs"]]
    out.append(f"""  if not exists(select 1 from public.activities where unit={lit(U)} and title={lit(x['title'])}) then
    insert into public.activities(kind,purpose,title,skill,intro,questions,status,sort,created_by,unit,level)
      values('quiz','tamil_quiz',{lit(x['title'])},'Vocabulary',{lit(x['intro'])},{lit(qs)},'published',{x['sort']},me,{lit(U)},'Vocabulary') returning id into a;
    insert into public.activity_keys(activity_id,keys) values(a,{lit(ks)});
  end if;""")
for t in TASKS:
    out.append(f"""  if not exists(select 1 from public.tamil_tasks where unit={lit(U)} and title={lit(t['title'])}) then
    insert into public.tamil_tasks(unit,level,title,intro,kind,mode,minutes,guide,questions,sort,status,created_by)
      values({lit(U)},{lit(t['level'])},{lit(t['title'])},{lit(t['intro'])},{lit(t['kind'])},{lit(t['mode'])},{t['minutes']},{lit(t['guide'])},{lit(t['questions'])},{t['sort']},'published',me);
  end if;""")
out.append("end $$;\n")
open(os.path.join(ROOT, "database", "content_unit1_v20.sql"), "w", encoding="utf-8").write("\n".join(out))
print(len(VOC), "words,", len(ACTS), "quizzes,", len(TASKS), "K6 tasks; book now", len(book["blocks"]), "blocks")
