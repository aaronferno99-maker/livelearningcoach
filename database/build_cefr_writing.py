"""Sample WRITING questions for the CEFR level test (draft; students never see the sample set itself).
Writes database/content_cefr_writing.sql.   Run: python3 database/build_cefr_writing.py
 - 16 multiple-choice writing questions (marked automatically): A1-B2 three each, C1-C2 two each
 - 2 writing tasks (type 'write'), rated by the researcher A1-C2
The first option written is the correct one; options are shuffled with a fixed seed."""
import json, os, random
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = "writing"
MCQ = [
 ("A1", "capital letters and full stops", "Which sentence is written correctly?", ["My name is Arun.", "my name is arun.", "My name is arun", "my Name Is Arun."]),
 ("A1", "simple word order", "Put the words in order: (is / my / Chennai / town)", ["My town is Chennai.", "Is my town Chennai.", "Chennai my is town.", "Town my is Chennai."]),
 ("A1", "filling in a form", "A form asks for your 'Date of birth'. What do you write?", ["The day you were born", "Today's date", "Your age", "Your address"]),
 ("A2", "linking with because", "I was late for class ___ the bus broke down.", ["because", "but", "so", "or"]),
 ("A2", "ending an informal message", "Which is the best way to end a short message to a friend?", ["See you soon, Ravi", "Yours faithfully, Ravi", "Respected Sir, Ravi", "Thanking you in anticipation, Ravi"]),
 ("A2", "commas in a list", "Which sentence uses commas correctly?", ["I bought rice, sugar and milk.", "I bought, rice sugar and milk.", "I bought rice sugar, and, milk.", "I, bought rice sugar and milk."]),
 ("B1", "topic sentence", "Which is the best first sentence for a paragraph about the benefits of reading?", ["Reading regularly brings many benefits.", "My favourite colour is blue.", "However, books can be expensive.", "In conclusion, read more books."]),
 ("B1", "formal salutation", "You are writing a formal email to someone whose name you do not know. How do you begin?", ["Dear Sir/Madam,", "Hi buddy,", "Hey there,", "Dear Friend Sir,"]),
 ("B1", "linking contrast", "The hotel was expensive. ___, the rooms were very comfortable.", ["However", "Therefore", "For example", "Similarly"]),
 ("B2", "formal register", "Which sentence is most suitable for a formal report?", ["The survey shows that most students prefer online classes.", "Loads of students are totally into online classes.", "Online classes, yeah, students like them a lot.", "Guess what? Students love online classes!"]),
 ("B2", "linking a result", "Which phrase introduces a result?", ["As a result,", "On the other hand,", "In contrast,", "Although"]),
 ("B2", "concise writing", "Which is the clearest and most concise request?", ["Please reply by Friday.", "I would like to kindly request you to please send your reply on or before the day of Friday.", "Reply, if possible, maybe by Friday or so, if you can.", "It is requested that a reply may kindly be sent by you by Friday positively."]),
 ("C1", "hedging in academic writing", "Which sentence is the most appropriately cautious for an academic essay?", ["The results suggest that the method may improve fluency.", "The results prove that the method always improves fluency.", "Obviously, the method is the best one.", "Everyone knows that the method works."]),
 ("C1", "parallel structure", "Which sentence is best written?", ["The course aims to improve reading, writing and speaking.", "The course aims to improve reading, to write and speaking.", "The course aims at reading, to improve writing and speak.", "The course aims improving reading, write and to speak."]),
 ("C2", "dangling modifier", "Which version corrects this sentence: 'Walking into the room, the lights went out.'?", ["As I walked into the room, the lights went out.", "Walking into the room, the lights were out.", "The lights, walking into the room, went out.", "Walking into the room, out went the lights."]),
 ("C2", "nominalisation (formal style)", "Which is the most formal version of: 'Prices rose quickly, so people bought less.'?", ["A rapid rise in prices led to a fall in consumption.", "Prices went up fast, so people bought less stuff.", "Because prices rose quickly, people were buying less.", "People bought less; prices rose quickly."]),
]
TASKS = [
 ("A2", "short functional email", "Write an email to your class teacher asking for two days' leave. Say why you need the leave and give the dates.", "60-80"),
 ("B1", "argued paragraph", "Write a paragraph: Should college students do an internship before they graduate? Give your opinion, two reasons and one example.", "120-150"),
]
rnd = random.Random("cefr-writing")
qs, ks = [], []
for lvl, point, q, opts in MCQ:
    right = opts[0]; o = opts[:]; rnd.shuffle(o)
    qs.append({"type": "mcq", "q": q, "options": o, "level": lvl, "skill": W, "point": point})
    ks.append({"answer": o.index(right), "explanation": f"{lvl} writing: {point}. Correct: {right}"})
for lvl, point, q, words in TASKS:
    qs.append({"type": "write", "q": q, "level": lvl, "skill": W, "point": point, "words": words})
    ks.append({"type": "write"})
def lit(v): return "'" + json.dumps(v, ensure_ascii=False).replace("'", "''") + "'::jsonb"
sql = f"""-- LIVE LANGUAGE COACH - sample WRITING questions for the CEFR level test (draft; students never see this set)
-- Run AFTER schema_v22.sql. Safe to run more than once.
do $$ declare me uuid; f uuid; begin
  select id into me from public.profiles where role='researcher' order by created_at limit 1;
  select id into f from public.activities where purpose='tamil_cefr' and title='Sample questions - Writing';
  if f is null then
    insert into public.activities(kind,purpose,title,intro,questions,status,sort,created_by,cefr_skill)
      values('quiz','tamil_cefr','Sample questions - Writing','Draft writing questions for review: 16 multiple choice (marked automatically) and 2 writing tasks (you rate them).',{lit(qs)},'draft',22,me,'writing') returning id into f;
    insert into public.activity_keys(activity_id,keys) values(f,{lit(ks)});
  end if;
end $$;
"""
open(os.path.join(ROOT, "database", "content_cefr_writing.sql"), "w", encoding="utf-8").write(sql)
print(len(qs), "writing items")
