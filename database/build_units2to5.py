"""Builds database/content_units2to5.sql: Units II to V of the Tamil General English Portal.
Run AFTER content/build_units.py has made content/unit2..unit5/book.json:
    python3 database/build_units2to5.py
For each unit it adds: the text book (pages that turn), the unit's words (meaning, pronunciation,
part of speech, example, how to use), auto-marked quizzes made from the unit's own exercises,
a one-attempt unit test, writing tasks (K3, K4, K5, activities, practicals) and, where the unit
has one, the self-assessment checklist. Answer keys are taken from the unit text."""
import json, os, random, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
random.seed(25)

def mcq(q, correct, wrong, why):
    opts = [correct] + list(wrong); random.shuffle(opts)
    return {"type": "mcq", "q": q, "options": opts}, {"answer": opts.index(correct), "explanation": why}

def tf(q, true, why):
    return {"type": "tf", "q": q}, {"answer": 0 if true else 1, "explanation": why}

def match(q, pairs, why):
    order = list(range(len(pairs))); random.shuffle(order)
    return ({"type": "match", "q": q, "left": [p[0] for p in pairs], "right": [pairs[i][1] for i in order]},
            {"answer": [order.index(i) for i in range(len(pairs))], "explanation": why})

def from_box(items, box):
    """fill-in-the-blank items (sentence, answer, why) -> MCQs with three other words from the box"""
    out = []
    for s, ans, why in items:
        wrong = random.sample([w for w in box if w != ans], 3)
        out.append(mcq(s, ans, wrong, why))
    return out

UNITS = []
def unit(n, title, book_intro):
    u = dict(n=n, U=title, book_intro=book_intro, acts=[], tasks=[], words=[])
    UNITS.append(u); return u

def act(u, title, level, sort, intro, qa, skill="Reading", purpose="tamil_quiz"):
    u["acts"].append(dict(title=title, level=level, sort=sort, intro=intro, skill=skill, purpose=purpose,
                          qs=[q for q, _ in qa], ks=[k for _, k in qa]))

def task(u, title, level, sort, questions, intro=None, guide=None, mode="Individual", minutes=None, kind="write"):
    u["tasks"].append(dict(title=title, level=level, sort=sort, questions=questions, intro=intro, guide=guide or [],
                           mode=mode, minutes=minutes, kind=kind))

def words(u, rows):
    """rows: (word, ipa, pos, meaning, example, usage)"""
    for i, (w, ipa, pos, m, e, us) in enumerate(rows):
        u["words"].append(dict(word=w, ipa=ipa, pos=pos, meaning=m, example=e, usage=us, sort=i + 1))

# =====================================================================================  UNIT II
u2 = unit(2, "Unit II: Creative Communication",
          "Storytelling and script writing, personal experience, dialogues, visual storytelling and blogs. Tap an underlined word to hear it.")
words(u2, [
 ("Character", "/ˈkærəktə/", "noun", "The qualities that make a person who they are", "Only a person of character can build a kingdom for his people.", "In this sense it is uncountable: 'a person of good character'. 'A character' (countable) is also a person in a story."),
 ("Successor", "/səkˈsesə/", "noun", "A person who follows another in a position", "The king had to choose a successor to inherit the throne.", "The successor to the throne / to the post. The verb is 'succeed': 'He succeeded his father as king.'"),
 ("Heir", "/eə/", "noun", "A person who will receive a title, throne or property after someone", "The king announced the third prince as the heir to the throne.", "The 'h' is silent, so we say 'an heir'. The heir to the throne / to a fortune."),
 ("Prosperous", "/ˈprɒspərəs/", "adjective", "Having wealth and success", "With this wealth, I can make the kingdom prosperous.", "A prosperous kingdom, town or family. The noun is 'prosperity'."),
 ("Invest", "/ɪnˈvest/", "verb", "To put money into something in order to make a profit", "The second prince invested his gold in trade.", "Invest money in something. The noun is 'investment'."),
 ("Isolated", "/ˈaɪsəleɪtɪd/", "adjective", "Separated from others", "He rebuilt bridges that connected isolated towns.", "An isolated village / area. Feel isolated = feel alone."),
 ("Rebuild", "/ˌriːˈbɪld/", "verb", "To make something new or strong again", "The third prince rebuilt bridges that connected isolated towns.", "Irregular verb: rebuild, rebuilt, rebuilt. The prefix re- means 'again'."),
 ("Loyal", "/ˈlɔɪəl/", "adjective", "Faithful and supportive", "Within months, he had gathered hundreds of loyal fighters.", "Loyal to someone. The noun is 'loyalty'."),
 ("Drought", "/draʊt/", "noun", "A long period without sufficient rain", "The third prince helped farmers buy seeds after droughts.", "It rhymes with 'out'; the 'gh' is silent. A severe / long drought."),
 ("Trust", "/trʌst/", "noun, verb", "The belief that someone is honest and reliable", "The third prince had earned trust through character.", "Earn, win or gain someone's trust. As a verb: 'People trust him.'"),
 ("Applaud", "/əˈplɔːd/", "verb", "To clap your hands to show that you like or approve of something", "The king and the crowd applauded the first prince.", "The noun is 'applause' (uncountable): 'There was loud applause.'"),
 ("Challenge", "/ˈtʃælɪndʒ/", "noun, verb", "A difficult task that tests someone's ability", "One day the king announced a challenge for his three sons.", "Accept, face or give someone a challenge."),
 ("Talent", "/ˈtælənt/", "noun", "A natural ability to do something well", "The third prince had no special talent that people could see.", "A talent for music / for writing. The adjective is 'talented'."),
 ("Moral", "/ˈmɒrəl/", "noun", "The lesson that a story teaches", "The moral of the story is that character matters more than what you can do.", "The moral of the story. Do not confuse it with 'morale' (/məˈrɑːl/), the confidence of a group."),
 ("Plot", "/plɒt/", "noun", "The sequence of events in a story", "The plot moves from the king's challenge to his final decision.", "The plot of a story, film or play."),
 ("Setting", "/ˈsetɪŋ/", "noun", "The time and place of a story", "The setting of the script is a roadside tea stall at Sholinganallur.", "The setting of a story / scene."),
 ("Conflict", "/ˈkɒnflɪkt/", "noun", "The problem faced by the characters", "The conflict begins when Anbu cannot park his car near the tea shop.", "Stress: CONflict (noun), conFLICT (verb)."),
 ("Script", "/skrɪpt/", "noun", "The written text of a play, film or broadcast, with dialogue and directions", "Script writing presents a story through dialogue, actions and stage directions.", "Write a script for a short film. A scriptwriter writes scripts."),
 ("Stage directions", "/ˈsteɪdʒ dəˌrekʃnz/", "noun", "Notes in a script that tell actors how to move or speak", "Stage directions such as '(Angry)' show how a line should be spoken.", "Usually written in brackets and in the present tense."),
 ("Dialogue", "/ˈdaɪəlɒɡ/", "noun", "A conversation between two or more characters", "Good dialogue sounds natural and moves the story forward.", "Write a dialogue between two friends. Also spelt 'dialog' in American English."),
 ("Caption", "/ˈkæpʃn/", "noun", "A short description written for a picture", "Write a suitable caption for the picture.", "A caption sits under or beside a picture or post."),
 ("Sequencing", "/ˈsiːkwənsɪŋ/", "noun", "Arranging pictures or events in a logical order", "Sequencing the four pictures tells the story in the right order.", "From 'sequence' (noun): put events in sequence."),
 ("Blog", "/blɒɡ/", "noun", "A website or online page where someone regularly shares experiences, opinions or ideas", "Write a blog entry on My First Day at College.", "A blog post / entry. A blogger writes a blog."),
 ("Headline", "/ˈhedlaɪn/", "noun", "The title at the top of an article or blog post", "Choose a topic and write a headline.", "A headline should be short and catch the reader's attention."),
 ("Call to action", "/ˌkɔːl tʊ ˈækʃn/", "noun phrase", "A line that asks readers to do something, such as comment or share", "End your blog with a call to action: 'Share your thoughts in the comments!'", "Often shortened to CTA."),
])

# I. Match the words (Column A / Column B)
act(u2, "Activity I: Match the words with their meanings", "Vocabulary", 110, "Words from the story 'Character is Destiny'", [
 match("Match the words in Column A with their correct meanings in Column B.",
  [("Successor", "A person who follows another in a position"), ("Prosperous", "Having wealth and success"),
   ("Isolated", "Separated from others"), ("Rebuild", "To make something new or strong again"),
   ("Loyal", "Faithful and supportive"), ("Drought", "A long period without sufficient rain")],
  "1. Successor – e, 2. Prosperous – c, 3. Isolated – d, 4. Rebuild – f, 5. Loyal – b, 6. Drought – a.")], skill="Vocabulary")
box2 = ["character", "prosperous", "invested", "successor", "trust"]
fill2 = [
 ("The king had to choose a __________ to inherit the throne.", "successor", "A successor is a person who follows another in a position."),
 ("The second prince __________ his gold in trade.", "invested", "\"The second prince invested his gold in trade. His wealth multiplied many times over.\""),
 ("A good leader earns the __________ of the people.", "trust", "\"The third prince had earned trust through character.\""),
 ("The king wanted to make his kingdom __________.", "prosperous", "Prosperous means having wealth and success."),
 ("A person's __________ is reflected in their actions.", "character", "The third prince's character showed in what he did for the people."),
]
act(u2, "Activity II: Choose the right word from the box", "Vocabulary", 120, "Box: character, prosperous, invested, successor, trust", from_box(fill2, box2), skill="Vocabulary")
syn = [
 ("Powerful", "mighty", ["gentle", "tired", "humble"], "A powerful king is a mighty king: strong and with great authority."),
 ("Wisely", "sensibly", ["quickly", "secretly", "proudly"], "\"Use it wisely\" means use it sensibly, with good judgement."),
 ("Wonder", "think about", ["forget", "announce", "decide"], "\"The king began to wonder who would one day sit on the throne\": he thought about it and asked himself."),
 ("Combat", "fight", ["trade", "travel", "feast"], "\"He could defeat any soldier in combat\": in a fight or battle."),
 ("Frowned", "scowled", ["smiled", "laughed", "applauded"], "\"The king frowned\": his face showed that he was unhappy or puzzled."),
]
ant = [
 ("Strong", "weak", ["brave", "smart", "tall"], "The first prince was the strongest; the opposite of strong is weak."),
 ("Wealthy", "poor", ["rich", "proud", "loyal"], "The third prince helped poor villages; poor is the opposite of wealthy."),
 ("Older", "younger", ["wiser", "taller", "stronger"], "\"As he grew older\": the opposite is younger."),
 ("Proud", "humble", ["happy", "rich", "angry"], "The first prince proudly showed his army; the opposite of proud is humble."),
 ("Unexpected", "expected", ["surprising", "sudden", "strange"], "\"Then something unexpected happened\": the opposite is expected (or predictable)."),
]
act(u2, "Activity III and IV: Synonyms and antonyms", "Vocabulary", 130, "Choose the synonym or antonym of each word as it is used in the story",
    [mcq(f"Synonym of '{w}' in the story:", a, wr, why) for w, a, wr, why in syn] +
    [mcq(f"Antonym of '{w}' in the story:", a, wr, why) for w, a, wr, why in ant], skill="Vocabulary")
