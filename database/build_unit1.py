"""Builds database/content_unit1.sql from the Unit I: Professional Communication material.
Run:  python3 database/build_unit1.py   (writes database/content_unit1.sql)"""
import json, random

U = "Unit I: Professional Communication"
random.seed(11)

def q_mcq(q, options, answer, explanation):
    return {"type": "mcq", "q": q, "options": options}, {"answer": options.index(answer), "explanation": explanation}

def q_tf(q, true, explanation):
    return {"type": "tf", "q": q}, {"answer": 0 if true else 1, "explanation": explanation}

def q_match(q, pairs, explanation):
    order = list(range(len(pairs))); random.shuffle(order)
    right = [pairs[i][1] for i in order]
    return {"type": "match", "q": q, "left": [p[0] for p in pairs], "right": right}, {"answer": [order.index(i) for i in range(len(pairs))], "explanation": explanation}

def shuffled(correct, wrong):
    opts = [correct] + wrong; random.shuffle(opts); return opts

# ---------------------------------------------------------------- auto-marked activities
ACTS = []

# Vocabulary Activity 1: match
qs, ks = zip(*[q_match("Match the words with their meanings.",
    [("Deadline", "The final time for completing a task"), ("Recipient", "A person who receives a message"),
     ("Proofreading", "Checking writing for errors"), ("Confidentiality", "Keeping information private"),
     ("Delegate", "Assigning a task to another person")],
    "Answer key: 1. D, 2. C, 3. E, 4. A, 5. B.")])
ACTS.append(dict(title="Activity 1: Match the words with their meanings", purpose="tamil_quiz", skill="Vocabulary", level="Vocabulary", sort=110,
    intro="Vocabulary development: professional words", qs=list(qs), ks=list(ks)))

# Vocabulary Activity 2: fill in the blanks (word bank)
bank = ["concise", "applicant", "memo", "attachment", "punctuality", "findings", "feedback", "circulate", "agenda", "collaboration"]
blanks = [
 ("The HR manager sent a ______ to inform employees about the revised policy.", "memo", "A memo is a short official message circulated within an organisation."),
 ("The job ______ submitted a resume and a cover letter.", "applicant", "An applicant is a person who applies for a job."),
 ("Please include the report as an email ______.", "attachment", "A file sent with an email is an attachment: \"Please find attached...\""),
 ("Effective professional emails should be clear and ______.", "concise", "Concise means short and to the point."),
 ("______ is important when attending a job interview.", "punctuality", "Punctuality means arriving on time, which is part of interview etiquette."),
 ("The report presented the ______ of the investigation.", "findings", "Findings are the facts discovered: \"Based on the findings...\""),
 ("The manager provided constructive ______ on the employee's performance.", "feedback", "Feedback is information intended to evaluate or improve performance."),
 ("The secretary will ______ the notice to all staff members.", "circulate", "To circulate is to distribute information or documents among a group."),
 ("The meeting ______ lists the topics to be discussed.", "agenda", "An agenda is a list of topics to be discussed at a meeting."),
 ("Successful teamwork requires effective ______.", "collaboration", "Collaboration means working together."),
]
qs, ks = [], []
for text, ans, ex in blanks:
    wrong = random.sample([w for w in bank if w != ans], 3)
    q, k = q_mcq(text, shuffled(ans, wrong), ans, ex); qs.append(q); ks.append(k)
ACTS.append(dict(title="Activity 2: Fill in the blanks", purpose="tamil_quiz", skill="Vocabulary", level="Vocabulary", sort=120,
    intro="Choose the right word from the word bank", qs=qs, ks=ks))