task(u2, "Activity V: Construct meaningful sentences", "Vocabulary", 140,
     ["Challenge", "Talent", "Applauded", "Gathered", "Announced"], intro="Write one meaningful sentence using each word.")
K1_2 = [
 ("How many sons did the king have?", "Three", ["Two", "Four", "Five"], "\"A powerful king had three sons.\""),
 ("Who was the strongest among the three princes?", "The first prince", ["The second prince", "The third prince", "The king"], "\"The first prince was the strongest. He could defeat any soldier in combat.\""),
 ("What did the king give each prince?", "A bag of gold", ["An army", "A piece of land", "A sword"], "\"Each of you will receive a bag of gold.\""),
 ("What challenge did the king give his three sons?", "To use a bag of gold wisely and return in one year", ["To defeat the strongest soldier in the kingdom", "To solve a difficult puzzle", "To build a new palace"], "\"Each of you will receive a bag of gold. Use it wisely and return in one year.\""),
 ("How did the first prince use his gold?", "He trained an army", ["He invested it in trade", "He repaired wells in villages", "He kept it safe in the palace"], "\"The first prince used his gold to train an army.\""),
 ("How did the second prince increase his wealth?", "He invested his gold in trade", ["He collected taxes", "He trained an army", "He borrowed from merchants"], "\"The second prince invested his gold in trade. His wealth multiplied many times over.\""),
 ("What did the third prince do with his gold?", "He spent it helping the people: wells, seeds and bridges", ["He hid it in the forest", "He bought jewels for the king", "He gave it to the second prince"], "He repaired broken wells, helped farmers buy seeds after droughts and rebuilt bridges."),
 ("How long did the princes have to complete the challenge?", "One year", ["One month", "Six months", "Three years"], "\"Use it wisely and return in one year.\""),
 ("Whom did the king choose as his successor?", "The third prince", ["The first prince", "The second prince", "No one"], "\"The king announced the third prince as the heir to the throne.\""),
 ("What is the moral of the story?", "Character matters more than strength, intelligence or wealth", ["Strength wins every battle", "Wealth is the key to a strong kingdom", "Intelligence is the most important quality"], "\"Character determines what people trust you with. In the end, who you are matters more than what you can do.\""),
]
act(u2, "K1 Remembering", "K1", 210, "Recall facts from the story 'Character is Destiny'", [mcq(*x) for x in K1_2])
K2_2 = [
 ("Why did the king announce a challenge for his sons?", "To choose a successor by how they used what they were given, not by strength or intelligence alone", ["To find out which prince was the strongest", "To make the kingdom richer quickly", "To send the princes away from the palace"], "\"I will not choose my successor based on strength or intelligence alone.\""),
 ("How did the second prince increase his wealth?", "He used his skill to invest in trade, and his wealth multiplied", ["He won it in battle", "He received more gold from the king", "The villagers gave him gifts"], "\"The second prince had gained wealth through skill.\""),
 ("Why did the third prince travel throughout the kingdom?", "To find and help people in need", ["To gather soldiers for an army", "To look for trade partners", "To escape from the challenge"], "He repaired wells, helped farmers and rebuilt bridges: he travelled to help the people."),
 ("What did the third prince do to help the villagers?", "He repaired wells, helped farmers buy seeds and rebuilt bridges", ["He built a palace for them", "He gave them weapons", "He taught them to trade"], "\"I repaired broken wells in poor villages. I helped farmers buy seeds after droughts. I rebuilt bridges that connected isolated towns.\""),
 ("Why did the crowd at first think the third prince had failed?", "He came back with almost no gold and no army", ["He returned late", "He did not accept the challenge", "He lost a battle"], "\"He arrived with almost no gold or army... The crowd thought he had failed the challenge.\""),
 ("What made the king change his view?", "Hundreds of villagers, farmers, merchants and craftsmen came to speak for the third prince", ["The first prince's army surrounded the palace", "The second prince gave his wealth to the king", "A minister advised him"], "People came forward one by one: \"He saved our village. He helped us when no one else would.\""),
]
act(u2, "K2 Understanding", "K2", 220, "Show that you understand the story", [mcq(*x) for x in K2_2])
task(u2, "K3 Applying", "K3", 230, [
 "How would you use money wisely to help poor people?",
 "What would you do if you were given the same challenge by the king?",
 "How can you demonstrate good character in your daily life?"], intro="Apply the ideas of the story to your own life.")
task(u2, "K4 Analysing", "K4", 240, [
 "Compare the three princes and their approaches to the challenge.",
 "Analyse how the third prince earned the trust of the people.",
 "Why did the king consider character more important than strength and intelligence?",
 "Examine the difference between gaining followers through power and earning trust through kindness.",
 "How does the arrival of the villagers change the king's decision?"], intro="Look closely at the characters and their choices.")
task(u2, "K5 Evaluating", "K5", 250, [
 "Do you agree with the king's decision to choose the third prince as his successor? Give reasons.",
 "Which quality is more important for a good leader: strength, intelligence or character? Justify your answer.",
 "Evaluate the actions of the three princes in fulfilling the king's challenge.",
 "Do you think helping others is a greater achievement than accumulating wealth? Explain.",
 "Assess the relevance of the moral of the story in today's society."], intro="Judge, justify and give your opinion with reasons.")
script_guide = [{"h": "Steps to write a script", "items": ["Plot: screen play or stage play", "Scene heading or slugline: the location of each scene", "Action: present, past or future", "Character names", "Dialogues", "Stage directions, sound effects and lighting cues", "Medium of language", "Parentheticals: tone or emotion, e.g. (Angry)"]}]
task(u2, "Activity 1: Write a short story or a script", "Practical", 410, ["The topic you chose", "Your story or script"],
     intro="Choose any ONE topic and create a short story or a script of your own.",
     guide=[{"h": "Choose one topic", "items": ["Complete the story beginning with the sentence: \"It was a dark and rainy night when I heard a knock at the door.\"", "Create a story using these words: forest, stranger, key, courage, treasure.", "Write a script for a short film: Romantic Meet, Police Interrogation or any social issue.", "Write a script on any scene taken from a recent movie you have watched."]},
            {"h": "Basic elements of a story", "items": ["Characters", "Setting", "Plot", "Conflict", "Conclusion"]}] + script_guide)
task(u2, "Activity 2: Write a personal experience", "Practical", 420, ["The topic you chose", "Your personal experience"],
     intro="Choose any ONE topic and write about a personal experience creatively, with feelings, thoughts and sensory details.",
     guide=[{"h": "Choose one topic", "items": ["Write about your first day at college.", "Describe a memorable journey with your family.", "Narrate an experience in which you celebrated your recent birthday.", "Write about a moment when you met a friend after a long time."]},
            {"h": "Remember", "items": ["Combine real events with emotions, thoughts and sensory details.", "Help the reader imagine what happened and how it felt.", "See the example 'A Memorable Day in My Life' in the text book."]}])
task(u2, "Activity 3: Write a dialogue", "Practical", 430, ["The topic you chose", "Your dialogue (10 to 12 exchanges)"],
     intro="Choose any ONE topic and write a dialogue of 10 to 12 exchanges.",
     guide=[{"h": "Choose one topic", "items": ["A dialogue between two friends planning an internship programme.", "A dialogue between a train passenger and a ticket inspector.", "Imagine meeting God. Write a conversation between you and God.", "A conversation between a tree and a student about protecting the environment."]},
            {"h": "Good dialogue", "items": ["Sounds natural", "Reveals feelings", "Develops the characters", "Moves the story forward"]}])
task(u2, "Activity 4: Caption and story from a picture", "Practical", 440, ["A suitable caption for the picture", "Your story (100 to 150 words)", "Title and moral"],
     intro="Look at the picture in section 2.4 of the text book (a girl with a puppy at a rainy railway station).",
     guide=[{"h": "Instructions", "items": ["Write a suitable caption for the picture.", "Write a short story of 100 to 150 words based on the picture.", "Give the story a suitable title and moral."]}])
task(u2, "Activity 5: Picture sequencing", "Practical", 450, ["The correct order of the pictures", "Your story (5 to 6 sentences)", "Title and moral"],
     intro="Look at the four pictures 'A Kind Deed' in the text book. They tell a short story, but they are in a jumbled order.",
     guide=[{"h": "Instructions", "items": ["Observe all four pictures carefully.", "Write the correct sequence of the story.", "Write the story in 5 to 6 sentences.", "Give a suitable title and moral to the story."]}])
task(u2, "Activity 6: Write a blog post", "Practical", 460, ["The topic you chose", "Headline", "Your blog post", "Call to action"],
     intro="Choose any ONE topic and write a blog post.",
     guide=[{"h": "Choose one topic", "items": ["A blog entry on My First Day at College.", "A blog post about a recent movie you watched.", "A blog entry about a recent product you bought online.", "A travel blog about a memorable trip."]},
            {"h": "Steps to write a blog", "items": ["Choose a topic and write a headline.", "Write the lead paragraph.", "List a few main points in the body.", "Write your call to action (post comments / share the post).", "Publish."]}])
ut = [from_box(fill2, box2)[i] for i in (0, 2)] + [mcq(*K1_2[i]) for i in (3, 6, 9)] + [mcq(*K2_2[i]) for i in (0, 5)] + [
 mcq("What are the basic elements of a story?", "Characters, setting, plot, conflict and conclusion", ["Headline, lead paragraph, body and call to action", "Scene heading, action and parentheticals", "Title, caption and hashtag"], "A story usually contains characters, a setting, a plot, a conflict and a conclusion."),
 mcq("In a script, what does a slugline (scene heading) show?", "The location of the scene", ["The tone of a line", "The moral of the story", "The name of the writer"], "Scene heading or slugline: locations for each scene."),
 mcq("What is captioning?", "Writing a short description for a picture", ["Arranging pictures in order", "Writing a long story", "Drawing a picture"], "Captioning refers to writing a short description for a picture."),
 tf("A blog entry usually ends with a call to action, such as asking readers to comment or share.", True, "Write your call-to-action (CTA: post comments / share post)."),
 tf("Dialogue can only be based on real-life situations.", False, "Dialogues may be based on real-life situations or imaginary events."),
]
act(u2, "Unit II test", "Unit test", 300, "One attempt: words, the story, and the forms of creative writing", ut, purpose="tamil_assessment")

# =====================================================================================  UNIT III
u3 = unit(3, "Unit III: Historical and Cultural Discourse",
          "Heritage of Tamil Nadu: Rani Velu Nachiyar, Pongal, archaeology, a museum report and a cultural commentary. Tap an underlined word to hear it.")