# K1 Remembering
K1 = [
 ("Who are the two characters in the conversation?", "Mr. Rajan, the General Manager, and Ms. Priya, the Secretary",
  ["Mr. Rajan, the Secretary, and Ms. Priya, the General Manager", "Mr. Rajan, the HR Manager, and Ms. Priya, an applicant", "Mr. Rajan, an interviewer, and Ms. Priya, a candidate"],
  "Characters: Mr. Rajan, General Manager; Ms. Priya, Secretary."),
 ("What details should a formal notice contain?", "The organisation's name, the date, a heading, the purpose, the date and time, the venue and instructions",
  ["To, From, Date and Subject", "A salutation, a subject line and an attachment", "A title, an introduction, a main section and a conclusion"],
  "The secretary lists the organisation's name, the date, a suitable heading, the purpose, the date and time, the venue and any instructions, and the notice ends with the name and designation of the issuing authority."),
 ("What is a memorandum (memo)?", "A short official message circulated within an organisation",
  ["A public advertisement for a job", "The official written record of a meeting", "A letter that introduces a job applicant"],
  "A memo is commonly used for official communication within an organisation. The record of a meeting is the minutes."),
 ("Which four are elements of a professional email?", "A meaningful subject line, a salutation, a clear purpose and a polite closing",
  ["Slang, abbreviations, a subject line and emojis", "A heading, a venue, a time and an issuing authority", "An agenda, minutes, a deadline and a memo"],
  "Every professional email should have a meaningful subject line, an appropriate salutation, a clear purpose, a concise message, a polite closing, and the sender's name and designation."),
 ("What should an applicant include in a resume?", "Contact information, qualifications, skills, work experience, internships, projects and achievements",
  ["Only a photograph and the applicant's name", "Personal opinions about the company", "A complete copy of the cover letter"],
  "A resume presents contact information, educational qualifications, relevant skills, work experience, internships, projects and achievements."),
 ("What are the four main parts of a report mentioned by the secretary?", "A title, an introduction, a main section and a conclusion",
  ["To, From, Date and Subject", "A salutation, a body, a closing and a signature", "A heading, a date, a venue and an issuing authority"],
  "The report should have a suitable title, an introduction, a main section describing the activities, and a conclusion summarising the outcomes."),
 ("Which two channels does the secretary suggest for official matters?", "Meetings for discussions and written communication for instructions and records",
  ["Informal chat messages and personal phone calls", "Social media posts and notice boards only", "Rumours and casual conversations"],
  "Face-to-face conversations and meetings for discussions, telephone calls for urgent matters, and written communication for instructions, decisions and records."),
 ("What question does the manager ask about missing a deadline?", "\"What would you do if you could not meet a deadline?\"",
  ["\"Why do you want to work in our organisation?\"", "\"Tell us about yourself.\"", "\"What are your strengths?\""],
  "The manager asks, \"What would you do if you could not meet a deadline?\""),
]
qs, ks = [], []
for text, ans, wrong, ex in K1:
    q, k = q_mcq(text, shuffled(ans, wrong), ans, ex); qs.append(q); ks.append(k)
ACTS.append(dict(title="K1 Remembering", purpose="tamil_quiz", skill="Reading", level="K1", sort=210,
    intro="Recall facts from the conversation", qs=qs, ks=ks))