words(u3, [
 ("Heritage", "/ˈherɪtɪdʒ/", "noun", "The history, traditions, monuments and cultural practices inherited from previous generations", "Heritage is a living legacy that shapes our identity and guides future generations.", "Uncountable: 'our cultural heritage', 'a heritage site'."),
 ("Perseverance", "/ˌpɜːsɪˈvɪərəns/", "noun", "The quality of continuing to work towards a goal despite difficulties", "Courage, patriotism and perseverance can inspire people to overcome difficult circumstances.", "Uncountable. The verb is 'persevere (with/in something)'."),
 ("Colonial", "/kəˈləʊniəl/", "adjective", "Relating to the control of one country or territory by another country", "Rani Velu Nachiyar is an important figure in India's struggle against colonial rule.", "Colonial rule, the colonial period. The noun is 'colony'."),
 ("Culinary", "/ˈkʌlɪnəri/", "adjective", "Related to cooking, food preparation and cuisine", "Idli, dosa and rice dishes reflect the culinary knowledge of the region.", "Used before a noun: culinary skills, culinary traditions."),
 ("Archaeology", "/ˌɑːkiˈɒlədʒi/", "noun", "The study of past human life through material remains such as tools, pottery and monuments", "Archaeology helps us understand how people lived centuries ago.", "Adjective: archaeological. A person: archaeologist. Also spelt 'archeology' in American English."),
 ("Excavation", "/ˌekskəˈveɪʃn/", "noun", "The systematic process of uncovering buried archaeological remains", "The excavation at Keezhadi uncovered pottery and other ancient remains.", "Carry out an excavation. The verb is 'excavate'."),
 ("Inscription", "/ɪnˈskrɪpʃn/", "noun", "Words or symbols engraved on stone, metal or another surface", "The Brihadisvara Temple is known for its sculptures and inscriptions.", "An inscription on a wall / stone / coin."),
 ("Artefact", "/ˈɑːtɪfækt/", "noun", "An object made or modified by human beings, especially one of historical importance", "The museum displays coins, pottery and other cultural artefacts.", "Spelt 'artifact' in American English."),
 ("Stratigraphy", "/strəˈtɪɡrəfi/", "noun", "The study of layers of soil or deposits at an archaeological site", "Stratigraphy helps archaeologists find out which layer of a site is older.", "Uncountable. Stress on the second syllable: straTIgraphy."),
 ("Vandalism", "/ˈvændəlɪzəm/", "noun", "The deliberate damage or destruction of public property, monuments or other objects", "Littering, vandalism and neglect can damage heritage sites.", "Uncountable. A person who does it is a 'vandal'."),
 ("Relic", "/ˈrelɪk/", "noun", "An object or surviving part of the past", "The museum preserves relics of the Chola period.", "A relic of the past."),
 ("Monument", "/ˈmɒnjumənt/", "noun", "A structure of historical or cultural importance", "The monuments of Mahabalipuram provide evidence of past civilisations.", "A historical / ancient monument. Adjective: monumental."),
 ("Antiquity", "/ænˈtɪkwəti/", "noun", "Something belonging to the ancient past", "These bronze sculptures are objects of great antiquity.", "Uncountable for 'great age'; plural 'antiquities' for ancient objects."),
 ("Conservation", "/ˌkɒnsəˈveɪʃn/", "noun", "Protecting historical objects and sites from damage", "The monument report should mention the present condition and conservation needs.", "Heritage conservation. The verb is 'conserve'."),
 ("Patriotism", "/ˈpætriətɪzəm/", "noun", "Love for and loyalty to one's country", "Rani Velu Nachiyar's story teaches courage, patriotism and perseverance.", "Uncountable. A person: patriot. Adjective: patriotic."),
 ("Custodian", "/kʌˈstəʊdiən/", "noun", "A person who takes care of and protects something valuable", "We should become responsible custodians of our shared heritage.", "A custodian of something (heritage, tradition, a museum)."),
 ("Tangible", "/ˈtændʒəbl/", "adjective", "Able to be touched; physical", "Monuments, temples and artefacts are tangible heritage.", "Opposite: intangible."),
 ("Intangible", "/ɪnˈtændʒəbl/", "adjective", "Not physical; that cannot be touched", "Festivals, music and oral traditions are intangible heritage.", "Intangible cultural heritage: practices, knowledge and skills."),
])
fill3 = [
 ("Pongal is celebrated as the __________ festival.", "harvest", "Pongal, the harvest festival, is celebrated to express gratitude to nature, farmers and cattle."),
 ("Rani Velu Nachiyar was the queen of __________.", "Sivaganga", "Rani Velu Nachiyar, the queen of Sivaganga."),
 ("An object made or modified by human beings is called an __________.", "artefact", "An artefact is an object made or modified by human beings."),
 ("The study of layers of soil or deposits at an archaeological site is known as __________.", "stratigraphy", "Stratigraphy refers to the study of layers of soil or deposits at an archaeological site."),
 ("The Brihadisvara Temple is located in __________.", "Thanjavur", "A visit to the Brihadisvara Temple in Thanjavur..."),
]
box3 = ["harvest", "Sivaganga", "artefact", "stratigraphy", "Thanjavur", "Madurai", "inscription", "spring"]
fill3_q = []
for s, a, why in fill3:
    pool = {"harvest": ["spring", "religious", "lamp"], "Sivaganga": ["Madurai", "Thanjavur", "Ramanathapuram"],
            "artefact": ["inscription", "excavation", "relic"], "stratigraphy": ["archaeology", "excavation", "conservation"],
            "Thanjavur": ["Madurai", "Mahabalipuram", "Chennai"]}[a]
    fill3_q.append(mcq(s, a, pool, why))
act(u3, "K1 Fill in the blanks", "K1", 205, "Recall facts from 'The Living Heritage of Tamil Nadu'", fill3_q)
K1_3 = [
 ("Who was Rani Velu Nachiyar?", "The queen of Sivaganga who fought against British rule", ["A Chola queen who built the Brihadisvara Temple", "A poet of the Sangam period", "An archaeologist who studied Keezhadi"], "She was the queen of Sivaganga, remembered for her courage, leadership and resistance against British rule."),
 ("What qualities made her an important historical personality?", "Courage, leadership and determination", ["Wealth and beauty", "Skill in trade and music", "Patience and silence"], "She is remembered for her courage, leadership and resistance; her determination made her an important figure."),
 ("What is the harvest festival celebrated in Tamil Nadu?", "Pongal", ["Deepavali", "Onam", "Karthigai Deepam"], "Pongal, the harvest festival, is celebrated to express gratitude to nature, farmers and cattle."),
 ("Which of these are cultural practices associated with Pongal?", "Drawing kolams, cooking sweet Pongal, wearing colourful clothes and folk dances", ["Lighting crackers, exchanging sweets and drawing rangoli only", "Fasting, boat races and carrying lamps", "Visiting museums and writing reports"], "Families decorate their houses with kolams, prepare sweet Pongal, wear colourful clothes, and join folk dances, music and community celebrations."),
 ("Which two archaeological sites or monuments are mentioned in the passage?", "The temples of Thanjavur and the monuments of Mahabalipuram", ["The Taj Mahal and the Red Fort", "Hampi and Ajanta", "The Gateway of India and Qutub Minar"], "The temples of Thanjavur, the monuments of Mahabalipuram and ancient remains at archaeological sites."),
 ("What is an artefact?", "An object made or modified by human beings", ["Writing engraved on stone", "A layer of soil at a site", "A festival custom"], "An artefact is an object made or modified by human beings."),
 ("Who built the Brihadisvara Temple in Thanjavur?", "Rajaraja Chola I", ["Rani Velu Nachiyar", "A Pallava king of Mahabalipuram", "The British government"], "Built during the reign of Rajaraja Chola I in the eleventh century."),
 ("Which two problems threaten cultural heritage?", "Littering and vandalism", ["Tourism and employment", "Festivals and folk dances", "Museums and exhibitions"], "Careless behaviour, littering, vandalism and neglect can damage heritage sites."),
]
act(u3, "K1 Remembering", "K1", 210, "Answer from the passage", [mcq(*x) for x in K1_3])
K2_3 = [
 ("Why is preserving cultural heritage important?", "It connects the present generation with its historical roots", ["It brings tourists and money only", "Old buildings look beautiful", "It stops people from changing their lifestyles"], "Preserving them is essential because they connect the present generation with its historical roots."),
 ("How does the celebration of Pongal reflect the cultural identity of Tamil Nadu?", "It shows gratitude to nature, farmers and cattle, and brings families and communities together", ["It is celebrated in every country in the same way", "It is only about eating sweets", "It is a modern festival with no traditions"], "Pongal expresses gratitude to nature and agricultural labour, and preserves traditions while bringing families and communities together."),
 ("Why should tourists behave responsibly at historical monuments?", "Careless behaviour, littering and vandalism damage heritage sites", ["Monuments are closed to tourists", "Tourists are not allowed to take photographs", "Responsible behaviour makes tickets cheaper"], "Careless behaviour, littering, vandalism and neglect can damage heritage sites."),
 ("Which of these are forms of evidence that archaeologists study?", "Inscriptions, pottery, coins and tools", ["Newspapers, films, songs and posters", "Clouds, rivers, rain and wind", "Kolams, sugarcane, mango leaves and flowers"], "Archaeologists study inscriptions, pottery, coins, tools, sculptures and structural remains."),
 ("What does a good cultural commentary combine?", "Information, personal observations, critical thinking and a balanced conclusion", ["Only personal opinions", "Only dates and names", "Generalisations about communities"], "A good cultural commentary combines information, personal observations, critical thinking, and a balanced conclusion."),
]
act(u3, "K2 Understanding", "K2", 220, "Show that you understand the ideas", [mcq(*x) for x in K2_3])
A1_3 = [
 ("What is heritage?", "The history, traditions, monuments and cultural practices inherited from previous generations", ["The study of layers of soil", "Damage done to public property", "Writing engraved on stone"], "Heritage: the history, traditions, monuments, and cultural practices inherited from previous generations."),
 ("What is excavation?", "The systematic process of uncovering buried archaeological remains", ["Protecting a monument from damage", "Writing a report on a museum", "Building a new temple"], "Excavation is the systematic process of uncovering buried remains."),
 ("What is an artefact?", "An object made or modified by human beings", ["A layer of soil at a site", "A festival dish", "A historical personality"], "An artefact is an object made or modified by human beings."),
 ("What is vandalism?", "The deliberate damage or destruction of public property or monuments", ["The study of ancient coins", "Visiting a museum", "Recording oral histories"], "Vandalism: the deliberate damage or destruction of public property, monuments, or other objects."),
 ("What is an inscription?", "Words or symbols engraved on stone, metal or another surface", ["An object found in the soil", "A traditional dress", "A museum gallery"], "An inscription is writing engraved on stone, metal, or another surface."),
 ("What is stratigraphy?", "The study of layers of soil or deposits at an archaeological site", ["The study of festivals", "Writing about historical personalities", "Repairing old buildings"], "Stratigraphy refers to the study of layers of soil or deposits at an archaeological site."),
]
act(u3, "Activity 1: One-line answers", "Vocabulary", 110, "Choose the right definition", [mcq(*x) for x in A1_3], skill="Vocabulary")
task(u3, "K2: Use the words in sentences", "Vocabulary", 140, ["Artefact", "Excavation", "Inscription"],
     intro="Use the words artefact, excavation and inscription in meaningful sentences.",
     guide=[{"h": "Useful expressions for writing about history", "items": ["was born in…", "played a significant role in…", "was known for…", "contributed to…", "led the movement against…", "is remembered for…"]}])