# K2 Understanding
K2 = [
 ("Why does the secretary say official matters should not depend on informal messages?", "Official matters need appropriate channels so that instructions, decisions and records are clear",
  ["Informal messages are always rude", "Employees never read informal messages", "Informal messages cost the company money"],
  "Informal communication is useful for everyday interactions, but official matters should go through appropriate channels, with written communication for instructions, decisions and records."),
 ("What is the difference between a notice and a memo?", "A notice announces information to everyone; a memo gives official instructions to people within the organisation",
  ["A notice is only for interviews; a memo is only for reports", "A notice is always sent by email; a memo is always spoken", "There is no difference between them"],
  "The notice informs all employees about the staff development programme; the memo instructs department heads to submit their reports."),
 ("Why should \"Send the file immediately\" be replaced?", "A courteous, specific request expresses the idea clearly and respectfully",
  ["Professional language must use complicated words", "Short sentences are not allowed at work", "The word 'file' is too informal"],
  "\"Could you please send the file by 3 p.m. today?\" Professional language does not mean using complicated words; it means expressing ideas clearly and respectfully."),
 ("What does tailoring a resume mean?", "Highlighting the genuine qualifications that match the requirements of the particular job",
  ["Writing \"I can do everything\"", "Using the same resume for every job", "Adding as many skills as possible, true or not"],
  "Applicants should emphasise the skills the job needs, if they genuinely possess them, and give specific evidence."),
 ("How does a cover letter complement a resume?", "It explains why the applicant wants the job and shows, with examples, how their qualifications fit",
  ["It repeats every detail of the resume", "It replaces the resume completely", "It lists the applicant's hobbies only"],
  "A cover letter should complement the resume rather than simply repeat every detail."),
 ("Why should candidates prepare key ideas rather than memorise entire answers?", "So that they can handle unexpected questions without becoming nervous",
  ["Because interviewers do not ask questions", "Because memorised answers are always wrong", "So that they can speak as fast as possible"],
  "Some candidates memorise answers and become nervous when asked an unexpected question; key ideas let them adapt."),
 ("Why should a report present facts rather than personal opinions?", "Facts and evidence are more reliable than statements such as \"everyone enjoyed it\"",
  ["Opinions are not allowed in any writing", "Facts make a report longer", "The manager does not like opinions"],
  "Instead of \"The programme was excellent and everyone enjoyed it\", describe what actually happened, as the manager agrees this is more reliable."),
 ("Why must the Cc and Bcc fields be used carefully?", "To protect confidential information and make sure only the right people receive it",
  ["Because they make the email longer", "Because they are only for personal emails", "Because the attachment is lost if they are used"],
  "Employees should verify recipients, use Cc and Bcc appropriately, and avoid sharing confidential documents with unauthorised persons."),
]
qs, ks = [], []
for text, ans, wrong, ex in K2:
    q, k = q_mcq(text, shuffled(ans, wrong), ans, ex); qs.append(q); ks.append(k)
ACTS.append(dict(title="K2 Understanding", purpose="tamil_quiz", skill="Reading", level="K2", sort=220,
    intro="Show that you understand the ideas", qs=qs, ks=ks))

# Unit test (one attempt): drawn from the unit's vocabulary, K1 and K2 items
pick = lambda lst, idx: [lst[i] for i in idx]
ut_q, ut_k = [], []
for text, ans, ex in pick(blanks, [0, 2, 5, 8]):
    wrong = random.sample([w for w in bank if w != ans], 3); q, k = q_mcq(text, shuffled(ans, wrong), ans, ex); ut_q.append(q); ut_k.append(k)
for text, ans, wrong, ex in pick(K1, [2, 3, 5]) + pick(K2, [1, 3, 6]):
    q, k = q_mcq(text, shuffled(ans, wrong), ans, ex); ut_q.append(q); ut_k.append(k)
for t, v, ex in [("A report should include recommendations if improvements are needed.", True, "Recommendations may be included if improvements are needed."),
                 ("A professional email should use slang to sound friendly.", False, "We should avoid slang, unnecessary abbreviations and rude expressions.")]:
    q, k = q_tf(t, v, ex); ut_q.append(q); ut_k.append(k)
ACTS.append(dict(title="Unit I test", purpose="tamil_assessment", skill="Reading", level="Unit test", sort=300,
    intro="One attempt: vocabulary, K1 and K2", qs=ut_q, ks=ut_k))

# ---------------------------------------------------------------- writing tasks
TASKS = []
def task(title, level, sort, questions, intro=None, guide=None, mode="Individual", minutes=None, kind="write"):
    TASKS.append(dict(title=title, level=level, sort=sort, questions=questions, intro=intro, guide=guide or [], mode=mode, minutes=minutes, kind=kind))

task("Activity 3: Use the expressions in your own sentences", "Vocabulary", 130,
     ["With reference to...", "Kindly note that...", "Please find attached...", "I would appreciate it if...", "Based on the findings..."],
     intro="Write one sentence each using the following expressions.")
task("Activity 4: Workplace application", "Vocabulary", 140,
     ["Your email to the manager"],
     intro="Imagine that you are an HR assistant. Write a short email to the manager requesting approval for a staff training programme. Use at least five words or expressions from this unit.",
     guide=[{"h": "Useful expressions", "items": ["Making a request: \"Could you please...?\" / \"Kindly submit... on or before...\"", "Sending a document: \"Please find attached...\"", "Expressing appreciation: \"I would appreciate it if...\"", "Concluding politely: \"I look forward to hearing from you.\""]}])
task("K3 Applying", "K3", 230, [
 "Draft a notice announcing a staff development programme in your organisation.",
 "Write a memo instructing department heads to submit their monthly performance reports.",
 "Rewrite the following messages courteously: \"Reply fast.\" and \"Send the file immediately.\"",
 "Write a professional email requesting two days of leave.",
 "Prepare a resume for the position of administrative assistant.",
 "Write a cover letter to accompany the resume you prepared.",
 "Answer the interview question: \"What would you do if you could not meet a deadline?\"",
 "Prepare a short report on a workshop or seminar held in your college."], intro="Use what you learnt to write workplace documents.")
task("K4 Analysing", "K4", 240, [
 "Analyse the structure of the notice example given by the secretary.",
 "Compare the purposes of a notice, a memo, and an email.",
 "Analyse how the secretary's suggestions improve the manager's draft memo.",
 "Compare the content of a resume with that of a cover letter.",
 "Examine the relationship between interview preparation and a candidate's confidence.",
 "Identify the qualities that make the secretary's answer to the deadline question effective.",
 "Distinguish between the factual statement and the opinion-based statement about the staff development programme.",
 "Analyse how the conversation connects different forms of professional communication."], intro="Look closely at how the texts and ideas are built.")
task("K5 Evaluating", "K5", 250, [
 "Evaluate the secretary's suggestions for improving workplace communication.",
 "Should informal messages ever be used for official matters? Justify your answer.",
 "Evaluate the importance of courtesy in professional emails.",
 "Assess the effectiveness of a resume that says, \"I can do everything.\" Suggest improvements.",
 "Evaluate the guidelines given for interviewers in the conversation.",
 "Assess the value of including recommendations in a report.",
 "Which form of professional communication is most important for a new employee to master? Give reasons.",
 "Evaluate the manager's plan to conduct a practical workshop and suggest two improvements."], intro="Judge, justify and suggest improvements.")
task("Group project: From conversation to workplace practice", "Practical", 410,
 ["Your group and the situation you chose", "The document you were responsible for (paste or type it here)", "Feedback you received from other groups and how you responded"],
 intro="Work in groups of five or six. Your group acts as the administrative office of an organisation and prepares a complete set of communication for one situation.",
 guide=[{"h": "Choose one situation", "items": ["A staff development programme", "A college cultural or literary festival", "A recruitment drive for an administrative assistant", "A new attendance or leave policy", "A blood donation camp or community service day", "A workshop on professional email writing", "An annual sports meet", "A plastic-free campus campaign"]},
        {"h": "Your group prepares", "items": ["A notice, a memo and an email about the situation", "A resume and cover letter for a suitable vacancy", "A short mock interview", "A brief report on the activities", "Each student takes responsibility for at least one document, presents it to the class, and responds politely to feedback"]},
        {"h": "Expected learning outcome", "items": ["Choose appropriate channels of workplace communication; write clear notices, memos and emails; prepare a tailored resume and cover letter; take part confidently in interviews; write factual reports."]}],
 mode="Group of 5 or 6")
crit = {"Notice": "Includes heading, date, time, venue, and issuing authority", "Memo": "States the task, contents, and deadline clearly",
        "Email": "Uses a clear subject line and courteous language", "Resume": "Tailored to the job and supported by evidence",
        "Interview": "Answers clearly and shows appropriate etiquette", "Report": "Presents facts in a logical structure with recommendations"}