task(u3, "K3 Applying", "K3", 230, [
 "Write a short paragraph of 100–120 words on Rani Velu Nachiyar's contribution to Indian history.",
 "Write a short paragraph about a historical personality from Tamil Nadu, explaining his or her contribution to society.",
 "Write a short descriptive note on a festival celebrated in your locality. Include its purpose, food, dress, customs, and community participation.",
 "Imagine that you are visiting an archaeological site. List five things you would observe to understand its historical importance."],
     intro="Use what you learnt to write about history and culture.",
     guide=[{"h": "Useful expressions", "items": ["was born in…", "played a significant role in…", "was known for…", "contributed to…", "led the movement against…", "is remembered for…"]}])
task(u3, "K4 Analysing", "K4", 240, [
 "Compare the importance of tangible heritage, such as monuments, with intangible heritage, such as festivals and oral traditions.",
 "Analyse how Rani Velu Nachiyar's leadership contributed to resistance against British rule.",
 "Examine the relationship between agriculture, traditional food, and the celebration of Pongal."], intro="Look closely at how ideas are connected.")
task(u3, "K5 Evaluating", "K5", 250, [
 "Do you think traditional festivals should be documented for future generations? Justify your answer.",
 "Evaluate the significance of the Brihadisvara Temple as a historical and architectural monument.",
 "Assess the responsibilities of students and tourists in protecting historical monuments from damage and neglect."], intro="Judge, justify and give reasons.")
task(u3, "Activity 2: Explain the significance", "Practical", 410,
     ["Pongal", "Rani Velu Nachiyar", "Brihadisvara Temple", "Traditional food and dress"],
     intro="Explain in two or three sentences why each of the following is important to Tamil Nadu's cultural identity.")
task(u3, "Activity 3: Write a monument report", "Practical", 420,
     ["Name and location", "Period of construction", "Architectural features", "Historical importance", "Present condition and conservation needs"],
     intro="Visit a nearby historical monument or use reliable reference materials. Write a report of 150–200 words under these headings.",
     guide=[{"h": "Before you write", "items": ["Observe the site carefully and read the information boards.", "Take notes and organise them under the headings.", "See the sample museum report (section 3.2) in the text book."]}])
task(u3, "Activity 3b: Describe your festival from the pictures", "Practical", 425, ["Your description"],
     intro="Describe the festival that you celebrate by connecting the three visuals in the text book (Activity 3).",
     guide=[{"h": "Include", "items": ["Its purpose", "Food", "Dress", "Customs", "Community participation"]}])
task(u3, "Activity 4: Compare and analyse", "Practical", 430,
     ["Comparison chart: tangible and intangible heritage (at least three examples of each)", "How both kinds of heritage contribute to cultural identity", "Your comparative paragraph on archaeological remains and inscriptions (150–200 words)"],
     intro="Part 1: prepare a comparison chart. Part 2: study the three visuals in the text book (an excavation, an inscription and a monument).",
     guide=[{"h": "Instructions for part 2", "items": ["Identify the types of historical evidence represented in each visual.", "Analyse the kinds of information each source may provide about the society.", "Compare the strengths and limitations of material evidence and written inscriptions.", "Explain how the two sources could complement each other in reconstructing the past."]},
            {"h": "Expected outcome", "items": ["Distinguish between material and written sources, interpret their historical significance, and explain how multiple forms of evidence give a fuller understanding of the past."]}])
task(u3, "Activity 5: Heritage conservation debate", "Practical", 440,
     ["Your group's side (support or oppose)", "Your arguments, examples and evidence", "How tourism and heritage conservation can be balanced"],
     intro="Debate the topic: \"The preservation of historical monuments should be given priority over commercial tourism.\"", mode="Two groups",
     guide=[{"h": "How it works", "items": ["The class is divided into two groups.", "One group supports the statement and the other opposes it.", "Use examples, evidence and logical arguments.", "Conclude by evaluating how tourism and heritage conservation can be balanced."]}])
ut = [fill3_q[i] for i in (0, 2, 4)] + [mcq(*K1_3[i]) for i in (0, 6, 7)] + [mcq(*K2_3[i]) for i in (0, 3)] + [mcq(*A1_3[i]) for i in (1, 3)] + [
 mcq("Which heading belongs in a simple museum or monument report?", "Historical Background", ["Call to Action", "Salutation", "Hashtags"], "Organise the information under headings such as Introduction, Historical Background, Major Features, Importance, and Conclusion."),
 tf("The Government Museum in Chennai was established in 1851 and is located in Egmore.", True, "It was established in 1851 and is located in Egmore, Chennai."),
 tf("Pongal is celebrated over two days.", False, "The festival is celebrated over four days: Bhogi, Thai Pongal, Mattu Pongal and Kaanum Pongal."),
]
act(u3, "Unit III test", "Unit test", 300, "One attempt: words, facts and ideas from the unit", ut, purpose="tamil_assessment")

# =====================================================================================  UNIT IV
u4 = unit(4, "Unit IV: Media and Digital Communication",
          "From scrolling to responsible digital communication: platforms, polite comments, awareness posts, ethics and online profiles. Tap an underlined word to hear it.")
W4 = [
 ("Digital platform", "/ˈdɪdʒɪtl ˈplætfɔːm/", "noun", "Use 'on': on a digital platform."),
 ("Social media", "/ˌsəʊʃl ˈmiːdiə/", "noun", "Usually used with a singular verb and no 'the': 'Social media helps students...'; on social media."),
 ("Online news portal", "/ˌɒnlaɪn ˈnjuːz pɔːtl/", "noun", "Read news on an online news portal."),
 ("Blog", "/blɒɡ/", "noun", "Write / read a blog; a blog post. The writer is a blogger."),
 ("Digital content", "/ˌdɪdʒɪtl ˈkɒntent/", "noun", "Uncountable: create digital content (not 'contents'). Stress: CONtent."),
 ("Reliable source", "/rɪˌlaɪəbl ˈsɔːs/", "noun", "Consult / check a reliable source. Opposite: an unreliable source."),
 ("Verify", "/ˈverɪfaɪ/", "verb", "Verify the facts / a claim / a source. Noun: verification."),
 ("Misinformation", "/ˌmɪsɪnfəˈmeɪʃn/", "noun", "Uncountable: spread misinformation (not 'a misinformation')."),
 ("Current affairs", "/ˌkʌrənt əˈfeəz/", "noun", "Always plural: keep up with current affairs."),
 ("Publication date", "/ˌpʌblɪˈkeɪʃn deɪt/", "noun", "Check the publication date of an article before using it."),
 ("Comment", "/ˈkɒment/", "noun, verb", "Post / write a comment on an article; comment on something."),
 ("Response", "/rɪˈspɒns/", "noun", "A response to a message. The verb is 'respond to'."),
 ("Point of view", "/ˌpɔɪnt əv ˈvjuː/", "noun", "From my point of view...; respect someone's point of view. Plural: points of view."),
 ("Constructive feedback", "/kənˌstrʌktɪv ˈfiːdbæk/", "noun", "Uncountable: give / offer constructive feedback (not 'feedbacks')."),
 ("Disagreement", "/ˌdɪsəˈɡriːmənt/", "noun", "A disagreement about / over something; disagreement with someone."),
 ("Respectful language", "/rɪˌspektfl ˈlæŋɡwɪdʒ/", "noun", "Use respectful language in comments and replies."),
 ("Perspective", "/pəˈspektɪv/", "noun", "From another perspective; consider a different perspective."),
 ("Clarify", "/ˈklærəfaɪ/", "verb", "Could you clarify what you mean? Noun: clarification."),
 ("Acknowledge", "/əkˈnɒlɪdʒ/", "verb", "Acknowledge someone's concern / a source. Stress on the second syllable: acKNOWledge."),
 ("Netiquette", "/ˈnetɪket/", "noun", "Net + etiquette. Uncountable: follow netiquette."),
 ("Social awareness", "/ˌsəʊʃl əˈweənəs/", "noun", "Raise / promote social awareness."),
 ("Awareness campaign", "/əˈweənəs kæmˌpeɪn/", "noun", "Launch / run an awareness campaign on road safety."),
 ("Caption", "/ˈkæpʃn/", "noun", "Write a caption for a photo or post."),
 ("Call to action", "/ˌkɔːl tʊ ˈækʃn/", "noun", "Often shortened to CTA. Plural: calls to action."),
 ("Hashtag", "/ˈhæʃtæɡ/", "noun", "Add / use a hashtag; written without spaces: #SaveWater."),
 ("Engagement", "/ɪnˈɡeɪdʒmənt/", "noun", "Audience engagement; increase engagement."),
 ("Audience", "/ˈɔːdiəns/", "noun", "Target audience. Can take a singular or plural verb."),
 ("Persuasive", "/pəˈsweɪsɪv/", "adjective", "A persuasive message / argument. Verb: persuade."),
 ("Accessible content", "/əkˌsesəbl ˈkɒntent/", "noun", "Make content accessible (to everyone), e.g. add captions to videos."),
 ("Public awareness", "/ˌpʌblɪk əˈweənəs/", "noun", "Raise public awareness about / of an issue."),
 ("Digital ethics", "/ˌdɪdʒɪtl ˈeθɪks/", "noun", "Ethics takes a plural verb when it means moral principles."),
 ("Privacy", "/ˈprɪvəsi/", "noun", "Respect / protect someone's privacy. Also pronounced /ˈpraɪvəsi/."),
 ("Consent", "/kənˈsent/", "noun", "Obtain / give consent; with someone's consent."),
 ("Copyright", "/ˈkɒpiraɪt/", "noun", "Respect copyright; protected by copyright. Not 'copywrite'."),
 ("Plagiarism", "/ˈpleɪdʒərɪzəm/", "noun", "Uncountable. Verb: plagiarise. Always acknowledge your sources."),
 ("Cyberbullying", "/ˈsaɪbəbʊliɪŋ/", "noun", "Uncountable: prevent / report cyberbullying."),
 ("Offensive language", "/əˌfensɪv ˈlæŋɡwɪdʒ/", "noun", "Avoid offensive language. Verb: offend someone."),
 ("Fact-checking", "/ˈfækt tʃekɪŋ/", "noun", "Written with a hyphen. A person who does it is a fact-checker."),
 ("Digital footprint", "/ˌdɪdʒɪtl ˈfʊtprɪnt/", "noun", "Everything you post becomes part of your digital footprint."),
 ("Responsible sharing", "/rɪˌspɒnsəbl ˈʃeərɪŋ/", "noun", "Share responsibly: check accuracy, relevance and effects first."),
 ("Online profile", "/ˌɒnlaɪn ˈprəʊfaɪl/", "noun", "Create / update your online profile."),
 ("Bio (biography)", "/ˈbaɪəʊ/ · /baɪˈɒɡrəfi/", "noun", "A short bio for a website; a biography is a full life story."),
 ("Professional identity", "/prəˌfeʃənl aɪˈdentəti/", "noun", "Build / establish a professional identity."),
 ("Authentic", "/ɔːˈθentɪk/", "adjective", "Genuine and true; noun: authenticity."),
 ("Relevant", "/ˈreləvənt/", "adjective", "Relevant to something. Opposite: irrelevant."),
 ("Skill set", "/ˈskɪl set/", "noun", "Also written 'skillset'. My skill set includes..."),
 ("Highlight", "/ˈhaɪlaɪt/", "verb", "Highlight your skills / achievements. Also a noun: the highlight of the day."),
 ("Personal branding", "/ˌpɜːsənl ˈbrændɪŋ/", "noun", "Uncountable. How you present your identity and strengths."),
 ("Collaboration", "/kəˌlæbəˈreɪʃn/", "noun", "In collaboration with someone. Verb: collaborate."),
 ("Concise", "/kənˈsaɪs/", "adjective", "Clear and brief: a concise bio. Noun: concision."),
]
book4 = json.load(open(os.path.join(ROOT, "content", "unit4", "book.json"), encoding="utf-8"))
V4 = {b["w"]: b for b in book4["blocks"] if b["t"] == "vocab"}
assert len(V4) == 50, len(V4)
rows = []
for w, ipa, pos, us in W4:
    key = "Factchecking" if w == "Fact-checking" else w
    b = V4[key]
    rows.append((w, ipa, pos, b["m"], b["e"], us))
words(u4, rows)
box4 = ["verify", "netiquette", "consent", "caption", "concise", "misinformation", "perspective", "copyright", "audience", "digital footprint"]
fill4 = [
 ("We should ______ the facts before sharing an online news report.", "verify", "Verify: to check whether something is true or accurate."),
 ("Polite behaviour on the internet is known as ______.", "netiquette", "Netiquette: accepted standards of polite behaviour on the internet."),
 ("Obtain ______ before uploading another person's photograph.", "consent", "Consent: permission given voluntarily."),
 ("A short description accompanying an image is called a ______.", "caption", "Caption: a short text accompanying an image or post."),
 ("An online bio should be clear and ______.", "concise", "Concise: expressed clearly in a few words."),
 ("False or inaccurate information is known as ______.", "misinformation", "Misinformation: false or inaccurate information shared regardless of intent."),
 ("Consider the issue from another person's ______.", "perspective", "Perspective: a particular way of understanding a situation."),
 ("We must respect ______ when using another person's creative work.", "copyright", "Copyright: legal protection for original creative work."),
 ("Identify the target ______ before creating a campaign.", "audience", "Audience: the people for whom a message or content is intended."),
 ("Our online activities contribute to our ______.", "digital footprint", "Digital footprint: the trail of information a person leaves through online activities."),
]
act(u4, "Activity 1: Fill in the blanks", "Vocabulary", 110, "Box: verify, netiquette, consent, caption, concise, misinformation, perspective, copyright, audience, digital footprint",
    from_box(fill4, box4), skill="Vocabulary")
act(u4, "Activity 2: Match the words with their meanings", "Vocabulary", 120, "Ethics, feedback and online profiles", [
 match("Match the words with their meanings.",
  [("Plagiarism", "Presenting another person's work as one's own"), ("Consent", "Permission given voluntarily"),
   ("Constructive feedback", "Suggestions intended to improve something"), ("Hashtag", "A symbol and term used to categorise online content"),
   ("Bio", "A short description of a person's background")],
  "1. Plagiarism – c, 2. Consent – a, 3. Constructive feedback – b, 4. Hashtag – e, 5. Bio – d.")], skill="Vocabulary")
task(u4, "Activity 3: Use the expressions", "Vocabulary", 130, [
 "You disagree with a friend's comment about a social issue.",
 "You want to correct an inaccurate online claim.",
 "You want to appreciate a student's awareness post.",
 "You want permission to use a photograph.",
 "You want to encourage people to participate in a cleanliness campaign."],
     intro="Write one appropriate sentence for each situation.",
     guide=[{"h": "Useful expressions for digital communication", "items": [
      "Agreeing politely: \"I agree with your point because…\"", "Disagreeing respectfully: \"I understand your perspective, but I have a different opinion.\"",
      "Asking for clarification: \"Could you please clarify what you mean?\"", "Correcting misinformation: \"This information may need verification. Here is a reliable source.\"",
      "Giving feedback: \"Thank you for sharing your views. One suggestion is…\"", "Showing appreciation: \"Thank you for bringing this important issue to our attention.\"",
      "Encouraging participation: \"Let us work together to make a difference.\"", "Promoting awareness: \"Small actions can lead to meaningful change.\"",
      "Protecting privacy: \"Please obtain permission before sharing personal photographs.\"", "Ending a discussion politely: \"Thank you for the discussion. I appreciate your perspective.\""]}])
K1_4 = [
 ("Which platform is commonly used to publish personal articles and opinions?", "A blog", ["An online news portal", "A hashtag", "A publication date"], "Blogs allow individuals to express their opinions, share experiences, and discuss specific topics in greater detail."),
 ("What does the term netiquette refer to?", "Accepted standards of polite behaviour on the internet", ["A website that publishes news", "A short text under a picture", "The trail of information we leave online"], "Netiquette: accepted standards of polite behaviour on the internet."),
 ("What is a short description accompanying an online image called?", "A caption", ["A bio", "A hashtag", "A comment"], "Caption: a short text accompanying an image or post."),
 ("Which term refers to checking the accuracy of information?", "Fact-checking (verifying)", ["Plagiarism", "Engagement", "Personal branding"], "Fact-checking: the process of checking whether claims are accurate. To verify is to check whether something is true."),
 ("What is the main purpose of a call to action?", "To encourage the audience to take a specific step", ["To list the sources of a post", "To describe a person's background", "To categorise online content"], "Call to action: a statement encouraging the audience to take a specific step."),
 ("A short description of a person's background and interests is called a ______.", "bio", ["caption", "hashtag", "blog"], "Bio (biography): a short description of a person's background, interests, or achievements."),
 ("Obtaining ______ is important before publishing another person's photograph.", "consent", ["copyright", "engagement", "feedback"], "Obtain consent before publishing someone's photograph."),
 ("The trail of information left by online activities is called a digital ______.", "footprint", ["platform", "content", "profile"], "Digital footprint: the trail of information a person leaves through online activities."),
 ("False or inaccurate information is known as ______.", "misinformation", ["netiquette", "perspective", "current affairs"], "Misinformation: false or inaccurate information shared regardless of intent."),
 ("A word or phrase preceded by the # symbol is called a ______.", "hashtag", ["caption", "comment", "headline"], "Hashtag: a word or phrase preceded by the # symbol to categorise online content."),
 ("Identify the term: a website that publishes news and current affairs.", "Online news portal", ["Blog", "Online profile", "Social media"], "Online news portal: a website that publishes news and current affairs."),
 ("Identify the term: a statement that encourages people to take action.", "Call to action", ["Caption", "Disagreement", "Hashtag"], "Call to action: a statement encouraging the audience to take a specific step."),
 ("Identify the term: the legal protection given to original creative work.", "Copyright", ["Consent", "Privacy", "Plagiarism"], "Copyright: legal protection for original creative work."),
 ("Identify the term: a collection of information about a person on an online platform.", "Online profile", ["Digital footprint", "Online news portal", "Skill set"], "Online profile: a collection of information about a person on a digital platform."),
 ("Identify the term: suggestions offered to help someone improve their work.", "Constructive feedback", ["Disagreement", "Response", "Offensive language"], "Constructive feedback: suggestions intended to improve something."),
]
act(u4, "K1 Remembering", "K1", 210, "Exercises 1, 2 and 3: recall terms and practices", [mcq(*x) for x in K1_4])
K2_4 = [
 ("Which is a difference between social media and online news portals?", "Social media lets users create and share content and join discussions; news portals publish news and current affairs", ["Social media only publishes official news; news portals only share photographs", "There is no difference between them", "News portals cannot be read on a phone"], "Social media platforms help us connect, share information and participate in discussions; online news portals provide news and current affairs."),
 ("Why should users verify information before sharing it?", "To avoid spreading misinformation: check the source, date and evidence first", ["Because verified posts get more likes", "Because sharing is not allowed without a hashtag", "To make the post longer"], "We should check the source, the publication date, and the evidence provided... We must not forward unverified news."),
 ("Why is polite language important in online discussions?", "Behind every account is a person; we can disagree without attacking them", ["Polite posts are shorter", "Rude language is faster to type", "Polite language is only needed in emails"], "We should remember that behind every account is a person. Even when we disagree, we can express our views politely."),
 ("What is the difference between misinformation and plagiarism?", "Misinformation is false information; plagiarism is presenting someone else's work as your own", ["They mean the same thing", "Misinformation is copying; plagiarism is false news", "Both mean sharing photographs without permission"], "Misinformation: false or inaccurate information. Plagiarism: presenting another person's work or ideas as one's own."),
 ("Why should an online profile be concise and authentic?", "So that it is clear, genuine and relevant without revealing too much personal information", ["So that it can list every personal detail", "So that it sounds better than the truth", "So that nobody reads it"], "An online profile should be clear, authentic, and relevant to its purpose. Avoid sharing sensitive personal details."),
]
act(u4, "K2 Understanding", "K2", 220, "Exercise 4: explain digital communication practices", [mcq(*x) for x in K2_4])
task(u4, "K3 Exercise 6: Rewrite the comments politely", "K3", 230, [
 "\"Your opinion is foolish.\"", "\"You don't know anything about this issue.\"", "\"This post is useless.\"",
 "\"Stop spreading such nonsense.\"", "\"Your idea will never work.\""], intro="Rewrite each comment using respectful language.")
task(u4, "K3 Exercise 7: Create a social awareness post", "K3", 232,
     ["Heading", "Caption (30–50 words)", "Two practical suggestions", "Hashtag", "Call to action"],
     intro="Situation: your college wants to reduce the use of single-use plastics on campus. Prepare a social media post.")
task(u4, "K3 Exercise 8: Write an online bio", "K3", 234, ["Your bio (50–80 words)"],
     intro="Write a 50–80-word online bio for a college student interested in communication, digital media, and social awareness.")
task(u4, "K4 Exercise 9: Analyse the online interaction", "K4", 240, [
 "Identify two inappropriate expressions in the interaction.",
 "Explain why the responses are ineffective.",
 "Distinguish between criticism of an idea and a personal attack.",
 "Rewrite both comments constructively.",
 "Suggest two guidelines that could prevent similar conflicts."],
     intro="A student publishes an awareness poster about road safety. Another student comments, \"This is a stupid campaign. Nobody cares about road safety.\" The original poster creator responds, \"You are ignorant and should never comment on my posts.\"")
task(u4, "K4 Exercise 10: Compare digital content", "K4", 242, [
 "Which post is more responsible, and why?",
 "What makes Post A unreliable?",
 "How does Post B encourage verification?"],
     intro="Post A: \"A shocking new rule will affect every student tomorrow! Share this immediately before it is deleted!\" (no source; urgency without evidence). Post B: \"Please check the official college announcement for information about tomorrow's schedule. Refer to the latest notice for confirmation.\"")