task("Practical 1: Writing a notice", "Practical", 421, ["Your notice"], intro="Write a clear and brief notice announcing an event or giving an instruction.", minutes=20,
 guide=[{"h": "Choose one situation", "items": ["A staff meeting", "A training programme on computer skills", "A change in office working hours", "A career guidance seminar in college"]},
        {"h": "Instructions", "items": ["Write the name of the organisation and the date.", "Give a suitable heading.", "State the purpose, date, time, and venue.", "Add any instructions for participants.", "End with the name and designation of the issuing authority."]},
        {"h": "What your teacher looks for", "items": [crit["Notice"]]}])
task("Practical 2: Drafting a memo", "Practical", 422, ["Your memo"], intro="Communicate an instruction within an organisation using a memo.", minutes=15,
 guide=[{"h": "Choose one situation", "items": ["Submission of monthly performance reports", "Introduction of a revised attendance policy", "Preparation for an external audit"]},
        {"h": "Instructions", "items": ["Include To, From, Date, and Subject.", "State clearly what must be done.", "Mention what the submission must contain and the deadline.", "Keep the message brief and polite."]},
        {"h": "What your teacher looks for", "items": [crit["Memo"]]}])
task("Practical 3: Writing a professional email", "Practical", 423, ["Your email (Student A: the request)", "Your partner's reply (Student B: the courteous reply)"],
 intro="Write and reply to a professional email using an appropriate structure and courteous language. Then exchange roles and choose a different situation.", minutes=20, mode="Pair",
 guide=[{"h": "Situations for practice", "items": ["Requesting approval for a staff training programme", "Asking a colleague to send a file by a deadline", "Requesting leave", "Responding to a customer's enquiry", "Sending a report as an attachment"]},
        {"h": "Email checklist", "items": ["Subject line: is it brief and meaningful?", "Salutation: is it appropriate to the recipient?", "Purpose: is the reason for writing clear in the opening lines?", "Message: is it concise, specific, and courteous?", "Closing: does it end politely?", "Signature: are the sender's name and designation included?", "Before sending: have grammar, spelling, recipients, and attachments been checked?"]},
        {"h": "What your teacher looks for", "items": [crit["Email"]]}])
task("Practical 4: Preparing a resume and cover letter", "Practical", 424, ["The position you chose", "Your resume", "Your cover letter"],
 intro="Prepare a resume and cover letter tailored to a specific job.", minutes=40,
 guide=[{"h": "Choose one position", "items": ["Administrative Assistant", "Customer Service Executive", "Content Writer", "Office Coordinator", "Junior HR Executive"]},
        {"h": "Instructions", "items": ["List your contact information, education, skills, experience, projects, and achievements.", "Highlight the skills that match the requirements of the position.", "Support your claims with specific evidence.", "Write a cover letter that identifies the job, introduces you, highlights two or three relevant skills with examples, and requests an interview.", "Proofread both documents before submission."]},
        {"h": "What your teacher looks for", "items": [crit["Resume"]]}])
task("Practical 5: Mock interview", "Practical", 425,
 ["Tell us about yourself.", "Why do you want to work in our organisation?", "What are your strengths?", "Describe a project in which you worked as part of a team.", "What would you do if you could not meet a deadline?", "Notes from the observers and panel (posture, eye contact, tone of voice)"],
 intro="Answer interview questions clearly and display appropriate interview etiquette. Prepare your answers here, then face the panel in class.", minutes=5, mode="Group (5 minutes per candidate)",
 guide=[{"h": "Roles", "items": ["Three students as the interview panel", "One student as the candidate", "Remaining students as observers"]},
        {"h": "Instructions", "items": ["The panel greets the candidate and asks for a brief self-introduction.", "The panel asks four or five relevant questions.", "The candidate answers clearly and supports answers with examples.", "Observers note the candidate's posture, eye contact, and tone of voice.", "The panel and observers give constructive feedback."]},
        {"h": "What your teacher looks for", "items": [crit["Interview"]]}])