task(u4, "K5 Exercise 11: Evaluate an ethical dilemma", "K5", 250, [
 "Is the poster's popularity sufficient to justify the student's actions? Explain.",
 "Identify the ethical concerns involved.",
 "Evaluate the importance of consent and copyright.",
 "Recommend appropriate steps before republishing the poster.",
 "Formulate a short code of ethics for student content creators."],
     intro="A student finds an attractive photograph on the internet and uses it in a college awareness poster without checking its copyright status or obtaining permission from the person pictured. The poster receives many likes and shares.")
task(u4, "K5 Exercise 12: Evaluate online profiles", "K5", 252, [
 "Which profile is more appropriate for a college media club?",
 "Evaluate both profiles in terms of clarity, relevance, authenticity, and privacy.",
 "Identify the weaknesses of Profile A.",
 "Suggest two improvements to Profile B.",
 "Write your own professional bio of 50–80 words."],
     intro="Profile A: \"I am the best student in my college. I can do everything perfectly. Contact me at my personal number and visit my home at the weekend.\" Profile B: \"I am an undergraduate student interested in digital communication, creative writing, and community service. I enjoy working in teams and developing content for educational and social awareness initiatives.\"")
task(u4, "Practical 1: Digital platform analysis", "Practical", 410,
     ["Social media post: purpose, audience, language, reliability", "Online news report: purpose, audience, language, reliability", "Blog article: purpose, audience, language, reliability"],
     intro="Select a social media post, an online news report, and a blog article. Identify their purpose, intended audience, language, and reliability indicators. (10 marks)")
task(u4, "Practical 2: Polite online interaction", "Practical", 420,
     ["Student A: the different opinion", "Student B: the polite reply, a question to clarify, and constructive feedback"],
     intro="In pairs, role-play an online disagreement. One student expresses a different opinion; the other responds politely, asks for clarification, and offers constructive feedback. (10 marks)", mode="Pair")
task(u4, "Practical 3: Social awareness campaign", "Practical", 430,
     ["Topic", "Poster text", "Caption", "Hashtag", "Call to action"],
     intro="Create a digital poster and caption on road safety, plastic pollution, cyber safety, or water conservation. Include a hashtag and a call to action. (20 marks)")
task(u4, "Practical 4: Online profile creation", "Practical", 440, ["Your professional student bio"],
     intro="Prepare a professional student bio highlighting your genuine interests, skills, achievements, and goals. Avoid unnecessary personal information. (10 marks)")
task(u4, "Portfolio submission", "Reflection", 505,
     ["One digital platform analysis", "Three polite online responses", "One social awareness poster with its caption", "A short digital ethics checklist", "A professional online bio"],
     intro="Submit your portfolio for Unit IV.")
task(u4, "Self-assessment checklist", "Reflection", 510, [
 "I can distinguish between social media, online news portals, and blogs.", "I can write polite comments and responses.",
 "I can create a social awareness post with a suitable caption and call to action.", "I can identify ethical concerns in digital communication.",
 "I can prepare a concise and professional online bio.", "I can verify information and respect privacy and copyright."],
     intro="Tick the appropriate response after completing the unit.", kind="checklist")
ut = [from_box(fill4, box4)[i] for i in (0, 2, 7)] + [mcq(*K1_4[i]) for i in (1, 4, 9, 12)] + [mcq(*K2_4[i]) for i in (1, 3)] + [
 mcq("Which reply disagrees respectfully?", "\"I understand your point of view, but I have a different opinion.\"", ["\"Your opinion is completely foolish.\"", "\"Stop spreading such nonsense.\"", "\"You don't know anything about this issue.\""], "This expresses disagreement without attacking the other person."),
 tf("Before posting, we should obtain permission before using someone else's photograph.", True, "We must... obtain permission before using someone else's photograph."),
 tf("An online profile should include your exact location and private contact number.", False, "Avoid sharing sensitive personal details such as passwords, private contact information, or your exact location publicly."),
]
act(u4, "Unit IV test", "Unit test", 300, "One attempt: words and ideas from the unit", ut, purpose="tamil_assessment")

# =====================================================================================  UNIT V
u5 = unit(5, "Unit V: Public Speaking and Debate",
          "A group discussion: introducing yourself, short speeches, social issues and SDGs, agreeing and disagreeing, and a simple debate. Tap an underlined word to hear it.")
W5 = {
 "Introduction": ("/ˌɪntrəˈdʌkʃn/", "noun", "A self-introduction is about you; the introduction of a speech presents the topic."),
 "Moderator": ("/ˈmɒdəreɪtə/", "noun", "The moderator introduces the motion and keeps the debate fair."),
 "Participant": ("/pɑːˈtɪsɪpənt/", "noun", "A participant in a debate. Verb: participate in something."),
 "Perspective": ("/pəˈspektɪv/", "noun", "Consider different perspectives; from another perspective."),
 "Transition": ("/trænˈzɪʃn/", "noun", "Transition expressions: first of all, furthermore, for example, on the other hand, to conclude."),
 "Fluency": ("/ˈfluːənsi/", "noun", "Uncountable. Adjective: fluent ('She is fluent in English')."),
 "Emphasis": ("/ˈemfəsɪs/", "noun", "Place / put emphasis on something. Verb: emphasise."),
 "Rebuttal": ("/rɪˈbʌtl/", "noun", "Offer a rebuttal to an argument. Verb: rebut."),
 "Motion": ("/ˈməʊʃn/", "noun", "Support / oppose the motion. In a debate, 'the motion' is the statement being debated."),
 "Evidence": ("/ˈevɪdəns/", "noun", "Uncountable: a piece of evidence (not 'an evidence'). Use reliable evidence."),
 "Counterargument": ("/ˈkaʊntərɑːɡjumənt/", "noun", "Anticipate / answer a counterargument."),
 "Perseverance": ("/ˌpɜːsɪˈvɪərəns/", "noun", "Uncountable. Public speaking develops through preparation, practice, feedback and perseverance."),
}
book5 = json.load(open(os.path.join(ROOT, "content", "unit5", "book.json"), encoding="utf-8"))
V5 = [b for b in book5["blocks"] if b["t"] == "vocab"]
assert [b["w"] for b in V5] == list(W5), [b["w"] for b in V5]
words(u5, [(b["w"], *W5[b["w"]][:2], b["m"], b["e"], W5[b["w"]][2]) for b in V5] + [
 ("Debate", "/dɪˈbeɪt/", "noun, verb", "A formal discussion in which speakers take opposing positions on a motion", "In a debate, participants take opposing positions and defend them with arguments and evidence.", "Hold / take part in a debate; debate a topic (no 'about' after the verb)."),
 ("Group discussion", "/ˌɡruːp dɪˈskʌʃn/", "noun", "A discussion in which participants explore different views and work towards a shared understanding", "In a group discussion, you can express your genuine opinion and revise it.", "Often shortened to GD. Take part in a group discussion."),
 ("Affirmative", "/əˈfɜːmətɪv/", "adjective, noun", "The side in a debate that supports the motion", "The affirmative speaker will support the motion.", "The affirmative (for) and the negative (against)."),
 ("Eye contact", "/ˈaɪ ˌkɒntækt/", "noun", "Looking directly at the people you are speaking to", "We should maintain appropriate eye contact and avoid reading every sentence.", "Make / maintain / avoid eye contact."),
 ("Sustainable Development Goals", "/səˌsteɪnəbl dɪˈveləpmənt ɡəʊlz/", "noun", "The seventeen goals set by the United Nations, such as Quality Education and Climate Action", "SDG 4 focuses on Quality Education and SDG 13 on Climate Action.", "Usually shortened to SDGs: SDG 4, SDG 5..."),
 ("Self-introduction", "/ˌself ɪntrəˈdʌkʃn/", "noun", "A short talk in which you tell people who you are", "A self-introduction is different from an argument.", "Greet, give your name and background, mention your interests, and say why you are taking part."),
])
K1_5 = [
 ("Which five speaking skills do the participants discuss?", "Introducing ourselves, short speeches, choosing topics, agreeing and disagreeing, and debating", ["Reading, writing, listening, grammar and vocabulary", "Notices, memos, emails, resumes and reports", "Captions, hashtags, blogs, bios and posters"], "Anitha suggests five skills: introducing ourselves, delivering a short speech, choosing suitable topics, expressing agreement and disagreement, and participating in a debate."),
 ("What are the three main parts of a short speech?", "An introduction, a body and a conclusion", ["A greeting, a question and a fact", "A motion, a rebuttal and a vote", "A title, a caption and a hashtag"], "Ezhil: a good speech needs three parts: an introduction, a body, and a conclusion."),
 ("What does SDG stand for?", "Sustainable Development Goal", ["Social Discussion Group", "Students' Debate Guide", "Speech Delivery Goal"], "The United Nations Sustainable Development Goals, commonly known as the SDGs."),
 ("Which four SDGs are mentioned in the discussion?", "Quality Education, Gender Equality, Climate Action and Reduced Inequalities", ["Space Travel, Free Wi-Fi, Fast Food and Fashion", "Sports, Music, Films and Games", "Banking, Insurance, Tourism and Trade"], "Divya mentions SDG 3, 4, 5, 8, 10, 12, 13 and 16, including Quality Education (4), Gender Equality (5), Reduced Inequalities (10) and Climate Action (13)."),
 ("Who acts as the moderator in the model debate?", "Divya", ["Anitha", "Charan", "Ezhil"], "Anitha: \"Divya, please act as the moderator.\""),
 ("What is a rebuttal?", "A response that challenges an opposing argument", ["A polite greeting at the start of a speech", "A proposition to be debated", "The ability to speak smoothly"], "Rebuttal: a response that challenges an opposing argument."),
 ("Which expression is used to introduce a topic?", "\"Today, I would like to draw your attention to…\"", ["\"I completely agree with your argument because…\"", "\"To conclude…\"", "\"I respect your view, but I have a different opinion.\""], "Introducing a topic: \"Today, I would like to draw your attention to…\""),
 ("Which two methods of practising a speech does Farah suggest?", "Practising in front of a mirror and recording yourself on a mobile phone", ["Memorising every word and reading from paper", "Speaking as fast as possible and skipping pauses", "Avoiding eye contact and looking at the floor"], "Farah: \"You can practise in front of a mirror or record your speech on your mobile phone.\""),
]
act(u5, "K1 Remembering", "K1", 210, "Recall facts from the group discussion", [mcq(*x) for x in K1_5])
K2_5 = [
 ("Why does Bala feel nervous about public speaking?", "When he stands in front of his classmates, he forgets his name and the points he wants to share", ["He does not like his classmates", "He has never spoken English", "He thinks debates are a waste of time"], "Bala: \"Whenever I stand in front of my classmates, I feel nervous. Sometimes, I forget even my name and the points I want to share.\""),
 ("Why should a speaker use transition expressions?", "They connect ideas and make the speech more organised", ["They make the speech longer", "They replace the conclusion", "They are needed only in writing"], "Charan: these expressions connect our ideas and make our speeches more organised."),
 ("What is the difference between a group discussion and a debate?", "A discussion explores views towards a shared understanding; a debate defends opposing positions on a motion", ["A debate has no rules; a discussion has a moderator", "They are exactly the same", "A group discussion always has a winner"], "Farah explains that in a group discussion participants work towards a shared understanding, while in a debate they take opposing positions on a clearly stated motion."),
 ("Why should speakers use reliable sources when discussing social issues?", "So that they do not invent statistics or repeat unverified information", ["So that the speech becomes very long", "So that they can read every sentence aloud", "Because the moderator asks for a list of books"], "Anitha: \"We should not invent statistics or repeat unverified information.\""),
 ("How does respectful disagreement improve communication?", "It focuses on the idea, not the person, so the discussion can continue", ["It ends the discussion quickly", "It proves the other person wrong", "It avoids giving reasons"], "Charan: focus on the idea rather than the person: \"I understand your point, but I have a different perspective.\""),
 ("Why is it useful to prepare keywords rather than memorise every sentence?", "It helps you speak more naturally and not panic if you forget a sentence", ["Keywords make the speech shorter than one minute", "Memorising is not allowed in class", "Keywords are easier to spell"], "Memorisation can make students anxious when they forget a sentence; preparing keywords helps them speak more naturally."),
 ("Why is the moderator important in a debate?", "The moderator introduces the motion, guides the speakers and keeps the discussion balanced", ["The moderator decides who wins before the debate", "The moderator speaks for the affirmative side", "The moderator writes the speeches"], "Divya introduces the motion, invites each speaker, summarises both sides and asks for final statements."),
 ("Why does Divya conclude that a strong argument requires careful listening?", "Because speakers must respond respectfully to the opposing view", ["Because the audience cannot hear the speakers", "Because listening makes the debate shorter", "Because only the moderator may speak"], "Divya: a strong argument requires relevant reasons, careful listening, and respectful responses."),
]
act(u5, "K2 Understanding", "K2", 220, "Show that you understand the discussion", [mcq(*x) for x in K2_5])
EXPR5 = ["Introducing oneself: \"Good morning, respected moderator and dear participants. My name is…\"", "Introducing a topic: \"Today, I would like to draw your attention to…\"",
         "Giving an opinion: \"In my opinion…\" / \"I firmly believe that…\"", "Adding a point: \"Furthermore…\" / \"In addition to this…\"",
         "Giving an example: \"For instance…\" / \"A good example of this is…\"", "Agreeing: \"I completely agree with your argument because…\"",
         "Partly agreeing: \"I agree to some extent; however…\"", "Disagreeing politely: \"I respect your view, but I have a different opinion.\"",
         "Challenging an argument: \"I would like to question that assumption because…\"", "Concluding: \"To conclude…\" / \"For these reasons, I believe that…\""]
task(u5, "Use the speaking expressions", "Vocabulary", 140,
     ["Introducing a topic", "Giving an opinion", "Adding a point", "Giving an example", "Partly agreeing", "Concluding"],
     intro="Write one sentence of your own for each purpose, on a topic you care about.", guide=[{"h": "Useful expressions for speaking", "items": EXPR5}])
task(u5, "K3 Applying", "K3", 230, [
 "Prepare a one-minute self-introduction suitable for a classroom debate.",
 "Deliver a short speech on the importance of quality education. (Write it here, then deliver it in class.)",
 "Use three expressions of agreement and three expressions of disagreement in original sentences.",
 "Prepare a problem–solution outline on plastic pollution.",
 "Give two arguments supporting the use of AI in education.",
 "Give two arguments opposing the use of AI in education.",
 "Act as a moderator and introduce a classroom debate on social media use.",
 "Respond politely to this statement: \"College students should not be allowed to use mobile phones.\""],
     intro="Use the speaking skills in your own words.", guide=[{"h": "Useful expressions for speaking", "items": EXPR5}])
task(u5, "K4 Analysing", "K4", 240, [
 "Analyse the structure of Charan's argument in favour of AI in education.",
 "Compare Charan's and Ezhil's positions on AI.",
 "Identify the claims, reasons, and proposed solutions in the debate.",
 "Analyse how the participants use expressions to disagree politely.",
 "Examine the relationship between speech preparation and speaking confidence.",
 "Compare the purposes of a self-introduction and a debate opening.",
 "Identify two possible weaknesses in an argument that relies only on personal opinion.",
 "Analyse how the moderator maintains a balanced discussion."], intro="Look closely at how the arguments are built.")
task(u5, "K5 Evaluating", "K5", 250, [
 "Evaluate the effectiveness of Farah's suggested self-introduction structure.",
 "Which participant presents the stronger argument about AI in education? Justify your answer with reasons.",
 "Evaluate the importance of evidence in a classroom debate.",
 "Assess whether memorising a complete speech is the best method for beginners.",
 "Choose one SDG-related topic and justify its suitability for a college debate.",
 "Evaluate the participants' use of respectful language during disagreement.",
 "Which is more effective for developing speaking confidence: individual practice or group practice? Give reasons.",
 "Assess the effectiveness of the model debate and suggest two improvements."], intro="Judge, justify and suggest improvements.")
task(u5, "Group activity: From group discussion to public speaking", "Practical", 405,
     ["Your group's topic", "Your two ideas", "Your polite response to a different opinion", "Your concluding statement", "Your group's affirmative and negative positions for the debate"],
     intro="Work in groups of five or six. Each group prepares and presents a short discussion on one topic, then turns it into a structured debate.", mode="Group of 5 or 6",
     guide=[{"h": "Choose one topic", "items": ["Quality education for all", "Gender equality in higher education", "Artificial intelligence in the classroom", "Climate action and student responsibility", "Social media and young people's well-being", "Responsible consumption and plastic reduction", "Road safety and civic responsibility", "Online misinformation and digital literacy"]},
            {"h": "Each student must", "items": ["Introduce themselves", "Contribute at least two ideas", "Respond to a different opinion politely", "Deliver a short concluding statement"]}])
task(u5, "Activity 1: Introducing yourself and others", "Practical", 410, ["Your self-introduction", "Your introduction of your partner"],
     intro="Introduce yourself and another person using simple and polite English.", mode="Pair",
     guide=[{"h": "Instructions", "items": ["Prepare a short self-introduction.", "Include your name, course, interests, strengths, and future goal.", "Work with a partner and learn about their interests.", "Introduce your partner to the class."]},
            {"h": "What your teacher looks for", "items": ["Includes personal details and purpose"]}])
task(u5, "Activity 2: Giving a short speech or talk", "Practical", 420, ["The topic you chose", "Three to five important points", "Your speech (introduction, body and conclusion)"],
     intro="Organise your ideas and deliver a short speech with a beginning, middle and conclusion.", minutes=2,
     guide=[{"h": "Choose one topic", "items": ["The Importance of Education", "The Value of Reading", "The Importance of Time Management", "The Role of Students in Society", "The Benefits of Learning English"]},
            {"h": "Instructions", "items": ["Select one topic.", "Write three to five important points.", "Prepare an introduction, body, and conclusion.", "Practise speaking aloud.", "Deliver your speech without reading every sentence."]},
            {"h": "What your teacher looks for", "items": ["Has an effective opening and conclusion"]}])
task(u5, "Activity 3: Speaking on social issues and SDGs", "Practical", 430,
     ["Topic and related SDG", "What is the problem?", "What are its causes?", "How does it affect people?", "What solutions can we suggest?", "What can college students do?"],
     intro="Express ideas about a social issue and suggest practical solutions.", mode="Small group (3–4 minutes)",
     guide=[{"h": "Choose one topic", "items": ["Quality Education for All (SDG 4)", "Gender Equality (SDG 5)", "Good Health and Well-being (SDG 3)", "Reducing Plastic Pollution (SDG 12 and SDG 14)", "Climate Action (SDG 13)", "Reducing Inequality (SDG 10)", "Responsible Use of Social Media (several SDGs, depending on the issue)"]},
            {"h": "What your teacher looks for", "items": ["Gives a relevant problem and practical solution"]}])
task(u5, "Activity 4: Expressing agreement and disagreement", "Practical", 440,
     ["The statement you discussed", "Student A's opinion", "Student B's reply (agree or disagree politely, with a reason)"],
     intro="Express opinions politely and respond to different viewpoints. Then exchange roles.", mode="Pair (3 minutes)",
     guide=[{"h": "Statements for practice", "items": ["Students should read books every day.", "Mobile phones should be allowed in classrooms.", "Online learning is better than classroom learning.", "Every college student should participate in sports.", "Students should take part in community service."]},
            {"h": "Useful expressions", "items": ["Agreement: I completely agree with you.", "Giving a reason: I agree because…", "Partial agreement: I agree to some extent, but…", "Disagreement: I respectfully disagree because…", "Asking for clarification: Could you explain your point?", "Reaching a conclusion: Both views have some advantages."]},
            {"h": "What your teacher looks for", "items": ["Uses polite expressions and gives reasons"]}])
task(u5, "Activity 5: Participating in a simple debate", "Practical", 450,
     ["Your role (moderator, affirmative, negative or audience)", "Your arguments or notes", "Your concluding statement, or the strongest argument and why"],
     intro="Debate motion: \"Artificial Intelligence Should Be Used in College Education.\"", mode="Whole class",
     guide=[{"h": "Roles", "items": ["One moderator", "Two students supporting the motion", "Two students opposing the motion", "Remaining students as audience members or evaluators"]},
            {"h": "Instructions", "items": ["The moderator introduces the motion.", "The affirmative team presents its arguments.", "The negative team presents its arguments.", "Both teams respond to opposing arguments.", "Each team gives a concluding statement.", "The audience identifies the strongest argument and explains why."]},
            {"h": "What your teacher looks for", "items": ["Presents arguments and responds to opposing views"]}])
task(u5, "Self-assessment checklist", "Reflection", 510, [
 "I can introduce myself in English.", "I can introduce another person.", "I can deliver a short speech.", "I can speak about a social issue.",
 "I can express agreement politely.", "I can disagree without offending others.", "I can give reasons to support my opinion.",
 "I can participate in a simple debate.", "I can listen to others without interrupting.", "I feel more confident speaking English."],
     intro="Tick the appropriate response after completing the unit.", kind="checklist")
ut = [mcq(*K1_5[i]) for i in (1, 2, 4, 5, 7)] + [mcq(*K2_5[i]) for i in (1, 2, 5)] + [
 mcq("Which is the best way to disagree politely?", "\"I understand your point, but I have a different perspective.\"", ["\"You are completely wrong.\"", "\"That is a stupid idea.\"", "\"Stop talking.\""], "Focus on the idea rather than the person."),
 mcq("Which word means 'a proposition to be discussed or debated'?", "Motion", ["Fluency", "Emphasis", "Transition"], "Motion: a proposition to be discussed or debated."),
 tf("For a classroom activity, a speech of one or two minutes is a good starting point.", True, "Farah: a speech of one or two minutes is a good starting point."),
 tf("In a debate, the purpose is only to win.", False, "Divya: the purpose of a debate is not merely to win, but also to examine an issue from different perspectives."),
]
act(u5, "Unit V test", "Unit test", 300, "One attempt: words and ideas from the discussion", ut, purpose="tamil_assessment")