task("Practical 6: Writing a report", "Practical", 426, ["Your report"], intro="Write a factual and well-organised report on an event.", minutes=30, mode="Individual or pair",
 guide=[{"h": "Choose one event", "items": ["A staff development programme", "A college seminar or workshop", "A mock interview session", "A community service activity"]},
        {"h": "Instructions", "items": ["Give the report a suitable title.", "Write an introduction stating the purpose, date, venue, and resource person.", "Describe the activities in the main section.", "Summarise the outcomes in the conclusion.", "Add recommendations if improvements are needed.", "Check all names, dates, and figures before submission."]},
        {"h": "Useful expressions", "items": ["Introduction: A workshop on ... was conducted on ... at ...", "Describing activities: The session began with... / Participants practised...", "Presenting findings: Participant feedback indicated that...", "Recommending: It is recommended that...", "Concluding: The programme helped participants to..."]},
        {"h": "What your teacher looks for", "items": [crit["Report"]]}])
task("Self-assessment checklist", "Reflection", 510, [
 "I can choose the right channel for official communication.", "I can write a clear notice.", "I can draft a memo with clear instructions.",
 "I can write a courteous professional email.", "I can proofread a document before sending it.", "I can prepare a resume tailored to a job.",
 "I can write a cover letter that complements my resume.", "I can answer interview questions confidently.",
 "I can write a factual report with recommendations.", "I feel more confident communicating at the workplace."],
 intro="Tick the appropriate response after completing the unit.", kind="checklist")

# ---------------------------------------------------------------- SQL
def lit(v):
    if v is None: return "null"
    if isinstance(v, (dict, list)): return "'" + json.dumps(v, ensure_ascii=False).replace("'", "''") + "'::jsonb"
    if isinstance(v, int): return str(v)
    return "'" + str(v).replace("'", "''") + "'"

out = [f"""-- LIVE LANGUAGE COACH - Tamil portal content: {U}
-- Run AFTER schema_v19.sql. Safe to run more than once: anything already added (same title, same unit) is skipped.
-- Adds: the eTextbook (flipbook), 5 auto-marked activities (vocabulary, K1, K2, unit test),
--       and 13 writing tasks (vocabulary, K3, K4, K5, group project, practicals 1 to 6, self-assessment).
do $$ declare me uuid; a uuid; begin
  select id into me from public.profiles where role='researcher' order by created_at limit 1;
"""]
out.append(f"""  if not exists(select 1 from public.tamil_media where unit={lit(U)} and title={lit('Unit I: Professional Communication (eTextbook)')}) then
    insert into public.tamil_media(section,title,intro,url,unit,sort,status,created_by) values('flipbook',{lit('Unit I: Professional Communication (eTextbook)')},
      {lit('Model text: a conversation between a manager and the secretary, with essential vocabulary and useful expressions')},'content/unit1-professional-communication.pdf',{lit(U)},100,'published',me);
  end if;""")
for x in ACTS:
    data = {k: x[k] for k in ("title", "purpose", "skill", "level", "sort", "intro")}
    out.append(f"""  if not exists(select 1 from public.activities where unit={lit(U)} and title={lit(x['title'])}) then
    insert into public.activities(kind,purpose,title,skill,intro,questions,status,sort,created_by,unit,level)
      values('quiz',{lit(x['purpose'])},{lit(x['title'])},{lit(x['skill'])},{lit(x['intro'])},{lit(x['qs'])},'published',{x['sort']},me,{lit(U)},{lit(x['level'])}) returning id into a;
    insert into public.activity_keys(activity_id,keys) values(a,{lit(x['ks'])});
  end if;""")
for t in TASKS:
    out.append(f"""  if not exists(select 1 from public.tamil_tasks where unit={lit(U)} and title={lit(t['title'])}) then
    insert into public.tamil_tasks(unit,level,title,intro,kind,mode,minutes,guide,questions,sort,status,created_by)
      values({lit(U)},{lit(t['level'])},{lit(t['title'])},{lit(t['intro'])},{lit(t['kind'])},{lit(t['mode'])},{lit(t['minutes'])},{lit(t['guide'])},{lit(t['questions'])},{t['sort']},'published',me);
  end if;""")
out.append("end $$;\n")
open(__file__.replace("build_unit1.py", "content_unit1.sql"), "w").write("\n".join(out))
print(len(ACTS), "activities,", len(TASKS), "tasks")