# =====================================================================================  word quizzes (every unit)
def head(w): return re.sub(r"\s*\(.*\)", "", w)
# hand-checked distractors where a random one could also fit the sentence; SKIP: words left out of this quiz
WRONG = {"Moral": ["caption", "headline", "setting"], "Caption": ["heir", "drought", "moral"], "Script": ["drought", "heir", "headline"],
         "Conflict": ["headline", "heir", "caption"], "Stratigraphy": ["relic", "custodian", "patriotism"],
         "Monument": ["patriotism", "perseverance", "custodian"], "Inscription": ["custodian", "vandalism", "perseverance"],
         "Heritage": ["vandalism", "stratigraphy", "excavation"], "Culinary": ["colonial", "tangible", "patriotism"],
         "Archaeology": ["vandalism", "patriotism", "custodian"], "Relic": ["perseverance", "patriotism", "custodian"],
         "Responsible sharing": ["audience", "hashtag", "caption"], "Disagreement": ["publication date", "hashtag", "skill set"],
         "Acknowledge": ["verify", "post", "copy"], "Clarify": ["comment", "caption", "hashtag"], "Verify": ["hashtag", "caption", "comment"],
         "Highlight": ["hide", "verify", "acknowledge"], "Social awareness": ["copyright", "publication date", "skill set"],
         "Rebuttal": ["fluency", "eye contact", "perseverance"], "Fluency": ["motion", "rebuttal", "moderator"],
         "Moderator": ["counterargument", "evidence", "perseverance"], "Perspective": ["fluency", "emphasis", "eye contact"],
         "Motion": ["eye contact", "fluency", "moderator"],
         "Antiquity": ["stratigraphy", "perseverance", "vandalism"], "Artefact": ["excavation", "stratigraphy", "vandalism"],
         "Constructive feedback": ["public awareness", "publication date", "hashtag"], "Personal branding": ["consent", "hashtag", "cyberbullying"],
         "Digital content": ["privacy", "consent", "copyright"], "Professional identity": ["hashtag", "publication date", "cyberbullying"],
         "Plagiarism": ["social media", "hashtag", "caption"], "Publication date": ["collaboration", "hashtag", "cyberbullying"],
         "Concise": ["offensive", "rude", "careless"], "Cyberbullying": ["social awareness", "skill set", "engagement"], "Drought": ["talent", "character", "headline"], "Bio (biography)": ["misinformation", "hashtag", "cyberbullying"],
         "Fact-checking": ["digital footprint", "hashtag", "publication date"], "Online news portal": ["comment", "digital footprint", "hashtag"],
         "Self-introduction": ["eye contact", "fluency", "evidence"], "Headline": ["trust", "heir", "drought"], "Dialogue": ["heir", "drought", "trust"],
         "Offensive language": ["personal branding", "publication date", "engagement"], "Digital platform": ["skill set", "digital footprint", "publication date"],
         "Copyright": ["comment", "offensive language", "engagement"], "Response": ["plagiarism", "cyberbullying", "hashtag"],
         "Engagement": ["consent", "copyright", "privacy"], "Netiquette": ["publication date", "hashtag", "engagement"], "4:Perspective": ["hashtag", "caption", "copyright"],
         "Participant": ["motion", "evidence", "fluency"], "5:Perseverance": ["rebuttal", "motion", "counterargument"],
         "Introduction": ["fluency", "motion", "rebuttal"], "Counterargument": ["fluency", "eye contact", "self-introduction"]}
HOME = {"Caption": 2, "Perspective": 5}      # which unit an override belongs to when the word is in two units
SKIP = {"Persuasive", "Authentic", "Relevant"}
# near-synonyms are never offered as each other's wrong meaning
SIMILAR = [{"Successor", "Heir"}, {"Character", "Trust"}, {"Script", "Dialogue", "Stage directions"}, {"Blog", "Headline", "Call to action"},
           {"Relic", "Artefact", "Antiquity", "Monument"}, {"Archaeology", "Excavation", "Stratigraphy"}, {"Tangible", "Intangible"},
           {"Perspective", "Point of view"}, {"Social awareness", "Public awareness", "Awareness campaign"}, {"Verify", "Fact-checking", "Reliable source"},
           {"Comment", "Response", "Constructive feedback"}, {"Online profile", "Bio (biography)", "Professional identity", "Personal branding"},
           {"Digital platform", "Social media", "Online news portal", "Blog"}, {"Offensive language", "Cyberbullying"}, {"Copyright", "Plagiarism"},
           {"Rebuttal", "Counterargument"}, {"Introduction", "Self-introduction"}, {"Debate", "Motion", "Group discussion"}, {"Perseverance", "Fluency"}]
AVOID = {}
def word_quizzes(u, n_sent):
    V = u["words"]; random.seed(1000 + u["n"])     # each unit's word quizzes stay the same when other content changes
    # 1. meanings (in chunks of at most 25)
    chunks = [V[i:i + 25] for i in range(0, len(V), 25)]
    for c, chunk in enumerate(chunks):
        qa = []
        for v in chunk:
            near = next((g for g in SIMILAR if v["word"] in g), set())
            wrong = random.sample([x["meaning"] for x in V if x is not v and x["word"] not in near], 3)
            qa.append(mcq(f"What does '{head(v['word'])}' mean?", v["meaning"], wrong, f"{head(v['word'])}: {v['meaning']}."))
        t = "Words 1: What does it mean?" if len(chunks) == 1 else f"Words {c + 1}: What does it mean? ({'ABCDE'[c]})"
        act(u, t, "Vocabulary", 150 + c, f"{len(chunk)} words from the unit. Choose the right meaning. Tap a word in the book or the word bank if you need help.", qa, skill="Vocabulary")
    random.seed(2000 + u["n"])
    # 2. use in a sentence: blank the word in its example; options are base forms of words with the same part of speech
    qa = []
    for v in V:
        if v["word"] in SKIP: continue
        h = head(v["word"]); parts = h.split()
        pat = r"\b" + re.escape(parts[0][:max(4, len(parts[0]) - 2)]) + r"[\w-]*" + "".join(r"\s+" + re.escape(x) + r"[\w-]*" for x in parts[1:])
        m = re.search(pat, v["example"], re.I)
        if not m: continue
        s = (v["example"][:m.start()] + "_____" + v["example"][m.end():]).strip()
        pos = v["pos"].split(",")[0]
        same = [x for x in V if x is not v and x["pos"].split(",")[0] == pos and head(x["word"]).lower() not in AVOID.get(v["word"], [])]
        key = f"{u['n']}:{v['word']}"
        drawn = [head(x["word"]).lower() for x in random.sample(same, 3)] if len(same) >= 3 else None
        own = WRONG.get(v["word"]) if HOME.get(v["word"], u["n"]) == u["n"] else None
        wrong = WRONG.get(key) or own or drawn
        if not wrong: continue
        qa.append((v["word"], mcq(f"Choose the word that fits: {s}", h.lower(), wrong, f"'{m.group(0)}' fits: {v['example']}")))
    random.shuffle(qa); qa = [x for _, x in qa[:n_sent]]
    act(u, f"Words {len(chunks) + 1}: Use it in a sentence", "Vocabulary", 160, "Choose the word that completes each sentence.", qa, skill="Vocabulary")

for u, n in ((u2, 15), (u3, 15), (u4, 20), (u5, 15)):
    word_quizzes(u, n)

# =====================================================================================  SQL
def lit(v):
    if v is None: return "null"
    if isinstance(v, (dict, list)): return "'" + json.dumps(v, ensure_ascii=False).replace("'", "''") + "'::jsonb"
    if isinstance(v, int): return str(v)
    return "'" + str(v).replace("'", "''") + "'"

out = ["""-- LIVE LANGUAGE COACH - Tamil portal content: Units II to V
-- Run AFTER schema_v20.sql (any later schema is fine). Safe to run more than once:
-- anything already added (same title, same unit) is skipped, and words keep any recording or edits made by staff.
-- Adds for each unit: the text book (pages that turn), the unit's words, quizzes made from the unit's own
-- exercises, a one-attempt unit test, writing tasks (K3, K4, K5, activities, practicals) and the self-assessment.
do $$ declare me uuid; a uuid; begin
  select id into me from public.profiles where role='researcher' order by created_at limit 1;"""]
summary = []
for u in UNITS:
    U = u["U"]; book_title = f"{U} (text book)"
    out.append(f"\n  -- ================================================================ {U}")
    out.append(f"""  if not exists(select 1 from public.tamil_media where unit={lit(U)} and section='flipbook') then
    insert into public.tamil_media(section,title,intro,url,book_url,unit,sort,status,created_by) values('flipbook',{lit(book_title)},{lit(u['book_intro'])},null,{lit(f"content/unit{u['n']}/book.json")},{lit(U)},{99 + u['n']},'published',me);
  end if;""")
    for v in u["words"]:
        out.append(f"""  insert into public.tamil_vocab(unit,word,ipa,pos,meaning,example,usage,sort,created_by) values({lit(U)},{lit(v['word'])},{lit(v['ipa'])},{lit(v['pos'])},{lit(v['meaning'])},{lit(v['example'])},{lit(v['usage'])},{v['sort']},me)
    on conflict(unit,word) do update set ipa=coalesce(tamil_vocab.ipa,excluded.ipa),pos=coalesce(tamil_vocab.pos,excluded.pos),meaning=coalesce(tamil_vocab.meaning,excluded.meaning),
      example=coalesce(tamil_vocab.example,excluded.example),usage=coalesce(tamil_vocab.usage,excluded.usage);""")
    for x in u["acts"]:
        out.append(f"""  if not exists(select 1 from public.activities where unit={lit(U)} and title={lit(x['title'])}) then
    insert into public.activities(kind,purpose,title,skill,intro,questions,status,sort,created_by,unit,level)
      values('quiz',{lit(x['purpose'])},{lit(x['title'])},{lit(x['skill'])},{lit(x['intro'])},{lit(x['qs'])},'published',{x['sort']},me,{lit(U)},{lit(x['level'])}) returning id into a;
    insert into public.activity_keys(activity_id,keys) values(a,{lit(x['ks'])});
  end if;""")
    for t in u["tasks"]:
        out.append(f"""  if not exists(select 1 from public.tamil_tasks where unit={lit(U)} and title={lit(t['title'])}) then
    insert into public.tamil_tasks(unit,level,title,intro,kind,mode,minutes,guide,questions,sort,status,created_by)
      values({lit(U)},{lit(t['level'])},{lit(t['title'])},{lit(t['intro'])},{lit(t['kind'])},{lit(t['mode'])},{lit(t['minutes'])},{lit(t['guide'])},{lit(t['questions'])},{t['sort']},'published',me);
  end if;""")
    summary.append(f"{U}: {len(u['words'])} words, {len(u['acts'])} quizzes ({sum(len(a['qs']) for a in u['acts'])} questions), {len(u['tasks'])} tasks")
out.append("end $$;\n")
open(os.path.join(ROOT, "database", "content_units2to5.sql"), "w", encoding="utf-8").write("\n".join(out))
json.dump([{k: u[k] for k in ("U", "acts", "tasks", "words")} for u in UNITS], open("/tmp/units_review.json", "w"), ensure_ascii=False, indent=1)
print("\n".join(summary))
