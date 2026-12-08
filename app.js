"use strict";
/* LIVE LANGUAGE COACH  v2  - Supabase-backed. Replace item banks / portfolio text below with your own. */
const CONFIG={url:"https://kjeuwzwbthgzvssiwrqk.supabase.co",key:"sb_publishable_ef0XW6YElc27l5p8D_LHwA_xPTmn8JK"};
const SK=["Listening","Speaking","Reading","Writing","Grammar","Vocabulary"];
const PORTFOLIO={
 researcher:{name:"Maria Kaisar Aaron R",role:"PhD Research Scholar, English",inst:"St. Joseph's College (Autonomous), Tiruchirappalli · Bharathidasan University",
  short:"Maria Kaisar Aaron R is a doctoral researcher in English whose work focuses on coastal, narrative-based English language teaching. He designed this platform to study how place-based stories can support undergraduate learners' English skills and confidence.",
  bio:"Doctoral research scholar in English at St. Joseph's College (Autonomous), Tiruchirappalli, registered with Bharathidasan University. His research develops coastal (Neithal) narrative-based pedagogy for English language teaching, drawing on the stories and landscapes of Tamil Nadu's southern coast. He is fluent in Tamil and English.",
  edu:["Ph.D. in English (ongoing), Bharathidasan University","M.A. English Literature, St. Joseph's College (Autonomous), Tiruchirappalli, 2020–2022 (First Class)","B.A. English Literature, Loyola College, 2017–2020 (First Class)"],
  qual:["UGC NET 2026 (95.26 percentile)","TNSET qualified"],
  items:["Therukoothu / Jama film discourse paper (Emerald / ICSSR)","Ashoka Mitran's The Rat (Mergen)"],
  interests:["English language teaching and flipped learning","Coastal and place-based narrative pedagogy","Postcolonial and decolonial literary studies","Sangam landscape taxonomy and the blue humanities"]},
 guide:{name:"Dr. V. L. Jayapaul",role:"Research Guide · Associate Professor and Dean, School of Languages and Culture",inst:"St. Joseph's College (Autonomous), Tiruchirappalli · Bharathidasan University",
  short:"Dr. V. L. Jayapaul is Associate Professor and Dean of Languages and Culture at St. Joseph's College (Autonomous), Tiruchirappalli, and supervises this doctoral research at Bharathidasan University.",
  bio:"Associate Professor and Dean of Languages and Culture at St. Joseph's College (Autonomous), Tiruchirappalli. He supervises doctoral research in English at Bharathidasan University and guides this study from design through analysis.",
  edu:[],qual:[],items:[],interests:[]}};
const CONTACT={email:"mariakaisaraaron@gmail.com",linkedin:"https://www.linkedin.com/in/maria-kaisar-aaron-r-8b3539151",whatsapp:"",place:"Tiruchirappalli, Tamil Nadu, India"}; // whatsapp: digits with country code, e.g. "919876543210" (empty = hidden)
(function(){const f=document.querySelector("footer");if(f&&!f.querySelector(".social-row")){const d=document.createElement("div");d.className="social-row";d.innerHTML=socialLinks();f.prepend(d)}})();
const PORTALS={student:{label:"Student",icon:"✎",text:"Take your tests, practise the six skills, read feedback and join live classes."},teacher:{label:"Professor",icon:"☰",text:"Unlock skills for your class, score speaking and writing, and send feedback."},researcher:{label:"Researcher",icon:"◉",text:"Manage the study, verify participants, view analytics and export data."}};
const REC={Listening:"Replay the podcast chapters and answer the chapter questions.",Speaking:"Record a 1-minute talk daily and compare it with the model dialogue.",Reading:"Read one short passage a day and note three new words.",Writing:"Write five sentences daily and revise them using the checklist.",Grammar:"Complete the tense and error-correction exercises again.",Vocabulary:"Review the word bank and use each new word in your own sentence."};
const BANK={
 Listening:{passage:"Meena's bus leaves at seven fifteen from the market stop. She must carry her lab coat and two notebooks. The practical exam is in Room 12 on the second floor, and it starts at nine. After the exam she will meet her friend Karthik at the library, not at the canteen, because the canteen closes at noon.",
  q:[["When does Meena's bus leave?",["7:15","7:50","9:00","12:00"],0],["Where is the exam?",["Room 12, second floor","Library","Canteen","Market stop"],0],["What must she carry?",["A lab coat and two notebooks","A laptop","Lunch","A map"],0],["Where will she meet Karthik?",["At the library","At the canteen","At the bus stop","In Room 12"],0],["Why not the canteen?",["It closes at noon","It is far away","It is dirty","It is crowded"],0],["What time does the exam start?",["Nine","Seven","Twelve","Ten"],0]]},
 Reading:{passage:"Tides rise and fall because of the pull of the moon's gravity on the oceans. Along the coast, fishermen read tide tables carefully, since boats can leave the harbour safely only when the water is high. Twice a month, at full moon and new moon, the sun and moon pull together and cause spring tides, which are higher than usual. Because of this, villagers move their nets farther from the shore before those days.",
  q:[["What mainly causes tides?",["The moon's gravity","Strong winds","Fishing boats","Rain"],0],["Why do fishermen read tide tables?",["Boats leave safely only at high water","To sell fish","To find the moon","To mend nets"],0],["When do spring tides occur?",["At full and new moon","Every day","Only in winter","At noon"],0],["Closest in meaning to 'carefully':",["Attentively","Carelessly","Quickly","Loudly"],0],["What can we infer about the villagers?",["They prepare for higher water","They ignore the tides","They leave the village","They stop fishing for ever"],0],["Best title:",["How the Moon Shapes Coastal Life","A Day at Sea","Nets and Boats","Rainy Season"],0]]},
 Grammar:{q:[["She ___ to college every day.",["goes","go","going","gone"],0],["If it rains, we ___ at home.",["will stay","stayed","would stayed","staying"],0],["Which sentence is correct?",["She has finished her work.","She have finished her work.","She finish her work.","She finishing her work."],0],["They ___ dinner when the power went out.",["were having","are having","have had","has"],0],["I have lived here ___ 2019.",["since","for","from","by"],0],["The books are on ___ table.",["the","a","an","some"],0]]},
 Vocabulary:{q:[["'Reluctant' means:",["unwilling","eager","angry","tired"],0],["'Abundant' means:",["plentiful","rare","small","hidden"],0],["Synonym of 'swift':",["fast","slow","heavy","quiet"],0],["The villagers were ___ to the visitors, offering food and shelter.",["hospitable","hostile","careless","distant"],0],["Opposite of 'ancient':",["modern","old","broken","wide"],0],["'Fragile' means:",["easily broken","very strong","very large","shiny"],0]]},
 Speaking:{A:"Introduce yourself and describe your hometown for about one minute.",B:"Describe a festival you enjoy and explain why."},
 Writing:{A:"Write a paragraph (80-100 words) about a person who inspires you.",B:"Write an email to your teacher requesting one day's leave."}};
const ANX=["I feel nervous when I have to speak English in class.","I worry about making mistakes when I use English.","I feel confident when I answer in English.","I get anxious when I do not understand what the teacher says in English.","I avoid speaking English when I can.","I feel relaxed when I write in English.","I worry that other students will laugh at my English.","I feel prepared for English tests."];
const ANX_REVERSE=[2,5,7]; /* indices of positively worded items (reverse-scored). PLACEHOLDER: replace with the validated instrument and its official scoring. */
const TABS={student:[["dash","My learning"],["videos","Video lectures"],["materials","Materials"],["feedback","Feedback"],["live","Live class"],["profile","Profile"]],
 teacher:[["overview","Students"],["videos","Video lectures"],["materials","Materials"],["unlock","Unlock skills"],["assess","Assess"],["live","Live class"]],
 researcher:[["research","Research"],["cohort","Cohort"],["setup","Setup"],["data","Data"],["overview","Students"],["unlock","Unlock skills"],["assess","Assess"],["videos","Video lectures"],["materials","Materials"],["live","Live class"]],
 guide:[["research","Research"],["cohort","Cohort"],["data","Data"]]};
const ROLE_NAME={student:"Student",teacher:"Professor",researcher:"Researcher",guide:"Researcher",tamil:"Tamil student"};

const URLH=new URLSearchParams(location.hash.slice(1));let RECOVERY=URLH.get("type")==="recovery",BOOTED=false;
const AUTH_ERR=URLH.get("error_description");
const db=window.supabase?window.supabase.createClient(CONFIG.url,CONFIG.key):null;
if(db)db.auth.onAuthStateChange(ev=>{if(ev==="PASSWORD_RECOVERY"){RECOVERY=true;if(BOOTED){S={page:"newpass"};render()}}});
const $=id=>document.getElementById(id);
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let selectedSkill="Listening",skillMarks={};let user=null,profile=null,sp=null,settings={phase:"pre",week:1,rubric:{}},S={page:"home",tab:"",test:null,skill:null},mine=null,synthetic=false,channel=null,sessionNow=null,rec={};
const toast=m=>{const t=$("toast");t.textContent=m;t.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display="none",3200)};
async function ok(p){const r=await p;if(r.error){toast(r.error.message);throw r.error}return r.data}
const role=()=>{const r=profile?.role||null;return r&&TV_ROLES.includes(r)&&tvOn()?"tamil":r};
const realRole=()=>profile?.role||null;
/* v27: researcher / professor viewing the Tamil General English Portal with their own account (no new registration) */
const TV_ROLES=["researcher","teacher"];
function tvOn(){try{return sessionStorage.getItem("llc_tview")==="1"}catch{return false}}
function tvSet(on){try{on?sessionStorage.setItem("llc_tview","1"):sessionStorage.removeItem("llc_tview")}catch{}}
const tview=()=>tvOn()&&TV_ROLES.includes(profile?.role);
const pct1=x=>x==null?"-":Math.round(x)+"%";
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const sd=a=>{if(a.length<2)return null;const m=mean(a);return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/(a.length-1))};
const median=a=>{if(!a.length)return null;const s=[...a].sort((x,y)=>x-y),h=s.length>>1;return s.length%2?s[h]:(s[h-1]+s[h])/2};
const fx=(x,d=1)=>x==null||isNaN(x)?"-":x.toFixed(d);


/* ===== v5 Helpers: Audio Feedback, Quotes, Weather/Clock, Skill SVGs ===== */
const QUOTES_LOGIN=[
  "Every coastal tide begins with a single ripple—welcome back to your English journey!",
  "Small daily practice builds lasting fluency. You've got this today!",
  "Language is your bridge to the world. Take one confident step forward."
];
const QUOTES_LOW=[
  "Mistakes are proof you are trying. Review the feedback, breathe, and try again—you are growing!",
  "Every expert started where you are today. Use this buzz as a gentle nudge to level up!",
  "Low scores are just stepping stones. Revisit the coastal module and watch your next score rise!"
];
const QUOTES_GOOD=[
  "Brilliant work! Your steady practice is shining through.",
  "Great score! Keep riding this wave of momentum."
];
let __audioCtx=null;
function getAudioCtx(){
  const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return null;
  if(!__audioCtx)__audioCtx=new Ctx();
  if(__audioCtx.state==="suspended")__audioCtx.resume().catch(()=>{});
  return __audioCtx;
}
document.addEventListener("pointerdown",()=>{getAudioCtx()},{once:true,passive:true});
function playFeedbackSound(good){
  try{
    const ctx=getAudioCtx();if(!ctx)return;
    const now=ctx.currentTime;
    if(good){
      // Ascending celebration chime + synthesized applause bursts
      [523.25,659.25,783.99,1046.5].forEach((freq,i)=>{
        const o=ctx.createOscillator(),g=ctx.createGain();
        o.type="triangle";o.frequency.setValueAtTime(freq,now+i*0.08);
        g.gain.setValueAtTime(0.001,now+i*0.08);
        g.gain.exponentialRampToValueAtTime(0.14,now+i*0.08+0.02);
        g.gain.exponentialRampToValueAtTime(0.001,now+i*0.08+0.34);
        o.connect(g);g.connect(ctx.destination);o.start(now+i*0.08);o.stop(now+i*0.08+0.36);
      });
      const bufLen=Math.floor(ctx.sampleRate*0.09);
      for(let c=0;c<8;c++){
        const buf=ctx.createBuffer(1,bufLen,ctx.sampleRate),data=buf.getChannelData(0);
        for(let k=0;k<bufLen;k++)data[k]=(Math.random()*2-1)*Math.exp(-k/(ctx.sampleRate*0.025));
        const src=ctx.createBufferSource(),flt=ctx.createBiquadFilter(),g=ctx.createGain();
        src.buffer=buf;flt.type="bandpass";flt.frequency.value=1200+Math.random()*900;flt.Q.value=1.2;
        const t=now+c*0.095+Math.random()*0.03;
        g.gain.setValueAtTime(0.22,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.085);
        src.connect(flt);flt.connect(g);g.connect(ctx.destination);src.start(t);
      }
    }else{
      // Unmistakable dual-tone low buzz sound
      [0,0.22].forEach(offset=>{
        [135,142].forEach(freq=>{
          const o=ctx.createOscillator(),flt=ctx.createBiquadFilter(),g=ctx.createGain();
          o.type="sawtooth";o.frequency.setValueAtTime(freq,now+offset);
          flt.type="lowpass";flt.frequency.value=520;
          g.gain.setValueAtTime(0.001,now+offset);
          g.gain.exponentialRampToValueAtTime(0.16,now+offset+0.02);
          g.gain.exponentialRampToValueAtTime(0.001,now+offset+0.19);
          o.connect(flt);flt.connect(g);g.connect(ctx.destination);
          o.start(now+offset);o.stop(now+offset+0.2);
        });
      });
    }
  }catch(e){}
}
function showQuoteModal(kind,scoreLabel=""){
  const m=$("quoteModal");if(!m)return;
  const list=kind==="low"?QUOTES_LOW:kind==="good"?QUOTES_GOOD:QUOTES_LOGIN;
  const q=list[Math.floor(Math.random()*list.length)];
  const cls=kind==="low"?"glow-low":kind==="good"?"glow-good":"";
  const badge=kind==="low"?"Keep Going!":kind==="good"?"Appreciation!":"Welcome Back!";
  m.innerHTML=`<div class="quote-box ${cls}">
    <div class="eyebrow">${badge}</div>
    <h2 id="quoteTitle" style="margin:6px 0">${scoreLabel?esc(scoreLabel):"Daily Motivation"}</h2>
    <blockquote>“${esc(q)}”</blockquote>
    <button type="button" class="primary" onclick="document.getElementById('quoteModal').classList.add('hidden')">Continue</button>
  </div>`;
  m.classList.remove("hidden");
}
const SKILL_SVGS={
  Listening:'<svg viewBox="0 0 56 56" width="44" height="44" fill="none"><rect x="6" y="6" width="44" height="44" rx="14" fill="rgba(92,89,232,0.1)"/><circle cx="24" cy="28" r="5" fill="#5C59E8"/><path class="skill-arc-1" d="M32 20a11 11 0 010 16" stroke="#14B8A6" stroke-width="2.5" stroke-linecap="round"/><path class="skill-arc-2" d="M37 15a18 18 0 010 26" stroke="#5C59E8" stroke-width="2.2" stroke-linecap="round"/></svg>',
  Speaking:'<svg viewBox="0 0 56 56" width="44" height="44" fill="none"><rect x="6" y="6" width="44" height="44" rx="14" fill="rgba(20,184,166,0.12)"/><rect class="eq-bar eq-1" x="15" y="20" width="4" height="18" rx="2" fill="#5C59E8"/><rect class="eq-bar eq-2" x="22" y="14" width="4" height="24" rx="2" fill="#14B8A6"/><rect class="eq-bar eq-3" x="29" y="17" width="4" height="21" rx="2" fill="#5C59E8"/><rect class="eq-bar eq-4" x="36" y="22" width="4" height="16" rx="2" fill="#14B8A6"/></svg>',
  Reading:'<svg viewBox="0 0 56 56" width="44" height="44" fill="none"><rect x="6" y="6" width="44" height="44" rx="14" fill="rgba(92,89,232,0.1)"/><rect x="16" y="15" width="24" height="26" rx="3" stroke="#5C59E8" stroke-width="2" fill="#fff"/><line x1="20" y1="21" x2="36" y2="21" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/><line x1="20" y1="27" x2="34" y2="27" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/><line class="read-scan" x1="18" y1="19" x2="38" y2="19" stroke="#14B8A6" stroke-width="2.5" stroke-linecap="round"/></svg>',
  Writing:'<svg viewBox="0 0 56 56" width="44" height="44" fill="none"><rect x="6" y="6" width="44" height="44" rx="14" fill="rgba(20,184,166,0.12)"/><path class="ink-draw" d="M15 37 Q22 32 28 36 T41 35" stroke="#14B8A6" stroke-width="2.5" stroke-linecap="round"/><g class="pen-glide"><path d="M22 30l12-12 4 4-12 12-5 1 1-5z" fill="#5C59E8"/></g></svg>',
  Grammar:'<svg viewBox="0 0 56 56" width="44" height="44" fill="none"><rect x="6" y="6" width="44" height="44" rx="14" fill="rgba(92,89,232,0.1)"/><line x1="20" y1="22" x2="36" y2="28" stroke="#94A3B8" stroke-width="1.8"/><line x1="20" y1="34" x2="36" y2="28" stroke="#94A3B8" stroke-width="1.8"/><circle class="syntax-node-a" cx="19" cy="21" r="4.5" fill="#5C59E8"/><circle class="syntax-node-b" cx="19" cy="35" r="4.5" fill="#14B8A6"/><circle cx="37" cy="28" r="5" fill="#4338CA"/></svg>',
  Vocabulary:'<svg viewBox="0 0 56 56" width="44" height="44" fill="none"><rect x="6" y="6" width="44" height="44" rx="14" fill="rgba(20,184,166,0.12)"/><line x1="18" y1="33" x2="28" y2="19" stroke="#CBD5E1" stroke-width="1.6"/><line x1="28" y1="19" x2="38" y2="32" stroke="#CBD5E1" stroke-width="1.6"/><circle class="vocab-dot-1" cx="28" cy="19" r="4.5" fill="#5C59E8"/><circle class="vocab-dot-2" cx="18" cy="33" r="4" fill="#14B8A6"/><circle class="vocab-dot-3" cx="38" cy="32" r="4" fill="#5C59E8"/></svg>'
};
let teleTimer=null;
function startTelemetry(){
  clearInterval(teleTimer);
  const tick=()=>{
    const dEl=$("liveDate"),tEl=$("liveTime");
    if(!dEl||!tEl)return;
    const now=new Date();
    dEl.textContent=now.toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric",year:"numeric"});
    tEl.textContent=now.toLocaleTimeString(undefined,{hour:"2-digit",minute:"2-digit",second:"2-digit"});
  };
  tick();teleTimer=setInterval(tick,1000);
  const wEl=$("liveWeather"),lEl=$("liveLoc");
  if(!wEl||!lEl)return;
  const loadWeather=async(lat,lon,fallbackLabel)=>{
    try{
      const [wr,gr]=await Promise.all([
        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`),
        fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`)
      ]);
      const wj=await wr.json(),gj=await gr.json();
      if(wj?.current)wEl.textContent=`${Math.round(wj.current.temperature_2m)}°C · Live`;
      const city=gj?.city||gj?.locality||gj?.principalSubdivision;
      const state=gj?.principalSubdivision;
      lEl.textContent=city?(state&&city!==state?`${city}, ${state}`:city):fallbackLabel;
    }catch(e){lEl.textContent=fallbackLabel;wEl.textContent="29°C · Live";}
  };
  const detectGps=()=>{
    if(!navigator.geolocation){loadWeather(10.7905,78.7047,"Tiruchirappalli, TN");return;}
    lEl.textContent="Locating GPS…";
    navigator.geolocation.getCurrentPosition(
      pos=>loadWeather(pos.coords.latitude.toFixed(4),pos.coords.longitude.toFixed(4),`${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`),
      ()=>loadWeather(10.7905,78.7047,"Tiruchirappalli, TN"),
      {enableHighAccuracy:true,timeout:10000,maximumAge:30000}
    );
  };
  detectGps();
  const locCard=$("liveLocCard");
  if(locCard)locCard.onclick=detectGps;
}

/* ------------------------------------------------------------- navigation */
const LAND=["about","purpose","framework","contact","portals","copyright"];
function go(p,t){
 const a=$("app");
 if(a){a.classList.add("is-leaving");setTimeout(()=>{S.page=p;if(t)S.tab=t;render();a.classList.remove("is-leaving");window.scrollTo({top:0,behavior:"smooth"})},150);}
 else{S.page=p;if(t)S.tab=t;render();}
}
function buildNav(){
 let items;
 if(!user)items=[["home","Home"],["framework","Skills"],["join","Live classes"],["tamil","Tamil portal"],["about","About"],["contact","Contact"],["portals","Log in"]];
 else items=(TABS[role()]||[]).filter(t=>!t[2]).map(([t,l])=>["app:"+t,l]);
 $("nav").innerHTML=items.map(([k,l])=>{const tab=k.startsWith("app:")?k.slice(4):null;const act=tab?(S.page==="app"&&S.tab===tab):(S.page===k);return `<button data-act="nav" data-k="${k}" class="${act?"active":""}">${l}</button>`}).join("");
 $("who").textContent=user?`${profile?.full_name||user.email} · ${ROLE_NAME[role()]||""}`:"Not signed in";
 $("authBtn").textContent=user?"Sign out":"Sign in";
}
async function loadUser(){
 const {data}=await db.auth.getSession();user=data.session?.user||null;
 if(!user){profile=null;sp=null;return}
 profile=await ok(db.from("profiles").select("*").eq("id",user.id).maybeSingle());
 sp=profile?.role==="student"?await ok(db.from("student_profiles").select("*").eq("user_id",user.id).maybeSingle()):null;
 const st=await ok(db.from("app_settings").select("*").eq("id",1).maybeSingle());if(st)settings=st;
}
const homeTab=()=>({student:"dash",teacher:"overview",researcher:"research",guide:"research",tamil:"thome"}[role()]||"dash");

/* ------------------------------------------------------------- render */
async function render(){
 if(!(S.page==="app"&&S.tab==="videos"&&S.video))stopPlayer();
 buildNav();if(user)watchLive();else unwatchLive();const a=$("app");
 try{
  if(S.page==="home"){a.innerHTML=`<div class="view-enter">${landingHome()}</div>`;startTelemetry()}else if(LAND.includes(S.page)){a.innerHTML=`<div class="view-enter">${landingSection(S.page)}</div>`}
  else if(S.page==="portfolio")a.innerHTML=portfolioPage();
  else if(S.page==="tamil")a.innerHTML=`<div class="view-enter">${tamilLanding()}</div>`;
  else if(S.page.startsWith("staff-"))a.innerHTML=staffPage(S.page.slice(6));
  else if(S.page==="login")a.innerHTML=loginPage();
  else if(S.page==="forgot")a.innerHTML=forgotPage();
  else if(S.page==="newpass")a.innerHTML=newPassPage();
  else if(S.page==="register")a.innerHTML=registerPage();
  else if(S.page==="join")a.innerHTML=joinPage();
  else if(S.page==="play")a.innerHTML=playPage();
  else if(S.page==="app"){
   if(!user){go("login");return}
   if(!TABS[role()]?.some(t=>t[0]===S.tab)&&!(role()==="student"&&["test","anx"].includes(S.tab)))S.tab=homeTab();
   buildNav();a.innerHTML='<div class="card muted">Loading…</div>';
   a.innerHTML=await TAB[S.tab]();
  }
 }catch(e){console.error(e);a.innerHTML=`<div class="notice">Something went wrong: ${esc(e.message||e)}<br>If this is a new Supabase project, run schema.sql first.</div>`}
 if(S.after){const f=S.after;S.after=null;f()}
}

/* ------------------------------------------------------------- landing + auth */
function landingHome(){
 const sk=[["Listening","Follow conversations, talks and podcasts, and catch the main idea and the details."],
  ["Speaking","Introduce yourself, take part in discussions, debates and interviews, and speak with confidence."],
  ["Reading","Read articles, stories and reports quickly, and understand what is meant as well as what is said."],
  ["Writing","Write emails, notices, reports, resumes and blogs that are clear, correct and well organised."],
  ["Grammar","Use tense, agreement and sentence structure accurately, so your English sounds natural."],
  ["Vocabulary","Learn useful words with their pronunciation and use them in the right context."]];
 const steps=[["01","Find your level","A short level test places you on the CEFR scale, from A1 to C2."],
  ["02","Learn interactively","Page-turning books, videos, word cards with a teacher's voice, and short lessons."],
  ["03","Practise live","Live polls, quizzes and discussions in class, on your phone, with instant results."],
  ["04","Get feedback","Teachers read your writing and speaking, and you see your progress unit by unit."]];
 return `<div class="hero ld-hero"><div><div class="eyebrow">PROFESSIONAL ENGLISH FORUM</div><h1>Speak fluently. Write effectively.</h1><p>Live Language Coach is an interactive place to learn English: practise all six skills, join live classes, and get feedback from teachers, at your own pace and on your phone.</p><div class="actions"><button class="primary" data-act="nav" data-k="join">Join a live class</button><button class="soft" data-act="nav" data-k="portals">Log in</button><button class="soft" data-act="nav" data-k="framework">Explore the skills →</button></div></div><div class="orb"><svg viewBox="0 0 180 180" width="150" height="150" fill="none"><circle class="orbit-slow" cx="90" cy="90" r="72" stroke="rgba(255,255,255,0.5)" stroke-width="1.5" stroke-dasharray="8 6"/><circle class="orbit-reverse" cx="90" cy="90" r="50" stroke="rgba(94,234,212,0.55)" stroke-width="1.5"/><path class="wave-float" d="M46 94 Q68 74 90 94 T134 94" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg></div></div>

 <div class="live-telemetry" aria-label="Live date, time, weather and location">
   <button type="button" class="tele-item tele-join" data-act="nav" data-k="join" aria-label="Join live class"><div class="tele-icon"><span class="join-dot"></span></div><div><small>Live class</small><strong>Join Live</strong></div><span class="join-arrow">→</span></button>
   <div class="tele-item"><div class="tele-icon">📅</div><div><small>Date</small><strong id="liveDate">--</strong></div></div>
   <div class="tele-item"><div class="tele-icon">🕒</div><div><small>Live Time</small><strong id="liveTime">--</strong></div></div>
   <div class="tele-item"><div class="tele-icon">🌤️</div><div><small>Live Weather</small><strong id="liveWeather">Loading…</strong></div></div>
   <div id="liveLocCard" class="tele-item tele-refresh" title="Tap to refresh GPS location"><div class="tele-icon">📍</div><div><small>Location (tap for GPS)</small><strong id="liveLoc">Detecting…</strong></div></div>
 </div>

 <div class="head"><div class="eyebrow">SIX SKILLS</div><h2>Everything you need to use English with confidence</h2><p>Each skill has its own lessons, practice and feedback. Tap a skill to see how it is taught.</p></div>
 <div class="features three ld-skills">${sk.map(([k,d])=>`<button type="button" class="feature" style="text-align:left" data-act="ldskill" data-k="${k}">${SKILL_SVGS[k]||""}<h3>${k}</h3><p>${d}</p></button>`).join("")}</div>

 <div class="ld-two">
  <div class="card ld-panel"><div class="eyebrow">SPEAK FLUENTLY</div><h3>Find your voice in English</h3><ul class="ld-list"><li>Hear every new word in a teacher's voice and practise saying it</li><li>Self-introductions, short talks and presentations</li><li>Group discussions and debates: agree, disagree and give reasons politely</li><li>Interview practice with useful expressions</li><li>Read-aloud books to build rhythm and fluency</li></ul></div>
  <div class="card ld-panel"><div class="eyebrow">WRITE EFFECTIVELY</div><h3>Write for study, work and life</h3><ul class="ld-list"><li>Emails, notices, memos, letters and reports in the correct format</li><li>Resumes and cover letters that get noticed</li><li>Blogs, stories, dialogues and personal writing</li><li>See your document take shape as you type</li><li>Personal feedback from your teacher on every task</li></ul></div>
 </div>

 <div class="head"><div class="eyebrow">HOW IT WORKS</div><h2>Learn, practise, improve</h2></div>
 <div class="ld-steps">${steps.map(([n,t,d])=>`<div class="card ld-step"><span class="pathway-num">${n}</span><h4>${t}</h4><p>${d}</p></div>`).join("")}</div>

 <div class="head"><div class="eyebrow">LEARNING SPACES</div><h2>Where would you like to start?</h2></div>
 <div class="features three">
   <button class="feature" style="text-align:left" data-act="nav" data-k="join">${SKILL_SVGS.Listening}<h3>Live classes</h3><p>Enter the code from your teacher to join live polls, quizzes and discussions. No account needed.</p></button>
   <button class="feature" style="text-align:left" data-act="tland" data-v="login"><svg viewBox="0 0 56 56" width="44" height="44" fill="none" aria-hidden="true"><rect x="6" y="6" width="44" height="44" rx="14" fill="rgba(165,120,101,0.16)"/><text x="26" y="36" text-anchor="middle" font-family="Noto Sans Tamil, Latha, Nirmala UI, sans-serif" font-size="22" font-weight="700" fill="#8a5f4e">அ</text><circle cx="41" cy="16" r="7" fill="#13A99B"/><text x="41" y="20" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="10" font-weight="800" fill="#fff">A</text></svg><h3>Tamil General English Portal</h3><p>Units, page-turning books, videos, quizzes and writing tasks in general English.</p></button>
   <button class="feature" style="text-align:left" data-act="nav" data-k="portals">${SKILL_SVGS.Grammar}<h3>Learner and teacher login</h3><p>Your lessons, tests, feedback and progress in one place.</p></button>
   <button class="feature" style="text-align:left" data-act="ldcoach">${SKILL_SVGS.Vocabulary}<h3>Word Coach</h3><p>Ask about words, meanings and usage, and practise any time.</p></button>
   <button class="feature" style="text-align:left" data-act="nav" data-k="framework">${SKILL_SVGS.Writing}<h3>The six skills</h3><p>See what each skill covers and how you will practise it.</p></button>
   <button class="feature" style="text-align:left" data-act="nav" data-k="contact">${SKILL_SVGS.Speaking}<h3>Contact</h3><p>Questions about classes or your account? Get in touch.</p></button>
 </div>

 <div class="card ld-cta"><div><h3>Ready to practise?</h3><p class="muted">Join today's live class with your teacher's code, or log in to continue your lessons.</p></div><div class="actions"><button class="primary" data-act="nav" data-k="join">Join a live class</button><button class="soft" data-act="nav" data-k="portals">Log in</button></div></div>`;
}
function landingSection(sec){
 const P=PORTFOLIO,y=new Date().getFullYear();
 const back=`<div class="actions" style="margin:0 0 14px"><button class="outline" data-act="nav" data-k="home">← Back to home</button></div>`;
 const bio=(p,tag)=>`<div class="card"><div class="eyebrow">${tag}</div><h3>${esc(p.name)}</h3><p class="muted">${esc(p.role)}<br>${esc(p.inst)}</p><p>${esc(p.short)}</p></div>`;
 const portal=k=>`<div class="card portal"><i>${PORTALS[k].icon}</i><h3>${PORTALS[k].label} portal</h3><p class="muted">${PORTALS[k].text}</p><button class="primary" data-act="nav" data-k="${k==="student"?"login":"staff-"+k}">${k==="student"?"Student login":PORTALS[k].label+" login"}</button>${k==="student"?`<button class="soft" data-act="nav" data-k="register">Register</button>`:""}</div>`;
 if(sec==="portals")return back+`<div class="head"><div class="eyebrow">LOG IN</div><h2>Choose your portal</h2></div><div class="features three">${["student","teacher","researcher"].map(portal).join("")}</div><div class="card portal tm-portal-card"><i>அ</i><h3>Tamil General English Portal</h3><p class="muted">For Tamil Department students: units, flipbooks, videos, quizzes and writing tasks in general English.</p><button class="primary" data-act="tland" data-v="login">Tamil student login</button><button class="soft" data-act="tland" data-v="register">Register</button></div>`;
 if(sec==="about")return back+`<div class="head"><div class="eyebrow">ABOUT THE WEBSITE</div><h2>What Live Language Coach is</h2></div><div class="card stack"><p>Live Language Coach is a professional English forum where learners build all six skills (listening, speaking, reading, writing, grammar and vocabulary) through interactive lessons, live classes and personal feedback.</p><p>It is designed for college students and anyone who wants to speak English fluently and write it effectively: in class, in interviews and at work. Everything works on a phone, including on mobile data.</p><div class="grid2" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))"><div><b>Interactive</b><p class="muted small">Page-turning books, word cards with a teacher's voice, videos and quizzes with instant answers.</p></div><div><b>Live</b><p class="muted small">Polls, quizzes and discussions during class, with results on the screen as students answer.</p></div><div><b>Personal</b><p class="muted small">Teachers read your writing and speaking and reply to you, and you can see your progress and your CEFR level.</p></div></div><div class="actions"><button class="primary" data-act="nav" data-k="join">Join a live class</button><button class="soft" data-act="nav" data-k="contact">Contact us</button></div></div>`;
 if(sec==="framework"){
  const desc={Listening:"Podcasts, conversations and comprehension.",Speaking:"Recorded responses, dialogues and role-play.",Reading:"Passages, inference and vocabulary in context.",Writing:"Paragraphs, emails and narratives with rubric feedback.",Grammar:"Sentence construction, tense and error correction.",Vocabulary:"Word banks, contextual use and word games."};
  const focus={
    Listening:"Guided listening to conversations, talks and podcasts, with questions before, during and after listening.",
    Speaking:"Low-pressure speaking turns, from self-introductions to discussions, debates and interviews, with useful expressions for each.",
    Reading:"Skimming, scanning and close reading of articles, stories and reports, with questions from remembering to evaluating.",
    Writing:"Step-by-step drafting of emails, notices, reports, resumes and blogs, with the correct format and personal teacher feedback.",
    Grammar:"Short lessons on tense, agreement and sentence structure, practised in context with instant answers.",
    Vocabulary:"Word cards with meaning, pronunciation in a teacher's voice, examples and how to use each word."
  };
  const stages=[
    ["01","Find your level","A short level test on the CEFR scale, from A1 to C2."],
    ["02","Learn","Interactive books, videos, word cards and short lessons."],
    ["03","Practise","Quizzes, live classes and writing and speaking tasks."],
    ["04","Improve","Teacher feedback, unit tests and your progress, step by step."]
  ];
  const m=skillMarks[selectedSkill], fGlow=m==="good"?" glow-good":m==="low"?" glow-low":"";
  return back+`<div class="head"><div class="eyebrow">LEARNING FRAMEWORK</div><h2>Six skills, one pathway</h2><p>Tap a skill to see how it is taught and practised.</p></div>
  <div class="features">${SK.map(k=>{
    const act=k===selectedSkill, km=skillMarks[k], kg=km==="good"?" glow-good":km==="low"?" glow-low":"";
    return `<button type="button" class="feature skill-btn${act?" is-active":""}${kg}" data-act="pickskill" data-k="${k}"><div class="skill-top">${SKILL_SVGS[k]||""}<span class="skill-pill">${act?"Active":"Explore"}</span></div><h3 style="margin:0">${k}</h3><p style="margin:0">${desc[k]}</p></button>`;
  }).join("")}</div>
  <div class="card focus-banner${fGlow}">
    <div style="flex:1;min-width:240px"><div class="eyebrow">${selectedSkill} Module Focus</div><p style="margin:6px 0 0">${focus[selectedSkill]}</p></div>
    <div class="focus-actions">
      <button type="button" class="primary" data-act="nav" data-k="join">Join a live class</button>
    </div>
  </div>
  <div class="card pathway-card">
    <div class="pathway-head"><h3 style="margin:0">Your learning pathway</h3><span class="muted small">Four steps, every unit</span></div>
    <div class="pathway-wrap">
      <div class="pathway-line" aria-hidden="true"></div>
      <div class="pathway-grid">${stages.map(([n,t,d])=>`<div class="pathway-step"><span class="pathway-num">${n}</span><h4>${t}</h4><p>${d}</p></div>`).join("")}</div>
    </div>
  </div>`;
 }
 if(sec==="purpose")return back+`<div class="head"><div class="eyebrow">THE RESEARCH</div><h2>Purpose &amp; Team</h2></div><div class="card"><p>This study investigates how coastal, place-based narratives, taught through a flipped-classroom design, support undergraduate English learning in Tamil Nadu.</p><div class="notice">Participation is part of an academic research study with informed consent and pseudonymised results.</div></div><div class="grid2" style="grid-template-columns:1fr 1fr;margin-top:14px">${bio(P.researcher,"RESEARCHER")}${bio(P.guide,"RESEARCH GUIDE")}</div>`;
 if(sec==="contact")return back+`<div class="head"><div class="eyebrow">CONTACT</div><h2>Maria Kaisar Aaron R</h2></div><div class="card stack"><p><b>Name:</b> Maria Kaisar Aaron R</p><p><b>Gmail:</b> <a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p><p><b>LinkedIn:</b> <a href="${CONTACT.linkedin}" target="_blank" rel="noopener noreferrer">${CONTACT.linkedin}</a></p>${CONTACT.whatsapp?`<p><b>WhatsApp:</b> <a href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener noreferrer">+${CONTACT.whatsapp}</a></p>`:""}<div class="social-row">${socialLinks()}</div><p><b>Institution:</b> St. Joseph's College (Autonomous), ${esc(CONTACT.place)}</p></div>`;
 if(sec==="copyright")return back+`<div class="head"><div class="eyebrow">COPYRIGHT</div><h2>Copyright and use</h2></div><div class="card"><p>© ${y} Maria Kaisar Aaron R. All rights reserved.</p></div>`;
 return landingHome();
}
function portfolioPage(){
 const P=PORTFOLIO,list=(t,a)=>a.length?`<h4>${t}</h4><ul>${a.map(i=>`<li>${esc(i)}</li>`).join("")}</ul>`:"";
 const card=(p,tag)=>`<div class="card"><div class="eyebrow">${tag}</div><h2>${esc(p.name)}</h2><p class="muted">${esc(p.role)}<br>${esc(p.inst)}</p><p>${esc(p.bio)}</p>${list("Education",p.edu)}${list("Qualifications",p.qual)}${list("Publications",p.items)}${list("Research interests",p.interests)}</div>`;
 return `<div class="head"><div class="eyebrow">PORTFOLIO</div><h1>Researcher and research guide</h1><p>Academic profiles for the people behind Live Language Coach.</p></div><div class="stack">${card(P.researcher,"RESEARCHER")}${card(P.guide,"RESEARCH GUIDE")}</div><div class="actions"><button class="outline" data-act="nav" data-k="home">← Back to home</button><button class="soft" data-act="nav" data-k="contact">Contact the researcher</button></div>`;
}
function staffPage(r){
 const P=PORTALS[r];if(!P)return landing();
 return `<div class="card auth-card view-enter stack" style="max-width:460px;margin:40px auto"><div class="auth-head"><div><div class="eyebrow">${P.label.toUpperCase()} PORTAL</div><h2 style="margin:4px 0">${P.label} login</h2></div><svg viewBox="0 0 56 56" width="46" height="46" fill="none"><circle class="orbit-slow" cx="28" cy="28" r="22" stroke="#14B8A6" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="28" cy="28" r="8" fill="rgba(92,89,232,0.18)"/></svg></div><p class="muted">${P.text}</p>
 <form data-form="staff" data-role="${r}" class="stack"><label>Email<input name="email" type="email" required autocomplete="username"></label><label>Password<input name="password" type="password" required autocomplete="current-password"></label><button class="primary">Log in as ${P.label.toLowerCase()}</button></form><p class="small"><a href="#" data-act="nav" data-k="forgot">Forgot password?</a></p>
 <details><summary class="muted">First time here? Activate your invited account</summary><form data-form="staffnew" data-role="${r}" class="stack" style="margin-top:12px"><label>Full name<input name="full_name" required></label><label>Invited email address<input name="email" type="email" required></label><label>Create a password (min 8 characters)<input name="password" type="password" minlength="8" required autocomplete="new-password"></label><button class="soft">Activate account</button><p class="muted small">Only works for the email address the researcher invited for this role.</p></form></details>
 <p class="muted small">Student? <a href="#" data-act="nav" data-k="login">Use the student portal</a> · <a href="#" data-act="nav" data-k="home">Back to home</a></p></div>`;
}
const loginPage=()=>`<div class="card auth-card view-enter stack" style="max-width:440px;margin:40px auto"><div class="auth-head"><div><div class="eyebrow">STUDENT PORTAL</div><h2 style="margin:4px 0">Student login</h2></div><svg viewBox="0 0 56 56" width="46" height="46" fill="none"><circle class="orbit-slow" cx="28" cy="28" r="22" stroke="#5C59E8" stroke-width="1.5" stroke-dasharray="5 4"/><path class="wave-float" d="M16 30 Q22 22 28 30 T40 30" stroke="#14B8A6" stroke-width="2.2" stroke-linecap="round"/></svg></div><form data-form="login" class="stack"><label>Email<input name="email" type="email" required autocomplete="username"></label><label>Password<input name="password" type="password" required autocomplete="current-password"></label><button class="primary">Log in</button></form><p class="small"><a href="#" data-act="nav" data-k="forgot">Forgot password?</a></p><p class="muted small">New student? <a href="#" data-act="nav" data-k="register">Register</a>. Professors, the researcher and the guide have their own portals: <a href="#" data-act="nav" data-k="staff-teacher">Professor</a> · <a href="#" data-act="nav" data-k="staff-researcher">Researcher</a>.</p></div>`;
const forgotPage=()=>`<div class="card auth-card stack" style="max-width:460px;margin:40px auto"><div class="eyebrow">FORGOT PASSWORD</div><h2>Reset your password</h2><p class="muted">Students: your password was your last name and year of birth, for example <b>Aaron1999</b>, unless you changed it. Try that first.</p>
 <form data-form="forgot" class="stack"><label>Your registered email<input name="email" type="email" required autocomplete="username"></label><button class="primary">Send reset link</button></form>
 <p class="muted small">You can also ask your professor or the researcher to reset it for you.</p><p class="small"><a href="#" data-act="nav" data-k="login">Back to login</a></p></div>`;
const newPassPage=()=>`<div class="card auth-card stack" style="max-width:460px;margin:40px auto"><div class="eyebrow">NEW PASSWORD</div><h2>Choose a new password</h2>${user?"":'<div class="notice">This reset link has expired or was already used. Please ask for a new one.</div>'}
 <form data-form="newpass" class="stack"><label>New password (at least 6 characters)<input name="p1" type="password" minlength="6" required autocomplete="new-password"></label><label>Type it again<input name="p2" type="password" minlength="6" required autocomplete="new-password"></label><button class="primary" ${user?"":"disabled"}>Save new password</button></form></div>`;
function registerPage(){
 const f=(n,l,t="text",x="")=>`<label>${l}<input name="${n}" type="${t}" ${x}></label>`;
 return `<div class="card stack" style="max-width:720px;margin:30px auto"><h2>Student registration</h2><form data-form="register" class="stack">
 <div class="form-grid">${f("full_name","Full name","text",'required data-pwsrc="1"')}${f("student_no","Student ID number","text","required")}${f("mobile","Mobile number (10 digits)","tel",'required pattern="[6-9][0-9]{9}"')}${f("email","Email address","email","required")}${f("birth_year","Year of birth","number",'required min="1980" max="2012" data-pwsrc="1" placeholder="e.g. 2005"')}${f("place","Native place / district","text","required")}
 <label>Gender<select name="gender" required><option value="">Select</option><option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option></select></label>
 ${f("subject","Subject / stream (e.g. Tamil, English)","text","required")}
 <label>Study level<select name="study_level" required data-chg="studylevel"><option value="">Select</option><option value="UG">Undergraduate (UG)</option><option value="PG">Postgraduate (PG)</option></select></label>
 <label>Year<select name="year" required><option value="">Select</option><option value="1">I Year</option><option value="2">II Year</option><option value="3">III Year</option></select></label>
 <label>Rural / Urban<select name="locality" required><option value="">Select</option><option value="Rural">Rural</option><option value="Urban">Urban</option></select></label>
 ${f("college","College / Department","text","required")}</div>
 <div class="pwbox"><div><div class="eyebrow">YOUR PASSWORD</div><output id="pwOut" class="pwout">Type your full name and year of birth</output><p class="muted small">Your password is your <b>last name</b> followed by your <b>year of birth</b>, for example <b>Aaron1999</b>. Write it down. You can change it later under Profile.</p></div><input type="hidden" name="password" id="pwVal"></div>
 <label class="check"><input type="checkbox" name="consent_research" required> I have read the study information and give informed consent to take part in this research.</label>
 <label class="check"><input type="checkbox" name="consent_email" checked> Send my assessment feedback by email.</label>
 <label class="check"><input type="checkbox" name="consent_whatsapp"> Send short notifications by WhatsApp (needs your consent; you can change this later).</label>
 <button class="primary">Create account</button></form><div class="notice">Registering with many classmates on the same Wi-Fi? Sign-ups are limited per network, so if you see a "rate limit" message, wait five minutes and try again, or use mobile data. Use an email address you can open. Mobile OTP is not enabled in this version.</div></div>`;
}
const FORM={
 async login(f,d){const r=await db.auth.signInWithPassword({email:d.get("email"),password:d.get("password")});if(r.error)return toast(r.error.message);await loadUser();
  if(role()==="tamil"){go("app","thome");return}if(role()&&role()!=="student"){const k=role()==="teacher"?"Professor":ROLE_NAME[role()];await db.auth.signOut();user=null;profile=null;sp=null;buildNav();return toast(`This is a ${k.toLowerCase()} account. Please use the ${k} portal.`)}
  go("app",homeTab());setTimeout(()=>showQuoteModal("login"),350)},
 async staff(f,d){const want=f.dataset.role;const r=await db.auth.signInWithPassword({email:d.get("email"),password:d.get("password")});if(r.error)return toast(r.error.message);await loadUser();
  if(role()!==want){const got=role();await db.auth.signOut();user=null;profile=null;sp=null;buildNav();return toast(got==="guide"?"The research guide portal has been closed. Please contact the researcher.":got==="student"?`This account is not registered as ${PORTALS[want].label.toLowerCase()}. Ask the researcher for an invitation.`:`This account belongs to a different portal (${PORTALS[got]?.label||got}). Please use that portal.`)}
  go("app",homeTab())},
 async staffnew(f,d){const want=f.dataset.role;const r=await db.auth.signUp({email:String(d.get("email")).trim(),password:d.get("password"),options:{data:{full_name:String(d.get("full_name")).trim()}}});if(r.error)return toast(r.error.message);
  if(!r.data.session)return toast("Check your email to confirm, then log in here.");
  await loadUser();if(role()!==want){await db.auth.signOut();user=null;profile=null;sp=null;buildNav();return toast("This email has not been invited for this portal. Ask the researcher to invite it, then try again.")}
  go("app",homeTab());toast("Welcome!")},
 async register(f,d){
  const meta={};["full_name","student_no","mobile","birth_year","place","gender","year","college","subject","study_level","locality"].forEach(k=>meta[k]=String(d.get(k)||"").trim());
  const by=+meta.birth_year,pw=genPassword(meta.full_name,by);if(!(by>=1980&&by<=2012))return toast("Enter your year of birth, e.g. 2005.");if(!pw)return toast("Type your full name in English letters.");
  meta.age=String(new Date().getFullYear()-by);d.set("password",pw);
  meta.consent_research=!!d.get("consent_research");meta.consent_email=!!d.get("consent_email");meta.consent_whatsapp=!!d.get("consent_whatsapp");
  if(!/^[6-9]\d{9}$/.test(meta.mobile))return toast("Enter a valid 10-digit mobile number.");
  const r=await db.auth.signUp({email:String(d.get("email")).trim(),password:d.get("password"),options:{data:meta}});
  if(r.error)return toast(r.error.message);
  if(!r.data.session){$("app").innerHTML='<div class="card" style="max-width:520px;margin:40px auto"><h2>Check your email</h2><p>We sent a confirmation link. After confirming, log in. The researcher will verify your details and give you a research ID.</p></div>';return}
  await loadUser();go("app","dash");toast(`Welcome! Your password is ${pw}. Please remember it.`)},
 async forgot(f,d){const email=String(d.get("email")).trim();const r=await db.auth.resetPasswordForEmail(email,{redirectTo:location.origin+"/"});
  if(r.error)return toast(/rate|limit/i.test(r.error.message)?"Too many reset emails were sent just now. Please try again in an hour, or ask your professor to reset your password.":r.error.message);
  $("app").innerHTML=`<div class="card auth-card stack" style="max-width:460px;margin:40px auto"><div class="eyebrow">CHECK YOUR EMAIL</div><h2>Reset link sent</h2><p>If an account exists for <b>${esc(email)}</b>, an email with a reset link is on its way. Open it on this device and choose a new password. Check your spam folder too.</p><p class="muted small">No email after 10 minutes? Ask your professor or the researcher to reset your password for you.</p><button class="soft" data-act="nav" data-k="login">Back to login</button></div>`},
 async newpass(f,d){const a1=d.get("p1"),a2=d.get("p2");if(a1!==a2)return toast("The two passwords do not match.");const r=await db.auth.updateUser({password:a1});if(r.error)return toast(r.error.message);
  RECOVERY=false;history.replaceState(history.state,"",location.pathname);await loadUser();toast("Your password has been changed.");user?go("app",homeTab()):go("login")},
 async chpw(f,d){const a1=d.get("p1"),a2=d.get("p2");if(a1!==a2)return toast("The two passwords do not match.");const r=await db.auth.updateUser({password:a1});if(r.error)return toast(r.error.message);f.reset();toast("Password changed. Use the new one next time you log in.")},
};
function genPassword(name,by){
 const w=String(name||"").replace(/[^A-Za-z\s]/g," ").split(/\s+/).filter(Boolean);if(!w.length||!by)return "";
 let pick=[...w].reverse().find(x=>x.length>=3)||w.reduce((a,b)=>b.length>a.length?b:a);
 return pick[0].toUpperCase()+pick.slice(1).toLowerCase()+by}
document.addEventListener("input",e=>{if(!e.target.closest("[data-pwsrc]"))return;const f=e.target.form;const pw=genPassword(f.full_name.value,+f.birth_year.value>=1980&&+f.birth_year.value<=2012?f.birth_year.value:"");const o=$("pwOut");if(o){o.textContent=pw||"Type your full name and year of birth";o.classList.toggle("ready",!!pw)}$("pwVal").value=pw});

/* ------------------------------------------------------------- student */
async function loadMine(){
 const [att,unl,fb,qr,mat]=await Promise.all([ok(db.from("attempts").select("*").eq("student_id",user.id).order("created_at")),ok(db.from("skill_unlocks").select("*")),ok(db.from("feedback").select("*").eq("student_id",user.id).order("created_at",{ascending:false})),ok(db.from("questionnaire_responses").select("*").eq("student_id",user.id)),ok(db.from("materials").select("*").order("created_at",{ascending:false}))]);
 mine={att,unl,fb,qr,mat};
}
const unlockedFor=k=>mine.unl.some(u=>u.skill===k&&u.unlocked&&(u.student_id==null||u.student_id===user.id));
function skillStatus(k){
 const a=mine.att.filter(x=>x.skill===k);
 if(a.some(x=>x.status==="pending"))return "Assessment pending";
 if(settings.phase==="intervention"){
  if(!unlockedFor(k))return "Locked";
  const w=a.filter(x=>x.kind==="weekly"),cur=w.find(x=>x.week===settings.week);
  if(cur)return +cur.pct<50?"Needs improvement":"Completed";
  return w.length?"In progress":"Available";
 }
 const kind=settings.phase;const d=a.find(x=>x.kind===kind);
 return d?(+d.pct<50?"Needs improvement":"Completed"):"Available";
}
const chip=s=>`<span class="chip c-${s.replace(/\s/g,"")}">${s}</span>`;
const latest=k=>{const a=mine.att.filter(x=>x.skill===k&&x.pct!=null);return a.length?+a[a.length-1].pct:null};
async function dash(){
 await loadMine();
 const ph=settings.phase,phName={pre:"Pre-test",intervention:"Intervention",post:"Post-test"}[ph];
 const anx=mine.qr.find(q=>q.phase===ph);
 const cards=SK.map(k=>{
  const st=skillStatus(k);let btn="";
  const kind=ph==="intervention"?"weekly":ph,done=mine.att.find(x=>x.skill===k&&x.kind===kind&&(kind!=="weekly"||x.week===settings.week));
  if(ph==="intervention"){
   if(!unlockedFor(k))btn='<span class="muted small">Waiting for your professor to unlock</span>';
   else btn=`<button class="soft" data-act="mat" data-k="${k}">Materials</button> `+(done?'<span class="muted small">This week done ✓</span>':`<button class="primary" data-act="start" data-k="${k}" data-kind="weekly">Weekly test (week ${settings.week})</button>`);
  }else btn=done?`<span class="muted small">${phName} submitted ✓</span>`:`<button class="primary" data-act="start" data-k="${k}" data-kind="${ph}">Start ${phName.toLowerCase()}</button>`;
  const sc=latest(k),glowCls=sc==null?"":(sc>=60?" glow-good":" glow-low");
  return `<div class="card skill${glowCls}"><div class="row"><div style="display:flex;align-items:center;gap:8px">${SKILL_SVGS[k]||""}<h3>${k}</h3></div>${chip(st)}</div><div class="big">${pct1(latest(k))}</div><div class="bar"><i style="width:${latest(k)||0}%"></i></div><div class="actions">${btn}</div></div>`}).join("");
 const anxCard=ph==="intervention"?"":`<div class="card"><div class="row"><h3>English language anxiety questionnaire</h3>${chip(anx?"Completed":"Available")}</div><p class="muted small">Eight short statements. This is a learning-research questionnaire, not a diagnosis.</p>${anx?"":`<button class="primary" data-act="anx">Start questionnaire</button>`}</div>`;
 return `${await liveBanner()}<div class="head"><div class="eyebrow">${esc(sp?.verified?"Research ID "+sp.research_id:"Awaiting verification")}</div><h1>Hello, ${esc(profile.full_name||"learner")}</h1><p>Current phase: <b>${phName}</b>${ph==="intervention"?" · Week "+settings.week:""}</p></div><div class="skillgrid">${cards}</div><div style="margin-top:14px">${anxCard}</div>`;
}
function startTest(k,kind){S.test={skill:k,kind};go("app","test")}
function testPage(){
 const {skill,kind}=S.test||{};if(!skill)return '<div class="empty">No test selected.</div>';
 const form=kind==="post"?"B":"A",b=BANK[skill];
 let body="";
 if(skill==="Speaking"||skill==="Writing"){
  const prompt=b[form];
  body=`<div class="notice">${esc(prompt)}</div>`+(skill==="Writing"?`<label>Your answer<textarea name="text" rows="9" required></textarea></label><div class="muted small" id="wc">0 words</div>`:`<div class="card"><button type="button" class="soft" data-act="rec" id="recBtn">● Start recording</button> <span id="recInfo" class="muted small"></span><audio id="recAudio" controls class="hidden" style="width:100%;margin-top:10px"></audio></div><label>Transcript or notes (optional if recorded; required if your microphone is blocked)<textarea name="text" rows="4"></textarea></label>`);
  S.after=()=>{const t=document.querySelector('[name=text]');if(t&&skill==="Writing")t.oninput=()=>$("wc").textContent=(t.value.trim().split(/\s+/).filter(Boolean).length)+" words"};
 }else{
  const idx=kind==="pre"?[0,1,2]:kind==="post"?[3,4,5]:[0,1,2,3,4,5];
  const lis=skill==="Listening";
  body=(skill==="Reading"?`<div class="card passage">${esc(b.passage)}</div>`:"")+(lis?`<div class="card"><button type="button" class="soft" data-act="play">▶ Play audio</button> <span class="muted small" id="plays">You may play it twice.</span></div>`:"")+
   idx.map((qi,n)=>`<div class="qbox"><b>${n+1}. ${esc(b.q[qi][0])}</b>${b.q[qi][1].map((o,oi)=>`<label class="opt"><input type="radio" name="q${qi}" value="${oi}" required> ${esc(o)}</label>`).join("")}</div>`).join("");
  rec.plays=0;
 }
 return `<div class="head"><div class="eyebrow">${kind==="weekly"?"Weekly test · week "+settings.week:kind+"-test"}</div><h1>${skill}</h1></div><form data-form="test" class="card stack">${body}<button class="primary">Submit</button></form>`;
}
function genFeedback(skill,pct,wrong){
 const band=pct>=80?"Excellent":pct>=60?"Good":pct>=40?"Developing":"Needs support";
 const body=`You scored ${Math.round(pct)}% in ${skill} (${band}). `+(wrong.length?`Review these items: ${wrong.join("; ")}.`:"All answers were correct.");
 return {band,body,recommendation:REC[skill]};
}
Object.assign(FORM,{
 async test(f,d){
  const {skill,kind}=S.test,week=kind==="weekly"?settings.week:0;let row;
  if(skill==="Speaking"||skill==="Writing"){
   const text=String(d.get("text")||"").trim();let audio=null;
   if(skill==="Writing"&&text.split(/\s+/).filter(Boolean).length<30)return toast("Please write at least 30 words.");
   if(skill==="Speaking"){
    if(rec.blob){const path=`${user.id}/${Date.now()}.webm`;const u=await db.storage.from("recordings").upload(path,rec.blob,{contentType:rec.blob.type||"audio/webm"});if(u.error)return toast(u.error.message);audio=path}
    if(!audio&&!text)return toast("Record your answer or type a transcript.");
   }
   row={student_id:user.id,skill,kind,week,status:"pending",pct:null,answers:{text,audio_path:audio,form:kind==="post"?"B":"A"}};
  }else{
   const b=BANK[skill],idx=kind==="pre"?[0,1,2]:kind==="post"?[3,4,5]:[0,1,2,3,4,5];let sc=0;const ans={},wrong=[];
   idx.forEach(qi=>{const v=+d.get("q"+qi);ans[qi]=v;if(v===b.q[qi][2])sc++;else wrong.push(b.q[qi][0].replace(/\s+/g," ").slice(0,60))});
   const pct=sc/idx.length*100;row={student_id:user.id,skill,kind,week,status:"scored",score:sc,max_score:idx.length,pct,answers:ans};row._fb=genFeedback(skill,pct,wrong);
  }
  const fb=row._fb;delete row._fb;
  const r=await db.from("attempts").insert(row).select("id").single();
  if(r.error)return toast(r.error.code==="23505"?"You have already submitted this test.":r.error.message);
  if(fb)await db.from("feedback").insert({attempt_id:r.data.id,student_id:user.id,skill,band:fb.band,body:fb.body,recommendation:fb.recommendation,source:"auto"});
  rec={};toast(row.status==="pending"?"Submitted. Your professor will score it.":"Submitted. Feedback is ready.");if(row.status==="scored"){const good=row.pct>=60;playFeedbackSound(good);showQuoteModal(good?"good":"low",`${Math.round(row.pct)}% in ${skill}`);}S.test=null;go("app",row.status==="pending"?"dash":"feedback")},
 async anx(f,d){
  const items=ANX.map((_,i)=>+d.get("a"+i));
  const total=items.reduce((s,v,i)=>s+(ANX_REVERSE.includes(i)?6-v:v),0);
  const r=await db.from("questionnaire_responses").insert({student_id:user.id,phase:settings.phase,items,total});
  if(r.error)return toast(r.error.code==="23505"?"Already submitted.":r.error.message);
  toast("Questionnaire submitted.");go("app","dash")},
});
const anxPage=()=>`<div class="head"><div class="eyebrow">QUESTIONNAIRE · ${settings.phase==="post"?"POST":"PRE"}</div><h1>English language anxiety</h1><p>Choose the option that fits you best (1 = strongly disagree, 5 = strongly agree).</p></div><div class="notice">Item wording here is a placeholder. Replace it with your validated instrument and its official scoring before collecting data.</div><form data-form="anx" class="card stack" style="margin-top:12px">${ANX.map((t,i)=>`<div class="qbox"><b>${i+1}. ${esc(t)}</b><div class="likert">${[1,2,3,4,5].map(v=>`<label><input type="radio" name="a${i}" value="${v}" required>${v}</label>`).join("")}</div></div>`).join("")}<button class="primary">Submit</button></form>`;

/* Graphic narrative shelf (static reader in /materials/graphic-narrative/) */
const GN_SHELF=`<a class="gn-shelf" href="/materials/graphic-narrative/"><img src="/materials/graphic-narrative/cover.webp" alt="" loading="lazy"><div class="gn-info"><span class="gn-kick">GRAPHIC NARRATIVE · 6 EPISODES</span><b>The Varipuliyan</b><small>A coastal sea story told in comic panels. Tap words to learn them, listen to every panel, and take a quiz after each episode.</small><span class="gn-btn">Read now ›</span></div></a>`;
async function materialsTab(){
 const m=await ok(db.from("materials").select("*").order("created_at",{ascending:false}));
 const staff=["teacher","researcher"].includes(role());
 if(role()==="student"){await loadMine()}
 const vis=m.filter(x=>role()!=="student"||settings.phase!=="intervention"||unlockedFor(x.skill));
 const filter=S.skill;
 const list=vis.filter(x=>!filter||x.skill===filter);
 return `<div class="head"><div class="eyebrow">LIBRARY</div><h1>Learning materials</h1>${filter?`<p>Showing ${filter}. <a href="#" data-act="mat" data-k="">Show all</a></p>`:""}</div>
 ${GN_SHELF}
 ${staff?`<form data-form="material" class="card stack"><b>Add material</b><div class="form-grid"><label>Title<input name="title" required></label><label>Skill<select name="skill">${SK.map(k=>`<option>${k}</option>`).join("")}</select></label><label>Type<select name="kind">${["PDF","PPT","Audio","Video","Dialogue","Link"].map(k=>`<option>${k}</option>`).join("")}</select></label><label>Link (YouTube, Drive…)<input name="url" type="url" placeholder="https://…"></label></div><label>Or upload a file (PDF, PPT, audio)<input name="file" type="file"></label><button class="primary">Add</button></form>`:""}
 <div class="card" style="margin-top:14px">${list.map(x=>`<div class="activity"><div class="badge">${x.kind}</div><div class="info"><b>${esc(x.title)}</b><small>${x.skill}</small></div><button class="soft" data-act="openmat" data-id="${x.id}">Open</button>${staff?`<button class="outline danger" data-act="delmat" data-id="${x.id}">Remove</button>`:""}</div>`).join("")||'<p class="muted">Nothing here yet.</p>'}</div>`;
}
Object.assign(FORM,{async material(f,d){
 let storage_path=null;const file=d.get("file");
 if(file&&file.size){if(file.size>50*1048576)return toast("File is larger than 50 MB.");storage_path=`${user.id}/${Date.now()}_${file.name.replace(/[^\w.-]/g,"_")}`;const u=await db.storage.from("materials").upload(storage_path,file);if(u.error)return toast(u.error.message)}
 const url=String(d.get("url")||"").trim()||null;if(!url&&!storage_path)return toast("Add a link or choose a file.");
 await ok(db.from("materials").insert({title:d.get("title"),skill:d.get("skill"),kind:d.get("kind"),url,storage_path,uploaded_by:user.id}));toast("Added.");render()}});

async function feedbackTab(){
 await loadMine();
 return `<div class="head"><div class="eyebrow">FEEDBACK</div><h1>Your feedback</h1></div>${mine.fb.map(x=>`<div class="card" style="margin-bottom:12px"><div class="row"><h3>${x.skill}</h3><span class="badge">${esc(x.band||"")}</span></div><p>${esc(x.body)}</p>${x.recommendation?`<p><b>Next step:</b> ${esc(x.recommendation)}</p>`:""}${x.teacher_remark?`<p><b>Professor remark:</b> ${esc(x.teacher_remark)}</p>`:""}<small class="muted">${new Date(x.created_at).toLocaleDateString()}</small></div>`).join("")||'<div class="empty">No feedback yet. Complete a test to see it here.</div>'}`;
}
const chpwCard=()=>`<form data-form="chpw" class="card stack" style="margin-top:16px"><h3>Change password</h3><div class="form-grid"><label>New password (at least 6 characters)<input name="p1" type="password" minlength="6" required autocomplete="new-password"></label><label>Type it again<input name="p2" type="password" minlength="6" required autocomplete="new-password"></label></div><button class="soft">Change password</button></form>`;
async function profileTab(){return (await profileTab0())+chpwCard()}
async function profileTab0(){
 if(!sp)return `<div class="head"><h1>My account</h1></div><div class="card"><div class="form-grid"><div><b>Name</b><br>${esc(profile?.full_name||"")}</div><div><b>Email</b><br>${esc(profile?.email||user.email)}</div><div><b>Role</b><br>${ROLE_NAME[role()]||""}</div></div></div>`;
 return `<div class="head"><h1>My profile</h1></div><div class="card stack"><div class="form-grid"><div><b>Name</b><br>${esc(profile.full_name)}</div><div><b>Email</b><br>${esc(profile.email)}</div><div><b>Mobile</b><br>${esc(profile.mobile)}</div><div><b>Year</b><br>${sp.year||"-"}</div><div><b>Year of birth</b><br>${sp.birth_year||"-"}</div><div><b>College</b><br>${esc(sp.college)}</div><div><b>Research ID</b><br>${esc(sp.research_id||"pending verification")}</div></div>
 <form data-form="prefs" class="stack"><label class="check"><input type="checkbox" name="consent_email" ${sp.consent_email?"checked":""}> Email notifications</label><label class="check"><input type="checkbox" name="consent_whatsapp" ${sp.consent_whatsapp?"checked":""}> WhatsApp notifications</label><button class="primary">Save preferences</button></form></div>`;
}
FORM.prefs=async(f,d)=>{await ok(db.from("student_profiles").update({consent_email:!!d.get("consent_email"),consent_whatsapp:!!d.get("consent_whatsapp")}).eq("user_id",user.id));await loadUser();toast("Saved.")};

/* ------------------------------------------------------------- staff */
async function roster(){
 const [ps,sps]=await Promise.all([ok(db.from("profiles").select("id,full_name,email,mobile,role")),ok(db.from("student_profiles").select("*"))]);
 const m={};sps.forEach(s=>m[s.user_id]=s);
 return ps.filter(p=>p.role==="student").map(p=>({...p,sp:m[p.id]||{}}));
}
async function overview(){
 const [st,att]=await Promise.all([roster(),ok(db.from("attempts").select("student_id,skill,kind,week,pct,status").order("created_at"))]);
 const rows=st.map(s=>{const a=att.filter(x=>x.student_id===s.id&&x.pct!=null);const cell=k=>{const z=a.filter(x=>x.skill===k);return z.length?+z[z.length-1].pct:null};const v=SK.map(cell);return {s,v,low:v.some(x=>x!=null&&x<50),pending:att.some(x=>x.student_id===s.id&&x.status==="pending")}});
 const yr=[1,2,3].map(y=>{const r=rows.filter(x=>x.s.sp.year===y).flatMap(x=>x.v.filter(z=>z!=null));return mean(r)});
 return `<div class="head"><div class="eyebrow">LEARNING PERFORMANCE</div><h1>Students</h1><p>${rows.length} student(s) visible to you.</p></div>
 <div class="card"><b>Average latest score by UG year</b>${barChart(["Year I","Year II","Year III"],[{name:"Average %",vals:yr,color:"#6558d3"}],{max:100})}</div>
 <div class="card" style="margin-top:14px;overflow:auto"><table><thead><tr><th>Name</th><th>Year</th>${SK.map(k=>`<th>${k.slice(0,4)}</th>`).join("")}<th></th><th>Login</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.s.full_name)}</td><td>${r.s.sp.year||"-"}</td>${r.v.map(x=>`<td class="${x!=null&&x<50?"low":""}">${pct1(x)}</td>`).join("")}<td>${r.low?'<span class="badge warn">needs practice</span>':""}${r.pending?'<span class="badge">to assess</span>':""}</td><td><button class="soft small-btn" data-act="resetpw" data-id="${r.s.id}" data-pw="${esc(genPassword(r.s.full_name,r.s.sp.birth_year))}" data-name="${esc(r.s.full_name)}">Reset password</button></td></tr>`).join("")||'<tr><td colspan="9" class="muted">No students yet.</td></tr>'}</tbody></table></div>`;
}
async function unlockTab(){
 const [un,st]=await Promise.all([ok(db.from("skill_unlocks").select("*")),roster()]);
 const sid=S.unlockStu||"";const on=(k,s)=>un.some(u=>u.skill===k&&u.unlocked&&(s?u.student_id===s:u.student_id==null));
 const row=(s)=>SK.map(k=>`<button class="tog ${on(k,s)?"on":""}" data-act="unlock" data-k="${k}" data-s="${s||""}" data-on="${on(k,s)?0:1}">${k} ${on(k,s)?"unlocked":"locked"}</button>`).join("");
 return `<div class="head"><div class="eyebrow">PROGRESSION</div><h1>Unlock next skill</h1><p>Skills are shown to students in the intervention phase only after you unlock them.</p></div><div class="card"><b>Whole cohort</b><div class="actions">${row(null)}</div></div>
 <div class="card" style="margin-top:14px"><b>Individual student</b><div class="actions"><select data-chg="unlockStu"><option value="">Choose a student</option>${st.map(s=>`<option value="${s.id}" ${s.id===sid?"selected":""}>${esc(s.full_name)}</option>`).join("")}</select></div>${sid?`<div class="actions">${row(sid)}</div>`:""}</div>`;
}
async function assessTab(){
 const [pend,st]=await Promise.all([ok(db.from("attempts").select("*").eq("status","pending").order("created_at")),roster()]);
 const name=id=>st.find(s=>s.id===id)?.full_name||"Student";
 const sel=pend.find(p=>p.id===S.assessId);
 let detail="";
 if(sel){
  const R=settings.rubric[sel.skill]||{max:4,dims:[]};
  let media="";
  if(sel.answers?.audio_path){const u=await db.storage.from("recordings").createSignedUrl(sel.answers.audio_path,3600);media=u.data?.signedUrl?`<audio controls src="${esc(u.data.signedUrl)}" style="width:100%"></audio>`:'<p class="muted">Recording could not be loaded.</p>'}
  detail=`<div class="card" style="margin-top:14px"><h3>${name(sel.student_id)} · ${sel.skill} · ${sel.kind}</h3>${media}${sel.answers?.text?`<div class="passage">${esc(sel.answers.text)}</div>`:""}<form data-form="rubric" class="stack"><input type="hidden" name="id" value="${sel.id}"><div class="form-grid">${R.dims.map(([n],i)=>`<label>${n} (0-${R.max})<input name="d${i}" type="number" min="0" max="${R.max}" step="1" required></label>`).join("")}</div><label>Remarks<textarea name="remarks" rows="2"></textarea></label><button class="primary">Save score and send feedback</button></form></div>`;
 }
 return `<div class="head"><div class="eyebrow">RUBRIC SCORING</div><h1>Speaking and writing</h1></div><div class="card">${pend.map(p=>`<div class="activity"><div class="info"><b>${esc(name(p.student_id))}</b><small>${p.skill} · ${p.kind} · ${new Date(p.created_at).toLocaleDateString()}</small></div><button class="soft" data-act="pick" data-id="${p.id}">Score</button></div>`).join("")||'<p class="muted">Nothing waiting.</p>'}</div>${detail}`;
}
Object.assign(FORM,{async rubric(f,d){
 const {data:a}=await db.from("attempts").select("*").eq("id",d.get("id")).single();const R=settings.rubric[a.skill];
 const scores={};let num=0,den=0;R.dims.forEach(([n,w],i)=>{const v=+d.get("d"+i);scores[n]=v;num+=v*w;den+=R.max*w});
 const pct=Math.round(num/den*1000)/10;
 await ok(db.rpc("score_attempt",{p_attempt:a.id,p_scores:scores,p_pct:pct,p_remarks:d.get("remarks")||null,p_rec:REC[a.skill]}));
 S.assessId=null;toast("Saved ("+pct+"%).");render()}});

/* ------------------------------------------------------------- live class (v1 features) */
async function liveTab(){
 if(role()==="student")return (await liveCard())+joinPage(true);
 const s=await ok(db.from("sessions").select("*").order("created_at",{ascending:false}).limit(20));
 if(S.present)return presentPage(S.present);
 return `${await liveCard()}<div class="head"><div class="eyebrow">LIVE CLASSROOM</div><h1>Live activities</h1><p>Create a poll, word cloud, quiz or open question and share the six-digit code.</p></div>
 <form data-form="session" class="card stack"><div class="form-grid"><label>Title<input name="title" required></label><label>Type<select name="type"><option value="poll">Live poll</option><option value="word">Word cloud</option><option value="quiz">Quiz</option><option value="open">Open response</option></select></label></div><label>Question<textarea name="prompt" rows="2" required></textarea></label><label>Options (poll/quiz: one per line; for a quiz the first line is the correct answer)<textarea name="options" rows="3"></textarea></label><label class="check"><input type="checkbox" name="anon"> Conference mode: allow guests without accounts</label><button class="primary">Create and start</button></form>
 <div class="card" style="margin-top:14px">${s.map(x=>`<div class="activity"><div class="info"><b>${esc(x.title)}</b><small>Code ${x.code} · ${x.activity_type}</small></div><button class="soft" data-act="present" data-id="${x.id}">Open</button></div>`).join("")||'<p class="muted">No activities yet.</p>'}</div>`;
}
Object.assign(FORM,{async session(f,d){
 const type=d.get("type"),opts=String(d.get("options")||"").split("\n").map(x=>x.trim()).filter(Boolean);
 if((type==="poll"||type==="quiz")&&opts.length<2)return toast("Add at least two options.");
 let code,n=0;do{code=String(Math.floor(100000+Math.random()*900000));n++}while(n<6&&((await db.from("sessions").select("id").eq("code",code)).data||[]).length);
 const r=await ok(db.from("sessions").insert({owner_id:user.id,code,title:d.get("title"),prompt:d.get("prompt"),activity_type:type,options:(type==="poll"||type==="quiz")?opts:[],correct_answer:type==="quiz"?opts[0]:null,anonymous_allowed:!!d.get("anon"),is_open:true}).select("id").single());
 S.present=r.id;render()}});
async function presentPage(id){
 const s=await ok(db.from("sessions").select("*").eq("id",id).single());sessionNow=s;
 S.after=()=>{refreshResults();if(channel)db.removeChannel(channel);channel=db.channel("r-"+id).on("postgres_changes",{event:"INSERT",schema:"public",table:"responses",filter:`session_id=eq.${id}`},refreshResults).subscribe()};
 return `<div class="head"><div class="eyebrow">PRESENTER</div><h1>${esc(s.title)}</h1><p>${esc(s.prompt)}</p></div><div class="card"><div class="codebox"><div><div>Join code</div><div class="code">${s.code}</div></div><div class="actions" style="margin:0"><button class="soft" data-act="pause" data-id="${s.id}" data-open="${s.is_open?0:1}">${s.is_open?"Pause":"Resume"}</button><button class="soft" data-act="csv" data-id="${s.id}">CSV</button><button class="soft" data-act="back">Back</button></div></div></div><div class="grid2"><div class="card"><div id="results">Waiting…</div></div><div class="card"><h2><span id="total">0</span> responses</h2><div id="feed"></div></div></div>`;
}
async function refreshResults(){
 const s=sessionNow;if(!s||!$("results"))return;
 const rows=(await db.from("responses").select("participant_name,answer,created_at").eq("session_id",s.id).order("created_at")).data||[];
 $("total").textContent=rows.length;const c={};rows.forEach(r=>c[r.answer]=(c[r.answer]||0)+1);
 if(s.activity_type==="word"){const w={};rows.forEach(r=>r.answer.toLowerCase().split(/[\s,]+/).filter(Boolean).forEach(x=>w[x]=(w[x]||0)+1));$("results").innerHTML='<div class="cloud">'+(Object.entries(w).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<b style="font-size:${Math.min(38,15+n*4)}px">${esc(k)}</b>`).join("")||"Waiting for words…")+"</div>"}
 else if(s.activity_type==="poll"||s.activity_type==="quiz")$("results").innerHTML=s.options.map(o=>{const n=c[o]||0,p=rows.length?Math.round(n/rows.length*100):0;return `<div class="barrow"><div><b>${esc(o)}${s.correct_answer===o?" ✓":""}</b><span>${n} · ${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div></div>`}).join("");
 else $("results").innerHTML=rows.map(r=>`<div class="activity"><div class="info">${esc(r.answer)}<small>${esc(r.participant_name||"Anonymous")}</small></div></div>`).join("")||"Waiting…";
 $("feed").innerHTML=rows.slice(-8).reverse().map(r=>`<div class="activity"><div class="info"><b>${esc(r.participant_name||"Anonymous")}</b><small>${esc(r.answer)}</small></div></div>`).join("");
}
function joinPage(inApp){
 return `${inApp?'<div class="head"><div class="eyebrow">LIVE CLASSROOM</div><h1>Join a live activity</h1></div>':'<div class="head"><div class="eyebrow">AUDIENCE</div><h1>Join the conversation</h1><p>Enter the six-digit code from your presenter.</p></div>'}<div class="card stack" style="max-width:560px"><label>Session code<input id="joinCode" inputmode="numeric" maxlength="6" placeholder="482913" style="font:800 28px Manrope;letter-spacing:7px;text-align:center"></label><label>Your roll number or name<input id="displayName" value="${esc(profile?.full_name||"")}" placeholder="e.g. 25UTA114" maxlength="40" autocapitalize="characters"></label><button class="primary" data-act="lookup">Join</button><p class="muted small">Works for live quizzes and live polls. You do not need to log in. Type the same roll number every time: if you join again you go back to your own place.</p><div id="participant"></div></div>`;
}
Object.assign(FORM,{});

/* ------------------------------------------------------------- researcher / guide */
async function cohortTab(){
 const [st,tch,asg]=await Promise.all([roster(),ok(db.from("profiles").select("id,full_name,email,role").in("role",["teacher"])),ok(db.from("teacher_assignments").select("*"))]);
 const can=role()==="researcher";
 return `<div class="head"><div class="eyebrow">COHORT · IDENTITY RECORDS</div><h1>${st.length} student(s)</h1><p>Verify a student to assign a research ID. Identity details stay on this screen; exports use research IDs only.</p></div>
 <div class="card" style="overflow:auto"><table><thead><tr><th>S.No</th><th>Name</th><th>Mobile</th><th>Email</th><th>Year</th><th>College</th><th>Student no.</th><th>Research ID</th><th>Consent</th><th>Professor</th>${can?"<th>Remove</th>":""}</tr></thead><tbody>${st.map((s,i)=>{const a=asg.find(x=>x.student_id===s.id);return `<tr><td>${i+1}</td><td>${esc(s.full_name)}</td><td>${esc(s.mobile)}</td><td>${esc(s.email)}</td><td>${s.sp.year||"-"}</td><td>${esc(s.sp.college)}</td><td>${esc(s.sp.student_no)}</td><td>${s.sp.research_id?esc(s.sp.research_id):(can?`<button class="soft" data-act="verify" data-id="${s.id}">Verify</button>`:"-")}</td><td>${s.sp.consent_research?"✓":"✗"}</td><td>${can?`<select data-chg="assign" data-id="${s.id}"><option value="">-</option>${tch.map(t=>`<option value="${t.id}" ${a?.teacher_id===t.id?"selected":""}>${esc(t.full_name||t.email)}</option>`).join("")}</select>`:(tch.find(t=>t.id===a?.teacher_id)?.full_name||"-")}</td>${can?`<td><button class="outline danger small-btn" data-act="rmstudent" data-id="${s.id}" data-n="${esc(s.full_name||s.email||"")}" data-e="${esc(s.email||"")}">Remove</button></td>`:""}</tr>`}).join("")||'<tr><td colspan="11" class="muted">No registrations yet.</td></tr>'}</tbody></table></div>
 ${can?`<form data-form="role" class="card stack" style="margin-top:14px"><b>Grant a role to a registered account</b><div class="form-grid"><label>Account email<input name="email" type="email" required></label><label>Role<select name="role"><option value="teacher">Professor</option><option value="researcher">Researcher</option><option value="student">Student</option></select></label></div><button class="primary">Set role</button></form>`:""}`;
}
Object.assign(FORM,{async role(f,d){const p=await ok(db.from("profiles").select("id").eq("email",String(d.get("email")).trim()).maybeSingle());if(!p)return toast("No account with that email. Ask them to register first.");await ok(db.rpc("set_role",{p_user:p.id,p_role:d.get("role")}));toast("Role updated.");render()}});

async function setupTab(){
 const R=settings.rubric||{};
 return `<div class="head"><div class="eyebrow">STUDY SETUP</div><h1>Phase and rubrics</h1></div><form data-form="setup" class="card stack"><div class="form-grid"><label>Current phase<select name="phase">${["pre","intervention","post"].map(p=>`<option value="${p}" ${settings.phase===p?"selected":""}>${{pre:"Pre-test",intervention:"Intervention",post:"Post-test"}[p]}</option>`).join("")}</select></label><label>Current week<input name="week" type="number" min="1" max="52" value="${settings.week}"></label></div>
 ${["Speaking","Writing"].map(k=>`<div><b>${k} rubric</b> <span class="muted small">weight per dimension; scale 0 to <input name="${k}_max" type="number" min="1" max="10" value="${R[k]?.max||4}" style="width:70px;display:inline-block"></span><div class="form-grid">${(R[k]?.dims||[]).map(([n,w],i)=>`<label>${n}<input name="${k}_w${i}" type="number" min="0" step="0.5" value="${w}"></label>`).join("")}</div></div>`).join("")}
 <div class="notice">Change rubrics before the pre-test and keep them for the post-test so scores stay comparable. Every change is written to the audit log.</div><button class="primary">Save</button></form>`;
}
Object.assign(FORM,{async setup(f,d){
 const rub=JSON.parse(JSON.stringify(settings.rubric));
 ["Speaking","Writing"].forEach(k=>{rub[k].max=+d.get(k+"_max")||4;rub[k].dims=rub[k].dims.map(([n],i)=>[n,+d.get(`${k}_w${i}`)||0])});
 await ok(db.from("app_settings").update({phase:d.get("phase"),week:+d.get("week"),rubric:rub,updated_at:new Date().toISOString()}).eq("id",1));
 await db.from("audit_logs").insert({actor:user.id,action:"settings_changed",detail:{phase:d.get("phase"),week:+d.get("week")}});
 await loadUser();toast("Saved.");render()}});

/* analytics */
const erf=x=>{const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+.3275911*x);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x))};
const Phi=z=>.5*(1+erf(z/Math.SQRT2));
function paired(pairs){
 const d=pairs.map(([a,b])=>b-a),n=d.length;if(n<3)return null;
 const m=mean(d),s=sd(d),se=s/Math.sqrt(n),t=s?m/se:0,dz=s?m/s:0;
 const nz=d.filter(x=>x!==0).map(x=>({a:Math.abs(x),g:Math.sign(x)})).sort((x,y)=>x.a-y.a),rk=[];let i=0;
 while(i<nz.length){let j=i;while(j+1<nz.length&&nz[j+1].a===nz[i].a)j++;for(let k=i;k<=j;k++)rk[k]=(i+j)/2+1;i=j+1}
 const W=nz.reduce((s2,x,k)=>s2+(x.g>0?rk[k]:0),0),N=nz.length,mu=N*(N+1)/4,sg=Math.sqrt(N*(N+1)*(2*N+1)/24),z=sg?(W-mu)/sg:0;
 const skew=s?d.reduce((q,x)=>q+((x-m)/s)**3,0)*n/((n-1)*(n-2)):0;
 return {n,m,s,t,p:2*(1-Phi(Math.abs(t))),dz,ci:[m-1.96*se,m+1.96*se],z,pw:2*(1-Phi(Math.abs(z))),skew};
}
const fp=p=>p==null?"-":p<.001?"<0.001":p.toFixed(3);
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function synth(){
 const r=rng(2026),g=()=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)},cl=(x,a,b)=>Math.max(a,Math.min(b,x));
 const rows=[];
 for(let i=0;i<300;i++){
  const year=1+Math.floor(i/100),ab=g()*9+(year-1)*3,pre={},post={};
  SK.forEach(k=>{const p=cl(48+ab+g()*7-(k==="Speaking"?4:0),8,96);pre[k]=p;post[k]=cl(p+9+g()*6+(k==="Speaking"?3:0),10,100)});
  const mp=mean(Object.values(pre)),mo=mean(Object.values(post));
  const ap=cl(Math.round(27+g()*5),8,40);
  rows.push({rid:"S"+String(i+1).padStart(3,"0"),year,pre,post,weekly:[1,2,3,4,5,6].map(w=>cl(mp+(mo-mp)*w/6+g()*4,5,100)),anxPre:ap,anxPost:cl(Math.round(ap-4.5+g()*3.5),8,40)});
 }
 return {rows,rub:{pre:{Fluency:1.9,Pronunciation:1.8,Accuracy:2.0,Vocabulary:1.9,Interaction:1.8,Content:2.1,Organisation:1.9,Grammar:1.8,Mechanics:2.0},post:{Fluency:2.6,Pronunciation:2.4,Accuracy:2.7,Vocabulary:2.6,Interaction:2.5,Content:2.8,Organisation:2.6,Grammar:2.5,Mechanics:2.7}}};
}
async function realData(){
 const [att,sps,qr,rs]=await Promise.all([ok(db.from("attempts").select("*").order("created_at")),ok(db.from("student_profiles").select("*")),ok(db.from("questionnaire_responses").select("*")),ok(db.from("rubric_scores").select("*").order("created_at"))]);
 const by={};sps.filter(s=>s.research_id&&s.verified).forEach(s=>by[s.user_id]={rid:s.research_id,year:s.year,pre:{},post:{},wk:{},anxPre:null,anxPost:null});
 const kindOf={};att.forEach(a=>{kindOf[a.id]=a.kind;const r=by[a.student_id];if(!r||a.pct==null||a.status==="pending")return;if(a.kind==="pre")r.pre[a.skill]=+a.pct;else if(a.kind==="post")r.post[a.skill]=+a.pct;else(r.wk[a.week]=r.wk[a.week]||[]).push(+a.pct)});
 qr.forEach(q=>{const r=by[q.student_id];if(!r)return;q.phase==="pre"?r.anxPre=q.total:r.anxPost=q.total});
 const rows=Object.values(by).map(r=>({...r,weekly:Array.from({length:Math.max(6,settings.week)},(_,i)=>r.wk[i+1]?mean(r.wk[i+1]):null)}));
 const last={};rs.forEach(x=>last[x.attempt_id]=x);const acc={pre:{},post:{}};
 Object.values(last).forEach(x=>{const k=kindOf[x.attempt_id];if(!acc[k])return;Object.entries(x.scores).forEach(([d,v])=>(acc[k][d]=acc[k][d]||[]).push(+v))});
 const rub={pre:{},post:{}};["pre","post"].forEach(k=>Object.entries(acc[k]).forEach(([d,a])=>rub[k][d]=mean(a)));
 return {rows,rub};
}
function barChart(labels,series,{max=100,h=230}={}){
 const W=640,pl=40,pb=30,pt=12,pr=8,iw=W-pl-pr,ih=h-pt-pb,gw=iw/labels.length,bw=Math.min(34,gw*.7/series.length);
 let s=`<svg viewBox="0 0 ${W} ${h}" class="chart" role="img">`;
 for(let i=0;i<=4;i++){const y=pt+ih-ih*i/4;s+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" class="gl"/><text x="${pl-6}" y="${y+4}" class="ax" text-anchor="end">${Math.round(max*i/4)}</text>`}
 labels.forEach((l,i)=>{const gx=pl+gw*i+gw/2-bw*series.length/2;series.forEach((se,j)=>{const v=se.vals[i];if(v==null)return;const bh=ih*Math.min(v,max)/max;s+=`<rect class="chart-bar-anim" style="animation-delay:${(i*45+j*70)}ms" x="${gx+j*bw}" y="${pt+ih-bh}" width="${bw-3}" height="${bh}" rx="4" fill="${se.color}"><title>${esc(se.name)}: ${fx(v)}</title></rect>`});s+=`<text x="${pl+gw*i+gw/2}" y="${h-9}" class="ax" text-anchor="middle">${esc(l)}</text>`});
 return s+"</svg>"+legend(series);
}
function lineChart(labels,series,{max=100,h=230}={}){
 const W=640,pl=40,pb=30,pt=12,pr=12,iw=W-pl-pr,ih=h-pt-pb,x=i=>pl+iw*(labels.length>1?i/(labels.length-1):.5),y=v=>pt+ih-ih*v/max;
 let s=`<svg viewBox="0 0 ${W} ${h}" class="chart" role="img">`;
 for(let i=0;i<=4;i++){const yy=pt+ih-ih*i/4;s+=`<line x1="${pl}" x2="${W-pr}" y1="${yy}" y2="${yy}" class="gl"/><text x="${pl-6}" y="${yy+4}" class="ax" text-anchor="end">${Math.round(max*i/4)}</text>`}
 series.forEach(se=>{const pts=se.vals.map((v,i)=>v==null?null:[x(i),y(v)]).filter(Boolean);if(pts.length)s+=`<polyline class="chart-line-anim" fill="none" stroke="${se.color}" stroke-width="2.5" points="${pts.map(p=>p.join(",")).join(" ")}"/>`+pts.map(p=>`<circle class="chart-dot-anim" cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${se.color}"/>`).join("")});
 labels.forEach((l,i)=>s+=`<text x="${x(i)}" y="${h-9}" class="ax" text-anchor="middle">${esc(l)}</text>`);
 return s+"</svg>"+legend(series);
}
const legend=se=>se.length>1||se[0].name?`<div class="legend">${se.map(x=>`<span><i style="background:${x.color}"></i>${esc(x.name)}</span>`).join("")}</div>`:"";
const allMean=v=>{v=v.filter(x=>x!=null&&!isNaN(x));return v.length?mean(v):null};
async function researchTab(){
 const D=synthetic?synth():await realData(),rows=D.rows,PRE="#9aa4d6",POST="#13a99b";
 const ov=(r,w)=>{const v=SK.map(k=>r[w][k]).filter(x=>x!=null);return v.length?mean(v):null};
 const pairsOverall=rows.map(r=>[ov(r,"pre"),ov(r,"post")]).filter(p=>p[0]!=null&&p[1]!=null);
 const skillStats=SK.map(k=>{const p=rows.map(r=>[r.pre[k],r.post[k]]).filter(p=>p[0]!=null&&p[1]!=null);return {k,n:p.length,a:mean(p.map(x=>x[0])),b:mean(p.map(x=>x[1])),st:paired(p)}});
 const yearMeans=w=>[1,2,3].map(y=>mean(rows.filter(r=>r.year===y).map(r=>ov(r,w)).filter(x=>x!=null)));
 const bins=Array.from({length:10},(_,i)=>`${i*10}-${i*10+10}`),hist=w=>{const c=Array(10).fill(0);rows.forEach(r=>{const v=ov(r,w);if(v!=null)c[Math.min(9,Math.floor(v/10))]++});return c};
 const hp=hist("pre"),hq=hist("post"),hmax=Math.max(10,...hp,...hq);
 const weeks=Array.from({length:Math.max(6,...rows.map(r=>r.weekly.length))},(_,i)=>i);
 const wk=weeks.map(i=>{const v=rows.map(r=>r.weekly[i]).filter(x=>x!=null);return v.length?mean(v):null});
 const ap=rows.map(r=>[r.anxPre,r.anxPost]).filter(p=>p[0]!=null&&p[1]!=null);
 const dims=Object.keys({...D.rub.pre,...D.rub.post});
 const part=[["Pre-test",rows.filter(r=>Object.keys(r.pre).length).length],["Weekly",rows.filter(r=>r.weekly.some(x=>x!=null)).length],["Post-test",rows.filter(r=>Object.keys(r.post).length).length],["Questionnaire (pre)",rows.filter(r=>r.anxPre!=null).length]].map(([l,n])=>[l,rows.length?n/rows.length*100:0]);
 const so=paired(pairsOverall);
 const stTable=[{k:"Overall",n:pairsOverall.length,a:mean(pairsOverall.map(p=>p[0])),b:mean(pairsOverall.map(p=>p[1])),st:so},...skillStats,{k:"Anxiety score (8-40)",n:ap.length,a:mean(ap.map(p=>p[0])),b:mean(ap.map(p=>p[1])),st:paired(ap)}];
 const card=(t,b)=>`<div class="card"><b>${t}</b>${b}</div>`;
 return `<div class="head"><div class="eyebrow">RESEARCH DASHBOARD</div><h1>Analysis</h1><p>${rows.length} verified participant(s) with a research ID. ${synthetic?'<b>Showing a synthetic preview dataset (not real, not saved).</b>':""}</p><div class="actions"><button class="${synthetic?"outline":"soft"}" data-act="syn">${synthetic?"Back to real data":"Preview with synthetic data"}</button></div></div>
 ${rows.length?"":'<div class="notice">No verified participants with data yet. Verify students in Cohort, run the pre-test, or preview with synthetic data.</div>'}
 <div class="chartgrid">${card("1 · Pre-test vs post-test (overall)",barChart(["Overall"],[{name:"Pre",vals:[allMean(rows.map(r=>ov(r,"pre")))],color:PRE},{name:"Post",vals:[allMean(rows.map(r=>ov(r,"post")))],color:POST}])+(pairsOverall.length?"":'<p class="muted small">Bars show every student who has taken each test. Paired statistics appear once students have both a pre-test and a post-test.</p>'))}
 ${card("2 · Six-skill comparison",barChart(SK,[{name:"Pre",vals:SK.map(k=>allMean(rows.map(r=>r.pre[k]))),color:PRE},{name:"Post",vals:SK.map(k=>allMean(rows.map(r=>r.post[k]))),color:POST}]))}
 ${card("3 · Weekly assessment trend",lineChart(weeks.map(i=>"W"+(i+1)),[{name:"Mean %",vals:wk,color:"#6558d3"}]))}
 ${card("4 · Year-wise comparison",barChart(["Year I","Year II","Year III"],[{name:"Pre",vals:yearMeans("pre"),color:PRE},{name:"Post",vals:yearMeans("post"),color:POST}]))}
 ${card("5 · Score distribution (students per 10-point band)",barChart(bins,[{name:"Pre",vals:hp,color:PRE},{name:"Post",vals:hq,color:POST}],{max:hmax}))}
 ${card("6 · Skill-wise % improvement",barChart(SK,[{name:"Improvement %",vals:skillStats.map(s=>s.a?(s.b-s.a)/s.a*100:null),color:POST}],{max:Math.max(20,Math.ceil(Math.max(0,...skillStats.map(s=>s.a?(s.b-s.a)/s.a*100:0))/10)*10)}))}
 ${card("7 · Anxiety questionnaire (total 8-40)",barChart(["Pre","Post"],[{name:"Mean total",vals:[mean(ap.map(p=>p[0])),mean(ap.map(p=>p[1]))],color:"#e0875a"}],{max:40}))}
 ${card("8 · Participation and completion (%)",barChart(part.map(p=>p[0]),[{name:"% of cohort",vals:part.map(p=>p[1]),color:"#6558d3"}]))}
 ${card("9 · Rubric dimensions (mean, scale 0-4)",dims.length?barChart(dims,[{name:"Pre",vals:dims.map(d=>D.rub.pre[d]??null),color:PRE},{name:"Post",vals:dims.map(d=>D.rub.post[d]??null),color:POST}],{max:4}):'<p class="muted">No rubric scores yet.</p>')}</div>
 <div class="card" style="margin-top:14px;overflow:auto"><b>Paired statistics (post minus pre)</b><table><thead><tr><th>Measure</th><th>n</th><th>Mean pre</th><th>Mean post</th><th>Mean diff [95% CI]</th><th>SD diff</th><th>t</th><th>p</th><th>d<sub>z</sub></th><th>Wilcoxon z</th><th>p</th><th>Skew</th></tr></thead><tbody>${stTable.map(r=>{const s=r.st;return `<tr><td>${r.k}</td><td>${r.n}</td><td>${fx(r.a)}</td><td>${fx(r.b)}</td><td>${s?`${fx(s.m)} [${fx(s.ci[0])}, ${fx(s.ci[1])}]`:"-"}</td><td>${fx(s?.s)}</td><td>${fx(s?.t,2)}</td><td>${fp(s?.p)}</td><td>${fx(s?.dz,2)}</td><td>${fx(s?.z,2)}</td><td>${fp(s?.pw)}</td><td>${fx(s?.skew,2)}</td></tr>`}).join("")}</tbody></table>
 <p class="muted small">p-values use a normal approximation (adequate for n ≥ 30). Check the skew of the differences before choosing between the t-test and Wilcoxon, and confirm assumptions in your statistics package. Scores here are percentages; anxiety totals follow your instrument's scoring, with no clinical categories.</p></div>`;
}
async function dataTab(){
 const log=await ok(db.from("audit_logs").select("*").order("created_at",{ascending:false}).limit(60));
 return `<div class="head"><div class="eyebrow">EXPORT</div><h1>Research data</h1></div><div class="card stack"><p>Exports contain research IDs, year and scores only. No names, mobile numbers or emails.</p><div class="actions"><button class="primary" data-act="export" data-w="wide">Download per-student dataset (CSV)</button><button class="soft" data-act="export" data-w="long">Download all assessment rows (CSV)</button></div></div><div class="card" style="margin-top:14px;overflow:auto"><b>Audit log</b><table><thead><tr><th>When</th><th>Action</th><th>Detail</th></tr></thead><tbody>${log.map(l=>`<tr><td>${new Date(l.created_at).toLocaleString()}</td><td>${esc(l.action)}</td><td class="small">${esc(JSON.stringify(l.detail))}</td></tr>`).join("")||'<tr><td colspan="3" class="muted">No entries.</td></tr>'}</tbody></table></div>`;
}
function download(name,text){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/csv"}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}
const csvLine=r=>r.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(",");

const TAB={videos:videosTab,dash:dash,test:async()=>testPage(),anx:async()=>anxPage(),materials:materialsTab,feedback:feedbackTab,live:liveTab,profile:profileTab,overview,unlock:unlockTab,assess:assessTab,research:researchTab,cohort:cohortTab,setup:setupTab,data:dataTab};

/* ------------------------------------------------------------- video lectures */
const LIVE_HOSTS=[[/(^|\.)zoom\.(us|com)$/i,"Zoom"],[/^meet\.google\.com$/i,"Google Meet"]];
function ytId(u){try{const x=new URL(String(u).trim());const h=x.hostname.replace(/^(www|m)\./,"");let id=null;
 if(h==="youtu.be")id=x.pathname.slice(1).split("/")[0];
 else if(/^youtube(-nocookie)?\.com$/.test(h)){if(x.pathname==="/watch")id=x.searchParams.get("v");else{const m=x.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{11})/);if(m)id=m[2]}}
 return /^[\w-]{11}$/.test(id||"")?id:null}catch{return null}}
function parseQuiz(txt){
 const lines=String(txt||"").split("\n").map(x=>x.trim()).filter(Boolean);
 if(lines.length!==10)return {error:`Enter exactly 10 questions, one per line (you have ${lines.length}).`};
 const qs=[],ans=[];
 for(let i=0;i<10;i++){const p=lines[i].split("|").map(x=>x.trim());
  if(p.length!==6||p.slice(0,5).some(x=>!x))return {error:`Line ${i+1}: use  Question | Option A | Option B | Option C | Option D | correct letter`};
  const k="ABCD".indexOf(p[5].toUpperCase());if(p[5].length!==1||k<0)return {error:`Line ${i+1}: the last part must be A, B, C or D.`};
  qs.push({q:p[0],options:p.slice(1,5)});ans.push(k)}
 return {qs,ans}}
let VP=null;
function stopPlayer(){if(!VP)return;clearInterval(VP.t);if(VP.student&&VP.dirty)vpSave(false);try{VP.player?.destroy()}catch{};VP=null}
function loadYT(){return new Promise((res,rej)=>{if(window.YT&&YT.Player)return res();const t=document.createElement("script");t.src="https://www.youtube.com/iframe_api";t.onerror=()=>rej(new Error("blocked"));window.onYouTubeIframeAPIReady=res;document.head.appendChild(t);setTimeout(()=>rej(new Error("timeout")),12000)})}
const vpOnes=()=>VP.cov.reduce((a,b)=>a+b,0);
function vpPaint(){const el=$("vidPct");if(!el||!VP)return;const p=Math.min(100,Math.round(100*vpOnes()/VP.n));el.style.width=p+"%";const t=$("vidPctTxt");if(t)t.textContent=p+"% watched"}
async function vpSave(ended){
 if(!VP||!VP.student||VP.saving)return;VP.saving=true;VP.dirty=false;
 const v=VP.id;
 try{const r=await db.rpc("save_video_progress",{p_video:v,p_duration:VP.n,p_cov:VP.cov.join(""),p_ended:!!ended});
  if(r.error)throw r.error;const d=r.data;
  if(d?.completed&&!VP.done){VP.done=true;toast("Video completed. The quiz is now open.");VP.saving=false;stopPlayer();if(S.video===v)render();return}
  if(ended&&!d?.completed&&$("vidMsg"))$("vidMsg").textContent="Some parts of the video were skipped. Replay the parts you missed and watch to the end to unlock the quiz."}
 catch(e){console.error(e);VP&&(VP.dirty=true)}
 if(VP)VP.saving=false}
async function startPlayer(v,prog,student){
 stopPlayer();const holder=$("ytPlayer");if(!holder)return;
 try{await loadYT()}catch{holder.outerHTML='<div class="notice">The video could not be loaded. Check your internet connection or ask your professor.</div>';return}
 if(!$("ytPlayer"))return;
 VP={id:v.id,student,cov:[],n:0,last:null,dirty:false,saving:false,done:!!prog?.completed_at,t:null,player:null};
 VP.player=new YT.Player("ytPlayer",{videoId:v.youtube_id,host:"https://www.youtube-nocookie.com",width:"100%",height:"100%",playerVars:{rel:0,modestbranding:1,playsinline:1,origin:location.origin},events:{
  onReady(){const d=Math.floor(VP.player.getDuration()||0);VP.n=prog?.duration||d;if(!VP.n)return;
   VP.cov=Array.from({length:VP.n},(_,i)=>prog?.coverage?.[i]==="1"?1:0);vpPaint();
   VP.t=setInterval(()=>{if(!VP||!student||VP.player.getPlayerState?.()!==1){if(VP)VP.last=null;return}
    const cur=VP.player.getCurrentTime(),rate=VP.player.getPlaybackRate?.()||1;
    if(VP.last!=null){const dl=cur-VP.last;if(dl>=0&&dl<=2.6*rate){for(let i=Math.floor(VP.last);i<Math.floor(cur)&&i<VP.n;i++)if(!VP.cov[i]){VP.cov[i]=1;VP.dirty=true}}}
    VP.last=cur;vpPaint();VP.tick=(VP.tick||0)+1;if(VP.dirty&&VP.tick%10===0)vpSave(false)},1000)},
  onStateChange(e){if(!VP||!student)return;
   if(e.data===1)VP.last=VP.player.getCurrentTime();
   if(e.data===2){VP.last=null;if(VP.dirty)vpSave(false)}
   if(e.data===0){const cur=VP.player.getCurrentTime();if(VP.last!=null&&cur-VP.last<=3){for(let i=Math.floor(VP.last);i<VP.n;i++)if(!VP.cov[i]){VP.cov[i]=1;VP.dirty=true}}VP.last=null;vpPaint();vpSave(true)}}}})}
const fmtDT=t=>new Date(t).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"});
async function videosTab(){
 if(S.video)return watchPage(S.video);
 const vids=await ok(db.from("videos").select("id,title,description,skill,youtube_id,created_at").order("created_at",{ascending:false}));
 const stu=role()==="student",res=role()==="researcher";
 let prog=[],att=[];if(stu){[prog,att]=await Promise.all([ok(db.from("video_progress").select("video_id,completed_at,coverage,duration")),ok(db.from("video_quiz_attempts").select("video_id,score,total"))])}
 const card=v=>{const p=prog.find(x=>x.video_id===v.id),a=att.filter(x=>x.video_id===v.id),best=a.length?Math.max(...a.map(x=>x.score)):null;
  const st=stu?(p?.completed_at?`<span class="chip c-Completed">Completed</span>`:p&&p.coverage?`<span class="chip c-Inprogress">${Math.round(100*[...p.coverage].filter(c=>c==="1").length/Math.max(1,p.duration))}% watched</span>`:`<span class="chip c-Available">Not started</span>`):"";
  return `<div class="card vcard"><img alt="" loading="lazy" src="https://i.ytimg.com/vi/${v.youtube_id}/mqdefault.jpg"><div><div class="row"><h3>${esc(v.title)}</h3>${st}</div><p class="muted small">${v.skill?esc(v.skill)+" · ":""}${new Date(v.created_at).toLocaleDateString()}${best!=null?` · Quiz best ${best}/10`:""}</p>${v.description?`<p class="small">${esc(v.description)}</p>`:""}<button class="primary" data-act="openvid" data-id="${v.id}">${stu?"Watch":"Open"}</button></div></div>`};
 return `<div class="head"><div class="eyebrow">VIDEO LECTURES</div><h1>Video lectures</h1><p>${stu?"Watch the full lecture on this page. The quiz opens when you have watched the whole video.":"Lectures added by the researcher appear here for every portal."}</p></div>
 ${res?`<form data-form="video" class="card stack"><b>Add a video lecture</b><div class="form-grid"><label>Title<input name="title" required></label><label>YouTube link<input name="link" required placeholder="https://www.youtube.com/watch?v=…"></label><label>Related skill<select name="skill"><option value="">None</option>${SK.map(k=>`<option>${k}</option>`).join("")}</select></label></div><label>Short description (optional)<textarea name="description" rows="2"></textarea></label>
 <label>Quiz: exactly 10 questions, one per line<textarea name="quiz" rows="11" required placeholder="What is a tide? | Rise and fall of the sea | A kind of fish | A boat | A net | A&#10;(…10 lines in total…)"></textarea></label><div class="muted small">Format: <code>Question | Option A | Option B | Option C | Option D | correct letter</code>. The correct answers are kept hidden from students.</div><button class="primary">Add lecture</button></form>`:""}
 <div class="stack" style="margin-top:14px">${vids.map(card).join("")||'<div class="empty">No video lectures yet.</div>'}</div>`}
async function watchPage(id){
 const stu=role()==="student",res=role()==="researcher",staff=!stu;
 const v=await ok(db.from("videos").select("*").eq("id",id).single());
 const [mats,prog,att,keys]=await Promise.all([ok(db.from("materials").select("*").eq("video_id",id).order("created_at")),
  stu?ok(db.from("video_progress").select("*").eq("video_id",id).maybeSingle()):Promise.resolve(null),
  ok(db.from("video_quiz_attempts").select("*").eq("video_id",id).order("created_at")),
  staff?ok(db.from("video_keys").select("answers").eq("video_id",id).maybeSingle()):Promise.resolve(null)]);
 S.after=()=>startPlayer(v,prog,stu);
 const done=!!prog?.completed_at,ones=prog?[...prog.coverage].filter(c=>c==="1").length:0,pct=prog?Math.min(100,Math.round(100*ones/Math.max(1,prog.duration))):0;
 let status="";
 if(stu)status=done?`<div class="comment done"><b>✓ Video completed</b><span>You watched this lecture in full on ${fmtDT(prog.completed_at)}.</span></div>`
  :`<div class="comment"><b>Watch the whole video to unlock the quiz</b><div class="bar"><i id="vidPct" style="width:${pct}%"></i></div><span id="vidPctTxt" class="small">${pct}% watched</span><div id="vidMsg" class="small muted"></div><span class="small muted">Skipping ahead does not count. Only the parts you actually watch are recorded.</span></div>`;
 let quiz="";
 if(stu){
  const last=S.vres?.id===id?S.vres:null,best=att.length?Math.max(...att.map(a=>a.score)):null;
  if(!done)quiz=`<div class="card quizlock"><h3>Quiz (10 questions)</h3><p class="muted">🔒 Locked. Finish watching the video to attempt the quiz.</p></div>`;
  else quiz=`<form data-form="vquiz" data-id="${id}" class="card stack"><div class="row"><h3>Quiz (10 questions)</h3>${best!=null?`<span class="badge">Best ${best}/10 · ${att.length} attempt${att.length>1?"s":""}</span>`:""}</div>${last?`<div class="notice">You scored <b>${last.score}/${last.total}</b>. Questions marked ✗ were not correct. You may try again.</div>`:""}
   ${v.questions.map((q,i)=>`<div class="qbox${last?(last.correct[i]?" right":" wrong"):""}"><b>${i+1}. ${esc(q.q)}</b> ${last?(last.correct[i]?"✓":"✗"):""}${q.options.map((o,oi)=>`<label class="opt"><input type="radio" name="q${i}" value="${oi}" required> ${esc(o)}</label>`).join("")}</div>`).join("")}<button class="primary">Submit quiz</button></form>`}
 else{
  const ks=keys?.answers||[];
  quiz=`<div class="card"><h3>Quiz (10 questions)</h3>${v.questions.map((q,i)=>`<div class="qbox"><b>${i+1}. ${esc(q.q)}</b>${q.options.map((o,oi)=>`<div class="${ks[i]===oi?"keyopt":"muted"}">${"ABCD"[oi]}. ${esc(o)}${ks[i]===oi?" ✓":""}</div>`).join("")}</div>`).join("")}</div>`;
 }
 let stats="";
 if(staff){
  const [st,pg]=await Promise.all([roster(),ok(db.from("video_progress").select("student_id,coverage,duration,completed_at").eq("video_id",id))]);
  const rows=st.map(s=>{const p=pg.find(x=>x.student_id===s.id),a=att.filter(x=>x.student_id===s.id),b=a.length?Math.max(...a.map(x=>x.score)):null;return {s,p,b,n:a.length}});
  stats=`<div class="card" style="overflow:auto"><h3>Student progress</h3><p class="muted small">${rows.filter(r=>r.p?.completed_at).length} of ${rows.length} completed</p><table><thead><tr><th>Name</th><th>Watched</th><th>Completed</th><th>Quiz best</th><th>Attempts</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.s.full_name)}</td><td>${r.p?Math.round(100*[...r.p.coverage].filter(c=>c==="1").length/Math.max(1,r.p.duration))+"%":"-"}</td><td>${r.p?.completed_at?"✓ "+fmtDT(r.p.completed_at):"-"}</td><td>${r.b!=null?r.b+"/10":"-"}</td><td>${r.n||"-"}</td></tr>`).join("")||'<tr><td colspan="5" class="muted">No students yet.</td></tr>'}</tbody></table></div>`}
 const matBlock=`<div class="card stack"><h3>Materials for this lecture</h3>${mats.map(x=>`<div class="activity"><div class="badge">${x.kind}</div><div class="info"><b>${esc(x.title)}</b></div><button class="soft" data-act="openmat" data-id="${x.id}">Open</button>${staff?`<button class="outline danger" data-act="delmat" data-id="${x.id}">Remove</button>`:""}</div>`).join("")||'<p class="muted">No files yet.</p>'}
  ${staff?`<form data-form="vmaterial" data-id="${id}" class="stack" style="border-top:1px solid var(--line);padding-top:14px"><b>Upload material for students</b><div class="form-grid"><label>Title<input name="title" required></label><label>Type<select name="kind">${["PDF","PPT","Audio","Video","Dialogue","Link"].map(k=>`<option>${k}</option>`).join("")}</select></label><label>Link (optional)<input name="url" type="url" placeholder="https://…"></label></div><label>Or upload a file (up to 50 MB)<input name="file" type="file"></label><button class="primary">Upload</button></form>`:""}</div>`;
 return `<div class="actions" style="margin:0 0 12px"><button class="outline" data-act="closevid">← All lectures</button>${res?`<button class="outline danger" data-act="delvid" data-id="${id}">Delete lecture</button>`:""}</div>
 <div class="head" style="margin-top:0"><div class="eyebrow">VIDEO LECTURE</div><h1>${esc(v.title)}</h1>${v.description?`<p>${esc(v.description)}</p>`:""}</div>
 <div class="player"><div id="ytPlayer"></div></div>
 ${status}<div class="stack" style="margin-top:14px">${quiz}${matBlock}${stats}</div>`}
Object.assign(FORM,{
 async video(f,d){const id=ytId(d.get("link"));if(!id)return toast("Paste a valid YouTube link (youtube.com/watch?v=… or youtu.be/…).");
  const q=parseQuiz(d.get("quiz"));if(q.error)return toast(q.error);
  const r=await ok(db.from("videos").insert({title:String(d.get("title")).trim(),youtube_id:id,description:String(d.get("description")||"").trim()||null,skill:d.get("skill")||null,questions:q.qs,created_by:user.id}).select("id").single());
  const k=await db.from("video_keys").insert({video_id:r.id,answers:q.ans});if(k.error){await db.from("videos").delete().eq("id",r.id);return toast(k.error.message)}
  toast("Video lecture added.");render()},
 async vquiz(f,d){const id=f.dataset.id,a=[];for(let i=0;i<10;i++)a.push(+d.get("q"+i));
  const r=await db.rpc("submit_video_quiz",{p_video:id,p_answers:a});if(r.error)return toast(r.error.message);
  S.vres={id,...r.data};const good=(r.data.score/Math.max(1,r.data.total))>=0.6;playFeedbackSound(good);showQuoteModal(good?"good":"low",`Quiz Score: ${r.data.score}/${r.data.total}`);toast(`Score: ${r.data.score}/${r.data.total}`);render();window.scrollTo(0,document.body.scrollHeight*.3)},
 async vmaterial(f,d){const id=f.dataset.id,v=await ok(db.from("videos").select("skill").eq("id",id).single());
  let storage_path=null;const file=d.get("file");
  if(file&&file.size){if(file.size>50*1048576)return toast("File is larger than 50 MB.");storage_path=`${user.id}/${Date.now()}_${file.name.replace(/[^\w.-]/g,"_")}`;const u=await db.storage.from("materials").upload(storage_path,file);if(u.error)return toast(u.error.message)}
  const url=String(d.get("url")||"").trim()||null;if(!url&&!storage_path)return toast("Add a link or choose a file.");
  await ok(db.from("materials").insert({title:d.get("title"),skill:v.skill||"Listening",kind:d.get("kind"),url,storage_path,uploaded_by:user.id,video_id:id}));toast("Uploaded for students.");render()},
 async livecfg(f,d){let u;try{u=new URL(String(d.get("url")).trim())}catch{return toast("Enter the full meeting link starting with https://")}
  const pl=LIVE_HOSTS.find(([re])=>re.test(u.hostname));if(u.protocol!=="https:"||!pl)return toast("Use a Zoom or Google Meet link (https://…).");
  await ok(db.from("live_class").update({url:u.href,title:String(d.get("title")||"").trim()||"Live class",platform:pl[1],updated_by:user.id,updated_at:new Date().toISOString()}).eq("id",1));toast("Meeting link saved.");render()}});
/* ------------------------------------------------------------- live class link (Zoom / Google Meet) */
async function liveRow(){return await ok(db.from("live_class").select("*").eq("id",1).maybeSingle())}
async function liveBanner(){const r=await liveRow();if(!r?.is_live||!r.url)return "";return `<div class="livebar"><span class="dot"></span><div><b>Your class is live${r.title?": "+esc(r.title):""}</b><div class="small">${esc(r.platform||"Online class")}</div></div><button class="primary" data-act="joinlive" data-url="${esc(r.url)}">Join class</button></div>`}
async function liveCard(){
 const r=await liveRow();
 if(role()==="student"){
  if(r?.is_live&&r.url)return `<div class="card livecard on"><div class="row"><div><div class="eyebrow">LIVE NOW</div><h2><span class="dot"></span> ${esc(r.title||"Live class")}</h2><p class="muted">${esc(r.platform||"")} class is running. Join from here. It opens in a new tab and brings you back to this page afterwards.</p></div><button class="primary big-btn" data-act="joinlive" data-url="${esc(r.url)}">Join class</button></div></div>`;
  return `<div class="card livecard"><div class="eyebrow">LIVE CLASS</div><h3>No class is live right now</h3><p class="muted small">This page updates by itself. When your professor starts the class, a Join button appears here and on your dashboard.</p></div>`}
 return `<div class="card livecard${r?.is_live?" on":""}"><div class="row"><div><div class="eyebrow">LIVE CLASS (ZOOM / GOOGLE MEET)</div><h2>${r?.is_live?'<span class="dot"></span> Class is live':"Class is not live"}</h2></div>${r?.url?`<button class="${r.is_live?"outline danger":"primary"}" data-act="golive" data-on="${r.is_live?0:1}">${r.is_live?"End class":"Go live"}</button>`:""}</div>
 <form data-form="livecfg" class="stack"><div class="form-grid"><label>Class title<input name="title" value="${esc(r?.title||"")}" placeholder="e.g. Reading skills, Week 2"></label><label>Meeting link<input name="url" type="url" required value="${esc(r?.url||"")}" placeholder="https://meet.google.com/… or https://zoom.us/j/…"></label></div><button class="soft">Save link</button></form>
 <p class="muted small">Create the meeting in Zoom or Google Meet, paste the link, save, then press <b>Go live</b>. Students see a Join button immediately and the link stays hidden from them until the class is live.</p></div>`}
let liveCh=null;
function watchLive(){if(role()!=="student"||liveCh||!db)return;
 liveCh=db.channel("lc").on("postgres_changes",{event:"UPDATE",schema:"public",table:"live_class"},p=>{if(p.new?.is_live)toast("Your class is live. Press Join class.");if(S.page==="app"&&["dash","live"].includes(S.tab))render()}).subscribe()}
function unwatchLive(){if(liveCh){db.removeChannel(liveCh);liveCh=null}}

/* ------------------------------------------------------------- actions */
const ACT={
 async delmat(el){const m=await ok(db.from("materials").select("title,storage_path").eq("id",el.dataset.id).single());if(!confirm(`Remove "${m.title}" for all students? This cannot be undone.`))return;
  if(m.storage_path)await db.storage.from("materials").remove([m.storage_path]);await ok(db.from("materials").delete().eq("id",el.dataset.id));toast("Removed.");render()},
 openvid(el,e){e.preventDefault();stopPlayer();S.video=el.dataset.id;render();window.scrollTo(0,0)},
 closevid(){stopPlayer();S.video=null;render()},
 async delvid(el){if(!confirm("Delete this video lecture with its quiz, student progress and attached materials? This cannot be undone."))return;stopPlayer();await ok(db.from("videos").delete().eq("id",el.dataset.id));S.video=null;toast("Video deleted.");render()},
 async golive(el){const on=el.dataset.on==="1";await ok(db.from("live_class").update({is_live:on,updated_by:user.id,updated_at:new Date().toISOString()}).eq("id",1));toast(on?"Class is live. Students can join now.":"Class ended.");render()},
 joinlive(el){const u=el.dataset.url;if(/^https:\/\//i.test(u))window.open(u,"_blank","noopener");},
 async nav(el,e){e.preventDefault();const k=el.dataset.k;S.video=null;if(k.startsWith("app:")){S.present=null;go("app",k.slice(4))}else go(k)},
 start(el){startTest(el.dataset.k,el.dataset.kind)},
 anx(){go("app","anx")},
 mat(el,e){e.preventDefault();S.skill=el.dataset.k||null;go("app","materials")},
 async openmat(el){const m=await ok(db.from("materials").select("*").eq("id",el.dataset.id).single());let u=m.url;if(m.storage_path){const s=await db.storage.from("materials").createSignedUrl(m.storage_path,3600);u=s.data?.signedUrl}if(u)window.open(u,"_blank","noopener");else toast("Could not open this file.")},
 unlock:async el=>{await ok(db.rpc("set_unlock",{p_student:el.dataset.s||null,p_skill:el.dataset.k,p_on:el.dataset.on==="1"}));render()},
 pick(el){S.assessId=el.dataset.id;render()},
 pickskill(el){selectedSkill=el.dataset.k;render()},
 simmark(el){const good=el.dataset.kind==="good";skillMarks[selectedSkill]=good?"good":"low";playFeedbackSound(good);showQuoteModal(good?"good":"low",good?`85% in ${selectedSkill} — Great Job!`:`35% in ${selectedSkill} — Keep Practising!`);render()},
 verify:async el=>{const r=await ok(db.rpc("verify_student",{p_user:el.dataset.id}));toast("Research ID "+r);render()},
 syn(){synthetic=!synthetic;render()},
 async export(el){
  const D=await realData(),rows=D.rows;
  if(el.dataset.w==="wide")download("research_dataset.csv",[csvLine(["research_id","year",...SK.map(k=>"pre_"+k),...SK.map(k=>"post_"+k),"anxiety_pre","anxiety_post"]),...rows.map(r=>csvLine([r.rid,r.year,...SK.map(k=>r.pre[k]),...SK.map(k=>r.post[k]),r.anxPre,r.anxPost]))].join("\n"));
  else{const att=await ok(db.from("attempts").select("student_id,skill,kind,week,pct,status,created_at")),sps=await ok(db.from("student_profiles").select("user_id,research_id,year"));const m={};sps.forEach(s=>m[s.user_id]=s);
   download("assessment_rows.csv",[csvLine(["research_id","year","skill","kind","week","pct","status","date"]),...att.filter(a=>m[a.student_id]?.research_id).map(a=>csvLine([m[a.student_id].research_id,m[a.student_id].year,a.skill,a.kind,a.week,a.pct,a.status,a.created_at.slice(0,10)]))].join("\n"))}
  await db.from("audit_logs").insert({actor:user.id,action:"export_"+el.dataset.w,detail:{rows:rows.length}});toast("Downloaded.")},
 play(){if(rec.plays>=2)return toast("Audio can be played twice.");rec.plays++;const u=new SpeechSynthesisUtterance(BANK.Listening.passage);u.lang="en-IN";u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u);$("plays").textContent=`Played ${rec.plays} of 2`},
 async rec(el){
  if(rec.r&&rec.r.state==="recording"){rec.r.stop();return}
  try{const st=await navigator.mediaDevices.getUserMedia({audio:true});rec.chunks=[];rec.r=new MediaRecorder(st);rec.r.ondataavailable=e=>rec.chunks.push(e.data);
   rec.r.onstop=()=>{st.getTracks().forEach(t=>t.stop());rec.blob=new Blob(rec.chunks,{type:rec.r.mimeType||"audio/webm"});const a=$("recAudio");a.src=URL.createObjectURL(rec.blob);a.classList.remove("hidden");el.textContent="● Record again"};
   rec.r.start();el.textContent="■ Stop"}catch(e){toast("Microphone not available. Type a transcript instead.")}},
 async lookup(){
  const code=$("joinCode").value.trim();if(!code)return toast("Type the six-digit code first.");if(await joinLiveQuiz(code))return;
  const r=await db.rpc("get_public_session",{join_code:code});if(r.error||!r.data?.length)return toast("No live quiz or session found with that code. Check the code with your presenter.");
  const x=r.data[0];if(!x.session_open)return toast("This session is paused.");
  if(!user&&!x.anonymous_allowed){toast("Please log in to join this session.");return go("login")}
  sessionNow={code,activity_type:x.activity_type};const opt=["poll","quiz"].includes(x.activity_type);
  $("participant").innerHTML=`<div class="eyebrow">${esc(x.session_title)}</div><div class="question">${esc(x.session_prompt)}</div><div id="answers">${opt?x.activity_options.map(o=>`<button class="answer" data-act="pickans" data-a="${esc(o)}">${esc(o)}</button>`).join(""):`<textarea id="free" placeholder="Your response"></textarea>`}</div><button class="primary" data-act="send" style="width:100%">Submit</button>`},
 pickans(el){document.querySelectorAll(".answer").forEach(b=>b.classList.remove("selected"));el.classList.add("selected");$("answers").dataset.a=el.dataset.a},
 async send(){const a=$("answers"),ans=a.dataset.a||$("free")?.value.trim();if(!ans)return toast("Choose or type a response.");const r=await db.rpc("submit_session_response",{join_code:sessionNow.code,answer_text:ans,display_name:$("displayName").value.trim()||null});if(r.error)return toast(r.error.message);$("participant").innerHTML='<div class="notice">✓ Response submitted. Thank you!</div>'},
 present(el){S.present=el.dataset.id;render()},
 back(){S.present=null;if(channel){db.removeChannel(channel);channel=null}render()},
 async pause(el){await ok(db.from("sessions").update({is_open:el.dataset.open==="1"}).eq("id",el.dataset.id));render()},
 async csv(el){const s=await ok(db.from("sessions").select("title,code,collect_profile,ask_confidence").eq("id",el.dataset.id).single());const d=await ok(db.from("responses").select("participant_name,answer,is_anonymous,created_at,g_subject,g_study_level,g_year,g_locality,g_gender,g_native,g_consent,confidence").eq("session_id",el.dataset.id));
  const base=["Participant","Answer","Anonymous","Submitted"],prof=s.collect_profile?["Subject","Study level","Year","Rural/Urban","Gender","Native","Consent"]:[],conf=s.ask_confidence?["Confidence (1-10)"]:[];
  download(`${s.title}_${s.code}.csv`,[csvLine([...base,...prof,...conf]),...d.map(r=>csvLine([r.participant_name||"Anonymous",r.answer,r.is_anonymous?"Yes":"No",r.created_at,...(s.collect_profile?[r.g_subject||"",r.g_study_level||"",r.g_year||"",r.g_locality||"",r.g_gender||"",r.g_native||"",r.g_consent?"Yes":"No"]:[]),...(s.ask_confidence?[r.confidence??""]:[])]))].join("\n"))},
};
const CHG={unlockStu(el){S.unlockStu=el.value;render()},async assign(el){await ok(db.rpc("assign_teacher",{p_student:el.dataset.id,p_teacher:el.value||null}));toast("Professor assigned.")},
 studylevel(el){const form=el.closest("form"),ysel=form?.querySelector("[name=year]"),pg=el.value==="PG";if(!ysel)return;const opt3=ysel.querySelector('option[value="3"]');if(opt3)opt3.disabled=pg;if(pg&&ysel.value==="3")ysel.value=""}};

document.addEventListener("click",async e=>{const el=e.target.closest("[data-act]");if(!el)return;try{await ACT[el.dataset.act]?.(el,e)}catch(err){console.error(err)}});
document.addEventListener("submit",async e=>{const f=e.target.closest("[data-form]");if(!f)return;e.preventDefault();const b=f.querySelector("button:not([type=button])");if(b)b.disabled=true;try{await FORM[f.dataset.form](f,new FormData(f))}catch(err){console.error(err)}finally{if(b)b.disabled=false}});
document.addEventListener("change",async e=>{const el=e.target.closest("[data-chg]");if(!el)return;try{await CHG[el.dataset.chg](el)}catch(err){console.error(err)}});
$("authBtn").onclick=async()=>{if(user){stopPlayer();unwatchLive();await db.auth.signOut();user=null;profile=null;sp=null;mine=null;S={page:"home"};render()}else go("portals")};
$("homeLink").onclick=e=>{e.preventDefault();user?go("app",homeTab()):go("home")};

/* =====================================================================
   v6 MODULE: research journey, activity runner, confidence meter
   ===================================================================== */
const PURPOSE={anxiety:"Anxiety questionnaire",pre_questionnaire:"Questionnaire (before pre-test)",pretest:"Pre-test",intervention:"Intervention",posttest:"Post-test",post_questionnaire:"Final questionnaire",practice:"Practice",general:"Normal quiz",tamil_assessment:"Tamil students · Assessment",tamil_quiz:"Tamil students · Quiz"};
const KIND={quiz:"Quiz",reading:"Reading passage",flashcards:"Flashcards",questionnaire:"Questionnaire"};
const SEGMENTS=["Podcast","Video","Graphic novel","Multimodal"];
const AR_OPTS=["Both the assertion and the reason are true, and the reason correctly explains the assertion.","Both the assertion and the reason are true, but the reason does not explain the assertion.","The assertion is true, but the reason is false.","The assertion is false, but the reason is true."];
const LIKERT=["Strongly disagree","Disagree","Neutral","Agree","Strongly agree"];
const TARGET={pretest:50,intervention:25};
const CONF_WORDS=["","Very unsure","Very unsure","Unsure","Unsure","Okay","Okay","Fairly confident","Confident","Very confident","Very confident"];
const rpc=async(n,a)=>ok(db.rpc(n,a||{}));
const R=()=>S.r||(S.r={});
const setR=o=>{S.r=o;render();window.scrollTo(0,0)};
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const lsDel=k=>{try{localStorage.removeItem(k)}catch{}};

/* allow only simple formatting in passages typed by staff */
function cleanHTML(html){
 const ALLOW={P:1,BR:1,B:1,STRONG:1,I:1,EM:1,U:1,H2:1,H3:1,H4:1,UL:1,OL:1,LI:1,BLOCKQUOTE:1,DIV:1,SPAN:1,SUB:1,SUP:1};
 const doc=new DOMParser().parseFromString(`<div>${html||""}</div>`,"text/html");
 const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3)return;if(c.nodeType!==1){c.remove();return}
  if(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META"].includes(c.tagName)){c.remove();return}
  walk(c);if(!ALLOW[c.tagName]){c.replaceWith(...c.childNodes);return}
  [...c.attributes].forEach(a=>c.removeAttribute(a.name))})};
 walk(doc.body.firstChild);return doc.body.firstChild.innerHTML}

/* ---------- back button on every section (also the phone's own back button) ---------- */
let navDepth=0,navKey=null;
const navSnap=()=>({page:S.page,tab:S.tab,video:S.video||null,r:S.r?{view:S.r.view||null,id:S.r.id||null,thread:S.r.thread||null,sess:S.r.sess||null}:null});
const _render0=render;
render=async function(){
 const snap=navSnap(),key=JSON.stringify(snap);
 if(key!==navKey){
  if(navKey===null||(snap.page==="app"&&JSON.parse(navKey).page!=="app")){navDepth=0;history.replaceState({llc:snap,d:0},"")}
  else{navDepth++;history.pushState({llc:snap,d:navDepth},"")}
  navKey=key}
 await _render0();
 const a=$("app");
 if(a&&navDepth>0&&!a.querySelector(".backbtn")&&(S.page==="app"?!!((S.r&&Object.keys(S.r).length)||S.video):!["home","about","purpose","framework","portfolio","contact","portals","join","copyright"].includes(S.page))&&!lgPlaying()){const b=document.createElement("button");b.className="backbtn";b.type="button";b.dataset.act="back";b.innerHTML='<span aria-hidden="true">←</span> Back';a.prepend(b)}
};
addEventListener("popstate",e=>{const st=e.state?.llc;if(!st)return;
 if(lgPlaying()){history.pushState({llc:navSnap(),d:navDepth},"");toast("You are still in the quiz. To go, press “Leave quiz” at the bottom.");return}
 if((RUN.busy()||(ED&&ED.dirty&&S.r?.view==="edit"))&&!confirm(RUN.busy()?"Leave this page? Your answers so far are kept on this device.":"Leave without saving your changes?")){history.pushState({llc:navSnap(),d:navDepth},"");return}
 navDepth=e.state.d||0;stopTimers();S.page=st.page;S.tab=st.tab;S.video=st.video;S.r=st.r?{...st.r}:null;navKey=JSON.stringify(navSnap());render()});
let timers=[];const every=(ms,f)=>{const t=setInterval(f,ms);timers.push(t);return t};
function stopTimers(){timers.forEach(clearInterval);timers=[]}

/* ---------- confidence meter ---------- */
function gauge(v){const p=(v-1)/9,ang=Math.PI*(1-p),x=100+80*Math.cos(ang),y=100-80*Math.sin(ang);
 return `<svg viewBox="0 0 200 118" class="gauge" aria-hidden="true"><defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="#f29fb5"/><stop offset=".55" stop-color="#8f84ea"/><stop offset="1" stop-color="#13a99b"/></linearGradient></defs>
 <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#e3e1f3" stroke-width="16" stroke-linecap="round"/>
 <path d="M20 100 A80 80 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="url(#gg)" stroke-width="16" stroke-linecap="round"/>
 <text x="100" y="96" text-anchor="middle" class="gauge-num">${v}</text></svg>`}
function confCard(title,sub,btn,form,extra=""){
 return `<form data-form="${form}" class="card conf-card stack"><div class="eyebrow">CONFIDENCE METER</div><h2>${title}</h2><p class="muted">${sub}</p>
 <div id="confGauge">${gauge(5)}</div><div id="confWord" class="conf-word">${CONF_WORDS[5]}</div>
 <input type="range" name="conf" min="1" max="10" step="1" value="5" data-inp="conf" aria-label="Confidence from 1 to 10"><div class="row small muted"><span>1 · not confident</span><span>10 · very confident</span></div>${extra}
 <button class="primary">${btn}</button></form>`}

/* ---------- student: research home ---------- */
async function loadState(){return S.rs=await rpc("research_state")}
const attOf=(a,ctx="")=>a.attempts.filter(t=>t.context===ctx);
const doneOf=(a,ctx="")=>attOf(a,ctx).some(t=>t.status==="done");
function stepInfo(st){
 const A=p=>st.activities.filter(a=>a.purpose===p),anx=A("anxiety")[0]||null,pr=st.progress||{},o=st.stages||{},d=st.done||{};
 const consent=!!pr.consent_at;
 return {anx,consent,read:!!pr.process_read_at,
  steps:[
   {k:"pre_questionnaire",n:"Questionnaire",d:"Tell us how you feel about using English. There are no right or wrong answers.",items:[...(anx?[{a:anx,ctx:"pre"}]:[]),...A("pre_questionnaire").map(a=>({a,ctx:""}))],
    lock:!consent?"Give your consent first.":!o.pre_questionnaire?"Your professor has not opened this yet.":null,done:consent&&d.pre_questionnaire},
   {k:"pretest",n:"Pre-test",d:"One test for each skill. It shows your level before the classes begin.",items:A("pretest").map(a=>({a,ctx:""})),
    lock:!consent?"Give your consent first.":!d.pre_questionnaire?"Finish the questionnaire first.":!o.pretest?"Your professor has not opened this yet.":null,done:d.pretest&&A("pretest").length>0},
   {k:"intervention",n:"Interventions",d:"Flipped-learning sessions with podcasts, videos, graphic novels and mixed media. Each has a quiz with explanations.",items:A("intervention").map(a=>({a,ctx:""})),
    lock:!d.pretest||!A("pretest").length?"Finish every pre-test first.":!o.intervention?"Your professor will open the sessions after the pre-test.":null,done:A("intervention").length>0&&A("intervention").every(a=>doneOf(a))},
   {k:"posttest",n:"Post-test",d:"One final test that covers all the skills.",items:A("posttest").map(a=>({a,ctx:""})),
    lock:!d.pretest||!A("pretest").length?"Finish every pre-test first.":!o.posttest?"Your professor will open the post-test at the end of the course.":null,done:d.posttest},
   {k:"post_questionnaire",n:"Final questionnaire",d:"Your views after the course. This opens once the post-test is submitted.",items:A("post_questionnaire").map(a=>({a,ctx:""})),
    lock:!d.posttest?"Submit the post-test first.":!o.post_questionnaire?"Your professor has not opened this yet.":null,done:d.post_questionnaire&&A("post_questionnaire").length>0}]}}
function itemRow(it,locked,anx){
 const a=it.a,done=doneOf(a,it.ctx),open=attOf(a,it.ctx).find(t=>t.status==="open"),last=attOf(a,it.ctx).filter(t=>t.status==="done").slice(-1)[0];
 const isTest=a.kind!=="questionnaire",learn=a.purpose==="intervention";
 let right="";
 if(locked)right=`<span class="chip c-Locked">Locked</span>`;
 else if(done&&!learn)right=`<span class="chip c-Completed">Completed${isTest&&last?.total?` · ${last.score}/${last.total}`:""}</span>`;
 else right=`${done&&last?`<span class="chip c-Completed">${last.score}/${last.total}</span>`:""}<button class="${done?"soft":"primary"}" data-act="rstart" data-id="${a.id}" data-ctx="${it.ctx}">${open?"Continue":done?"Try again":"Start"}</button>`;
 return `<div class="activity"><div class="badge">${a.segment||a.skill||KIND[a.kind]}</div><div class="info"><b>${esc(a.title)}</b><div class="muted small">${a.n} ${a.kind==="questionnaire"?"statements":"questions"}${learn&&anx?" · short feelings check first":""}</div></div>${right}</div>`}
function journeyModel(st){
 const I=stepInfo(st),frac=s=>s.items.length?s.items.filter(it=>doneOf(it.a,it.ctx)).length/s.items.length:0;
 const list=[{k:"process",n:"How it works",done:I.read,lock:null,f:I.read?1:0,cnt:""},{k:"consent",n:"Consent",done:I.consent,lock:I.read?null:"Read how the research works first.",f:I.consent?1:0,cnt:""},
  ...I.steps.map(s=>{const t=s.items.length,d=s.items.filter(it=>doneOf(it.a,it.ctx)).length;return {...s,done:t>0&&d===t,f:frac(s),cnt:t?`${d}/${t}`:"",empty:!t}})];
 const cur=list.findIndex(x=>!x.done);return {I,list,cur:cur<0?list.length-1:cur,pct:Math.round(100*list.reduce((a,x)=>a+x.f,0)/list.length),all:cur<0}}
async function researchHome(){
 const r=R();
 if(r.view==="process")return processPage();
 if(r.view==="run")return RUN.page();
 const [st,banner]=await Promise.all([loadState(),liveBanner()]);const M=journeyModel(st),I=M.I,L=M.list;
 const sel=L.some(x=>x.k===r.sel)?r.sel:L[M.cur].k,S_=L.find(x=>x.k===sel),si=L.indexOf(S_);
 /* live: refresh when a professor opens a stage or new work is published */
 stopTimers();const snap=JSON.stringify(st);S.after=()=>every(20000,async()=>{if(S.page!=="app"||S.tab!=="dash"||S.r?.view)return;try{const n=await db.rpc("research_state");if(!n.error&&JSON.stringify(n.data)!==snap)render()}catch{}});
 const tile=(x,i)=>{const state=x.done?"is-done":x.lock?"is-locked":"is-open";
  return `<button type="button" class="ptile ${state} ${i===M.cur&&!M.all?"is-cur":""} ${x.k===sel?"is-sel":""}" data-act="jsel" data-k="${x.k}" aria-pressed="${x.k===sel}"><span class="pconn"><i style="width:${Math.round(100*x.f)}%"></i></span><span class="pnode">${x.done?"✓":x.lock?"🔒":i+1}</span><b>${x.n}</b><span class="pstat">${x.done?"Done":x.lock?"Locked":x.empty?"Coming soon":"Open"}${x.cnt?` · ${x.cnt}`:""}</span></button>`};
 let detail="";
 if(sel==="process")detail=`<p class="muted">See what will happen, step by step, before you agree to take part.</p><button class="${I.read?"soft":"primary"}" data-act="rview" data-v="process">${I.read?"Read again":"See how it works"}</button>`;
 else if(sel==="consent")detail=I.consent?`<p class="muted">You agreed to take part on ${fmtDT(st.progress.consent_at)}. You can withdraw at any time by telling the researcher.</p>`:I.read?`<form data-form="consent" class="stack"><label class="check"><input type="checkbox" name="agree" required> <span>I have read how the research works. I understand that taking part is voluntary, that my scores and answers will be used for research with my name removed, and that I can stop at any time. I agree to take part.</span></label><button class="primary">I agree, continue</button></form>`:'<p class="lockmsg">🔒 Read how the research works first.</p>';
 else detail=`<p class="muted">${S_.d}</p>${S_.lock?`<p class="lockmsg">🔒 ${S_.lock}</p>`:""}${S_.items.length?`<div class="stack">${S_.items.map(it=>itemRow(it,!!S_.lock,I.anx)).join("")}</div>`:'<p class="muted small">Your professor has not added anything here yet.</p>'}`;
 return `${banner}<div class="head"><div class="eyebrow">${esc(sp?.verified?"Research ID "+sp.research_id:"Research participant")}</div><h1>Hello, ${esc((profile.full_name||"").split(" ")[0])}</h1><p>Your research journey. Complete the steps in order.</p></div>
 <div class="card pcard"><div class="row"><b>${M.all?"All steps complete 🎉":`Step ${M.cur+1} of ${L.length}: ${L[M.cur].n}`}</b><span class="ppct">${M.pct}%</span></div><div class="bar pbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${M.pct}" aria-label="Research progress"><i style="width:${M.pct}%"></i></div>
 <div class="pgrid">${L.map(tile).join("")}</div></div>
 <div class="card jdetail"><div class="row"><h3><span class="jd-num">${si+1}</span> ${sel==="process"?"How this research works":S_.n}</h3>${S_.done?'<span class="chip c-Completed">Done</span>':S_.lock?'<span class="chip c-Locked">Locked</span>':'<span class="chip c-Available">Open</span>'}</div>${detail}</div>`}
function processPage(){
 const st=S.rs,read=!!st?.progress?.process_read_at;
 const steps=[["Read and agree","You read this page and tick the consent box. Taking part is your choice."],["Questionnaire","A short questionnaire about how you feel when you use English. You answer on a five-point scale from Strongly disagree to Strongly agree."],
  ["Pre-test","One test for each of the six skills: Listening, Speaking, Reading, Writing, Grammar and Vocabulary. Before and after each test you set a confidence meter."],
  ["Interventions","Flipped-learning sessions. You study a podcast, a video, a graphic novel or mixed material, then answer a quiz. When an answer is wrong you see an explanation. A very short feelings check comes before each session."],
  ["Post-test","One final test covering all the skills, so your progress can be compared with the pre-test."],["Final questionnaire","A last questionnaire about your experience. It opens only after the post-test."]];
 return `<div class="head"><div class="eyebrow">THE RESEARCH PROCESS</div><h1>How this research works</h1><p>This study looks at how coastal stories and flipped teaching can help undergraduate students learn English.</p></div>
 <div class="card"><div class="timeline">${steps.map((s,i)=>`<div class="tl"><b>${i+1}</b><div><h3>${s[0]}</h3><p class="muted">${s[1]}</p></div></div>`).join("")}</div>
 <div class="notice"><b>Your information.</b> Your attendance, scores, questionnaire answers and confidence ratings are recorded. The researcher and your professors can see them, including messages in the discussion area. Results are reported without names. You may ask questions or withdraw at any time by writing to the researcher.</div>
 <div class="actions">${read?'<button class="primary" data-act="rview" data-v="">Back to my steps</button>':'<button class="primary" data-act="rack">I have read this</button>'}</div></div>`}

/* ---------- activity runner (students, and staff preview) ---------- */
const RUN={st:null,
 busy(){return !!(RUN.st&&RUN.st.phase==="q"&&!RUN.st.preview)},
 key(){return "llc_run_"+RUN.st.attempt},
 async begin(a,ctx){ /* a = entry from research_state */
  const I=stepInfo(S.rs);
  if(a.purpose==="intervention"||a.purpose==="posttest"){const c=a.purpose==="posttest"?"post":"int:"+a.id;
   if(I.anx&&!doneOf(I.anx,c)&&!attOf(a).some(t=>t.status==="open")){RUN.st={phase:"chain",next:a,meta:I.anx,ctx:c};return RUN.open(I.anx,c)}}
  const open=attOf(a,ctx).find(t=>t.status==="open");
  if(a.kind==="questionnaire"||open)return RUN.open(a,ctx,null);
  RUN.st={phase:"conf",meta:a,ctx};setR({view:"run"})},
 async open(a,ctx,conf){
  const r=await rpc("start_activity",{p_activity:a.id,p_context:ctx||"",p_conf:conf??null});
  const prev=RUN.st?.phase==="chain"?RUN.st.next:null;
  RUN.st={phase:"q",attempt:r.attempt,act:r.activity,learn:r.learn,ctx,i:0,ans:{},fb:{},next:prev};
  const act=r.activity;
  if(r.learn){Object.entries(r.answers||{}).forEach(([k,v])=>RUN.st.ans[k]=v);RUN.st.i=Math.min(Object.keys(RUN.st.ans).length,act.questions.length-1);RUN.st.resumed=Object.keys(RUN.st.ans).length>0}
  else{const sv=lsGet(RUN.key());if(sv)RUN.st.ans=sv}
  setR({view:"run"})},
 preview(act,keys){RUN.st={phase:"q",preview:true,act,keys,learn:true,i:0,ans:{},fb:{}};setR({...R(),view:"preview"})},
 page(){const s=RUN.st;if(!s)return `<div class="card">Nothing is open. <button class="soft" data-act="rview" data-v="">Back</button></div>`;
  if(s.phase==="conf")return confCard("How confident do you feel right now?",`Before you start <b>${esc(s.meta.title)}</b>, slide to show how confident you feel about it.`,"Save my check-in and start","confstart");
  if(s.phase==="result")return RUN.result();
  if(s.act.kind==="questionnaire")return RUN.likert();
  return RUN.quiz()},
 likert(){const a=RUN.st.act;
  return `<div class="head"><div class="eyebrow">${a.purpose==="anxiety"?"FEELINGS CHECK":"QUESTIONNAIRE"}</div><h1>${esc(a.title)}</h1><p>${esc(a.intro||"Choose the answer that best matches how you feel. There are no right or wrong answers.")}</p></div>
  <form data-form="likert" class="card stack"><div class="likert-scale small muted">${LIKERT.map((l,i)=>`<span>${i+1} = ${l}</span>`).join("")}</div>
  ${a.questions.map((q,i)=>`<fieldset class="likert-row"><legend>${i+1}. ${esc(q.q)}</legend><div class="likert-opts">${LIKERT.map((l,v)=>`<label title="${l}"><input type="radio" name="q${i}" value="${v+1}" required><span>${v+1}</span><em>${l}</em></label>`).join("")}</div></fieldset>`).join("")}
  <button class="primary">Submit</button></form>`},
 media(a){const u=a.media_url;if(!u)return "";const y=ytId(u);
  if(y)return `<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/${y}?rel=0" title="Video" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
  if(!/^https:\/\//i.test(u))return "";
  if(/\.(mp3|m4a|wav|ogg)(\?|$)/i.test(u))return `<audio controls src="${esc(u)}" style="width:100%"></audio>`;
  if(/\.(png|jpe?g|gif|webp)(\?|$)/i.test(u))return `<img src="${esc(u)}" alt="" class="media-img">`;
  return `<a class="soft linkbtn" href="${esc(u)}" target="_blank" rel="noopener">Open the ${esc((a.segment||"material").toLowerCase())} ↗</a>`},
 qbody(q,i,given,locked){
  const say=q.say?`<div class="saybar"><button type="button" class="soft" data-act="say">▶ Play audio</button><span class="muted small">Listen, then answer. You can play it again.</span></div>`:"";
  const tiles=(opts)=>`<div class="tiles t${opts.length}">${opts.map((o,oi)=>`<button type="button" class="tile c${oi%4}${given===oi?" picked":""}" ${locked?"disabled":""} data-act="pick" data-v="${oi}"><span>${"ABCD"[oi]||""}</span>${esc(o)}</button>`).join("")}</div>`;
  if(q.type==="tf")return `${say}<div class="qtext">${esc(q.q)}</div>${tiles(["True","False"])}`;
  if(q.type==="ar")return `${say}<div class="qtext"><div class="ar"><b>Assertion (A)</b> ${esc(q.assertion)}</div><div class="ar"><b>Reason (R)</b> ${esc(q.reason)}</div></div>${tiles(AR_OPTS)}`;
  if(q.type==="match"){const g=Array.isArray(given)?given:[];
   return `${say}<div class="qtext">${esc(q.q||"Match each item with its pair.")}</div><div class="match">${q.left.map((l,li)=>`<div class="mrow"><span>${esc(l)}</span><select data-chg="pickmatch" data-li="${li}" ${locked?"disabled":""}><option value="">Choose…</option>${q.right.map((r,ri)=>`<option value="${ri}" ${g[li]===ri?"selected":""}>${esc(r)}</option>`).join("")}</select></div>`).join("")}</div>${locked?"":`<button type="button" class="primary" data-act="lockmatch">${RUN.st?.learn?"Check answer":"Save answer"}</button>`}`}
  return `${say}<div class="qtext">${esc(q.q)}</div>${tiles(q.options||[])}`},
 ansText(q,k){if(q.type==="tf")return ["True","False"][k];if(q.type==="ar")return "ABCD"[k]+". "+AR_OPTS[k];if(q.type==="match")return q.left.map((l,i)=>`${l} → ${q.right[k[i]]}`).join("; ");return q.options?.[k]},
 quiz(){const s=RUN.st,a=s.act,n=a.questions.length,i=s.i,q=a.questions[i],given=s.ans[i],fb=s.fb[i],answered=Object.keys(s.ans).filter(k=>s.ans[k]!=null&&!(Array.isArray(s.ans[k])&&s.ans[k].some(x=>x==null))).length;
  const lockedQ=s.learn&&!!fb;
  const fbBox=fb?`<div class="fb ${fb.correct?"good":"bad"}"><b>${fb.correct?"✓ Correct":"✗ Not quite"}</b>${fb.correct?"":`<div>Correct answer: <b>${esc(RUN.ansText(q,fb.answer))}</b></div>`}${fb.explanation&&(!fb.correct||s.preview)?`<div class="expl"><b>Explanation.</b> ${esc(fb.explanation)}</div>`:""}</div>`:"";
  const nav=s.preview
   ?`<div class="actions"><button class="outline" data-act="qprev" ${i===0?"disabled":""}>← Previous</button>${i<n-1?`<button class="primary" data-act="qnext">Next →</button>`:`<button class="primary" data-act="qfinish">End preview</button>`}</div>
     <div class="palette">${a.questions.map((_,j)=>`<button type="button" data-act="qgo" data-i="${j}" class="${j===i?"cur":""} ${s.ans[j]!=null?"ans":""}">${j+1}</button>`).join("")}</div>`
   :s.learn
   ?`<div class="actions">${fb||s.resumed&&given!=null?`<button class="primary" data-act="${i<n-1?"qnext":"qfinish"}">${i<n-1?"Next question →":"Finish and see my score"}</button>`:""}</div>`
   :`<div class="actions"><button class="outline" data-act="qprev" ${i===0?"disabled":""}>← Previous</button>${i<n-1?`<button class="primary" data-act="qnext">Next →</button>`:`<button class="primary" data-act="qfinish">Submit test (${answered}/${n} answered)</button>`}</div>
     <div class="palette">${a.questions.map((_,j)=>`<button type="button" data-act="qgo" data-i="${j}" class="${j===i?"cur":""} ${s.ans[j]!=null?"ans":""}">${j+1}</button>`).join("")}</div>`;
  const qcard=`<div class="card qcard"><div class="row"><span class="badge">Question ${i+1} of ${n}</span><span class="muted small">${({mcq:"Multiple choice",tf:"True or false",ar:"Assertion and reason",match:"Match the following"})[q.type]||""}</span></div><div class="bar"><i style="width:${Math.round(100*(i+(fb||(!s.learn&&given!=null)?1:0))/n)}%"></i></div>${RUN.qbody(q,i,given,lockedQ)}${fbBox}${nav}</div>`;
  const head=`<div class="head"><div class="eyebrow">${s.preview?"PREVIEW · ":""}${PURPOSE[a.purpose].toUpperCase()}${a.segment?" · "+a.segment.toUpperCase():""}${a.skill?" · "+a.skill.toUpperCase():""}</div><h1>${esc(a.title)}</h1>${a.intro?`<p>${esc(a.intro)}</p>`:""}</div>`;
  const media=RUN.media(a);
  if(a.kind==="reading"||a.passage)return `${head}${media}<div class="readwrap"><div class="card passage-pane"><div class="passage-body">${cleanHTML(a.passage)}</div></div><div>${qcard}</div></div>`;
  return `${head}${media?`<div class="card">${media}</div>`:""}${qcard}`},
 result(){const s=RUN.st,r=s.res,a=s.act,p=Math.round(100*r.score/Math.max(1,r.total));
  const review=r.keys?`<div class="card"><h3>Review</h3>${a.questions.map((q,i)=>`<div class="qbox ${r.correct[i]?"right":"wrong"}"><b>${i+1}. ${esc(q.q||q.assertion||"Match the following")}</b> ${r.correct[i]?"✓":"✗"}<div class="small">Correct answer: ${esc(RUN.ansText(q,r.keys[i].answer))}</div>${!r.correct[i]&&r.keys[i].explanation?`<div class="expl small"><b>Explanation.</b> ${esc(r.keys[i].explanation)}</div>`:""}</div>`).join("")}</div>`:"";
  return `<div class="card result"><div class="eyebrow">${PURPOSE[a.purpose].toUpperCase()} SUBMITTED</div><h1>${r.score} / ${r.total}</h1><p class="muted">${esc(a.title)} · ${p}%</p></div>
  ${s.confDone?`<div class="actions"><button class="primary" data-act="rview" data-v="">Back to my steps</button></div>`:confCard("How confident do you feel now?","Now that you have finished, slide to show how confident you feel about this skill.","Save my check-in","confafter")}${review}`}};

Object.assign(FORM,{
 async consent(){await rpc("research_ack",{p_step:"consent"});toast("Thank you. Your consent is recorded.");render()},
 async confstart(f,d){const s=RUN.st;await RUN.open(s.meta,s.ctx,+d.get("conf"))},
 async confafter(f,d){await rpc("set_conf_after",{p_attempt:RUN.st.attempt,p_value:+d.get("conf")});RUN.st.confDone=true;toast("Check-in saved.");render()},
 async likert(f,d){if(RUN.st.preview)return toast("This is a preview. Nothing is recorded.");const s=RUN.st,n=s.act.questions.length,a=[];for(let i=0;i<n;i++)a.push(+d.get("q"+i));
  await rpc("finish_activity",{p_attempt:s.attempt,p_answers:a});toast("Thank you. Your answers are saved.");const nx=s.next;RUN.st=null;await loadState();
  if(nx){const fresh=S.rs.activities.find(x=>x.id===nx.id);return RUN.begin(fresh,"")}
  setR({})}});
Object.assign(ACT,{
 back(){history.back()},
 jsel(el){R().sel=el.dataset.k;render()},
 say(){const q=RUN.st?.act?.questions[RUN.st.i];if(!q?.say||!window.speechSynthesis)return toast("Audio is not supported in this browser.");const u=new SpeechSynthesisUtterance(q.say);u.lang="en-IN";u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)},
 rview(el){stopTimers();if(el.dataset.v==="")RUN.st=null;setR(el.dataset.v?{view:el.dataset.v}:{})},
 async rack(){await rpc("research_ack",{p_step:"process"});await loadState();toast("Thank you. Now tick the consent box.");setR({})},
 async rstart(el){const st=S.rs||await loadState();const a=st.activities.find(x=>x.id===el.dataset.id);if(a)await RUN.begin(a,el.dataset.ctx||"")},
 async pick(el){const s=RUN.st;if(!s||s.phase!=="q")return;const v=+el.dataset.v;await RUN_answer(v)},
 async lockmatch(){const s=RUN.st,q=s.act.questions[s.i],g=s.ans[s.i]||[];if(g.length<q.left.length||g.some(x=>x==null||x===""))return toast("Match every item first.");await RUN_answer(g,true)},
 qnext(){try{speechSynthesis.cancel()}catch{};const s=RUN.st;if(s.i<s.act.questions.length-1){s.i++;s.resumed=false;render();window.scrollTo(0,0)}},
 qprev(){const s=RUN.st;if(s.i>0){s.i--;render()}},
 qgo(el){RUN.st.i=+el.dataset.i;render()},
 async qfinish(){const s=RUN.st,a=s.act,n=a.questions.length;
  if(s.preview){RUN.st=null;return setR({view:"edit",id:R().id})}
  let payload=null;
  if(!s.learn){const arr=[];for(let i=0;i<n;i++){const v=s.ans[i];if(v==null||(Array.isArray(v)&&(v.length<a.questions[i].left.length||v.some(x=>x==null)))){s.i=i;render();return toast(`Question ${i+1} is not answered yet.`)}arr.push(v)}
   if(!confirm("Submit the test? You cannot change your answers afterwards."))return;payload=arr}
  else if(Object.keys(s.ans).length<n&&!confirm("Some questions are not answered. Finish anyway?"))return;
  const res=await rpc("finish_activity",{p_attempt:s.attempt,p_answers:payload});lsDel(RUN.key());
  s.phase="result";s.res=res;try{playFeedbackSound(res.score/res.total>=.6);if(s.learn)showQuoteModal(res.score/res.total>=.6?"good":"low",`You scored ${res.score} out of ${res.total}`)}catch{};render();window.scrollTo(0,0)}});
async function RUN_answer(v,isMatch){const s=RUN.st,i=s.i;
 if(s.learn){if(s.fb[i])return;
  if(s.preview){const k=s.keys[i]||{};s.ans[i]=v;s.fb[i]={correct:JSON.stringify(v)===JSON.stringify(k.answer),answer:k.answer,explanation:k.explanation}}
  else{const r=await rpc("answer_question",{p_attempt:s.attempt,p_idx:i,p_answer:v});s.ans[i]=r.given;s.fb[i]=r}
  try{playFeedbackSound(s.fb[i].correct)}catch{}}
 else{s.ans[i]=v;lsSet(RUN.key(),s.ans)}
 render()}
CHG.pickmatch=el=>{const s=RUN.st,i=s.i,q=s.act.questions[i];const g=Array.isArray(s.ans[i])?[...s.ans[i]]:Array(q.left.length).fill(null);g[+el.dataset.li]=el.value===""?null:+el.value;s.ans[i]=g;if(!s.learn){lsSet(RUN.key(),s.ans);if(!g.some(x=>x==null)){const p=document.querySelector(".palette .cur");p&&p.classList.add("ans")}}};
document.addEventListener("input",e=>{const el=e.target.closest("[data-inp=conf]");if(!el)return;const v=+el.value;const g=$("confGauge"),w=$("confWord");if(g)g.innerHTML=gauge(v);if(w)w.textContent=CONF_WORDS[v]});
addEventListener("beforeunload",e=>{if(RUN.busy()&&!RUN.st.learn){e.preventDefault();e.returnValue=""}});

/* ---------- student: practice (flashcards and practice quizzes) ---------- */
async function practiceTab(){
 const r=R();
 if(r.view==="run")return RUN.page();
 if(r.view==="cards")return cardsPage(r.id);
 const st=await loadState(),items=st.activities.filter(a=>a.purpose==="practice");
 return `<div class="head"><div class="eyebrow">PRACTICE</div><h1>Flashcards and practice</h1><p>Extra practice from your professors. These do not count towards the research tests.</p></div>
 <div class="stack">${items.map(a=>`<div class="card activity"><div class="badge">${KIND[a.kind]}</div><div class="info"><b>${esc(a.title)}</b><div class="muted small">${a.n} ${a.kind==="flashcards"?"cards":"questions"}${a.skill?" · "+a.skill:""}</div></div>${a.kind==="flashcards"?`<button class="primary" data-act="cards" data-id="${a.id}">Open cards</button>`:`<button class="primary" data-act="rstart" data-id="${a.id}" data-ctx="">${attOf(a).some(t=>t.status==="open")?"Continue":"Start"}</button>`}</div>`).join("")||'<div class="empty">No practice sets yet.</div>'}</div>`}
async function cardsPage(id,preview){
 const a=preview||await ok(db.from("activities").select("*").eq("id",id).single());const r=R();const n=a.cards.length;if(!n)return '<div class="card">This set has no cards yet.</div>';
 const i=Math.min(r.ci||0,n-1),c=a.cards[i];
 return `<div class="head"><div class="eyebrow">${preview?"PREVIEW · ":""}FLASHCARDS</div><h1>${esc(a.title)}</h1><p>Tap the card to turn it over.</p></div>
 <div class="flash ${r.flip?"flipped":""}" data-act="flip" role="button" tabindex="0" aria-label="Flashcard, tap to turn"><div class="flash-in"><div class="flash-f"><span>${esc(c.front)}</span></div><div class="flash-b"><span>${esc(c.back)}</span></div></div></div>
 <div class="actions flash-nav"><button class="outline" data-act="cardgo" data-d="-1" ${i===0?"disabled":""}>← Previous</button><span class="badge">${i+1} / ${n}</span><button class="primary" data-act="cardgo" data-d="1" ${i===n-1?"disabled":""}>Next →</button></div>`}
Object.assign(ACT,{cards(el){setR({view:"cards",id:el.dataset.id,ci:0})},flip(){const r=R();r.flip=!r.flip;document.querySelector(".flash")?.classList.toggle("flipped",r.flip)},
 cardgo(el){const r=R();r.ci=(r.ci||0)+ +el.dataset.d;r.flip=false;render()}});

/* =====================================================================
   v6 MODULE: My library, activity builder, research control, attendance
   ===================================================================== */
async function fetchAll(table,cols="*",mod){const out=[];for(let from=0;;from+=1000){let q=db.from(table).select(cols);if(mod)q=mod(q);const rows=await ok(q.range(from,from+999));out.push(...rows);if(rows.length<1000)break}return out}
const band=p=>p==null?"-":p>=80?"Excellent":p>=60?"Good":p>=40?"Developing":"Needs support";
const isStaff=()=>["teacher","researcher"].includes(role());
let ED=null;
const blankQ=kind=>kind==="questionnaire"?{type:"likert"}:{type:"mcq"};
function newED(kind,cat){ED={id:null,locked:false,qi:null,qf:blankQ(kind),keys:[],data:{kind,purpose:cat==="tamil"?"tamil_quiz":cat==="general"?"general":kind==="questionnaire"?"anxiety":kind==="flashcards"?"practice":"pretest",title:"",skill:"",segment:"",media_url:"",intro:"",passage:"",cards:[],questions:[],status:"draft",sort:0}}}
async function loadED(id){const [a,k,att]=await Promise.all([ok(db.from("activities").select("*").eq("id",id).single()),ok(db.from("activity_keys").select("keys").eq("activity_id",id).maybeSingle()),ok(db.from("activity_attempts").select("id").eq("activity_id",id).limit(1))]);
 ED={id,locked:att.length>0,qi:null,qf:blankQ(a.kind),keys:k?.keys||[],data:{kind:a.kind,purpose:a.purpose,title:a.title,skill:a.skill||"",segment:a.segment||"",media_url:a.media_url||"",intro:a.intro||"",passage:a.passage||"",cards:a.cards||[],questions:a.questions||[],status:a.status,sort:a.sort||0}}}
const purposesFor=k=>String(ED?.data?.purpose||"").startsWith("tamil_")?["tamil_assessment","tamil_quiz"]:k==="questionnaire"?["anxiety","pre_questionnaire","post_questionnaire","general"]:k==="flashcards"?["practice","general"]:["pretest","intervention","posttest","practice","general"];
function edSync(){if(!ED)return;const d=ED.data;document.querySelectorAll("[data-ed]").forEach(el=>{d[el.dataset.ed]=el.dataset.ed==="sort"?(+el.value||0):el.value});
 const p=$("edPassage");if(p)d.passage=cleanHTML(p.innerHTML);
 const c=$("edCards");if(c)d.cards=c.value.split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.split(/\s*\|\s*|\s+[-–:]\s+|\t/);return {front:(m[0]||"").trim(),back:m.slice(1).join(" - ").trim()}}).filter(x=>x.front&&x.back);
 const f=document.querySelector("form[data-form=edq]");if(f){const fd=new FormData(f);ED.qf={...ED.qf,...Object.fromEntries(fd.entries()),reverse:fd.get("reverse")==="on"}}}
function shuffleIdx(n){const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(n>1&&a.every((v,i)=>v===i))[a[0],a[1]]=[a[1],a[0]];return a}
/* turn the form / an import line into {q (student view), k (hidden key)} */
function buildQ(f){const t=f.type,ex=(f.explanation||"").trim()||undefined,sk=f.skill||undefined,sy=(f.say||"").trim()||undefined;const need=(v,m)=>{if(!String(v||"").trim())throw new Error(m);return String(v).trim()};
 if(t==="likert")return {q:{type:"likert",q:need(f.q,"Type the statement."),...(f.reverse?{reverse:true}:{})},k:{}};
 if(t==="tf"){if(!["0","1",0,1].includes(f.answer))throw new Error("Choose True or False as the answer.");return {q:{type:"tf",q:need(f.q,"Type the statement."),skill:sk,say:sy},k:{answer:+f.answer,explanation:ex}}}
 if(t==="ar"){if(f.answer===""||f.answer==null)throw new Error("Choose the correct option.");return {q:{type:"ar",assertion:need(f.assertion,"Type the assertion."),reason:need(f.reason,"Type the reason."),skill:sk,say:sy},k:{answer:+f.answer,explanation:ex}}}
 if(t==="match"){const pairs=String(f.pairs||"").split(/\n|;/).map(l=>l.trim()).filter(Boolean).map(l=>l.split(/\s*=\s*/));if(pairs.length<2||pairs.some(p=>p.length!==2||!p[0]||!p[1]))throw new Error("Write at least two pairs, one per line, as  left = right");
  const sh=shuffleIdx(pairs.length);return {q:{type:"match",q:(f.q||"").trim()||"Match the following.",left:pairs.map(p=>p[0]),right:sh.map(i=>pairs[i][1]),skill:sk,say:sy},k:{answer:pairs.map((_,i)=>sh.indexOf(i)),explanation:ex}}}
 const opts=[f.o0,f.o1,f.o2,f.o3].map(o=>String(o||"").trim());const used=opts.filter(Boolean);if(used.length<2)throw new Error("Give at least two options.");
 const ai=+f.answer;if(f.answer===""||f.answer==null||!opts[ai])throw new Error("Choose which option is correct.");
 return {q:{type:"mcq",q:need(f.q,"Type the question."),options:used,skill:sk,say:sy},k:{answer:used.indexOf(opts[ai]),explanation:ex}}}
function qToForm(q,k){if(q.type==="likert")return {type:"likert",q:q.q,reverse:!!q.reverse};const b={type:q.type,explanation:k.explanation||"",skill:q.skill||"",say:q.say||""};
 if(q.type==="tf")return {...b,q:q.q,answer:String(k.answer)};if(q.type==="ar")return {...b,assertion:q.assertion,reason:q.reason,answer:String(k.answer)};
 if(q.type==="match")return {...b,q:q.q,pairs:q.left.map((l,i)=>`${l} = ${q.right[k.answer[i]]}`).join("\n")};
 return {...b,q:q.q,o0:q.options[0]||"",o1:q.options[1]||"",o2:q.options[2]||"",o3:q.options[3]||"",answer:String(k.answer)}}
/* ---------- importer: pipes, spreadsheet paste (tabs), CSV, or numbered questions with A) B) options ---------- */
function csvRows(txt,sep){const rows=[];let row=[],cell="",q=false;for(let i=0;i<txt.length;i++){const c=txt[i];
  if(q){if(c==='"'){if(txt[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}
  else if(c==='"'&&cell.trim()==="")q=true;else if(c===sep){row.push(cell);cell=""}else if(c==="\n"){row.push(cell);rows.push(row);row=[];cell=""}else if(c!=="\r")cell+=c}
 row.push(cell);rows.push(row);return rows.map(r=>r.map(x=>x.trim())).filter(r=>r.some(Boolean))}
const TYPE_ALIASES={mcq:"mcq",mc:"mcq","multiple choice":"mcq","multiple-choice":"mcq",multiplechoice:"mcq",choice:"mcq",tf:"tf","t/f":"tf","true/false":"tf","true or false":"tf",truefalse:"tf","true false":"tf",ar:"ar","a/r":"ar","assertion":"ar","assertion reason":"ar","assertion and reason":"ar","assertion-reason":"ar","assertion & reason":"ar",match:"match",matching:"match","match the following":"match"};
const typeOf=x=>TYPE_ALIASES[String(x||"").toLowerCase().replace(/\s+/g," ").trim()];
function letterOf(ans,opts){const a=String(ans||"").trim().replace(/^(option|ans(wer)?|correct( answer)?)\s*[:.\-]?\s*/i,"").replace(/^[(\[]\s*|\s*[)\].:]\s*$/g,"").trim();
 if(/^[A-Da-d]$/.test(a))return "ABCD".indexOf(a.toUpperCase());if(/^[1-4]$/.test(a))return +a-1;
 const m=a.match(/^([A-Da-d])[).:\-]\s/);if(m)return "ABCD".indexOf(m[1].toUpperCase());
 const i=(opts||[]).findIndex(o=>o&&o.toLowerCase()===a.toLowerCase());return i}
const tfOf=x=>{const v=String(x||"").trim().toLowerCase().replace(/[.)\]]$/,"");return /^(t|true|yes|correct)$/.test(v)?"0":/^(f|false|no|incorrect)$/.test(v)?"1":null};
function rowToForm(c){ /* c = cells of one row */
 let t=typeOf(c[0]),r=c.slice(1);
 if(!t){r=c;const tf=tfOf(c[1]);t=c.length>=6?"mcq":(c.length<=3&&tf!=null)?"tf":null;if(!t)throw new Error("could not tell the question type. Start the line with MCQ, TF, AR or MATCH, or use the template")}
 if(t==="mcq"){const opts=r.slice(1,5);const ai=letterOf(r[5],opts);if(ai<0)throw new Error(`the answer "${r[5]||""}" should be A, B, C or D`);return {type:"mcq",q:r[0],o0:opts[0],o1:opts[1],o2:opts[2],o3:opts[3],answer:String(ai),explanation:r[6],skill:SK.find(k=>k.toLowerCase()===String(r[7]||"").toLowerCase()),say:r[8]}}
 if(t==="tf"){const v=tfOf(r[1])??tfOf(r[5]);if(v==null)throw new Error("the answer should be True or False");return {type:"tf",q:r[0],answer:v,explanation:r[1]&&tfOf(r[1])!=null?r[2]:r[6],say:r[8]}}
 if(t==="ar"){const ai=letterOf(r[2],[]);const ai2=ai>=0?ai:letterOf(r[5],[]);if(ai2<0)throw new Error("the answer should be A, B, C or D");return {type:"ar",assertion:r[0],reason:r[1],answer:String(ai2),explanation:ai>=0?r[3]:r[6]}}
 return {type:"match",q:r[0],pairs:(r[1]||"").split(/;|\n/).map(x=>x.replace(/\s*(->|→|-|:)\s*/,"=")).join("\n"),explanation:r[2]||r[6]}}
function parseBlocks(txt){ /* numbered questions with options on their own lines */
 const out=[],errs=[];let cur=null;const push=()=>{if(cur){out.push(cur)};cur=null};
 const lines=txt.split("\n").map(l=>l.trim()).filter(Boolean);const isOpt=l=>/^\(?[A-Da-d][).:\]]\s*\S/.test(l||"");
 for(let li=0;li<lines.length;li++){const l=lines[li];
  let m;
  if(cur&&(cur.ansSeen||cur.opts.length)&&!isOpt(l)&&isOpt(lines[li+1])&&!/^(?:correct\s+)?(?:answer|ans|key|explanation|reason|why)\s*[:.\-]/i.test(l)){push();cur={q:l.replace(/^(?:q(?:uestion)?\s*)?\d+\s*[).:\-]\s*/i,""),opts:[]};continue}
  if((m=l.match(/^\(?([A-Da-d])[).:\]]\s*(.+)$/))&&cur&&!cur.ansSeen){cur.opts["ABCD".indexOf(m[1].toUpperCase())]=m[2].trim();continue}
  if((m=l.match(/^(?:correct\s+)?(?:answer|ans|key)\s*[:.\-]\s*(.+)$/i))&&cur){cur.ans=m[1].trim();cur.ansSeen=true;continue}
  if((m=l.match(/^(?:explanation|reason|why)\s*[:.\-]\s*(.+)$/i))&&cur){cur.ex=m[1].trim();continue}
  if((m=l.match(/^(?:q(?:uestion)?\s*)?\d+\s*[).:\-]\s*(.+)$/i))){push();cur={q:m[1].trim(),opts:[]};continue}
  if(cur&&!cur.opts.length&&!cur.ansSeen){cur.q+=" "+l;continue}
  if(!cur){cur={q:l,opts:[]};continue}
  if(cur.ansSeen&&!cur.ex){cur.ex=l}}
 push();
 return out.filter(b=>b.opts.some(Boolean)||b.ans||/\?\s*$/.test(b.q)).map((b,i)=>{try{const o=b.opts.filter(Boolean);let f;
  if(o.length===2&&o.every(x=>/^(true|false)$/i.test(x))||(!o.length&&tfOf(b.ans)!=null)){const v=o.length?letterOf(b.ans,o):+tfOf(b.ans);f={type:"tf",q:b.q.replace(/\s*\(?true\s*(\/|or)\s*false\)?\s*[:?]?$/i,""),answer:String(o.length&&/^false$/i.test(o[v])?1:o.length?0:v),explanation:b.ex}}
  else{if(o.length<2)throw new Error("needs options A), B), C), D) on separate lines");const ai=letterOf(b.ans,o);if(ai<0)throw new Error(`add a line like "Answer: B" (found "${b.ans||"no answer"}")`);
   f={type:"mcq",q:b.q,o0:o[0],o1:o[1],o2:o[2],o3:o[3],answer:String(ai),explanation:b.ex}}
  return {ok:buildQ(f)}}catch(e){return {err:`Question ${i+1}: ${e.message}`}}})}
function parseImport(txt,kind){txt=String(txt||"").replace(/\r\n?/g,"\n").replace(/ /g," ");const out=[],errs=[];
 if(kind==="questionnaire"){
  const sep=txt.includes("\t")?"\t":txt.includes("|")?"|":/,(\s*)(r|rev|reverse|yes|no|)\s*$/im.test(txt)?",":null;
  const rows=sep?csvRows(txt,sep):txt.split("\n").map(l=>[l.trim()]).filter(r=>r[0]);
  rows.forEach((c,i)=>{const st=c[0].replace(/^\d+\s*[).:\-]\s*/,"");if(i===0&&/^(statement|question|item)s?$/i.test(st))return;if(!st)return;try{out.push(buildQ({type:"likert",q:st,reverse:/^(r|rev|reverse|yes|y|true)$/i.test(c[1]||"")}))}catch(e){errs.push(`Line ${i+1}: ${e.message}`)}});
  return {out,errs}}
 const lines=txt.split("\n").filter(l=>l.trim());
 const pipe=lines.filter(l=>l.includes("|")).length>=lines.length/2,tab=!pipe&&lines.filter(l=>l.includes("\t")).length>=lines.length/2;
 const comma=!pipe&&!tab&&lines.filter(l=>(l.match(/,/g)||[]).length>=4).length>=lines.length/2;
 if(pipe||tab||comma){const rows=csvRows(txt,pipe?"|":tab?"\t":",");
  rows.forEach((c,i)=>{if(i===0&&/^(type|question type|q\.?\s*type|question)$/i.test(c[0]))return;
   try{out.push(buildQ(rowToForm(c)))}catch(e){errs.push(`Line ${i+1}: ${e.message}`)}});return {out,errs}}
 parseBlocks(txt).forEach(r=>r.ok?out.push(r.ok):errs.push(r.err));return {out,errs}}
function templateCSV(kind){
 const L=kind==="questionnaire"?[["statement","reverse"],["I feel nervous when I speak English in class.",""],["I feel confident when I answer in English.","R"]]
 :[["type","question","option_a","option_b","option_c","option_d","answer","explanation","skill","audio_script"],
  ["MCQ","What is a tide?","Rise and fall of the sea","A fish","A boat","A net","A","Tides are the regular rise and fall of sea level.","Vocabulary",""],
  ["TF","A catamaran is a kind of boat.","","","","","True","Catamarans are boats with two hulls.","",""],
  ["AR","Fishermen read the sky. (assertion)","The sky shows the weather. (reason)","","","","A","The reason explains the assertion.","",""],
  ["MATCH","Match the word with its meaning.","bow=front of a boat; stern=back of a boat; net=used to catch fish","","","","","Bow is the front, stern is the back.","",""],
  ["MCQ","When do the boats return?","At five","Before noon","In the evening","At midnight","B","The speaker says before noon.","Listening","The boats leave at five in the morning and return before noon."]];
 return "﻿"+L.map(csvLine).join("\r\n")}
const qLabel=q=>q.q||q.assertion||"Match the following";
const typeName={mcq:"Multiple choice",tf:"True / False",ar:"Assertion & reason",match:"Match the following",likert:"Statement (1–5)"};

const libSeg=cur=>`<div class="seg" style="margin-bottom:16px">${[["research","Research activities"],["general","Normal quizzes"],["tamil","Tamil students"],["guestdata","Guest Live Quiz data"]].map(x=>`<button data-act="libcat" data-c="${x[0]}" class="${cur===x[0]?"on":""}">${x[1]}</button>`).join("")}</div>`;
/* Shared library row: the same Edit / Preview / Publish / Host live / Results / Duplicate /
   Delete controls everywhere an activity is listed. `extra` appends more buttons (used by
   the Guest Live Quiz data tab to add "View guest data report" alongside them). */
function libRow(a,cnt={},extra="",sub=""){const n=a.kind==="flashcards"?a.cards.length:a.questions.length,tg=null;
 return `<div class="card lib-row"><div class="lib-main"><div class="row"><b>${esc(a.title)}</b><span class="chip ${a.status==="published"?"c-Completed":"c-Inprogress"}">${a.status==="published"?"Published":"Draft"}</span></div>
 <div class="muted small">${KIND[a.kind]}${a.skill?" · "+a.skill:""}${a.segment?" · "+a.segment:""} · ${n} ${a.kind==="flashcards"?"cards":a.kind==="questionnaire"?"statements":"questions"}${tg&&a.kind!=="flashcards"?` (target ${tg})`:""} · ${sub||`${(cnt[a.id]?.size)||0} students completed`}</div></div>
 <div class="lib-acts"><button class="soft" data-act="libedit" data-id="${a.id}">Edit</button><button class="soft" data-act="libprev" data-id="${a.id}">Preview</button><button class="soft" data-act="libpub" data-id="${a.id}" data-s="${a.status==="published"?"draft":"published"}">${a.status==="published"?"Unpublish":"Publish"}</button>
 ${["quiz","reading"].includes(a.kind)?`<button class="soft" data-act="libhost" data-id="${a.id}">Host live</button>`:""}<button class="soft" data-act="libres" data-id="${a.id}">Results</button><button class="soft" data-act="libdup" data-id="${a.id}">Duplicate</button><button class="outline danger" data-act="libdel" data-id="${a.id}">Delete</button>${extra}</div></div>`}
/* "Guest Live Quiz data" folder: every live quiz / poll / wordcloud / open-response session
   this teacher turned on guest-detail collection for, across every activity. Live-quiz rows
   carry the same Edit/Preview/Host live/etc. controls as the rest of My library, plus a
   "View guest data report" button; session rows (polls/wordclouds/open-response) only get
   the report button, since they aren't editable library activities. */
async function guestDataListPage(){
 const rows=await rpc("my_guest_quizzes");
 const actIds=new Set(rows.filter(s=>s.kind==="live_quiz"&&s.activity_id).map(s=>s.activity_id));
 const acts={};
 if(actIds.size){(await ok(db.from("activities").select("*"))).forEach(a=>{if(actIds.has(a.id))acts[a.id]=a})}
 return `<div class="head"><div class="eyebrow">MY LIBRARY</div><h1>Guest Live Quiz data</h1><p>Demographic details and consent collected from participants, for every live quiz or session where you turned that on.</p></div>
 ${libSeg("guestdata")}
 <div class="stack">${rows.map(s=>{
  const reportBtn=`<button class="soft" data-act="lgdatareport" data-id="${s.id}" data-k="${s.kind}">View guest data report</button>`;
  const act=s.kind==="live_quiz"?acts[s.activity_id]:null;
  if(act)return libRow(act,{},reportBtn,`Live run ${fmtDT(s.created_at)} · code ${esc(s.code)} · ${s.n_participants} joined`);
  return `<div class="card lib-row"><div class="lib-main"><div class="row"><b>${esc(s.title||"Untitled")}</b><span class="chip ${s.is_open?"c-Inprogress":"c-Completed"}">${s.is_open?"Open":"Ended / closed"}</span></div>
  <div class="muted small">${s.kind==="live_quiz"?"Live quiz":"Session"} · Code ${esc(s.code)} · ${s.n_participants} participant(s) · ${fmtDT(s.created_at)}</div></div>
  <div class="lib-acts">${reportBtn}</div></div>`}).join("")||'<div class="empty">No guest details collected yet. Turn on "Collect each participant\'s details" when you host a live quiz, poll, wordcloud or open-response session.</div>'}</div>`}
async function guestReportPage(id,kind){
 if(kind==="live_quiz"){
  const rows=await rpc("live_guest_csv",{p_game:id});
  return `<div class="head"><div class="eyebrow">GUEST LIVE QUIZ DATA</div><h1>Live quiz report</h1></div>
  ${libSeg("guestdata")}<div class="actions" style="margin-bottom:12px"><button class="outline" data-act="libcat" data-c="guestdata">← Back to Guest Live Quiz data</button></div>
  ${guestReportHTML(rows,null,id)}`}
 const [s,rows]=await Promise.all([ok(db.from("sessions").select("title,code").eq("id",id).single()),ok(db.from("responses").select("participant_name,is_anonymous,answer,created_at,g_subject,g_study_level,g_year,g_locality,g_gender,g_native,g_consent,confidence").eq("session_id",id))]);
 const withConf=rows.filter(r=>r.confidence!=null);
 const bandCounts={"Low confidence":0,"Neutral":0,"High confidence":0};
 withConf.forEach(r=>bandCounts[confBand(r.confidence)]++);
 const avgConf=withConf.length?mean(withConf.map(r=>r.confidence)):null;
 return `<div class="head"><div class="eyebrow">GUEST LIVE QUIZ DATA</div><h1>${esc(s.title||"Session")} report</h1></div>
 ${libSeg("guestdata")}<div class="actions" style="margin-bottom:12px"><button class="outline" data-act="libcat" data-c="guestdata">← Back to Guest Live Quiz data</button></div>
 <div class="card stack" style="text-align:left"><h3>Overall report</h3><div class="form-grid">
  <div class="statbox"><b>${avgConf==null?"-":fx(avgConf,1)}</b><span>Overall confidence (1-10)</span></div>
  <div class="statbox"><b>${bandCounts["Low confidence"]}</b><span>Low confidence (1-3)</span></div>
  <div class="statbox"><b>${bandCounts["Neutral"]}</b><span>Neutral (4-7)</span></div>
  <div class="statbox"><b>${bandCounts["High confidence"]}</b><span>High confidence (8-10)</span></div></div>
  <h3>Participants (${rows.length})</h3><div style="overflow:auto"><table><thead><tr><th>S.No</th><th>Participant</th><th>Anonymous</th><th>Answer</th><th>Subject</th><th>Study level</th><th>Year</th><th>Rural/Urban</th><th>Gender</th><th>Native</th><th>Consent</th><th>Confidence (1-10)</th><th>Band</th><th>Submitted</th></tr></thead><tbody>
  ${rows.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.participant_name||"Anonymous")}</td><td>${r.is_anonymous?"Yes":"No"}</td><td>${esc(r.answer||"")}</td><td>${esc(r.g_subject||"-")}</td><td>${esc(r.g_study_level||"-")}</td><td>${r.g_year??"-"}</td><td>${esc(r.g_locality||"-")}</td><td>${esc(r.g_gender||"-")}</td><td>${esc(r.g_native||"-")}</td><td>${r.g_consent?"Yes":"No"}</td><td>${r.confidence??"-"}</td><td>${confBand(r.confidence)||"-"}</td><td>${fmtDT(r.created_at)}</td></tr>`).join("")||'<tr><td colspan="14" class="muted">No submissions yet.</td></tr>'}
  </tbody></table></div></div>`}
async function libraryTab(){
 const r=R();
 if((r.view==="edit"||r.view==="preview")&&!ED){if(r.id)await loadED(r.id);else r.view=null}
 if(r.view==="edit")return editorPage();
 if(r.view==="preview")return previewPage();
 if(r.view==="results")return resultsPage(r.id);
 if(r.view==="perf")return perfPage();
 if(r.view==="host")return hostPage();
 if(r.view==="guestreport")return guestReportPage(r.gid,r.gkind);
 ED=null;RUN.st=null;
 const cat=r.lcat==="guestdata"?"guestdata":r.lcat==="general"?"general":r.lcat==="tamil"?"tamil":"research";
 if(cat==="guestdata")return guestDataListPage();
 const [acts,atts]=await Promise.all([ok(db.from("activities").select("*").order("sort").order("created_at")),fetchAll("activity_attempts","activity_id,student_id,status")]);
 const cnt={};atts.filter(a=>a.status==="done").forEach(a=>(cnt[a.activity_id]=cnt[a.activity_id]||new Set()).add(a.student_id));
 const isT=p=>String(p).startsWith("tamil_");const pool=acts.filter(a=>cat==="general"?a.purpose==="general":cat==="tamil"?isT(a.purpose):a.purpose!=="general"&&!isT(a.purpose));
 const f=r.f||"all",shown=pool.filter(a=>f==="all"||a.status===f);
 const row=a=>libRow(a,cnt);
 const groups=cat==="general"?[["general",shown]].filter(g=>g[1].length):Object.keys(PURPOSE).filter(p=>p!=="general"&&(cat==="tamil"?isT(p):!isT(p))).map(p=>[p,shown.filter(a=>a.purpose===p)]).filter(g=>g[1].length);
 return `<div class="head"><div class="eyebrow">MY LIBRARY</div><h1>Activities and content</h1><p>${cat==="tamil"?"Assessments and quizzes for the Tamil students' portal: general English only, never part of the research.":cat==="general"?"Ordinary quizzes for everyday practice — kept separate from the main research sequence.":"Create, preview, publish and remove everything students see in the research steps."}</p></div>
 <div class="seg" style="margin-bottom:16px">${[["research","Research activities"],["general","Normal quizzes"],["tamil","Tamil students"],["guestdata","Guest Live Quiz data"]].map(x=>`<button data-act="libcat" data-c="${x[0]}" class="${cat===x[0]?"on":""}">${x[1]}</button>`).join("")}</div>
 <div class="createbar">${[["quiz","✎","Quiz","Multiple choice, true/false, assertion-reason, matching"],["reading","☰","Reading passage","A passage with questions beside it"],["flashcards","❏","Flashcards","Term on the front, meaning on the back"],["questionnaire","◔","Questionnaire","Statements on a five-point scale"]].filter(c=>cat!=="tamil"||["quiz","reading"].includes(c[0])).map(c=>`<button class="createtile" data-act="libnew" data-k="${c[0]}" data-cat="${cat}"><i>${c[1]}</i><b>${c[2]}</b><span>${c[3]}</span></button>`).join("")}</div>
 <div class="row" style="margin:18px 0 10px"><div class="seg">${[["all","All"],["draft","Drafts"],["published","Published"]].map(x=>`<button data-act="libf" data-f="${x[0]}" class="${f===x[0]?"on":""}">${x[1]} (${pool.filter(a=>x[0]==="all"||a.status===x[0]).length})</button>`).join("")}</div>${cat==="research"?'<button class="soft" data-act="rview" data-v="perf">Students by performance</button>':""}</div>
 ${groups.map(([p,list])=>cat==="general"?`<div class="stack">${list.map(row).join("")}</div>`:`<h3 class="libh">${PURPOSE[p]}</h3><div class="stack">${list.map(row).join("")}</div>`).join("")||`<div class="empty">${cat==="tamil"?"No Tamil assessments or quizzes yet. Choose Quiz or Reading passage above to create one.":cat==="general"?"No normal quizzes yet. Choose a type above to create one — it won't be part of the research sequence.":"Nothing here yet. Choose a type above to create your first activity."}</div>`}`}

function editorPage(){
 const d=ED.data,isQ=d.kind==="questionnaire",isF=d.kind==="flashcards",n=d.questions.length,tg=null,f=ED.qf,lock=ED.locked;
 const sel=(name,opts,val)=>`<select data-ed="${name}" data-chg="edre">${opts.map(o=>`<option value="${o[0]}" ${String(val)===String(o[0])?"selected":""}>${o[1]}</option>`).join("")}</select>`;
 const skillSel=(nm,val)=>`<select name="${nm}"><option value="">Same as activity</option>${SK.map(k=>`<option ${val===k?"selected":""}>${k}</option>`).join("")}</select>`;
 const ansSel=(labels,val)=>`<select name="answer"><option value="">Choose…</option>${labels.map((l,i)=>`<option value="${i}" ${String(val)===String(i)?"selected":""}>${l}</option>`).join("")}</select>`;
 let qfields="";
 if(f.type==="likert")qfields=`<label>Statement<textarea name="q" rows="2">${esc(f.q||"")}</textarea></label><label class="check"><input type="checkbox" name="reverse" ${f.reverse?"checked":""}> <span>Positively worded (reverse-scored), e.g. "I feel confident when I speak English."</span></label>`;
 else if(f.type==="tf")qfields=`<label>Statement<textarea name="q" rows="2">${esc(f.q||"")}</textarea></label><label>Correct answer${ansSel(["True","False"],f.answer)}</label>`;
 else if(f.type==="ar")qfields=`<label>Assertion (A)<textarea name="assertion" rows="2">${esc(f.assertion||"")}</textarea></label><label>Reason (R)<textarea name="reason" rows="2">${esc(f.reason||"")}</textarea></label><label>Correct option${ansSel(AR_OPTS.map((o,i)=>"ABCD"[i]+". "+o),f.answer)}</label>`;
 else if(f.type==="match")qfields=`<label>Instruction<input name="q" value="${esc(f.q||"Match the following.")}"></label><label>Pairs, one per line, written as <code>left = right</code><textarea name="pairs" rows="5" placeholder="tide = rise and fall of the sea&#10;net = used to catch fish">${esc(f.pairs||"")}</textarea></label><p class="muted small">The right-hand side is shuffled for students.</p>`;
 else qfields=`<label>Question<textarea name="q" rows="2">${esc(f.q||"")}</textarea></label><div class="form-grid">${[0,1,2,3].map(i=>`<label>Option ${"ABCD"[i]}<input name="o${i}" value="${esc(f["o"+i]||"")}"></label>`).join("")}</div><label>Correct option${ansSel(["A","B","C","D"],f.answer)}</label>`;
 const qform=isF?"":`<form data-form="edq" class="card stack"><div class="row"><h3>${ED.qi!=null?`Edit question ${ED.qi+1}`:isQ?"Add a statement":"Add a question"}</h3>${lock?'<span class="chip c-Locked">Locked</span>':""}</div>
  ${lock?'<div class="notice">Students have already taken this activity, so its questions cannot be changed. Use <b>Duplicate</b> in My library to make a new version.</div>':`
  ${isQ?'<input type="hidden" name="type" value="likert">':`<label>Question type<select name="type" data-chg="qtype">${["mcq","tf","ar","match"].map(t=>`<option value="${t}" ${f.type===t?"selected":""}>${typeName[t]}</option>`).join("")}</select></label>`}
  ${qfields}${isQ?"":`<label>Explanation (shown to students after a wrong answer in interventions and practice)<textarea name="explanation" rows="2">${esc(f.explanation||"")}</textarea></label><label>Audio script (optional): the website reads this aloud when the student presses Play audio. Use it for listening questions.<textarea name="say" rows="2">${esc(f.say||"")}</textarea></label>${d.purpose==="posttest"?`<label>Skill this question tests${skillSel("skill",f.skill)}</label>`:""}`}
  <div class="actions"><button class="primary">${ED.qi!=null?"Update question":"Add to list"}</button>${ED.qi!=null?'<button type="button" class="outline" data-act="edqcancel">Cancel</button>':""}</div>`}</form>
  ${lock?"":`<details class="card" ${ED.importOpen?"open":""} data-imp="1"><summary>Import many ${isQ?"statements":"questions"} at once</summary><form data-form="edimport" class="stack" style="margin-top:12px"><p class="muted small">${isQ?"Paste one statement per line, or a spreadsheet with the columns <b>statement</b> and <b>reverse</b> (R for positively worded statements).":`You can paste any of these:<br>• rows copied from Excel or Google Sheets, or a CSV file, using the template columns;<br>• numbered questions with options on separate lines, for example<br><code>1. What is a tide?</code><br><code>A) Rise and fall of the sea</code> <code>B) A fish</code> <code>C) A boat</code> <code>D) A net</code><br><code>Answer: A</code> <code>Explanation: …</code>;<br>• one question per line with <code>|</code> between parts: <code>MCQ | question | A | B | C | D | answer | explanation</code>, <code>TF | statement | True | explanation</code>, <code>AR | assertion | reason | answer | explanation</code>, <code>MATCH | instruction | left=right; left=right | explanation</code>.`}</p>
  <div class="actions" style="margin:0"><button type="button" class="soft" data-act="edtemplate">Download the template (opens in Excel or Google Sheets)</button></div>
  <textarea name="txt" id="edImportTxt" rows="8">${esc(ED.importText||"")}</textarea>${ED.importErrs?.length?`<div class="notice"><b>${ED.importErrs.length} line(s) could not be read:</b><ul class="small">${ED.importErrs.slice(0,12).map(e=>`<li>${esc(e)}</li>`).join("")}</ul></div>`:""}<label>Or choose a CSV or text file<input type="file" accept=".txt,.csv,.tsv,text/plain,text/csv" data-chg="edfile"></label><button class="soft">Import</button></form></details>`}`;
 const side=isF?"":`<div class="card qlist"><div class="row"><h3>${isQ?"Statements":"Questions"} (${n}${tg?` / ${tg}`:""})</h3></div>${tg?`<div class="bar"><i style="width:${Math.min(100,Math.round(100*n/tg))}%"></i></div>`:""}
  ${d.questions.map((q,i)=>`<div class="qitem ${ED.qi===i?"cur":""}"><div><span class="muted small">Q${i+1} · ${typeName[q.type]}${q.reverse?" · reversed":""}${q.skill?" · "+q.skill:""}</span><div>${esc(qLabel(q))}</div></div>${lock?"":`<div class="qbtns"><button type="button" title="Move up" data-act="edqmove" data-i="${i}" data-d="-1" ${i===0?"disabled":""}>↑</button><button type="button" title="Move down" data-act="edqmove" data-i="${i}" data-d="1" ${i===n-1?"disabled":""}>↓</button><button type="button" title="Edit" data-act="edqedit" data-i="${i}">✎</button><button type="button" title="Remove" class="danger" data-act="edqdel" data-i="${i}">✕</button></div>`}</div>`).join("")||`<p class="muted small">No ${isQ?"statements":"questions"} yet.</p>`}</div>`;
 const tool=(cmd,label,title,val)=>`<button type="button" data-act="edfmt" data-cmd="${cmd}" ${val?`data-val="${val}"`:""} title="${title}">${label}</button>`;
 return `<div class="edtop"><div><div class="eyebrow">${ED.id?"EDIT":"NEW"} ${KIND[d.kind].toUpperCase()} · ${isF?d.cards.length+" cards":n+(isQ?" statements":" questions")}</div><h1>${esc(d.title||"Untitled "+KIND[d.kind].toLowerCase())}</h1></div>
  <div class="actions"><span class="chip ${d.status==="published"?"c-Completed":"c-Inprogress"}">${d.status==="published"?"Published":"Draft"}</span><button class="outline" data-act="edpreview">▶ Preview</button><button class="soft" data-act="edsave" data-s="draft">Save draft</button><button class="primary" data-act="edsave" data-s="published">Publish</button></div></div>
 <div class="edwrap ${isF?"one":""}"><div class="stack">
  <div class="card stack"><h3>Settings</h3><div class="form-grid"><label>Title<input data-ed="title" value="${esc(d.title)}" placeholder="e.g. Listening pre-test"></label>
   <label>Used for${sel("purpose",purposesFor(d.kind).map(p=>[p,PURPOSE[p]]),d.purpose)}</label>
   ${isQ||isF?"":`<label>Skill${sel("skill",[["","All skills / not set"],...SK.map(k=>[k,k])],d.skill)}</label><label>Segment (interventions)${sel("segment",[["","None"],...SEGMENTS.map(k=>[k,k])],d.segment)}</label>`}
   <label>Order in the list<input data-ed="sort" type="number" value="${d.sort}"></label></div>
   ${isF?"":`<label>${isQ?"Instructions shown to students":"Short introduction (optional)"}<textarea data-ed="intro" rows="2">${esc(d.intro)}</textarea></label>`}
   ${isQ||isF?"":`<label>Media link (optional): YouTube video, audio file, image, or any https link to the podcast or graphic novel<input data-ed="media_url" type="url" value="${esc(d.media_url)}" placeholder="https://…"></label>`}
   ${d.kind==="questionnaire"?'<p class="muted small">Students answer every statement on a five-point scale: 1 Strongly disagree, 2 Disagree, 3 Neutral, 4 Agree, 5 Strongly agree. The anxiety questionnaire is given before the pre-test, before each intervention and before the post-test.</p>':""}</div>
  ${d.kind==="reading"?`<div class="card stack"><h3>Passage</h3><div class="rtbar">${tool("formatBlock","Heading","Heading","H3")}${tool("formatBlock","Text","Normal text","P")}${tool("bold","<b>B</b>","Bold")}${tool("italic","<i>I</i>","Italic")}${tool("underline","<u>U</u>","Underline")}${tool("insertUnorderedList","• List","Bulleted list")}${tool("insertOrderedList","1. List","Numbered list")}${tool("removeFormat","Clear","Remove formatting")}</div><div id="edPassage" class="passage-edit" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Passage text">${cleanHTML(d.passage)||"<p></p>"}</div><p class="muted small">Type or paste the passage. Select words to format them, or add and remove text freely.</p></div>`:""}
  ${isF?`<div class="card stack"><h3>Cards (${d.cards.length})</h3><p class="muted small">One card per line: the word or term, then <code>|</code>, then its meaning.</p><textarea id="edCards" rows="14" placeholder="estuary | the place where a river meets the sea&#10;trawler | a boat that pulls a large net">${esc(d.cards.map(c=>`${c.front} | ${c.back}`).join("\n"))}</textarea></div>`:""}
  ${qform}</div>${side}</div>`}
async function previewPage(){const d=ED?.data;if(!d)return '<div class="card">Nothing to preview.</div>';
 const bar=`<div class="notice previewbar"><b>Preview.</b> This is what students will see. Nothing is recorded. <button class="soft" data-act="edback">Back to editing</button></div>`;
 if(d.kind==="flashcards")return bar+await cardsPage(null,d);
 if(!d.questions.length)return bar+'<div class="card">Add at least one question to preview.</div>';
 if(d.kind==="questionnaire"){RUN.st={preview:true,phase:"q",act:{...d}};return bar+RUN.likert()}
 if(!RUN.st||!RUN.st.preview||RUN.st.act.kind==="questionnaire")RUN.st={phase:"q",preview:true,act:{...d},keys:ED.keys,learn:true,i:0,ans:{},fb:{}};
 return bar+RUN.quiz()}
async function resultsPage(id){
 const [a,atts,st,lr]=await Promise.all([ok(db.from("activities").select("*").eq("id",id).single()),fetchAll("activity_attempts","*",q=>q.eq("activity_id",id)),roster(),db.rpc("live_results",{p_activity:id})]);
 const nm={};st.forEach(s=>nm[s.id]=s);const done=atts.filter(t=>t.status==="done").sort((x,y)=>x.finished_at>y.finished_at?1:-1);const isQ=a.kind==="questionnaire";
 const canLive=["quiz","reading"].includes(a.kind),runs=lr.error?null:(lr.data||[]);LIVERES={};(runs||[]).forEach(g=>LIVERES[g.id]=g);
 const nLive=(runs||[]).reduce((t,g)=>t+(g.players||[]).length,0);
 const live=!canLive?"":runs==null?`<div class="card muted">Live quiz results need the database update: run <b>schema_v16.sql</b> in Supabase (SQL Editor).</div>`
  :runs.length?`<h2 class="rs-h">Live quiz runs (${runs.length})</h2>${runs.map(liveRunHTML).join("")}`:"";
 const self=`<h2 class="rs-h">${canLive&&runs?.length?"Taken on their own (outside a live quiz)":"Submissions"}</h2><div class="card" style="overflow:auto"><table><thead><tr><th>S.No</th><th>Student</th>${isQ?"<th>Time point</th><th>Total</th><th>Mean (1–5)</th>":"<th>Attempt</th><th>Score</th><th>%</th><th>Confidence before</th><th>Confidence after</th>"}<th>Submitted</th></tr></thead><tbody>
 ${done.map((t,i)=>`<tr><td>${i+1}</td><td>${esc(nm[t.student_id]?.full_name||"Student")}</td>${isQ?`<td>${esc(ctxLabel(t.context))}</td><td>${t.score}/${t.total}</td><td>${fx(+t.detail?.mean,2)}</td>`:`<td>${t.attempt_no}</td><td>${t.score}/${t.total}</td><td>${fx(+t.pct)}</td><td>${t.conf_before??"-"}</td><td>${t.conf_after??"-"}</td>`}<td>${fmtDT(t.finished_at)}</td></tr>`).join("")||'<tr><td colspan="8" class="muted">No submissions yet.</td></tr>'}</tbody></table></div>`;
 return `<div class="head"><div class="eyebrow">RESULTS</div><h1>${esc(a.title)}</h1><p>${canLive&&runs?`${runs.length} live run(s) · ${nLive} participant(s) · `:""}${done.length} submissions from ${new Set(done.map(t=>t.student_id)).size} students${!isQ&&done.length?` · average ${fx(mean(done.map(t=>+t.pct)))}%`:""}</p></div>
 ${live}${canLive&&runs?.length&&!done.length?"":self}`}
/* ---------- Results of a live quiz: overall summary, every participant, select and remove ---------- */
let LIVERES={};const RSEL={}; /* game id -> live run, game id -> Set of selected player ids */
const lgSortPl=pl=>[...(pl||[])].sort((a,b)=>lgKey(a.name).localeCompare(lgKey(b.name),undefined,{numeric:true}));
/* Sort and Show filters for the participants table (results page and guest data report) */
const RVIEW={}; /* game id -> {sort,show} */
const RS_SORTS=[["roll","Roll / department no. (in order)"],["marks_d","Marks & %: highest to lowest"],["marks_a","Marks & %: lowest to highest"],["conf_d","Confidence: highest to lowest"],["conf_a","Confidence: lowest to highest"],["ans_d","Questions answered: most first"],["name","Name A to Z"]];
const RS_SHOWS=[["all","Everyone"],["answered","Answered at least one"],["noans","No answers"],["pass","50% and above"],["fail","Below 50%"],["high","High confidence (8-10)"],["neutral","Neutral confidence (4-7)"],["low","Low confidence (1-3)"],["noconf","Confidence not given"]];
const rsRoll=p=>lgKey(p.research_id||p.student_no||p.name);
function rsView(gid,rows,n){const v=RVIEW[gid]||{sort:"roll",show:"all"};
 const tot=p=>n||p.total||0,pct=p=>tot(p)?(p.marks||0)/tot(p):0,c=p=>p.avg_confidence==null?null:+p.avg_confidence,ans=p=>p.answered??(p.marks!=null?1:0);
 const keep={all:()=>true,answered:p=>ans(p)>0,noans:p=>!ans(p),pass:p=>ans(p)>0&&pct(p)>=.5,fail:p=>ans(p)>0&&pct(p)<.5,
  high:p=>c(p)!=null&&c(p)>=8,neutral:p=>c(p)!=null&&c(p)>3&&c(p)<8,low:p=>c(p)!=null&&c(p)<=3,noconf:p=>c(p)==null}[v.show]||(()=>true);
 const byRoll=(a,b)=>rsRoll(a).localeCompare(rsRoll(b),undefined,{numeric:true});
 const nulls=(x,y,dir)=>x==null&&y==null?0:x==null?1:y==null?-1:dir*(x-y); /* people without a value always go last */
 const cmp={roll:byRoll,name:(a,b)=>String(a.name||"").localeCompare(String(b.name||""),undefined,{numeric:true,sensitivity:"base"}),
  marks_d:(a,b)=>pct(b)-pct(a)||(b.marks||0)-(a.marks||0)||nulls(c(a),c(b),-1),marks_a:(a,b)=>pct(a)-pct(b)||(a.marks||0)-(b.marks||0),
  conf_d:(a,b)=>nulls(c(a),c(b),-1),conf_a:(a,b)=>nulls(c(a),c(b),1),ans_d:(a,b)=>ans(b)-ans(a)}[v.sort]||byRoll;
 return [...(rows||[])].filter(keep).sort((a,b)=>cmp(a,b)||byRoll(a,b))}
function rsCtl(gid,shown,all){const v=RVIEW[gid]||{sort:"roll",show:"all"};
 return `<div class="rs-filter"><label>Sort by<select data-chg="rssort" data-g="${gid}">${RS_SORTS.map(([k,t])=>`<option value="${k}" ${v.sort===k?"selected":""}>${t}</option>`).join("")}</select></label>
 <label>Show<select data-chg="rsshow" data-g="${gid}">${RS_SHOWS.map(([k,t])=>`<option value="${k}" ${v.show===k?"selected":""}>${t}</option>`).join("")}</select></label>
 <span class="muted small">Showing ${shown} of ${all}${v.show!=="all"||v.sort!=="roll"?` · <button type="button" class="rs-clear" data-act="rsreset" data-g="${gid}">Clear</button>`:""}</span></div>`}
function rsRedraw(gid){const el=$("run-"+gid);if(!el)return;const g=LIVERES[gid];if(!g)return;
 const x=g.report?guestReportHTML(g.report.rows,g.report.total,gid):liveRunHTML(g);const t=document.createElement("div");t.innerHTML=x;el.replaceWith(t.firstElementChild)}
CHG.rssort=el=>{(RVIEW[el.dataset.g]||(RVIEW[el.dataset.g]={sort:"roll",show:"all"})).sort=el.value;rsRedraw(el.dataset.g)};
CHG.rsshow=el=>{(RVIEW[el.dataset.g]||(RVIEW[el.dataset.g]={sort:"roll",show:"all"})).show=el.value;rsRedraw(el.dataset.g)};
function liveRunHTML(g){
 const n=g.n||0,pl=lgSortPl(g.players),sel=RSEL[g.id]||(RSEL[g.id]=new Set());
 [...sel].forEach(x=>{if(!pl.some(p=>p.player_id===x))sel.delete(x)});
 const took=pl.filter(p=>p.answered>0),mk=took.map(p=>p.marks),conf=took.filter(p=>p.avg_confidence!=null).map(p=>+p.avg_confidence);
 const cnt={};pl.forEach(p=>{const k=lgKey(p.name);cnt[k]=(cnt[k]||0)+1});const nDup=pl.filter(p=>cnt[lgKey(p.name)]>1).length;
 const perQ=[...Array(n).keys()].map(i=>{let c=0,t=0;took.forEach(p=>{const ch=(p.marks_str||"")[i];if(ch==="c")c++;if(ch==="c"||ch==="x")t++});return {c,t}});
 const prof=g.collect_profile,av=mean(mk),view=rsView(g.id,pl,n);
 const rows=view.map((p,i)=>`<tr class="${sel.has(p.player_id)?"rsel":""}${p.answered?"":" noans"}"><td><input type="checkbox" data-chg="rsel" data-g="${g.id}" data-p="${p.player_id}" ${sel.has(p.player_id)?"checked":""} aria-label="Select ${esc(p.name||"")}"></td><td>${i+1}</td><td>${rsName(g.id,p)}${cnt[lgKey(p.name)]>1?' <small class="dupetag">repeated</small>':""}</td><td>${esc(p.research_id||p.student_no||"-")}</td><td>${p.is_guest?"Guest":"Registered"}</td><td>${p.answered}/${n}</td><td><b>${p.marks}</b>/${n}</td><td>${p.answered?Math.round(100*p.marks/(n||1))+"%":"-"}</td><td>${p.score}</td>${g.ask_confidence?`<td>${p.avg_confidence??"-"}</td>`:""}${prof?`<td>${esc(p.g_subject||"-")}</td><td>${esc(p.g_study_level||"-")}</td><td>${p.g_year??"-"}</td><td>${esc(p.g_locality||"-")}</td><td>${esc(p.g_gender||"-")}</td><td>${esc(p.g_native||"-")}</td><td>${p.g_consent==null?"-":p.g_consent?"Yes":"No"}</td>`:""}</tr>`).join("");
 const cols=9+(g.ask_confidence?1:0)+(prof?7:0);
 return `<div class="card stack liverun" id="run-${g.id}">
 <div><b>Live run · ${fmtDT(g.created_at)}</b><div class="muted small">Code ${esc(g.code||"")} · ${g.self_paced?"Own pace":"Together"} · ${g.phase==="ended"?"Finished":"Still running"}${g.host_name?` · hosted by ${esc(g.host_name)}`:""}</div></div>
 <div class="form-grid rs-stats">
  <div class="statbox"><b>${pl.length}</b><span>Joined</span></div>
  <div class="statbox"><b>${took.length}</b><span>Answered at least one question</span></div>
  <div class="statbox"><b>${av==null?"-":`${fx(av,1)} / ${n}`}</b><span>Average marks of those who answered${av==null?"":` (${Math.round(100*av/(n||1))}%)`}</span></div>
  <div class="statbox"><b>${mk.length?`${Math.max(...mk)} / ${Math.min(...mk)}`:"-"}</b><span>Highest / lowest marks</span></div>
  ${conf.length?`<div class="statbox"><b>${fx(mean(conf),1)}</b><span>Average confidence (1-10)</span></div>`:""}
 </div>
 ${n?`<details class="rs-perq"><summary><b>Question by question</b> <span class="muted small">% of students who got each question right</span></summary><div style="overflow:auto"><table><thead><tr><th>Question</th>${perQ.map((_,i)=>`<th>Q${i+1}</th>`).join("")}</tr></thead><tbody><tr><th>Right</th>${perQ.map(q=>`<td>${q.t?Math.round(100*q.c/q.t)+"%":"-"}</td>`).join("")}</tr><tr><th>Answered</th>${perQ.map(q=>`<td>${q.t}</td>`).join("")}</tr></tbody></table></div></details>`:""}
 ${nDup?`<p class="rs-warn">${nDup} rows share a name with another row (marked <b>repeated</b>). Use <b>Select repeated names</b> to pick the extra copies, keeping the one with the most answers.</p>`:""}
 ${rsCtl(g.id,view.length,pl.length)}
 <div class="actions rs-acts"><span class="muted small">Select:</span><button class="soft" data-act="rsmark" data-g="${g.id}" data-m="all">All</button><button class="soft" data-act="rsmark" data-g="${g.id}" data-m="none">None</button><button class="soft" data-act="rsmark" data-g="${g.id}" data-m="empty">No answers</button>${nDup?`<button class="soft" data-act="rsmark" data-g="${g.id}" data-m="dupe">Repeated names</button>`:""}
  <button class="outline danger" data-act="rsremove" data-g="${g.id}" id="rsrm-${g.id}" ${sel.size?"":"disabled"}>Remove selected (${sel.size})</button><button class="soft" data-act="rscsv" data-g="${g.id}">Download CSV</button><button class="soft" data-act="rsanscsv" data-g="${g.id}">Download answers (detailed)</button></div>
 <p class="muted small">Tap a student's name to see every answer, the correct answer and the confidence they chose.</p>
 <div style="overflow:auto"><table class="rs-table"><thead><tr><th><span class="sr-only">Select</span></th><th>S.No</th><th>Name</th><th>Roll no. / Research ID</th><th>Type</th><th>Answered</th><th>Marks</th><th>%</th><th>Points</th>${g.ask_confidence?"<th>Confidence (1-10)</th>":""}${prof?"<th>Subject</th><th>Study level</th><th>Year</th><th>Rural/Urban</th><th>Gender</th><th>Native</th><th>Consent</th>":""}</tr></thead>
 <tbody>${rows||`<tr><td colspan="${cols}" class="muted">${pl.length?"Nobody matches this filter.":"Nobody joined this run."}</td></tr>`}</tbody></table></div></div>`}
function rsSync(gid){const sel=RSEL[gid]||new Set(),b=$("rsrm-"+gid);if(b){b.disabled=!sel.size;b.textContent=`Remove selected (${sel.size})`}
 document.querySelectorAll(`#run-${CSS.escape(gid)} input[data-chg="rsel"]`).forEach(c=>{c.checked=sel.has(c.dataset.p);c.closest("tr")?.classList.toggle("rsel",c.checked)})}
CHG.rsel=el=>{const sel=RSEL[el.dataset.g]||(RSEL[el.dataset.g]=new Set());el.checked?sel.add(el.dataset.p):sel.delete(el.dataset.p);rsSync(el.dataset.g)};
Object.assign(ACT,{
 rsback(){setR({lcat:R().lcat})},
 rsmark(el){const g=LIVERES[el.dataset.g];if(!g)return;const pl=g.players||[],sel=RSEL[g.id]=new Set(),m=el.dataset.m;
  if(m==="all")rsView(g.id,pl,g.n).forEach(p=>sel.add(p.player_id));
  else if(m==="empty")pl.filter(p=>!p.answered).forEach(p=>sel.add(p.player_id));
  else if(m==="dupe"){const grp={};pl.forEach(p=>(grp[lgKey(p.name)]||(grp[lgKey(p.name)]=[])).push(p));
   Object.values(grp).filter(x=>x.length>1).forEach(x=>{x.sort((a,b)=>b.answered-a.answered||b.marks-a.marks||b.score-a.score);x.slice(1).forEach(p=>sel.add(p.player_id))})}
  rsSync(g.id);if(m!=="none"&&!sel.size)toast("Nobody matches that.")},
 async rsremove(el){const g=LIVERES[el.dataset.g],sel=RSEL[el.dataset.g];if(!g||!sel?.size)return;
  const names=(g.players||[]).filter(p=>sel.has(p.player_id)).map(p=>p.name||"Player");
  if(!confirm(`Remove ${sel.size} player(s) from this live run?\n\n${names.slice(0,12).join(", ")}${names.length>12?` and ${names.length-12} more`:""}\n\nTheir answers in this run are deleted. This cannot be undone.`))return;
  const r=await db.rpc("live_remove_players",{p_game:g.id,p_players:[...sel]});if(r.error)return toast(v16msg(r.error));
  RSEL[g.id]=new Set();toast(`${r.data} player(s) removed.`);
  if(LG?.host&&LG.id===g.id){LG.sig=null;await lgPull();if(LG.report)LG.report=await rpc("live_guest_csv",{p_game:g.id})}render()},
 rsreset(el){RVIEW[el.dataset.g]={sort:"roll",show:"all"};rsRedraw(el.dataset.g)},
 rscsv(el){const g=LIVERES[el.dataset.g];if(!g)return;const n=g.n||0,pl=rsView(g.id,g.players,n),prof=g.collect_profile;
  const head=["S.No","Name","Roll no. / Research ID","Type","Answered","Marks","Total","%","Points",...(g.ask_confidence?["Avg confidence (1-10)"]:[]),...(prof?["Subject","Study level","Year","Rural/Urban","Gender","Native","Consent"]:[]),...[...Array(n).keys()].map(i=>`Q${i+1}`)];
  const lab={c:"Right",x:"Wrong","-":"No answer"};
  download(`live_results_${String(g.title||"quiz").replace(/[^a-z0-9]+/gi,"_")}_${String(g.created_at||"").slice(0,10)}_${g.code||""}.csv`,"﻿"+[csvLine(head),...pl.map((p,i)=>csvLine([i+1,p.name||"",p.research_id||p.student_no||"",p.is_guest?"Guest":"Registered",p.answered,p.marks,n,p.answered?Math.round(100*p.marks/(n||1)):"",p.score,...(g.ask_confidence?[p.avg_confidence??""]:[]),...(prof?[p.g_subject||"",p.g_study_level||"",p.g_year??"",p.g_locality||"",p.g_gender||"",p.g_native||"",p.g_consent==null?"":p.g_consent?"Yes":"No"]:[]),...[...(p.marks_str||"")].map(ch=>lab[ch]||"")]))].join("\r\n"))}});
/* ---------- v18: one student's answers, question by question (tap a name in Results) ---------- */
function v18msg(e){return /function|schema cache|PGRST202/i.test(`${e.message} ${e.code}`)?"This needs the database update: run database/schema_v18.sql in Supabase (SQL Editor).":e.message}
function rsName(gid,p){return gid&&p.player_id?`<button type="button" class="rs-name" data-act="rsdetail" data-g="${gid}" data-p="${p.player_id}" title="See this student's answers">${esc(p.name||"Player")}</button>`:esc(p.name||"")}
const SD_TYPE={mcq:"MCQ",tf:"True / False",ar:"Assertion–Reason",match:"Matching"};
function sdOpen(html){let d=$("sdDialog");
 if(!d){d=document.createElement("dialog");d.id="sdDialog";d.className="dialog sd-dialog";d.addEventListener("click",e=>{if(e.target===d)d.close()});document.body.appendChild(d)}
 d.classList.remove("only");d.innerHTML=html;if(!d.open)d.showModal();d.querySelector("h3")?.focus();d.scrollTop=0}
function sdHTML(rows){
 const f=rows[0]||{},n=rows.length,c=rows.filter(r=>r.result==="Right").length,w=rows.filter(r=>r.result==="Wrong").length,na=n-c-w;
 const cf=rows.filter(r=>r.confidence!=null),avg=cf.length?mean(cf.map(r=>r.confidence)):null;
 const cR=mean(cf.filter(r=>r.result==="Right").map(r=>r.confidence)),cW=mean(cf.filter(r=>r.result==="Wrong").map(r=>r.confidence));
 const cw=rows.filter(r=>r.result==="Wrong"&&r.confidence>=8).length;
 const ans=r=>r.student_answer==null?'<span class="muted">-</span>':r.q_type==="match"?esc(r.student_answer).replaceAll("; ","<br>"):esc(r.student_answer);
 const key=r=>r.q_type==="match"?esc(r.correct_answer||"").replaceAll("; ","<br>"):esc(r.correct_answer||"");
 return `<div class="dialogtop"><div><div class="eyebrow">STUDENT ANSWERS</div><h3 tabindex="-1" style="margin:4px 0;outline:none">${esc(f.player||"Student")}</h3>
  <div class="muted small">${esc(f.quiz||"")}${f.code?` · Code ${esc(f.code)}`:""}${f.quiz_date?` · ${fmtDT(f.quiz_date)}`:""}${f.research_id?` · ${esc(f.research_id)}`:""}</div></div>
  <button type="button" class="x" data-act="sdclose" aria-label="Close">×</button></div>
 ${n?`<div class="sd-stats">
  <div class="statbox"><b>${c} / ${n}</b><span>Right</span></div><div class="statbox"><b>${w}</b><span>Wrong</span></div><div class="statbox"><b>${na}</b><span>No answer</span></div>
  <div class="statbox"><b>${fx(avg,1)}</b><span>Average confidence (1-10)</span></div><div class="statbox"><b>${cw}</b><span>Wrong but confidence 8-10</span></div></div>
  ${cf.length?`<p class="muted small">Average confidence on right answers ${fx(cR,1)} · on wrong answers ${fx(cW,1)}</p>`:""}
  <label class="sd-only"><input type="checkbox" data-chg="sdonly"> Show only wrong and unanswered questions</label>
  <div style="overflow:auto"><table class="sd-table"><thead><tr><th>Q</th><th>Question</th><th>Their answer</th><th>Correct answer</th><th>Result</th><th>Confidence</th></tr></thead><tbody>
  ${rows.map(r=>`<tr class="${r.result==="Right"?"ok":r.result==="Wrong"?"bad":"na"}"><td class="sd-q"><b>Q${r.q_no}</b> <span class="sd-ty">${SD_TYPE[r.q_type]||esc(r.q_type||"")}</span></td><td class="sd-qt">${esc(r.question||"")}</td>
   <td data-l="Their answer">${ans(r)}${r.pairs_total!=null&&r.pairs_right!=null?`<div class="small muted">${r.pairs_right} of ${r.pairs_total} pairs right</div>`:""}</td><td data-l="Correct answer">${key(r)}</td>
   <td class="sd-res"><b>${r.result==="Right"?"✓ Right":r.result==="Wrong"?"✗ Wrong":"No answer"}</b></td>
   <td data-l="Confidence">${r.confidence??"-"}${r.result==="Wrong"&&r.confidence>=8?' <small class="dupetag">confident but wrong</small>':""}</td></tr>`).join("")}
  </tbody></table></div>`:`<p class="muted">No questions found for this player.</p>`}`}
Object.assign(ACT,{
 async rsdetail(el){const r=await db.rpc("live_answer_detail",{p_game:el.dataset.g,p_player:el.dataset.p});
  if(r.error)return toast(v18msg(r.error));sdOpen(sdHTML(r.data||[]))},
 sdclose(){$("sdDialog")?.close()},
 async rsanscsv(el){const gid=el.dataset.g,g=LIVERES[gid]||{};const r=await db.rpc("live_answer_detail",{p_game:gid});
  if(r.error)return toast(v18msg(r.error));const rows=r.data||[];if(!rows.length)return toast("No answers in this run yet.");
  const head=["Name / roll no","Research ID","Q no","Type","Skill","Question","Student answer","Correct answer","Result","Confidence (1-10)","Pairs right","Pairs total","Answered at"];
  download(`live_answers_${String(g.title||rows[0].quiz||"quiz").replace(/[^a-z0-9]+/gi,"_")}_${String(g.created_at||rows[0].quiz_date||"").slice(0,10)}_${g.code||rows[0].code||""}.csv`,
   "﻿"+[csvLine(head),...rows.map(x=>csvLine([x.player,x.research_id,x.q_no,String(x.q_type||"").toUpperCase(),x.skill,x.question,x.student_answer,x.correct_answer,x.result,x.confidence,x.pairs_right,x.pairs_total,x.answered_at?fmtDT(x.answered_at):""]))].join("\r\n"))}});
CHG.sdonly=el=>{$("sdDialog")?.classList.toggle("only",el.checked)};
const ctxLabel=c=>c==="pre"?"Before pre-test":c==="post"?"Before post-test":c?.startsWith("int:")?"Before an intervention":"-";
async function perfPage(){
 const [acts,atts,st]=await Promise.all([ok(db.from("activities").select("id,purpose,kind")),fetchAll("activity_attempts","student_id,activity_id,pct,status,attempt_no"),roster()]);
 const P={};acts.forEach(a=>P[a.id]=a);
 const rows=st.map(s=>{const m=p=>{const v=atts.filter(t=>t.student_id===s.id&&t.status==="done"&&t.attempt_no===1&&P[t.activity_id]?.purpose===p&&P[t.activity_id].kind!=="questionnaire").map(t=>+t.pct);return v.length?mean(v):null};
  const pre=m("pretest"),iv=m("intervention"),po=m("posttest"),all=[pre,iv,po].filter(x=>x!=null);return {s,pre,iv,po,o:all.length?mean(all):null}}).sort((a,b)=>(a.o??-1)-(b.o??-1));
 return `<div class="head"><div class="eyebrow">MY LIBRARY</div><h1>Students by performance</h1><p>Averages of first attempts. Students who need the most support are listed first.</p></div>
 <div class="card" style="overflow:auto"><table><thead><tr><th>Student</th><th>Pre-test</th><th>Interventions</th><th>Post-test</th><th>Overall</th><th>Band</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.s.full_name)}</td><td>${pct1(r.pre)}</td><td>${pct1(r.iv)}</td><td>${pct1(r.po)}</td><td><b>${pct1(r.o)}</b></td><td>${r.o==null?'<span class="muted">No tests yet</span>':`<span class="chip c-${band(r.o).replace(/\s/g,"")}">${band(r.o)}</span>`}</td></tr>`).join("")||'<tr><td colspan="6" class="muted">No students yet.</td></tr>'}</tbody></table></div>`}

Object.assign(ACT,{
 libnew(el){newED(el.dataset.k,el.dataset.cat);setR({view:"edit",id:null})},
 libcat(el){setR({lcat:el.dataset.c,f:"all"})},
 lgdatareport(el){setR({lcat:"guestdata",view:"guestreport",gid:el.dataset.id,gkind:el.dataset.k})},
 async libedit(el){await loadED(el.dataset.id);setR({view:"edit",id:el.dataset.id})},
 async libprev(el){await loadED(el.dataset.id);RUN.st=null;setR({view:"preview",id:el.dataset.id})},
 libf(el){setR({f:el.dataset.f})},libres(el){setR({view:"results",id:el.dataset.id,lcat:R().lcat})},
 async libpub(el){await rpc("set_activity_status",{p_id:el.dataset.id,p_status:el.dataset.s});toast(el.dataset.s==="published"?"Published. Students can now see it in its step.":"Moved back to drafts.");render()},
 async libdup(el){await loadED(el.dataset.id);const d={...ED.data,title:ED.data.title+" (copy)",status:"draft"};await rpc("save_activity",{p_id:null,p_data:d,p_keys:ED.keys});ED=null;toast("Copy saved as a draft.");render()},
 async libdel(el){if(!confirm("Delete this activity and every student result recorded for it? This cannot be undone."))return;await ok(db.from("activities").delete().eq("id",el.dataset.id));toast("Deleted.");render()},
 edtemplate(){download(ED.data.kind==='questionnaire'?'questionnaire_template.csv':'quiz_template.csv',templateCSV(ED.data.kind))},
 edfmt(el,e){e.preventDefault();$("edPassage")?.focus();document.execCommand(el.dataset.cmd,false,el.dataset.val||null)},
 edqedit(el){edSync();ED.qi=+el.dataset.i;ED.qf=qToForm(ED.data.questions[ED.qi],ED.keys[ED.qi]||{});render();document.querySelector("form[data-form=edq]")?.scrollIntoView({behavior:"smooth",block:"center"})},
 edqcancel(){edSync();ED.qi=null;ED.qf=blankQ(ED.data.kind);render()},
 edqdel(el){edSync();const i=+el.dataset.i;ED.data.questions.splice(i,1);ED.keys.splice(i,1);ED.qi=null;ED.dirty=true;render()},
 edqmove(el){edSync();const i=+el.dataset.i,j=i+ +el.dataset.d;[ED.data.questions[i],ED.data.questions[j]]=[ED.data.questions[j],ED.data.questions[i]];[ED.keys[i],ED.keys[j]]=[ED.keys[j],ED.keys[i]];ED.qi=null;ED.dirty=true;render()},
 edpreview(){edSync();RUN.st=null;setR({view:"preview",id:ED.id})},
 edback(){RUN.st=null;setR({view:"edit",id:ED.id})},
 async edsave(el){edSync();const d={...ED.data,status:el.dataset.s};
  if(!d.title.trim())return toast("Give it a title first.");
  if(el.dataset.s==="published"){if(d.kind==="flashcards"?!d.cards.length:!d.questions.length)return toast("Add content before publishing.");
}
  const id=await rpc("save_activity",{p_id:ED.id,p_data:d,p_keys:ED.keys});ED.id=id;ED.data.status=d.status;ED.dirty=false;S.r.id=id;navKey=JSON.stringify(navSnap());history.replaceState({llc:navSnap(),d:navDepth},"");toast(d.status==="published"?"Published.":"Draft saved.");render()}});
Object.assign(FORM,{
 edq(f,fd){edSync();let b;try{b=buildQ(ED.qf)}catch(e){return toast(e.message)}
  if(ED.qi!=null){ED.data.questions[ED.qi]=b.q;ED.keys[ED.qi]=b.k}else{ED.data.questions.push(b.q);ED.keys.push(b.k)}
  ED.qi=null;ED.qf={type:ED.qf.type};ED.dirty=true;render();toast("Added to the list. Press Save draft or Publish at the top to save it.")},
 edimport(f,fd){edSync();const txt=fd.get("txt");const {out,errs}=parseImport(txt,ED.data.kind);out.forEach(b=>{ED.data.questions.push(b.q);ED.keys.push(b.k)});if(out.length)ED.dirty=true;
  ED.importErrs=errs;ED.importText=errs.length?txt:"";ED.importOpen=!!errs.length;render();
  toast(out.length?`${out.length} question${out.length>1?"s":""} added${errs.length?`, ${errs.length} could not be read (listed under the import box)`:""}. Press Publish at the top when ready.`:`Nothing was imported. ${errs[0]||"The box is empty."}`)}});
CHG.edre=()=>{edSync();ED.dirty=true;render()};
CHG.qtype=el=>{edSync();ED.qf={type:el.value,explanation:ED.qf.explanation,skill:ED.qf.skill};render()};
CHG.edfile=async el=>{const file=el.files[0];if(!file)return;if(file.size>2e6)return toast("That file is too large.");$("edImportTxt").value=await file.text();toast("File loaded. Press Import.")};

/* ---------- research control ---------- */
async function controlTab(){
 const [stages,acts,atts,prog,st]=await Promise.all([ok(db.from("research_stages").select("*")),ok(db.from("activities").select("id,purpose,kind,status,title")),fetchAll("activity_attempts","student_id,activity_id,context,status"),fetchAll("research_progress"),roster()]);
 const open={};stages.forEach(s=>open[s.stage]=s.is_open);const pub=p=>acts.filter(a=>a.status==="published"&&a.purpose===p);const PR={};prog.forEach(p=>PR[p.student_id]=p);
 const doneSet=new Set(atts.filter(t=>t.status==="done").map(t=>t.student_id+"|"+t.activity_id+"|"+t.context));
 const cnt=(sid,p)=>pub(p).filter(a=>doneSet.has(sid+"|"+a.id+"|")).length;const anx=pub("anxiety")[0];
 const cell=(sid,p)=>{const t=pub(p).length;if(!t)return '<span class="muted">-</span>';const c=cnt(sid,p);return c===t?`<span class="chip c-Completed">${c}/${t}</span>`:c?`<span class="chip c-Inprogress">${c}/${t}</span>`:`<span class="muted">0/${t}</span>`};
 const order=[["pre_questionnaire","Questionnaire","Anxiety and other questionnaires before the pre-test"],["pretest","Pre-test","One test per skill"],["intervention","Interventions","Flipped sessions; each starts with the anxiety questionnaire"],["posttest","Post-test","Single combined test; starts with the anxiety questionnaire"],["post_questionnaire","Final questionnaire","Opens for a student only after their post-test"]];
 return `<div class="head"><div class="eyebrow">RESEARCH CONTROL</div><h1>Open and close each stage</h1><p>The researcher and professors decide when each stage is available. Students must also finish the earlier steps in order.</p></div>
 <div class="card stack">${order.map(([k,n,d])=>`<div class="stage-row"><div><b>${n}</b><div class="muted small">${d} · ${pub(k==="pre_questionnaire"?"pre_questionnaire":k).length+(k==="pre_questionnaire"&&anx?1:0)} published</div></div><label class="switch"><input type="checkbox" data-chg="stage" data-k="${k}" ${open[k]?"checked":""}><span></span><em>${open[k]?"Open":"Closed"}</em></label></div>`).join("")}
 ${anx?"":'<div class="notice">No anxiety questionnaire is published yet. Until one is published in My library, students are not asked about anxiety before the pre-test, interventions or post-test.</div>'}</div>
 <div class="card" style="overflow:auto;margin-top:16px"><h3>Student progress</h3><table><thead><tr><th>Student</th><th>Read process</th><th>Consent</th><th>Anxiety (pre)</th><th>Pre-tests</th><th>Interventions</th><th>Post-test</th><th>Final questionnaire</th></tr></thead><tbody>
 ${st.map(s=>`<tr><td>${esc(s.full_name)}</td><td>${PR[s.id]?.process_read_at?"✓":"-"}</td><td>${PR[s.id]?.consent_at?"✓":"-"}</td><td>${anx?(doneSet.has(s.id+"|"+anx.id+"|pre")?"✓":"-"):'<span class="muted">-</span>'}</td><td>${cell(s.id,"pretest")}</td><td>${cell(s.id,"intervention")}</td><td>${cell(s.id,"posttest")}</td><td>${cell(s.id,"post_questionnaire")}</td></tr>`).join("")||'<tr><td colspan="8" class="muted">No students yet.</td></tr>'}</tbody></table></div>`}
CHG.stage=async el=>{await ok(db.from("research_stages").update({is_open:el.checked,updated_by:user.id,updated_at:new Date().toISOString()}).eq("stage",el.dataset.k));toast(el.checked?"Stage opened for students.":"Stage closed.");render()};

/* ---------- attendance ---------- */
async function attendTab(){
 if(role()==="student"){const [ss,at]=await Promise.all([ok(db.from("class_sessions").select("*").order("started_at",{ascending:false})),ok(db.from("attendance").select("*").eq("student_id",user.id))]);
  const m={};at.forEach(a=>m[a.session_id]=a);const pres=ss.filter(s=>m[s.id]&&m[s.id].status!=="absent").length;
  return `<div class="head"><div class="eyebrow">ATTENDANCE</div><h1>My attendance</h1><p>Your attendance is recorded when you press Join class during a live class, or when your professor marks it.</p></div>
  <div class="statrow"><div class="card stat"><b>${ss.length?Math.round(100*pres/ss.length):0}%</b><span>Attendance</span></div><div class="card stat"><b>${pres}</b><span>Classes attended</span></div><div class="card stat"><b>${ss.length}</b><span>Classes held</span></div></div>
  <div class="card" style="overflow:auto"><table><thead><tr><th>Class</th><th>Date</th><th>Status</th></tr></thead><tbody>${ss.map(s=>{const a=m[s.id]?.status||"absent";return `<tr><td>${esc(s.title)}</td><td>${fmtDT(s.started_at)}</td><td><span class="chip ${a==="absent"?"c-Locked":a==="late"?"c-Inprogress":"c-Completed"}">${a[0].toUpperCase()+a.slice(1)}</span></td></tr>`}).join("")||'<tr><td colspan="3" class="muted">No classes yet.</td></tr>'}</tbody></table></div>`}
 const r=R();const [ss,at,st]=await Promise.all([ok(db.from("class_sessions").select("*").order("started_at",{ascending:false})),fetchAll("attendance"),roster()]);
 if(r.sess){const s=ss.find(x=>x.id===r.sess);if(!s)return '<div class="card">Class not found.</div>';const m={};at.filter(a=>a.session_id===s.id).forEach(a=>m[a.student_id]=a);
  return `<div class="head"><div class="eyebrow">ATTENDANCE</div><h1>${esc(s.title)}</h1><p>${fmtDT(s.started_at)} · ${s.mode==="live"?"Live class (students are marked when they join)":"Marked by professor"}</p></div>
  <div class="actions" style="margin:0 0 12px"><button class="soft" data-act="attall" data-id="${s.id}">Mark everyone present</button><button class="outline danger" data-act="attdel" data-id="${s.id}">Delete this class</button></div>
  <div class="card" style="overflow:auto"><table><thead><tr><th>Student</th><th>Student no.</th><th>Status</th><th>Joined</th></tr></thead><tbody>${st.map(x=>{const a=m[x.id];return `<tr><td>${esc(x.full_name)}</td><td>${esc(x.sp.student_no||"")}</td><td><select data-chg="attset" data-s="${s.id}" data-u="${x.id}">${["absent","present","late"].map(o=>`<option ${((a?.status)||"absent")===o?"selected":""}>${o}</option>`).join("")}</select></td><td class="muted small">${a?.joined_at&&a.status!=="absent"?fmtDT(a.joined_at):"-"}</td></tr>`}).join("")}</tbody></table></div>`}
 const pc=sid=>ss.length?Math.round(100*at.filter(a=>a.student_id===sid&&a.status!=="absent").length/ss.length):null;
 return `<div class="head"><div class="eyebrow">ATTENDANCE</div><h1>Class attendance</h1><p>A class is added automatically each time you press Go live. Students are marked present when they join. You can also add a class and mark it by hand.</p></div>
 <form data-form="attnew" class="card stack"><b>Add a class to mark by hand</b><div class="form-grid"><label>Class title<input name="title" required placeholder="e.g. Classroom session, Week 3"></label><label>Date and time<input name="when" type="datetime-local" required></label></div><button class="soft">Add class</button></form>
 <div class="card" style="overflow:auto;margin-top:16px"><div class="row"><h3>Classes (${ss.length})</h3><button class="soft" data-act="attcsv">Download CSV</button></div><table><thead><tr><th>Class</th><th>Date</th><th>Type</th><th>Present</th><th></th></tr></thead><tbody>${ss.map(s=>`<tr><td>${esc(s.title)}</td><td>${fmtDT(s.started_at)}</td><td>${s.mode==="live"?"Live":"Manual"}</td><td>${at.filter(a=>a.session_id===s.id&&a.status!=="absent").length} / ${st.length}</td><td><button class="soft" data-act="attopen" data-id="${s.id}">Open</button></td></tr>`).join("")||'<tr><td colspan="5" class="muted">No classes yet.</td></tr>'}</tbody></table></div>
 <div class="card" style="overflow:auto;margin-top:16px"><h3>Attendance by student</h3><table><thead><tr><th>Student</th><th>Student no.</th><th>Attended</th><th>%</th></tr></thead><tbody>${st.map(x=>`<tr><td>${esc(x.full_name)}</td><td>${esc(x.sp.student_no||"")}</td><td>${at.filter(a=>a.student_id===x.id&&a.status!=="absent").length} / ${ss.length}</td><td>${pc(x.id)==null?"-":pc(x.id)+"%"}</td></tr>`).join("")||'<tr><td colspan="4" class="muted">No students yet.</td></tr>'}</tbody></table></div>`}
Object.assign(FORM,{async attnew(f,d){const r=await ok(db.from("class_sessions").insert({title:String(d.get("title")).trim(),mode:"manual",started_at:new Date(d.get("when")).toISOString(),created_by:user.id}).select("id").single());toast("Class added. Mark the students.");setR({sess:r.id})}});
Object.assign(ACT,{attopen(el){setR({sess:el.dataset.id})},
 async attdel(el){if(!confirm("Delete this class and its attendance record?"))return;await ok(db.from("class_sessions").delete().eq("id",el.dataset.id));toast("Class deleted.");setR({})},
 async attall(el){const id=el.dataset.id,[st,ex]=await Promise.all([roster(),ok(db.from("attendance").select("student_id").eq("session_id",id))]);const have=new Set(ex.map(x=>x.student_id));
  if(ex.length)await ok(db.from("attendance").update({status:"present",marked_by:user.id}).eq("session_id",id));
  const add=st.filter(x=>!have.has(x.id)).map(x=>({session_id:id,student_id:x.id,status:"present",marked_by:user.id}));if(add.length)await ok(db.from("attendance").insert(add));toast("Everyone marked present.");render()},
 async attcsv(){const [ss,at,st]=await Promise.all([ok(db.from("class_sessions").select("*").order("started_at")),fetchAll("attendance"),roster()]);const m={};at.forEach(a=>m[a.session_id+"|"+a.student_id]=a.status);
  download("attendance.csv",[csvLine(["Name","Student no","Research ID",...ss.map(s=>`${s.title} (${new Date(s.started_at).toLocaleDateString()})`),"Attended","Percent"]),...st.map(x=>{const v=ss.map(s=>m[s.id+"|"+x.id]||"absent"),p=v.filter(y=>y!=="absent").length;return csvLine([x.full_name,x.sp.student_no,x.sp.research_id,...v,p,ss.length?Math.round(100*p/ss.length):""])})].join("\n"))}});
CHG.attset=async el=>{const s=el.dataset.s,u=el.dataset.u,v=el.value;const up=await ok(db.from("attendance").update({status:v,marked_by:user.id}).eq("session_id",s).eq("student_id",u).select("student_id"));if(!up.length)await ok(db.from("attendance").insert({session_id:s,student_id:u,status:v,marked_by:user.id}));toast("Saved.")};
/* live class: going live starts a class in the register; joining marks the student present */
ACT.golive=async el=>{const on=el.dataset.on==="1";await rpc("set_live",{p_on:on});toast(on?"Class is live. Students can join now and attendance is being recorded.":"Class ended.");render()};
ACT.joinlive=async()=>{const w=window.open("about:blank","_blank");try{const u=await rpc("join_live");if(w){w.opener=null;w.location.href=u}else location.href=u;toast("Attendance recorded. Enjoy the class.")}catch(e){w&&w.close()}};
document.addEventListener("input",e=>{if(ED&&e.target.closest("[data-ed],#edPassage,#edCards"))ED.dirty=true});
addEventListener("beforeunload",e=>{if(ED&&ED.dirty&&S.r?.view==="edit"){e.preventDefault();e.returnValue=""}});
document.addEventListener("toggle",e=>{if(ED&&e.target.matches&&e.target.matches("details[data-imp]"))ED.importOpen=e.target.open},true);

/* =====================================================================
   v6 MODULE: discussion forum, live quiz game
   ===================================================================== */
const FK={public:["Class discussion","Everyone in the class can read and reply."],staff:["Ask a professor","Private between one student and the researcher or professors."],dm:["Friends","Private chat between two classmates. Professors can read it for safety."]};
async function forumTab(){
 const r=R(),staff=isStaff();
 if(r.thread)return threadPage(r.thread);
 const k=r.k||"public";const [ths,mates]=await Promise.all([ok(db.from("forum_threads").select("*").order("last_at",{ascending:false})),staff?roster():rpc("classmates")]);
 const list=ths.filter(t=>t.kind===k);
 const other=t=>t.kind==="public"?`Started by ${esc(t.creator_name||"")}`:staff?`${esc(t.creator_name||"")}${t.peer_name?" ↔ "+esc(t.peer_name):""}`:t.kind==="dm"?`With ${esc(t.created_by===user.id?t.peer_name:t.creator_name)}`:"With your professors";
 const canNew=!(staff&&k==="dm");
 return `<div class="head"><div class="eyebrow">DISCUSSION</div><h1>Discussion forum</h1><p>Ask questions, talk with the class, or message privately.</p></div>
 <div class="seg">${Object.entries(FK).map(([x,v])=>`<button data-act="fk" data-k="${x}" class="${k===x?"on":""}">${staff&&x==="staff"?"Private with students":staff&&x==="dm"?"Student chats":v[0]} (${ths.filter(t=>t.kind===x).length})</button>`).join("")}</div>
 <p class="muted small" style="margin:10px 2px">${staff&&k==="dm"?"Private chats between students. You can read them and remove messages if needed.":FK[k][1]}</p>
 ${canNew?`<details class="card" ${list.length?"":"open"}><summary>${k==="public"?"Start a new topic":k==="staff"?(staff?"Message a student privately":"Ask a professor privately"):"Message a classmate"}</summary><form data-form="fnew" data-k="${k}" class="stack" style="margin-top:12px">
  ${k==="dm"||(k==="staff"&&staff)?`<label>${staff?"Student":"Classmate"}<select name="peer" required><option value="">Choose…</option>${mates.map(m=>`<option value="${m.id}">${esc(m.full_name)}</option>`).join("")}</select></label>`:""}
  ${k==="dm"?"":`<label>Title<input name="title" required maxlength="200"></label>`}<label>Message<textarea name="body" rows="3" required maxlength="4000"></textarea></label><button class="primary">Send</button></form></details>`:""}
 <div class="stack" style="margin-top:14px">${list.map(t=>`<button class="card thread-row" data-act="fopen" data-id="${t.id}"><div><b>${esc(t.kind==="dm"&&!staff?(t.created_by===user.id?t.peer_name:t.creator_name):t.title)}</b><div class="muted small">${other(t)}</div></div><span class="muted small">${fmtDT(t.last_at)}</span></button>`).join("")||'<div class="empty">No conversations here yet.</div>'}</div>`}
async function threadPage(id){
 const [t,ms]=await Promise.all([ok(db.from("forum_threads").select("*").eq("id",id).maybeSingle()),ok(db.from("forum_messages").select("*").eq("thread_id",id).order("created_at"))]);
 if(!t)return '<div class="card">This conversation is no longer available.</div>';const staff=isStaff();
 stopTimers();let last=ms.length;every(8000,async()=>{if(S.r?.thread!==id||document.activeElement?.name==="body"&&document.activeElement.value)return;const c=await db.from("forum_messages").select("id").eq("thread_id",id);if(c.data&&c.data.length!==last)render()});
 S.after=()=>{const b=$("msgs");if(b)b.scrollTop=b.scrollHeight};
 return `<div class="head"><div class="eyebrow">${FK[t.kind][0].toUpperCase()}</div><h1>${esc(t.kind==="dm"&&!staff?"Chat with "+(t.created_by===user.id?t.peer_name:t.creator_name):t.title)}</h1><p>${t.kind==="public"?"Everyone in the class can read this.":t.kind==="staff"?"Private: only this student and the professors can read this.":"Private chat. Professors can read it for safety."}</p></div>
 ${staff?`<div class="actions" style="margin:0 0 12px"><button class="outline danger" data-act="fdelthread" data-id="${id}">Delete whole conversation</button></div>`:""}
 <div class="card chat"><div id="msgs" class="msgs">${ms.map(m=>`<div class="msg ${m.author_id===user.id?"mine":""} ${m.author_role!=="student"?"staff":""}"><div class="who">${esc(m.author_name||"")}${m.author_role!=="student"?' <span class="chip c-Available">Professor</span>':""} <span class="muted">${fmtDT(m.created_at)}</span></div><div class="bubble">${m.removed?'<i class="muted">Message removed</i>':esc(m.body).replace(/\n/g,"<br>")}</div>${!m.removed&&(staff||m.author_id===user.id)?`<button class="linklike" data-act="fremove" data-id="${m.id}">Remove</button>`:""}</div>`).join("")}</div>
 <form data-form="fpost" data-id="${id}" class="chatbox"><textarea name="body" rows="2" required maxlength="4000" placeholder="Write a message…"></textarea><button class="primary">Send</button></form></div>`}
Object.assign(FORM,{
 async fnew(f,d){const k=f.dataset.k,peer=d.get("peer")||null,m=f.querySelector("[name=peer]");const title=k==="dm"?"Chat":d.get("title");
  const id=await rpc("forum_new",{p_kind:k,p_title:title,p_peer:peer,p_body:d.get("body")});setR({thread:id})},
 async fpost(f,d){await rpc("forum_post",{p_thread:f.dataset.id,p_body:d.get("body")});render()}});
Object.assign(ACT,{fk(el){setR({k:el.dataset.k})},fopen(el){setR({thread:el.dataset.id,k:R().k})},
 async fremove(el){if(!confirm("Remove this message?"))return;await rpc("forum_remove",{p_message:el.dataset.id});render()},
 async fdelthread(el){if(!confirm("Delete this whole conversation for everyone? This cannot be undone."))return;await ok(db.from("forum_threads").delete().eq("id",el.dataset.id));stopTimers();toast("Conversation deleted.");setR({})}});

/* start a live quiz; own pace needs schema_v14.sql, so fall back quietly if it has not been run yet */
async function hostLive(a){const r=await db.rpc("live_host",a);if(!r.error)return r.data;
 if("p_self_paced" in a&&/function|schema cache|PGRST202/i.test(`${r.error.message} ${r.error.code}`)){const {p_self_paced,...b}=a;toast("Own-pace mode needs the database update (schema_v14.sql). Starting in the usual mode.");return ok(db.rpc("live_host",b))}
 toast(r.error.message);throw r.error}
/* ---------- live quiz game ---------- */
let LG=null; /* {id, game, players, mine, picked, myq} */
/* the quiz a phone is playing is kept on the phone, so the back button, a refresh or a closed tab never loses it */
const LGKEY="llc_lg";
function lgSave(){if(!LG||LG.host||!LG.game)return;try{localStorage.setItem(LGKEY,JSON.stringify({id:LG.id,code:LG.game.code||"",title:LG.game.title||"",guest:!!LG.guest,player:LG.player||null,token:LG.token||null,name:LG.me?.name||"",uid:user?.id||null,at:Date.now()}))}catch{}}
function lgForget(){try{localStorage.removeItem(LGKEY);sessionStorage.removeItem("llc_guest")}catch{}}
function lgSaved(){try{const s=JSON.parse(localStorage.getItem(LGKEY)||sessionStorage.getItem("llc_guest")||"null");if(!s||!s.id)return null;if(s.at&&Date.now()-s.at>6*3600e3){lgForget();return null}if(!s.guest&&(!user||s.uid!==user.id))return null;return s}catch{return null}}
function lgPlaying(){return !!(LG&&!LG.host&&LG.game&&LG.game.phase!=="ended"&&(S.page==="play"||(S.page==="app"&&S.tab==="live"&&S.r?.view==="play")))}
const lgWho=()=>LG?.guest?{p_player:LG.player,p_token:LG.token}:{};
/* the question this player is on: the class's question, or their own one in own-pace mode */
function lgEff(){const g=LG?.game;if(!g)return null;if(!g.self_paced||LG.host||g.phase!=="question"||!LG.myq)return g;const m=LG.myq;return {...g,q_index:m.q_index,q_started_at:m.started_at,current:m.current}}
const lgLeft=g=>{if(!g.q_started_at)return g.seconds;const now=g.paused_at?new Date(g.paused_at).getTime():Date.now()+(LG?.skew||0);return Math.max(0,Math.min(g.seconds,g.seconds-(now-new Date(g.q_started_at).getTime())/1000))};
async function lgHostPlayers(){const r=await db.rpc("live_host_players",{p_game:LG.id});if(!r.error)return r.data||[];
 const t=await db.from("live_players").select("game_id,student_id,player_id,name,score,is_guest").eq("game_id",LG.id);return t.data||[]}
async function lgPull(){if(!LG)return false;let ch=false;
 if(LG.host){const [g,pl]=await Promise.all([db.from("live_games").select("*").eq("id",LG.id).maybeSingle(),lgHostPlayers()]);if(!g.data)return false;
  const sig=JSON.stringify(pl.map(p=>[p.player_id,p.score,p.q_index,p.q_started_at?1:0,p.marks||""]));
  ch=!LG.game||g.data.phase!==LG.game.phase||g.data.q_index!==LG.game.q_index||g.data.self_paced!==LG.game.self_paced||!!g.data.paused_at!==!!LG.game.paused_at||sig!==LG.sig||(g.data.phase==="lobby"&&pl.length!==(LG.players||[]).length);
  if(LG.qs===undefined&&g.data.phase!=="lobby"){const q=await db.rpc("live_host_questions",{p_game:LG.id});LG.qs=q.error?false:q.data;ch=true}
  LG.sig=sig;LG.game=g.data;LG.players=pl.sort((a,b)=>b.score-a.score);LG.count=LG.players.length;return ch}
 const r=await db.rpc("live_state",LG.guest?{p_game:LG.id,p_player:LG.player,p_token:LG.token}:{p_game:LG.id});if(r.error||!r.data)return false;const d=r.data;
 const myq=d.my_q||null,qk=d.game.self_paced&&myq?`${myq.q_index}|${myq.started_at?1:0}`:String(d.game.q_index);
 ch=!LG.game||d.game.phase!==LG.game.phase||qk!==LG.qk||d.count!==LG.count||!!d.game.paused_at!==!!LG.game.paused_at;
 if(d.game.phase==="question"&&qk!==LG.qk){LG.picked=null;LG.matchSel=null;LG.matchSent=false;LG.confSent=false;LG.want=null}
 LG.qk=qk;LG.skew=new Date(d.server_now).getTime()-Date.now();LG.game=d.game;LG.players=d.players;LG.me=d.me;LG.mine=d.mine;LG.count=d.count;LG.myq=myq;
 /* back after the back button or a refresh: show the option they had already pressed */
 const e=lgEff(),my=e&&e.phase==="question"&&(LG.mine||[]).find(a=>a.q_index===e.q_index);
 if(my&&my.answer!==undefined){if(e.current?.type==="match"){if(!LG.matchSel&&Array.isArray(my.answer)){LG.matchSel=[...my.answer];LG.matchSent=true}}else if(LG.picked==null&&typeof my.answer==="number")LG.picked=my.answer;if(my.has_conf)LG.confSent=true}
 else if(my&&LG.picked==null&&e.current?.type!=="match")LG.picked=-1; /* older database: the first answer stays */
 lgSave();return ch}
function lgLoop(){stopTimers();every(1500,async()=>{if(!LG)return stopTimers();try{if(await lgPull())render();else lgTick()}catch{}});every(250,lgTick)}
function lgTick(){const g=lgEff();if(!g||g.phase!=="question")return;if(g.self_paced&&(LG.host||!g.q_started_at))return;
 const l=lgLeft(g),b=$("lgBar"),t=$("lgSec");if(b)b.style.width=(100*l/g.seconds)+"%";if(t)t.textContent=Math.ceil(l);
 if(l>0||g.paused_at)return;
 if(LG.host){if(isStaff()&&!LG.auto){LG.auto=true;rpc("live_step",{p_game:LG.id,p_action:"reveal"}).then(()=>{LG.auto=false;lgPull().then(render)}).catch(()=>LG.auto=false)}return}
 document.querySelectorAll('.lg-stage [data-act="lgpick"],.lg-stage [data-chg="lgmatchpick"],.lg-stage [data-act="lgmatchsend"]').forEach(x=>{x.disabled=true;x.removeAttribute("data-act")});
 if(g.self_paced&&LG.autoNext!==g.q_index){LG.autoNext=g.q_index;setTimeout(()=>lgNext(),900)}}
/* send the newest press only, one at a time, so the last option pressed is always the one saved */
function lgSend(ans,conf){LG.want={ans,conf:conf??LG.want?.conf??null};if(LG.sending)return;LG.sending=true;
 (async()=>{const me=LG;try{while(me.want){const w=me.want;me.want=null;const a={p_game:me.id,p_answer:w.ans,...(me.guest?{p_player:me.player,p_token:me.token}:{})};if(w.conf!=null)a.p_confidence=w.conf;
  const r=await db.rpc(me.guest?"live_answer_guest":"live_answer",a);if(r.error&&!me.want)toast(/already answered/i.test(r.error.message)?"Your first answer was kept.":r.error.message)}}finally{me.sending=false}})()}
async function lgNext(){const m=LG?.myq;if(!m)return;await db.rpc("live_self_step",{p_game:LG.id,p_action:"next",p_from:m.q_index,...lgWho()});await lgPull();render()}
/* show every player who has joined, not just the top few, so none of their names or scores go missing on the host's screen */
const podium=(pl,n=Infinity)=>`<ol class="board">${pl.slice(0,n).map((p,i)=>`<li class="${p.me||(user&&p.student_id===user.id)?"me":""}"><span>${["🥇","🥈","🥉"][i]||i+1}</span><b>${esc(p.name||"Player")}${p.is_guest?' <small class="guesttag">guest</small>':""}</b><em>${p.score}</em></li>`).join("")||'<li class="muted">No players yet</li>'}</ol>`;
const confBlock=()=>`<div class="conf10">${Array.from({length:10},(_,i)=>`<button type="button" class="confbtn" data-act="lgconf" data-v="${i+1}">${i+1}</button>`).join("")}</div><p class="muted small">How confident are you in that answer? 1 = not at all, 10 = very confident</p>`;
function lgQuestion(g,opts={}){const q=g.current;if(!q)return "";const labels=q.type==="tf"?["True","False"]:q.type==="ar"?AR_OPTS:q.options||[];const rv=g.phase==="reveal"?g.reveal:null;const tot=rv?Object.values(rv.counts||{}).reduce((a,b)=>a+b,0):0;
 const stem=q.type==="ar"?`<div class="ar"><b>Assertion (A)</b> ${esc(q.assertion)}</div><div class="ar"><b>Reason (R)</b> ${esc(q.reason)}</div>`:esc(q.q||"");
 const open=opts.play&&!rv&&g.phase==="question"&&!g.paused_at&&lgLeft(g)>0;
 /* listening questions: the audio script is read aloud on the student's phone (and on the projected screen for the professor) */
 const sayb=q.say&&!rv?`<div class="saybar"><button type="button" class="soft" data-act="lgsay">▶ Play audio</button><span class="muted small">${opts.play?"Listen, then answer. You can play it again.":"Plays through this computer's speakers."}</span></div>`:"";
 if(q.type==="match"){
  if(rv)return `<div class="lg-q">${stem}</div>${sayb}<div class="card"><div class="match">${q.left.map((l,i)=>`<div class="mrow"><span>${esc(l)}</span><b>${esc(q.right[rv.answer[i]])}</b></div>`).join("")}</div></div>${rv.explanation?`<div class="fb good"><b>Explanation.</b> ${esc(rv.explanation)}</div>`:""}`;
  if(opts.play){const sel=LG.matchSel||(LG.matchSel=Array(q.left.length).fill(null));const done=sel.every(x=>x!=null);
   return `<div class="lg-q">${stem}</div>${sayb}<div class="card"><div class="match">${q.left.map((l,i)=>`<div class="mrow"><span>${esc(l)}</span><select ${open?`data-chg="lgmatchpick"`:"disabled"} data-li="${i}"><option value="">Choose…</option>${q.right.map((r,ri)=>`<option value="${ri}" ${sel[i]===ri?"selected":""}>${esc(r)}</option>`).join("")}</select></div>`).join("")}</div></div><button type="button" class="primary big-btn" ${open?'data-act="lgmatchsend"':""} ${done&&open?"":"disabled"}>${LG.matchSent?"Update my matches":"Submit matches"}</button>${open&&LG.matchSent&&g.ask_confidence&&!LG.confSent?confBlock():""}`}
  return `<div class="lg-q">${stem}</div>${sayb}<div class="card"><div class="match">${q.left.map(l=>`<div class="mrow"><span>${esc(l)}</span><b>?</b></div>`).join("")}</div></div><p class="muted small">Students match each item on their own phones.</p>`}
 const pk=opts.play?LG.picked:null;
 return `<div class="lg-q">${stem}</div>${sayb}<div class="tiles big t${labels.length}${pk!=null?" settled":""}">${labels.map((o,i)=>{const c=rv?(rv.counts?.[String(i)]||0):0;const cls=rv?(rv.answer===i?" right":" dim"):(pk===i?" picked":pk!=null&&pk>=0?" other":"");
  return `<button type="button" class="tile c${i%4}${cls}" ${open&&pk!==-1?`data-act="lgpick" data-v="${i}"`:"disabled"}><span>${"ABCD"[i]}</span>${esc(o)}${pk===i&&!rv?'<em class="mine">Your answer</em>':""}${rv?`<em class="cnt">${c}${tot?` · ${Math.round(100*c/tot)}%`:""}</em>`:""}</button>`}).join("")}</div>${open&&pk!=null&&pk>=0&&g.ask_confidence&&!LG.confSent?confBlock():""}${rv?.explanation?`<div class="fb good"><b>Explanation.</b> ${esc(rv.explanation)}</div>`:""}`}
/* ---------- professor's view: marks, level and the question list ---------- */
/* marks: one letter per question  c right · x wrong · o answered, still open · - no answer · _ not reached */
const lgCount=(m,set)=>[...(m||"")].filter(ch=>set.includes(ch)).length;
function lgLevel(m){if(m==null)return null;const faced=lgCount(m,"cx-");if(!faced)return {k:"none",t:"—",pct:null};const pct=Math.round(100*lgCount(m,"c")/faced);
 return pct>=75?{k:"adv",t:"Advanced",pct}:pct>=50?{k:"mid",t:"Intermediate",pct}:{k:"beg",t:"Beginner",pct}}
const lgCell={c:'<td class="m-c" title="Right">✓</td>',x:'<td class="m-x" title="Wrong">✗</td>',o:'<td class="m-o" title="Answered, question still open">•</td>',"-":'<td class="m-n" title="No answer">–</td>',_:'<td class="m-w" title="Not reached yet"></td>'};
function lgStudents(g,pl){const hasM=pl.some(p=>p.marks!=null);
 const rows=pl.map((p,ix)=>{const lv=lgLevel(p.marks),m=p.marks||"";
  const prog=g.self_paced?`<td>${p.q_index>=g.n||g.phase==="ended"&&p.q_index>=g.n?"✓ Finished":p.q_started_at?`Q${Math.min(p.q_index+1,g.n)}/${g.n}`:g.phase==="ended"?"—":"Starting…"}<div class="bar"><i style="width:${Math.round(100*Math.min(p.q_index??0,g.n)/g.n)}%"></i></div></td>`:"";
  return `<tr><td>${ix+1}</td><td>${esc(p.name||"")}${p.is_guest?' <small class="guesttag">guest</small>':""}</td>${prog}${hasM?`<td>${lgCount(m,"c")}/${lgCount(m,"cxo")}</td>`:""}<td>${p.score}</td>${hasM?`<td><span class="lv lv-${lv.k}">${lv.t}${lv.pct!=null?` · ${lv.pct}%`:""}</span></td>`:""}</tr>`}).join("");
 const cols=2+(g.self_paced?1:0)+(hasM?3:1);
 return `<div class="card lg-progcard"><table class="lg-prog"><thead><tr><th>S.No</th><th>Student</th>${g.self_paced?"<th>Progress</th>":""}${hasM?"<th title='Right answers / questions tried'>Right / tried</th>":""}<th>Points</th>${hasM?"<th>Level</th>":""}</tr></thead><tbody>${rows||`<tr><td colspan="${cols}" class="muted">Waiting for students…</td></tr>`}</tbody></table>
 ${hasM?'<p class="muted small lg-legend">Level = right answers out of all questions that have closed for that student, skipped ones included: Advanced 75% and above · Intermediate 50–74% · Beginner below 50%.</p>':'<p class="muted small">Run <b>schema_v15.sql</b> in Supabase to see attempts, correct answers and levels here.</p>'}</div>`}
function lgGrid(g,pl){if(!pl.length||!pl.some(p=>p.marks!=null))return "";const n=g.n,idx=[...Array(n).keys()];
 const foot=idx.map(i=>{let c=0,f=0;pl.forEach(p=>{const ch=(p.marks||"")[i];if(ch==="c")c++;if("cx-".includes(ch||"_"))f++});return `<td>${f?Math.round(100*c/f)+"%":""}</td>`}).join("");
 const cur=!g.self_paced&&g.phase!=="ended"?g.q_index:-1;
 return `<details class="card lg-gridcard" data-lgd="grid" ${LG.open_grid===false?"":"open"}><summary><b>Question by question</b> <span class="muted small">✓ right · ✗ wrong · • answered (still open) · – no answer</span></summary>
 <div class="lg-gridwrap"><table class="lg-grid"><thead><tr><th>Student</th>${idx.map(i=>`<th class="${i===cur?"cur":""}">Q${i+1}</th>`).join("")}</tr></thead><tbody>${pl.map((p,ix)=>`<tr><th>${ix+1}. ${esc(p.name||"")}</th>${idx.map(i=>lgCell[(p.marks||"")[i]||"_"]).join("")}</tr>`).join("")}</tbody><tfoot><tr><th>Class % right</th>${foot}</tr></tfoot></table></div></details>`}
function lgQBody(q,k,showAns){const a=showAns?k.answer:undefined;const labels=q.type==="tf"?["True","False"]:q.type==="ar"?AR_OPTS:q.options||[];
 const stem=q.type==="ar"?`<div><b>Assertion:</b> ${esc(q.assertion||"")}</div><div><b>Reason:</b> ${esc(q.reason||"")}</div>`:`<div class="lg-qstem">${esc(q.q||"")}</div>`;
 const body=q.type==="match"?`<ul class="lg-qopts">${(q.left||[]).map((l,li)=>`<li class="${showAns?"ok":""}">${esc(l)} → ${showAns?esc((q.right||[])[Array.isArray(a)?a[li]:-1]??"?"):"?"}</li>`).join("")}</ul>${showAns?"":`<p class="muted small">Choices: ${(q.right||[]).map(esc).join(" · ")}</p>`}`
  :`<ul class="lg-qopts">${labels.map((o,oi)=>`<li class="${oi===a?"ok":""}"><b>${"ABCD"[oi]}</b> ${esc(o)}${oi===a?" ✓":""}</li>`).join("")}</ul>`;
 return stem+body+(showAns&&k.explanation?`<p class="muted small">${esc(k.explanation)}</p>`:"")}
/* own pace: the professor steps through the questions on their own screen (students are not moved) */
function lgQViewer(g,pl){const d=LG.qs;if(!d||!Array.isArray(d.questions)||!d.questions.length)return "";const n=d.questions.length;
 if(LG.qv==null){const cnt={};pl.forEach(p=>{if(p.q_started_at&&p.q_index<n)cnt[p.q_index]=(cnt[p.q_index]||0)+1});const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];LG.qv=top?+top[0]:0}
 const i=Math.max(0,Math.min(n-1,LG.qv)),q=d.questions[i],k=(d.keys||[])[i]||{};
 let on=0,tried=0,right=0,closed=0;pl.forEach(p=>{const ch=(p.marks||"")[i];if(p.q_started_at&&p.q_index===i)on++;if("cxo".includes(ch||"_"))tried++;if(ch==="c")right++;if("cx-".includes(ch||"_"))closed++});
 return `<div class="card lg-qview"><div class="lg-qvhead"><button type="button" class="soft" data-act="lgqv" data-d="-1" ${i<=0?"disabled":""} aria-label="Previous question">‹ Prev</button><b>Question ${i+1} of ${n}</b><button type="button" class="soft" data-act="lgqv" data-d="1" ${i>=n-1?"disabled":""} aria-label="Next question">Next ›</button></div>
 ${lgQBody(q,k,!!LG.qvAns)}
 <div class="lg-qvstats"><span><b>${on}</b> on it now</span><span><b>${tried}</b> answered</span><span><b>${right}</b> right${closed?` (${Math.round(100*right/closed)}%)`:""}</span></div>
 <div class="actions" style="margin:0"><button type="button" class="outline" data-act="lgqvans">${LG.qvAns?"Hide answer":"Show answer"}</button></div>
 <p class="muted small">Only your screen changes. Students keep moving at their own pace.</p></div>`}
function lgQList(g,pl){const d=LG.qs;if(!d||!Array.isArray(d.questions))return "";const keys=d.keys||[];
 const items=d.questions.map((q,i)=>{const k=keys[i]||{},a=k.answer;let c=0,f=0,t=0;pl.forEach(p=>{const ch=(p.marks||"")[i];if(ch==="c")c++;if("cx-".includes(ch||"_"))f++;if("cxo".includes(ch||"_"))t++});
  const now=(!g.self_paced&&g.phase!=="ended"&&i===g.q_index)?' <span class="badge">On screen now</span>':"";
  return `<li><div class="lg-qhead"><b>Q${i+1}</b>${now}<span class="muted small">${t} attempted${f?` · ${Math.round(100*c/f)}% right`:""}</span></div>${lgQBody(q,k,true)}</li>`}).join("");
 return `<details class="card lg-qlist" data-lgd="qlist" ${LG.open_qlist?"open":""}><summary><b>All ${d.questions.length} questions with answers</b> <span class="muted small">Keep this closed while the screen is projected</span></summary><ol>${items}</ol></details>`}
const lgPauseBtn=g=>g.paused_at?'<button class="primary big-btn" data-act="lgpause" data-v="0">▶ Resume quiz</button>':'<button class="outline" data-act="lgpause" data-v="1">⏸ Pause</button>';
const lgPausedBanner=g=>g.paused_at?'<div class="lg-paused" role="status">⏸ Quiz paused. Students cannot answer and every timer is stopped.</div>':"";
/* names are compared without capitals or spaces: 25uta104 = 25UTA 104 */
const lgKey=n=>String(n||"").replace(/\s+/g,"").toUpperCase();
const v16msg=e=>/function|schema cache|PGRST202/i.test(`${e.message} ${e.code}`)?"This needs the database update: run schema_v16.sql in Supabase (SQL Editor).":e.message;
const lgCodeTiles=g=>`<div class="lg-code">${String(g.code||"").split("").join("<i></i>")}</div>`;
async function hostPage(){
 if(!LG||LG.id!==R().id){LG={id:R().id,host:true};await lgPull()}
 const g=LG.game;if(!g){LG=null;return '<div class="card">This live quiz has ended.</div>'}
 S.after=()=>{lgLoop();const w=document.querySelector(".lg-gridwrap");if(w&&LG?.gx)w.scrollLeft=LG.gx};const pl=LG.players;
 const mode=`<div class="lg-mode" role="radiogroup" aria-label="How the questions move"><button type="button" role="radio" aria-checked="${!!g.self_paced}" class="${g.self_paced?"on":""}" data-act="lgmode" data-v="1"><b>${g.self_paced?"✓ Selected: ":""}Own pace</b><span>Every student starts from question 1, even if they join late</span></button><button type="button" role="radio" aria-checked="${!g.self_paced}" class="${g.self_paced?"":"on"}" data-act="lgmode" data-v="0"><b>${g.self_paced?"":"✓ Selected: "}Together</b><span>You move the whole class with Next, Pause and Show answer</span></button></div>`;
 if(g.phase==="lobby")return `<div class="lg-stage"><div class="eyebrow">LIVE QUIZ · ${esc(g.title||"")}</div><p>Students open <b>Join Live</b> on the website and type this code</p>${lgCodeTiles(g)}${mode}
  <div class="lg-players"><b>${pl.length}</b> joined${pl.length?`<div class="namecloud">${[...pl].sort((a,b)=>lgKey(a.name).localeCompare(lgKey(b.name),undefined,{numeric:true})).map(p=>`<span>${esc(p.name||"")}<button type="button" class="nc-x" data-act="lgkick" data-id="${p.player_id}" data-n="${esc(p.name||"")}" title="Remove from this quiz" aria-label="Remove ${esc(p.name||"")}">×</button></span>`).join("")}</div><p class="muted small">Press × to remove someone who should not be in this quiz.</p>`:""}</div><div class="actions"><button class="primary big-btn" data-act="lgstep" data-a="next" ${pl.length?"":"disabled"}>Start quiz</button><button class="outline" data-act="lgstep" data-a="end">Cancel</button></div></div>`;
 if(g.phase==="ended")return `<div class="lg-stage"><div class="eyebrow">LIVE QUIZ FINISHED</div><h1>Final results</h1>${podium(pl,10)}<div class="actions lg-endact"><button class="primary" data-act="lgclose">Back to My library</button><button class="soft" data-act="lgtores" data-id="${g.activity_id}">Full results · remove players</button>${g.collect_profile?`<button class="soft" data-act="lgcsv" data-id="${g.id}">Download guest data (CSV)</button>${LG.report?"":`<button class="soft" data-act="lgreport" data-id="${g.id}">View guest data report</button>`}`:""}</div>${g.collect_profile&&LG.report?guestReportHTML(LG.report,null,g.id):""}${lgStudents(g,pl)}${lgGrid(g,pl)}${lgQList(g,pl)}</div><div class="confetti" aria-hidden="true">${Array.from({length:24},(_,i)=>`<i style="left:${(i*4.2)%100}%;animation-delay:${(i%8)*.15}s;background:${["#6558d3","#13a99b","#f2a33a","#e86a8a"][i%4]}"></i>`).join("")}</div>`;
 if(g.self_paced){const fin=pl.filter(p=>p.q_index>=g.n).length;
  return `<div class="lg-stage"><div class="eyebrow">LIVE QUIZ · OWN PACE · ${esc(g.title||"")}</div><p>Late? Students can still join with this code. They start from question 1.</p>${lgCodeTiles(g)}
  <div class="lg-players"><b>${pl.length}</b> joined · <b>${fin}</b> finished</div>${lgPausedBanner(g)}
  <div class="actions">${lgPauseBtn(g)}<button class="primary big-btn" data-act="lgstep" data-a="end">End quiz and show results</button></div>
  ${lgQViewer(g,pl)}
  <p class="muted small">Own pace: each student moves to the next question on their own. To move the whole class with one Next button, choose <b>Together</b> in the waiting room before you press Start.</p>
  ${lgStudents(g,pl)}${lgGrid(g,pl)}${lgQList(g,pl)}</div>`}
 return `<div class="lg-stage"><div class="row"><span class="badge">Question ${g.q_index+1} of ${g.n}</span><span class="badge lg-codebadge">Code ${esc(g.code)}</span>${g.phase==="question"?`<span class="lg-timer"><b id="lgSec">${Math.ceil(lgLeft(g))}</b>s</span>`:'<span class="badge">Answer</span>'}<span class="muted small">${pl.length} players</span></div>
  ${g.phase==="question"?`<div class="bar lgbar"><i id="lgBar" style="width:${100*lgLeft(g)/g.seconds}%"></i></div>`:""}${lgPausedBanner(g)}${lgQuestion(g)}
  ${g.phase==="question"&&pl.some(p=>p.marks!=null)?`<p class="lg-answered"><b>${pl.filter(p=>(p.marks||"")[g.q_index]==="o").length}</b> of ${pl.length} students have answered</p>`:""}
  ${g.phase==="reveal"?`<h3>Leaderboard</h3>${podium(pl)}`:""}
  <div class="actions">${g.phase==="question"?`${lgPauseBtn(g)}<button class="soft" data-act="lgstep" data-a="reveal">Show answer</button>`:""}<button class="primary big-btn" data-act="lgstep" data-a="next">${g.q_index+1<g.n?"Next question →":"Finish and show results"}</button><button class="outline danger" data-act="lgstep" data-a="end">End quiz</button></div>
  ${lgStudents(g,pl)}${lgGrid(g,pl)}${lgQList(g,pl)}</div>`}
document.addEventListener("scroll",e=>{if(LG&&e.target.classList&&e.target.classList.contains("lg-gridwrap"))LG.gx=e.target.scrollLeft},true);
document.addEventListener("toggle",e=>{if(LG&&e.target.matches&&e.target.matches("details[data-lgd]"))LG["open_"+e.target.dataset.lgd]=e.target.open},true);
/* the quiz code stays on the student's screen the whole time */
const lgCodeBar=g=>`<div class="lg-codebar"><span>Quiz code</span><b>${esc(g.code||"")}</b>${g.title?`<em>${esc(g.title)}</em>`:""}</div>`;
function playPage(){
 if(!LG){const sv=lgSaved();if(sv){if(sv.guest&&S.page==="play")LG={id:sv.id,guest:true,player:sv.player,token:sv.token};else if(!sv.guest&&S.page==="app")LG={id:sv.id}}}
 const g=LG?.game;
 if(!g){if(LG&&!LG.tried){LG.tried=true;S.after=()=>lgPull().then(()=>render());return '<div class="card">Joining…</div>'}lgForget();return `<div class="card">This live quiz has ended. <button class="soft" data-act="lgleave">Back</button></div>`}
 S.after=lgLoop;const pl=LG.players||[],meRow=LG.me,rank=meRow?.rank,top=lgCodeBar(g);
 const who=meRow?`<p class="muted small">Playing as <b>${esc(meRow.name)}</b>${LG.guest?" (guest)":""}</p>`:"";
 const leave='<button type="button" class="linklike lg-leave" data-act="lgquit">Leave quiz</button>';
 if(g.phase==="lobby")return top+`<div class="lg-stage"><div class="eyebrow">LIVE QUIZ</div><h1>You're in!</h1><p class="muted">${esc(g.title||"")}</p>${who}<div class="lg-wait"><span></span><span></span><span></span></div><p>Waiting for the quiz to start. ${LG.count||0} joined so far.</p>${leave}</div>`;
 if(g.phase==="ended"){lgForget();return `<div class="lg-stage"><div class="eyebrow">LIVE QUIZ FINISHED</div><h1>${rank===1?"You won! 🏆":rank?`You finished #${rank}`:"Finished"}</h1><p class="muted">${meRow?.score||0} points</p>${podium(pl)}<div class="actions"><button class="primary" data-act="lgleave">Done</button></div></div>${rank&&rank<=3?`<div class="confetti" aria-hidden="true">${Array.from({length:24},(_,i)=>`<i style="left:${(i*4.2)%100}%;animation-delay:${(i%8)*.15}s;background:${["#6558d3","#13a99b","#f2a33a","#e86a8a"][i%4]}"></i>`).join("")}</div>`:""}`}
 const e=lgEff();
 if(g.self_paced&&g.phase==="question"){
  if(!LG.myq)return top+'<div class="lg-stage"><h1>Loading…</h1></div>';
  if(!e.q_started_at){if(!LG.starting){LG.starting=true;db.rpc("live_self_step",{p_game:LG.id,p_action:"start",...lgWho()}).then(()=>lgPull()).then(()=>{if(LG)LG.starting=false;render()})}return top+`<div class="lg-stage"><div class="eyebrow">LIVE QUIZ</div><h1>Get ready…</h1><p>You start from question 1.</p>${who}</div>`}
  if(LG.myq.q_index>=g.n)return top+`<div class="lg-stage"><div class="eyebrow">ALL DONE</div><h1>You finished all ${g.n} questions! 🎉</h1><p>${meRow?.score||0} points${rank?` · #${rank} so far`:""}</p>${who}<p class="muted">Stay on this page. Your professor will show the final results soon.</p></div>`}
 const my=(LG.mine||[]).find(a=>a.q_index===e.q_index),isMatch=e.current?.type==="match";
 const answered=isMatch?LG.matchSent:LG.picked!=null,left=lgLeft(e);
 const status=e.phase==="reveal"?`<div class="fb ${my?.correct?"good":"bad"} lg-result"><b>${my?(my.correct?`✓ Correct! +${my.points} points`:"✗ Not this time"):"⏱ No answer"}</b><span>Your score: ${meRow?.score||0}${rank?` · position #${rank}`:""}</span></div>`
  :answered&&LG.picked!==-1&&lgAuto(g)?`<div class="fb lg-result"><b>Answer saved${!isMatch&&LG.picked>=0?`: ${"ABCD"[LG.picked]||""}`:""}</b><span>${g.ask_confidence&&!LG.confSent?"Choose how confident you are, then you move on.":"Moving to the next question…"}</span></div>`
  :answered&&LG.picked!==-1?`<div class="fb lg-result"><b>Answer saved${!isMatch?`: ${"ABCD"[LG.picked]||""}`:""}</b><span>Not sure? ${isMatch?"Change a match and press Update":"Press another option"} until the time runs out. Your last choice is the one that counts.</span></div>`
  :answered?'<div class="fb lg-result"><b>Answer locked in</b><span>Wait for the result…</span></div>':"";
 const paused=g.paused_at&&e.phase==="question"?'<div class="lg-paused" role="status">⏸ Your professor has paused the quiz. Your timer is stopped. Wait here.</div>':"";
 const next=g.self_paced&&answered&&!g.paused_at&&(!lgAuto(g)||LG.autoFail===e.q_index)?`<div class="actions"><button type="button" class="primary big-btn" data-act="lgnext">${e.q_index+1<g.n?"Next question →":"Finish ✓"}</button></div>`:"";
 return `<div class="lg-stage"><div class="row lg-playrow"><span class="badge">Question ${e.q_index+1} of ${g.n}</span><span class="lg-codemini" aria-label="Quiz code">Code <b>${esc(g.code||"")}</b></span>${e.phase==="question"?`<span class="lg-timer"><b id="lgSec">${Math.ceil(left)}</b>s</span>`:""}<span class="muted small">${meRow?.score||0} pts</span></div>
 ${e.phase==="question"?`<div class="bar lgbar"><i id="lgBar" style="width:${100*left/e.seconds}%"></i></div>`:""}${paused}${lgQuestion(e,{play:true})}${status}${next}${leave}</div>`}
const joinQuizCard=()=>`<form data-form="lgjoin" class="card stack lg-join"><div class="eyebrow">LIVE QUIZ</div><h3>Join a live quiz</h3><p class="muted small">Type the six-digit code your professor shows on the screen.</p><div class="row"><input name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required placeholder="000000" class="codein"><button class="primary">Join</button></div></form>`;
Object.assign(FORM,{async lgjoin(f,d){const id=await rpc("live_join",{p_code:d.get("code")});LG={id};await lgPull();setR({view:"play",id})}});
/* Join live page: live quiz codes work for everyone; guests give a name */
let lgJoining=false; /* a slow network must not turn several presses of Join into several players */
async function joinLiveQuiz(code){ /* true when the code belonged to a live quiz */
 if(!/^\d{6}$/.test(code))return false;
 const sv=lgSaved();
 if(sv&&sv.guest&&sv.code===code&&!(user&&role()==="student")){const st=await db.rpc("live_state",{p_game:sv.id,p_player:sv.player,p_token:sv.token});
  if(!st.error&&st.data?.me&&st.data.game.phase!=="ended"){LG={id:sv.id,guest:true,player:sv.player,token:sv.token};await lgPull();S={page:"play"};render();toast("Welcome back. You are continuing where you left off.");return true}}
 const look=await db.rpc("live_lookup",{p_code:code});if(look.error||!look.data)return false;
 if(user&&role()==="student"){const r=await db.rpc("live_join",{p_code:code});if(r.error){toast(r.error.message);return true}LG={id:r.data};await lgPull();S.page="app";S.tab="live";S.r={view:"play",id:r.data};render();return true}
 const name=($("displayName")?.value||"").trim();
 if(name.length<2){toast(`Found "${look.data.title||"Live quiz"}". Type your name, then press Join again.`);$("displayName")?.focus();return true}
 const doJoin=async det=>{if(lgJoining)return;lgJoining=true;try{const args={p_code:code,p_name:name};if(det)Object.assign(args,{p_subject:det.subject,p_study_level:det.study_level,p_year:det.year,p_locality:det.locality,p_gender:det.gender,p_native:det.native,p_consent:det.consent});
  const r=await db.rpc("live_join_guest",args);if(r.error){toast(r.error.message);return}
  LG={id:r.data.game,guest:true,player:r.data.player,token:r.data.token};
  await lgPull();S={page:"play"};render();if(r.data.rejoined)toast(`Welcome back, ${name}. You are in your own place again.`)}finally{lgJoining=false}};
 if(look.data.collect_profile){demoForm(name,doJoin);return true}
 await doJoin(null);return true}
/* confidence (1-10) bucketed into three bands for the overall report. */
const confBand=v=>v==null?null:v<=3?"Low confidence":v<=7?"Neutral":"High confidence";
/* shared "Guest Live Quiz data" report table + overall summary, used on the live-quiz
   ended screen and from the My library > Guest Live Quiz data tab. rows come from the
   live_guest_csv RPC (host-only; exact marks, not the gamified score). */
function guestReportHTML(rows,total,gid){
 rows=lgSortPl(rows);const can=!!gid&&rows.some(r=>r.player_id),sel=can?(RSEL[gid]||(RSEL[gid]=new Set())):null;
 if(gid)LIVERES[gid]={id:gid,report:{rows,total},players:rows.map(r=>({...r,score:0,answered:r.answered??0,marks:r.marks??0}))};
 const view=gid?rsView(gid,rows,0):rows;
 const cnt={};rows.forEach(p=>{const k=lgKey(p.name);cnt[k]=(cnt[k]||0)+1});const nDup=rows.filter(p=>cnt[lgKey(p.name)]>1).length;
 const withConf=rows.filter(r=>r.avg_confidence!=null);
 const bandCounts={"Low confidence":0,"Neutral":0,"High confidence":0};
 withConf.forEach(r=>bandCounts[confBand(r.avg_confidence)]++);
 const avgMarks=rows.length?mean(rows.map(r=>r.marks||0)):0;
 const avgConf=withConf.length?mean(withConf.map(r=>r.avg_confidence)):null;
 const tot=total??rows.find(r=>r.total!=null)?.total;
 return `<div class="card stack" style="margin-top:18px;text-align:left"${gid?` id="run-${gid}"`:""}>
  <h3>Overall report</h3>
  <div class="form-grid">
   <div class="statbox"><b>${fx(avgMarks,1)}${tot?` / ${tot}`:""}</b><span>Average marks</span></div>
   <div class="statbox"><b>${avgConf==null?"-":fx(avgConf,1)}</b><span>Overall confidence (1-10)</span></div>
   <div class="statbox"><b>${bandCounts["Low confidence"]}</b><span>Low confidence (1-3)</span></div>
   <div class="statbox"><b>${bandCounts["Neutral"]}</b><span>Neutral (4-7)</span></div>
   <div class="statbox"><b>${bandCounts["High confidence"]}</b><span>High confidence (8-10)</span></div>
  </div>
  <h3>Participants (${rows.length})</h3>
  ${gid?rsCtl(gid,view.length,rows.length):""}
  ${can?`<div class="actions rs-acts"><span class="muted small">Select:</span><button class="soft" data-act="rsmark" data-g="${gid}" data-m="all">All</button><button class="soft" data-act="rsmark" data-g="${gid}" data-m="none">None</button><button class="soft" data-act="rsmark" data-g="${gid}" data-m="empty">No answers</button>${nDup?`<button class="soft" data-act="rsmark" data-g="${gid}" data-m="dupe">Repeated names</button>`:""}<button class="outline danger" data-act="rsremove" data-g="${gid}" id="rsrm-${gid}" ${sel.size?"":"disabled"}>Remove selected (${sel.size})</button></div>`:""}
  <div style="overflow:auto"><table class="rs-table"><thead><tr>${can?'<th><span class="sr-only">Select</span></th>':""}<th>S.No</th><th>Name</th><th>Guest</th><th>Marks</th><th>Subject</th><th>Study level</th><th>Year</th><th>Rural/Urban</th><th>Gender</th><th>Native</th><th>Consent</th><th>Confidence (1-10)</th><th>Band</th></tr></thead><tbody>
  ${view.map((p,i)=>`<tr class="${can&&sel.has(p.player_id)?"rsel":""}">${can?`<td><input type="checkbox" data-chg="rsel" data-g="${gid}" data-p="${p.player_id}" ${sel.has(p.player_id)?"checked":""} aria-label="Select ${esc(p.name||"")}"></td>`:""}<td>${i+1}</td><td>${rsName(gid,p)}${cnt[lgKey(p.name)]>1?' <small class="dupetag">repeated</small>':""}</td><td>${p.is_guest?"Yes":"No"}</td><td>${p.marks??"-"}${p.total?` / ${p.total}`:""}</td><td>${esc(p.g_subject||"-")}</td><td>${esc(p.g_study_level||"-")}</td><td>${p.g_year??"-"}</td><td>${esc(p.g_locality||"-")}</td><td>${esc(p.g_gender||"-")}</td><td>${esc(p.g_native||"-")}</td><td>${p.g_consent?"Yes":"No"}</td><td>${p.avg_confidence??"-"}</td><td>${confBand(p.avg_confidence)||"-"}</td></tr>`).join("")||`<tr><td colspan="14" class="muted">${rows.length?"Nobody matches this filter.":"No participants yet."}</td></tr>`}
  </tbody></table></div></div>`}
Object.assign(ACT,{
 async libhost(el){const g=await hostLive({p_activity:el.dataset.id,p_seconds:20,p_self_paced:false});LG={id:g.id,host:true};await lgPull();setR({view:"host",id:g.id})},
 async lgstep(el){if(el.dataset.a==="end"&&!confirm("End this live quiz now?"))return;await rpc("live_step",{p_game:LG.id,p_action:el.dataset.a});await lgPull();if(el.dataset.a==="end"&&LG.game?.q_index<0){stopTimers();LG=null;return setR({})}render()},
 async rmstudent(el){const nm=el.dataset.n||"this student";
 if(!confirm(`Remove ${nm}${el.dataset.e?` (${el.dataset.e})`:""} from the website?\n\nThe account is deleted with everything it saved: tests, questionnaires, attendance, live quiz answers and messages. Use this only for someone who is not part of the research. This cannot be undone.`))return;
 const r=await db.rpc("remove_student",{p_user:el.dataset.id});if(r.error)return toast(v16msg(r.error));toast(`${nm} has been removed.`);render()},
 async lgkick(el){if(!LG)return;if(!confirm(`Remove ${el.dataset.n||"this player"} from this quiz? Their answers in this quiz are deleted.`))return;
  const r=await db.rpc("live_remove_players",{p_game:LG.id,p_players:[el.dataset.id]});if(r.error)return toast(v16msg(r.error));LG.sig=null;await lgPull();render();toast("Removed.")},
 lgtores(el){stopTimers();LG=null;setR({view:"results",id:el.dataset.id,lcat:"general"})},
 lgsay(){const q=(LG?.host?LG.game:lgEff())?.current;if(!q?.say)return;if(!window.speechSynthesis)return toast("Audio is not supported in this browser. Try Chrome.");
  const u=new SpeechSynthesisUtterance(q.say);u.lang="en-IN";u.rate=.9;const v=speechSynthesis.getVoices().find(x=>/^en[-_]IN/i.test(x.lang))||speechSynthesis.getVoices().find(x=>/^en/i.test(x.lang));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)},
 lgqv(el){if(!LG)return;LG.qv=(LG.qv||0)+(+el.dataset.d);LG.qvAns=false;render()},
 lgqvans(){if(!LG)return;LG.qvAns=!LG.qvAns;render()},
 async lgpause(el){const v=el.dataset.v==="1";const r=await db.rpc("live_pause",{p_game:LG.id,p_pause:v});
  if(r.error){toast(/function|schema cache|PGRST202/i.test(`${r.error.message} ${r.error.code}`)?"Pause needs the database update: run schema_v15.sql in Supabase.":r.error.message);return}
  await lgPull();render();toast(v?"Quiz paused.":"Quiz resumed.")},
 async lgreport(el){const rows=await rpc("live_guest_csv",{p_game:el.dataset.id});LG.report=rows;render()},
 async lgcsv(el){const gid=el.dataset.id;const rows=await rpc("live_guest_csv",{p_game:gid});
  download(`live_quiz_guests_${gid.slice(0,8)}.csv`,"\ufeff"+[csvLine(["S.No","Name","Guest","Marks","Total","Subject","Study level","Year","Rural/Urban","Gender","Native","Consent","Avg confidence (1-10)","Confidence band"]),
   ...lgSortPl(rows).map((p,i)=>csvLine([i+1,p.name||"",p.is_guest?"Yes":"No",p.marks,p.total,p.g_subject||"",p.g_study_level||"",p.g_year||"",p.g_locality||"",p.g_gender||"",p.g_native||"",p.g_consent?"Yes":"No",p.avg_confidence??"",confBand(p.avg_confidence)||""]))].join("\n"))},
 lgclose(){stopTimers();LG=null;setR({})},lgleave(){stopTimers();const g=LG?.guest;LG=null;lgForget();if(g||S.page==="play"){S={page:"join"};render()}else setR({})},
 async lgpick(el){if(!LG)return;const v=+el.dataset.v;if(LG.picked===v)return;LG.picked=v;lgSend(v);try{playFeedbackSound(true)}catch{};render()},
 lgmatchsend(){const sel=LG?.matchSel;if(!sel||sel.some(x=>x==null))return toast("Match every item first.");LG.matchSent=true;lgSend([...sel]);try{playFeedbackSound(true)}catch{};render()},
 lgconf(el){const v=+el.dataset.v;const q=lgEff()?.current;const ans=q?.type==="match"?(LG.matchSel?[...LG.matchSel]:null):LG.picked;if(ans==null||ans===-1)return;LG.confSent=true;lgSend(ans,v);render()},
 lgnext(el){el.disabled=true;lgNext()},
 lgquit(){if(!confirm("Leave this quiz? You can come back with the same code and continue where you left off."))return;stopTimers();const g=LG?.guest;LG=null;if(g||S.page==="play"){S={page:"join"};render()}else setR({})},
 async lgmode(el){const v=el.dataset.v==="1";if(!LG?.game||!!LG.game.self_paced===v)return;try{await rpc("live_set_mode",{p_game:LG.id,p_self_paced:v})}catch{return}await lgPull();render();toast(v?"Own pace: every student starts from question 1, even late joiners.":"Together: you move the class from question to question.")},
 async lgresume(){const sv=lgSaved();if(!sv)return toast("That quiz has ended.");stopTimers();
  if(sv.guest){LG={id:sv.id,guest:true,player:sv.player,token:sv.token};await lgPull();S={page:"play"};render()}
  else{LG={id:sv.id};await lgPull();S.page="app";S.tab="live";S.r={view:"play",id:sv.id};render()}}});
CHG.lgmatchpick=el=>{const li=+el.dataset.li;const sel=LG.matchSel||(LG.matchSel=[]);sel[li]=el.value===""?null:+el.value;render()};

/* =====================================================================
   v6 MODULE: statistics, SPSS export, Google Sheet sync, tab wiring
   ===================================================================== */
const ST={
 lg(x){const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.001208650973866179,-.000005395239384953];let y=x,t=x+5.5;t-=(x+.5)*Math.log(t);let s=1.000000000190015;for(let j=0;j<6;j++)s+=c[j]/++y;return -t+Math.log(2.5066282746310005*s/x)},
 bcf(a,b,x){const E=3e-12,F=1e-300;let qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap;if(Math.abs(d)<F)d=F;d=1/d;let h=d;
  for(let m=1;m<=300;m++){const m2=2*m;let aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<F)d=F;c=1+aa/c;if(Math.abs(c)<F)c=F;d=1/d;h*=d*c;aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<F)d=F;c=1+aa/c;if(Math.abs(c)<F)c=F;d=1/d;const del=d*c;h*=del;if(Math.abs(del-1)<E)break}return h},
 ib(a,b,x){if(x<=0)return 0;if(x>=1)return 1;const bt=Math.exp(ST.lg(a+b)-ST.lg(a)-ST.lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*ST.bcf(a,b,x)/a:1-bt*ST.bcf(b,a,1-x)/b},
 pT(t,df){return ST.ib(df/2,.5,df/(df+t*t))},
 pF(F,d1,d2){return F<=0?1:ST.ib(d2/2,d1/2,d2/(d2+d1*F))},
 tCrit(df){let lo=0,hi=200;for(let i=0;i<80;i++){const m=(lo+hi)/2;ST.pT(m,df)>.05?lo=m:hi=m}return (lo+hi)/2},
 paired(pairs){const n=pairs.length;if(n<3)return null;const d=pairs.map(p=>p[1]-p[0]),md=mean(d),s=sd(d),m1=mean(pairs.map(p=>p[0])),m2=mean(pairs.map(p=>p[1]));
  if(!s)return {n,m1,m2,md,sd:0,t:null,df:n-1,p:null,lo:md,hi:md,dz:null,sd1:sd(pairs.map(p=>p[0])),sd2:sd(pairs.map(p=>p[1]))};
  const se=s/Math.sqrt(n),t=md/se,df=n-1,tc=ST.tCrit(df);return {n,m1,m2,sd1:sd(pairs.map(p=>p[0])),sd2:sd(pairs.map(p=>p[1])),md,sd:s,t,df,p:ST.pT(t,df),lo:md-tc*se,hi:md+tc*se,dz:md/s}},
 wilcoxon(pairs){const d=pairs.map(p=>p[1]-p[0]).filter(x=>x!==0),n=d.length;if(n<5)return null;const o=d.map((x,i)=>({a:Math.abs(x),s:Math.sign(x)})).sort((x,y)=>x.a-y.a);let tie=0;
  for(let i=0;i<n;){let j=i;while(j<n-1&&o[j+1].a===o[i].a)j++;const r=(i+j)/2+1,t=j-i+1;for(let k=i;k<=j;k++)o[k].r=r;if(t>1)tie+=t*t*t-t;i=j+1}
  const wp=o.filter(x=>x.s>0).reduce((a,x)=>a+x.r,0),wm=n*(n+1)/2-wp,mu=n*(n+1)/4,sg=Math.sqrt(n*(n+1)*(2*n+1)/24-tie/48),z=(wp-mu)/sg;return {n,wp,wm,z,p:2*(1-Phi(Math.abs(z)))}},
 rm(M){const n=M.length,k=M[0]?.length||0;if(n<3||k<2)return null;const g=mean(M.flat()),cm=Array.from({length:k},(_,j)=>mean(M.map(r=>r[j]))),rmn=M.map(r=>mean(r));
  const sst=n*cm.reduce((a,m)=>a+(m-g)**2,0),sss=k*rmn.reduce((a,m)=>a+(m-g)**2,0),tot=M.flat().reduce((a,x)=>a+(x-g)**2,0),sse=tot-sst-sss,d1=k-1,d2=(k-1)*(n-1);
  if(sse<=1e-12)return {n,k,F:null,d1,d2,p:null,eta:null,cm};const F=(sst/d1)/(sse/d2);return {n,k,F,d1,d2,p:ST.pF(F,d1,d2),eta:sst/(sst+sse),cm}},
 alpha(M){const n=M.length,k=M[0]?.length||0;if(n<3||k<2)return null;const v=a=>{const s=sd(a);return s*s},iv=Array.from({length:k},(_,j)=>v(M.map(r=>r[j]))).reduce((a,b)=>a+b,0),tv=v(M.map(r=>r.reduce((a,b)=>a+b,0)));return tv?k/(k-1)*(1-iv/tv):null},
 pearson(x,y){const n=x.length;if(n<4)return null;const mx=mean(x),my=mean(y);let sxy=0,sxx=0,syy=0;for(let i=0;i<n;i++){sxy+=(x[i]-mx)*(y[i]-my);sxx+=(x[i]-mx)**2;syy+=(y[i]-my)**2}if(!sxx||!syy)return null;const r=sxy/Math.sqrt(sxx*syy);return {n,r,p:Math.abs(r)>=1?0:ST.pT(r*Math.sqrt((n-2)/(1-r*r)),n-2)}}};
async function statsData(){
 const [acts,atts,st,ss,at,vq]=await Promise.all([ok(db.from("activities").select("*").order("sort").order("created_at")),fetchAll("activity_attempts","*",q=>q.eq("status","done")),roster(),ok(db.from("class_sessions").select("id")),fetchAll("attendance"),fetchAll("video_quiz_attempts","student_id,video_id,score,total,created_at")]);
 const A={};acts.forEach(a=>A[a.id]=a);const anx=acts.find(a=>a.purpose==="anxiety"&&a.status==="published")||acts.find(a=>a.purpose==="anxiety");
 const ivs=acts.filter(a=>a.purpose==="intervention"&&a.status==="published"),tps=["pre",...ivs.map(a=>"int:"+a.id),"post"],tpl=["Pre",...ivs.map((_,i)=>"I"+(i+1)),"Post"];
 const first=atts.filter(t=>t.attempt_no===1);
 const rows=st.map((s,idx)=>{const mine=first.filter(t=>t.student_id===s.id),of=p=>mine.filter(t=>A[t.activity_id]?.purpose===p&&A[t.activity_id].kind!=="questionnaire");
  const r={id:s.sp.research_id||"P"+String(idx+1).padStart(3,"0"),anx:{},items:null,pre:{},post:{}};
  if(anx)mine.filter(t=>t.activity_id===anx.id).forEach(t=>{r.anx[t.context]=+t.detail?.mean;if(t.context==="pre"&&Array.isArray(t.answers))r.items=t.answers.map((v,i)=>anx.questions[i]?.reverse?6-v:v)});
  SK.forEach(k=>{const v=of("pretest").filter(t=>A[t.activity_id].skill===k).map(t=>+t.pct);if(v.length)r.pre[k]=mean(v)});
  const pv=of("pretest").map(t=>+t.pct);r.preTotal=pv.length?mean(pv):null;const po=of("posttest");r.postTotal=po.length?mean(po.map(t=>+t.pct)):null;
  SK.forEach(k=>{let c=0,n=0;po.forEach(t=>{const b=t.detail?.by_skill?.[k];if(b){c+=b.c;n+=b.n}});if(n)r.post[k]=100*c/n});
  const cf=(l,f)=>{const v=l.map(t=>t[f]).filter(x=>x!=null);return v.length?mean(v):null};
  r.cPreB=cf(of("pretest"),"conf_before");r.cPreA=cf(of("pretest"),"conf_after");r.cIvB=cf(of("intervention"),"conf_before");r.cIvA=cf(of("intervention"),"conf_after");r.cPostB=cf(po,"conf_before");r.cPostA=cf(po,"conf_after");
  r.att=ss.length?100*at.filter(a=>a.student_id===s.id&&a.status!=="absent").length/ss.length:null;
  const best={};vq.filter(v=>v.student_id===s.id).forEach(v=>best[v.video_id]=Math.max(best[v.video_id]||0,100*v.score/v.total));const bv=Object.values(best);r.vq=bv.length?mean(bv):null;
  return r});
 return {rows,tps,tpl,anx,nItems:anx?.questions.length||0}}
function tRow(label,r,unit=""){if(!r)return `<tr><td>${label}</td><td colspan="8" class="muted">Not enough paired data yet (at least 3 students are needed).</td></tr>`;
 return `<tr><td>${label}</td><td>${r.n}</td><td>${fx(r.m1,2)} (${fx(r.sd1,2)})</td><td>${fx(r.m2,2)} (${fx(r.sd2,2)})</td><td>${fx(r.md,2)}${unit}</td><td>${r.t==null?"-":fx(r.t,3)}</td><td>${r.df}</td><td>${fp(r.p)}</td><td>${fx(r.lo,2)} to ${fx(r.hi,2)}</td><td>${r.dz==null?"-":fx(r.dz,2)}</td></tr>`}
const tHead=`<thead><tr><th>Comparison</th><th>N</th><th>First M (SD)</th><th>Second M (SD)</th><th>Mean change</th><th>t</th><th>df</th><th>p</th><th>95% CI of change</th><th>Cohen's d<sub>z</sub></th></tr></thead>`;
async function statsTab(){
 const D=await statsData(),R_=D.rows,pairs=(f,g)=>R_.filter(r=>f(r)!=null&&g(r)!=null&&!isNaN(f(r))&&!isNaN(g(r))).map(r=>[f(r),g(r)]);
 const desc=D.tps.map((tp,i)=>{const v=R_.map(r=>r.anx[tp]).filter(x=>x!=null&&!isNaN(x));return {l:D.tpl[i],n:v.length,m:mean(v),s:sd(v),lo:v.length?Math.min(...v):null,hi:v.length?Math.max(...v):null}});
 const ap=pairs(r=>r.anx.pre,r=>r.anx.post),tA=ST.paired(ap),wA=ST.wilcoxon(ap);
 const comp=R_.filter(r=>D.tps.every(tp=>r.anx[tp]!=null&&!isNaN(r.anx[tp]))).map(r=>D.tps.map(tp=>r.anx[tp])),an=ST.rm(comp);
 const items=R_.filter(r=>r.items&&r.items.length===D.nItems).map(r=>r.items),al=ST.alpha(items);
 const sp_=pairs(r=>r.preTotal,r=>r.postTotal),cr=R_.filter(r=>r.anx.pre!=null&&r.anx.post!=null&&r.preTotal!=null&&r.postTotal!=null),pc=ST.pearson(cr.map(r=>r.anx.post-r.anx.pre),cr.map(r=>r.postTotal-r.preTotal));
 const wS=ST.wilcoxon(sp_);
 return `<div class="head"><div class="eyebrow">STATISTICS</div><h1>Anxiety and achievement statistics</h1><p>Calculated from students' first attempts. The same tests can be run in SPSS with the two downloads below.</p></div>
 <div class="card stack"><div class="row"><h3>SPSS files</h3><div class="actions"><button class="primary" data-act="spsscsv">Download SPSS data (.csv)</button><button class="soft" data-act="spsssps">Download SPSS syntax (.sps)</button></div></div><p class="muted small">Open the syntax file in SPSS, correct the file path on the first line, and run it. It imports the data, labels the variables and runs the reliability, paired t-test, Wilcoxon, repeated-measures ANOVA and correlation analyses. Students appear by research ID only.</p></div>
 <div class="card" style="margin-top:16px;overflow:auto"><h3>1. Anxiety at each time point</h3><p class="muted small">Mean item score from 1 (low anxiety) to 5 (high anxiety), after reverse-scoring positively worded statements.${D.anx?"":" No anxiety questionnaire has been created yet."}</p>
  ${lineChart(desc.map(d=>d.l),[{name:"Mean anxiety",color:"#6558d3",vals:desc.map(d=>d.m)}],{max:5})}
  <table><thead><tr><th>Time point</th><th>N</th><th>Mean</th><th>SD</th><th>Min</th><th>Max</th></tr></thead><tbody>${desc.map(d=>`<tr><td>${d.l}</td><td>${d.n}</td><td>${fx(d.m,2)}</td><td>${fx(d.s,2)}</td><td>${fx(d.lo,2)}</td><td>${fx(d.hi,2)}</td></tr>`).join("")}</tbody></table>
  <p><b>Reliability (Cronbach's α, pre-test questionnaire):</b> ${al==null?'<span class="muted">not enough data yet</span>':`α = ${fx(al,3)} (${D.nItems} items, N = ${items.length})`}</p></div>
 <div class="card" style="margin-top:16px;overflow:auto"><h3>2. Anxiety before and after (pre vs post)</h3><table>${tHead}<tbody>${tRow("Anxiety: pre → post",tA)}</tbody></table>
  <p><b>Wilcoxon signed-rank test:</b> ${wA?`Z = ${fx(wA.z,3)}, p = ${fp(wA.p)} (N = ${wA.n} non-zero differences, sum of positive ranks = ${fx(wA.wp,1)}, negative = ${fx(wA.wm,1)})`:'<span class="muted">at least 5 changed scores are needed</span>'}</p>
  <p><b>Repeated-measures ANOVA across all ${D.tps.length} time points:</b> ${an?(an.F==null?"no variation in the data":`F(${an.d1}, ${an.d2}) = ${fx(an.F,3)}, p = ${fp(an.p)}, partial η² = ${fx(an.eta,3)} (N = ${an.n} students with every time point; sphericity assumed)`):'<span class="muted">needs at least 3 students who completed every time point</span>'}</p></div>
 <div class="card" style="margin-top:16px;overflow:auto"><h3>3. Achievement: pre-test vs post-test (%)</h3><table>${tHead}<tbody>${tRow("All skills",ST.paired(sp_))}${SK.map(k=>tRow(k,ST.paired(pairs(r=>r.pre[k],r=>r.post[k])))).join("")}</tbody></table>
  <p><b>Wilcoxon signed-rank test (all skills):</b> ${wS?`Z = ${fx(wS.z,3)}, p = ${fp(wS.p)}`:'<span class="muted">not enough data yet</span>'}</p><p class="muted small">Per-skill post-test scores use the skill set on each post-test question.</p></div>
 <div class="card" style="margin-top:16px;overflow:auto"><h3>4. Confidence meter: before vs after each test (1–10)</h3><table>${tHead}<tbody>${tRow("Pre-test",ST.paired(pairs(r=>r.cPreB,r=>r.cPreA)))}${tRow("Interventions",ST.paired(pairs(r=>r.cIvB,r=>r.cIvA)))}${tRow("Post-test",ST.paired(pairs(r=>r.cPostB,r=>r.cPostA)))}${tRow("Before pre-test → before post-test",ST.paired(pairs(r=>r.cPreB,r=>r.cPostB)))}</tbody></table></div>
 <div class="card" style="margin-top:16px"><h3>5. Does lower anxiety go with higher gains?</h3><p><b>Pearson correlation</b> between change in anxiety (post − pre) and gain in score (post − pre): ${pc?`r = ${fx(pc.r,3)}, p = ${fp(pc.p)}, N = ${pc.n}`:'<span class="muted">at least 4 students with all four scores are needed</span>'}</p></div>
 <div class="notice" style="margin-top:16px">p-values are two-tailed. Statistical significance does not by itself show that the teaching caused the change; report these results together with your research design, and confirm the final figures in SPSS.</div>`}
function spssCols(D){const iv=D.tps.slice(1,-1).map((_,i)=>"anx_i"+(i+1));const c=[["id","Research ID",r=>r.id],["anx_pre","Anxiety before pre-test (mean 1-5)",r=>r.anx.pre],...iv.map((n,i)=>[n,`Anxiety before intervention ${i+1} (mean 1-5)`,r=>r.anx[D.tps[i+1]]]),["anx_post","Anxiety before post-test (mean 1-5)",r=>r.anx.post],
  ...Array.from({length:D.nItems},(_,i)=>["anxpre_q"+(i+1),`Anxiety pre item ${i+1} (reverse-scored where needed)`,r=>r.items?.[i]]),
  ...SK.map(k=>["pre_"+k.toLowerCase(),`Pre-test ${k} (%)`,r=>r.pre[k]]),["pre_total","Pre-test mean of skills (%)",r=>r.preTotal],["post_total","Post-test (%)",r=>r.postTotal],...SK.map(k=>["post_"+k.toLowerCase(),`Post-test ${k} (%)`,r=>r.post[k]]),
  ["conf_pre_before","Confidence before pre-test (1-10)",r=>r.cPreB],["conf_pre_after","Confidence after pre-test (1-10)",r=>r.cPreA],["conf_int_before","Confidence before interventions (1-10)",r=>r.cIvB],["conf_int_after","Confidence after interventions (1-10)",r=>r.cIvA],["conf_post_before","Confidence before post-test (1-10)",r=>r.cPostB],["conf_post_after","Confidence after post-test (1-10)",r=>r.cPostA],
  ["attendance_pct","Attendance (%)",r=>r.att],["videoquiz_mean","Video quiz best scores, mean (%)",r=>r.vq]];return {c,iv}}
Object.assign(ACT,{
 async spsscsv(){const D=await statsData(),{c}=spssCols(D);const num=v=>v==null||(typeof v==="number"&&isNaN(v))?"":typeof v==="number"?String(Math.round(v*1000)/1000):v;
  download("llc_spss_data.csv",[c.map(x=>x[0]).join(","),...D.rows.map(r=>c.map(x=>{const v=num(x[2](r));return /[",]/.test(v)?'"'+String(v).replaceAll('"','""')+'"':v}).join(","))].join("\r\n"));toast("Data file downloaded.")},
 async spsssps(){const D=await statsData(),{c,iv}=spssCols(D);const anxAll=["anx_pre",...iv,"anx_post"];const sk=SK.map(k=>k.toLowerCase());
  const L=[`* Live Language Coach - SPSS syntax. Change the path below to where you saved llc_spss_data.csv.`,`GET DATA /TYPE=TXT /FILE='C:\\Users\\YourName\\Downloads\\llc_spss_data.csv' /DELIMITERS="," /QUALIFIER='"' /ARRANGEMENT=DELIMITED /FIRSTCASE=2`,`  /VARIABLES=`,...c.map(x=>`    ${x[0]} ${x[0]==="id"?"A20":"F8.3"}`),`  .`,`EXECUTE.`,``,`VARIABLE LABELS`,...c.map((x,i)=>`  ${x[0]} '${x[1].replaceAll("'","''")}'${i===c.length-1?".":""}`),``,
   `* 1. Descriptive statistics.`,`DESCRIPTIVES VARIABLES=${anxAll.join(" ")} pre_total post_total attendance_pct /STATISTICS=MEAN STDDEV MIN MAX.`,``,
   ...(D.nItems>1?[`* 2. Reliability of the anxiety questionnaire (Cronbach's alpha).`,`RELIABILITY /VARIABLES=anxpre_q1 TO anxpre_q${D.nItems} /SCALE('Anxiety (pre)') ALL /MODEL=ALPHA /SUMMARY=TOTAL.`,``]:[]),
   `* 3. Anxiety before and after: paired-samples t-test and Wilcoxon signed-rank test.`,`T-TEST PAIRS=anx_pre WITH anx_post (PAIRED) /CRITERIA=CI(.95) /MISSING=ANALYSIS.`,`NPAR TESTS /WILCOXON=anx_pre WITH anx_post (PAIRED).`,``,
   ...(anxAll.length>2?[`* 4. Anxiety across all time points: repeated-measures ANOVA.`,`GLM ${anxAll.join(" ")}`,`  /WSFACTOR=time ${anxAll.length} Polynomial /METHOD=SSTYPE(3)`,`  /EMMEANS=TABLES(time) COMPARE ADJ(BONFERRONI) /PRINT=DESCRIPTIVE ETASQ /WSDESIGN=time.`,``]:[]),
   `* 5. Achievement: pre-test vs post-test.`,`T-TEST PAIRS=pre_total ${sk.map(k=>"pre_"+k).join(" ")} WITH post_total ${sk.map(k=>"post_"+k).join(" ")} (PAIRED) /CRITERIA=CI(.95) /MISSING=ANALYSIS.`,`NPAR TESTS /WILCOXON=pre_total WITH post_total (PAIRED).`,``,
   `* 6. Confidence meter before and after each test.`,`T-TEST PAIRS=conf_pre_before conf_int_before conf_post_before conf_pre_before WITH conf_pre_after conf_int_after conf_post_after conf_post_before (PAIRED) /CRITERIA=CI(.95) /MISSING=ANALYSIS.`,``,
   `* 7. Change in anxiety and gain in achievement.`,`COMPUTE anx_change=anx_post-anx_pre.`,`COMPUTE score_gain=post_total-pre_total.`,`EXECUTE.`,`CORRELATIONS /VARIABLES=anx_change score_gain attendance_pct videoquiz_mean /PRINT=TWOTAIL NOSIG /MISSING=PAIRWISE.`,``];
  download("llc_spss_syntax.sps",L.join("\r\n"));toast("Syntax file downloaded.")},
 async sheetscript(){const sec=await rpc("get_sheet_secret");const code=`/** Live Language Coach -> Google Sheet sync.
 *  1. Open a new Google Sheet, then Extensions > Apps Script. Delete what is there and paste this whole file.
 *  2. Choose the function "setup" in the toolbar and press Run. Allow the permissions it asks for.
 *  The sheet then refreshes every 5 minutes. Use the "Live Language Coach" menu > "Sync now" to refresh at once.
 *  Keep this script private: it contains the key that lets it read your study records. */
const LLC_URL='${CONFIG.url}';
const LLC_KEY='${CONFIG.key}';
const LLC_SECRET='${sec}';
function setup(){ScriptApp.getProjectTriggers().forEach(function(t){ScriptApp.deleteTrigger(t)});ScriptApp.newTrigger('syncNow').timeBased().everyMinutes(5).create();syncNow();}
function onOpen(){SpreadsheetApp.getUi().createMenu('Live Language Coach').addItem('Sync now','syncNow').addToUi();}
function syncNow(){
  var res=UrlFetchApp.fetch(LLC_URL+'/rest/v1/rpc/sheet_export',{method:'post',contentType:'application/json',headers:{apikey:LLC_KEY,Authorization:'Bearer '+LLC_KEY},payload:JSON.stringify({p_secret:LLC_SECRET}),muteHttpExceptions:true});
  if(res.getResponseCode()!==200)throw new Error('Sync failed: '+res.getContentText());
  var data=JSON.parse(res.getContentText()),ss=SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(data).forEach(function(name){
    var rows=data[name]||[],sh=ss.getSheetByName(name)||ss.insertSheet(name);sh.clearContents();
    if(!rows.length){sh.getRange(1,1).setValue('No records yet');return;}
    var head=Object.keys(rows[0]),out=[head].concat(rows.map(function(r){return head.map(function(h){var v=r[h];return v===null||v===undefined?'':(typeof v==='object'?JSON.stringify(v):v);});}));
    sh.getRange(1,1,out.length,head.length).setValues(out);sh.getRange(1,1,1,head.length).setFontWeight('bold');sh.setFrozenRows(1);
  });
  var first=ss.getSheetByName('Sheet1');if(first&&first.getLastRow()===0&&ss.getSheets().length>1)ss.deleteSheet(first);
  ss.getSheets()[0].getRange(1,1).setNote('Last synced: '+new Date());
}
`;download("google_sheet_sync.gs",code);toast("Script downloaded. Follow the steps on this page.")}});
function sheetCard(){return `<div class="card stack" style="margin-top:16px"><div class="eyebrow">GOOGLE SHEET</div><h3>Automatic records in Google Sheets</h3><p class="muted">Attendance, test scores with confidence ratings, questionnaires, video-lecture quizzes and live quizzes are copied to a Google Sheet every five minutes, each on its own tab. Live quizzes get two tabs: <b>Live quiz students</b> (one row per student per quiz) and <b>Live quiz answers</b> (one row per question, with the answer chosen, the correct answer, right / wrong / no answer and confidence).</p>
 <ol class="steps"><li>Press <b>Download sync script</b>. The file already contains your project's private key.</li><li>Sign in to Google as the account that should own the sheet and create a new Google Sheet.</li><li>In the sheet choose <b>Extensions → Apps Script</b>, delete the sample code, paste the whole downloaded file and save.</li><li>Select the function <b>setup</b> and press <b>Run</b>. Approve the permissions once.</li></ol>
 <div class="actions"><button class="primary" data-act="sheetscript">Download sync script</button></div><p class="muted small">The sheet contains students' names and scores. Share it only with people on the research team.</p></div>`}

/* ---------- wire the new tabs in ---------- */
TABS.student=[["dash","Research"],["videos","Video lectures"],["practice","Practice"],["materials","Materials"],["attend","Attendance"],["forum","Discussion"],["live","Live class"],["feedback","Feedback"],["profile","Profile"]];
TABS.teacher=[["overview","Students"],["library","My library"],["control","Research control"],["attend","Attendance"],["forum","Discussion"],["videos","Video lectures"],["materials","Materials"],["live","Live class"]];
TABS.researcher=[["research","Analysis"],["library","My library"],["control","Research control"],["attend","Attendance"],["forum","Discussion"],["stats","Statistics"],["videos","Video lectures"],["materials","Materials"],["live","Live class"],["overview","Students"],["cohort","Cohort"],["setup","Setup"],["data","Data"]];
ROLE_NAME.teacher="Professor";
const _live0=TAB.live,_setup0=TAB.setup;
Object.assign(TAB,{dash:researchHome,practice:practiceTab,library:libraryTab,control:controlTab,attend:attendTab,forum:forumTab,stats:statsTab,
 live:async()=>{if(role()==="student"){if(R().view==="play")return playPage();return (await liveCard())+joinQuizCard()+joinPage(true)}return _live0()},
 setup:async()=>(await _setup0())+(role()==="researcher"?sheetCard():"")});
const _nav0=ACT.nav;ACT.nav=async(el,e)=>{if((RUN.busy()||(ED&&ED.dirty&&S.r?.view==="edit"))&&!confirm(RUN.busy()?"Leave this test? Your answers so far are kept on this device.":"Leave without saving your changes?")){e.preventDefault();return}stopTimers();S.r=null;RUN.st=null;LG=null;return _nav0(el,e)};
/* Analysis tab: include the research journey (pre-tests, interventions, post-test, anxiety questionnaire) */
const _realData0=realData;
realData=async function(){
 const base=await _realData0();
 const [acts,atts,sps]=await Promise.all([ok(db.from("activities").select("id,purpose,kind,skill,sort,created_at,status")),fetchAll("activity_attempts","student_id,activity_id,context,attempt_no,status,pct,score,detail",q=>q.eq("status","done")),ok(db.from("student_profiles").select("user_id,research_id,verified,year"))]);
 const A={};acts.forEach(a=>A[a.id]=a);const ivs=acts.filter(a=>a.purpose==="intervention").sort((a,b)=>(a.sort-b.sort)||(a.created_at<b.created_at?-1:1)).map(a=>a.id);
 const anx=acts.find(a=>a.purpose==="anxiety"&&a.status==="published")||acts.find(a=>a.purpose==="anxiety");
 const byRid={};base.rows.forEach(r=>byRid[r.rid]=r);
 sps.filter(s=>s.research_id&&s.verified).forEach(s=>{
  const mine=atts.filter(t=>t.student_id===s.user_id&&t.attempt_no===1);if(!mine.length)return;
  const r=byRid[s.research_id]||(byRid[s.research_id]={rid:s.research_id,year:s.year,pre:{},post:{},wk:{},weekly:[],anxPre:null,anxPost:null});
  mine.forEach(t=>{const a=A[t.activity_id];if(!a)return;
   if(a.purpose==="pretest"&&a.kind!=="questionnaire"&&a.skill)r.pre[a.skill]=+t.pct;
   if(a.purpose==="posttest"){const bs=t.detail?.by_skill||{};Object.entries(bs).forEach(([k,v])=>{if(v.n)r.post[k]=100*v.c/v.n});if(!Object.keys(bs).length&&a.skill)r.post[a.skill]=+t.pct}
   if(a.purpose==="intervention"){const i=ivs.indexOf(a.id);if(i>=0){r.weekly=r.weekly||[];r.weekly[i]=+t.pct}}
   if(anx&&a.id===anx.id){if(t.context==="pre")r.anxPre=+t.score;if(t.context==="post")r.anxPost=+t.score}});
  const n=Math.max(6,ivs.length,r.weekly.length);r.weekly=Array.from({length:n},(_,i)=>r.weekly[i]??null)});
 return {rows:Object.values(byRid),rub:base.rub}};

/* =====================================================================
   v7 MODULE: notification bell, staff password reset
   ===================================================================== */
const NB={items:[],unread:0,open:false,ch:null,t:null,uid:null,seen:null};
const NB_ICON={message:"✉",feedback:"✎",stage:"➜",activity:"✦",live:"●",video:"▶",material:"❏",student:"☺"};
function ago(t){const s=(Date.now()-new Date(t).getTime())/1000;if(s<60)return "just now";if(s<3600)return Math.floor(s/60)+" min ago";if(s<86400)return Math.floor(s/3600)+" h ago";return new Date(t).toLocaleDateString()}
function nbMount(){if($("bellBtn"))return;const acc=document.querySelector("header .account");if(!acc)return;
 const w=document.createElement("div");w.className="bellwrap";w.innerHTML=`<button id="bellBtn" type="button" class="bell" aria-label="Notifications" aria-expanded="false" aria-haspopup="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg><span id="bellCount" class="bellcount" hidden></span></button><div id="bellPanel" class="bellpanel" hidden role="dialog" aria-label="Notifications"></div>`;
 acc.insertBefore(w,acc.firstChild);
 $("bellBtn").onclick=e=>{e.stopPropagation();NB.open?nbClose():nbOpen()};
 document.addEventListener("click",e=>{if(NB.open&&!e.target.closest(".bellwrap"))nbClose()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&NB.open)nbClose()})}
function nbPaint(){const c=$("bellCount"),b=$("bellBtn");if(!c)return;c.hidden=!NB.unread;c.textContent=NB.unread>99?"99+":NB.unread;b.classList.toggle("has",NB.unread>0);
 b.setAttribute("aria-label",NB.unread?`Notifications, ${NB.unread} unread`:"Notifications");document.title=(NB.unread?`(${NB.unread}) `:"")+"Live Language Coach";
 if(NB.open)nbRenderPanel()}
function nbRenderPanel(){const p=$("bellPanel");if(!p)return;
 const perm=("Notification" in window)?Notification.permission:"unsupported";
 p.innerHTML=`<div class="bp-head"><b>Notifications</b>${NB.unread?'<button type="button" class="linklike" data-nb="readall">Mark all as read</button>':""}</div>
 <div class="bp-list">${NB.items.map(n=>`<button type="button" class="bp-item ${n.read_at?"":"unread"}" data-nb="open" data-id="${n.id}"><span class="bp-ic k-${esc(n.kind)}">${NB_ICON[n.kind]||"•"}</span><span class="bp-txt"><b>${esc(n.title)}</b>${n.body?`<span>${esc(n.body)}</span>`:""}<em>${ago(n.created_at)}</em></span></button>`).join("")||'<div class="bp-empty">You have no notifications yet.</div>'}</div>
 <div class="bp-foot">${perm==="default"?'<button type="button" class="soft" data-nb="perm">Also alert me on this device</button>':perm==="granted"?'<span class="muted small">Device alerts are on.</span>':""}${NB.items.some(n=>n.read_at)?'<button type="button" class="linklike" data-nb="clear">Clear read</button>':""}</div>`}
function nbOpen(){NB.open=true;$("bellPanel").hidden=false;$("bellBtn").setAttribute("aria-expanded","true");nbRenderPanel();nbPull()}
function nbClose(){NB.open=false;const p=$("bellPanel");if(p)p.hidden=true;$("bellBtn")?.setAttribute("aria-expanded","false")}
async function nbPull(){if(!user)return;try{const r=await db.rpc("inbox_summary");if(r.error)return;const d=r.data||{items:[],unread:0};
  const fresh=(d.items||[]).filter(n=>!n.read_at&&NB.seen&&!NB.seen.has(n.id));
  NB.items=d.items||[];NB.unread=d.unread||0;
  if(NB.seen&&fresh.length){$("bellBtn")?.classList.add("ring");setTimeout(()=>$("bellBtn")?.classList.remove("ring"),1200);
   if(document.hidden&&("Notification" in window)&&Notification.permission==="granted")fresh.slice(0,3).forEach(n=>{try{new Notification(n.title,{body:n.body||"",tag:n.id})}catch{}});
   else if(!NB.open)toast("🔔 "+fresh[0].title)}
  NB.seen=new Set(NB.items.map(n=>n.id));nbPaint()}catch(e){}}
function nbStart(){nbMount();if(NB.uid===user.id)return;nbStop();NB.uid=user.id;NB.seen=null;$("bellBtn").parentElement.hidden=false;nbPull();
 NB.t=setInterval(()=>{if(!document.hidden)nbPull()},45000);
 try{NB.ch=db.channel("inbox-"+user.id).on("postgres_changes",{event:"INSERT",schema:"public",table:"inbox",filter:"user_id=eq."+user.id},()=>nbPull()).subscribe()}catch{}}
function nbStop(){clearInterval(NB.t);NB.t=null;if(NB.ch){try{db.removeChannel(NB.ch)}catch{}NB.ch=null}NB.uid=null;NB.items=[];NB.unread=0;NB.seen=null;nbClose();const w=$("bellBtn")?.parentElement;if(w)w.hidden=true;document.title="Live Language Coach"}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&user)nbPull()});
document.addEventListener("click",async e=>{const el=e.target.closest("[data-nb]");if(!el)return;e.preventDefault();const k=el.dataset.nb;
 if(k==="readall"){await db.rpc("inbox_read",{p_id:null});return nbPull()}
 if(k==="clear"){await db.rpc("inbox_clear");return nbPull()}
 if(k==="perm"){try{await Notification.requestPermission()}catch{}return nbRenderPanel()}
 if(k==="open"){const n=NB.items.find(x=>x.id===el.dataset.id);if(!n)return;if(!n.read_at){db.rpc("inbox_read",{p_id:n.id}).then(nbPull);n.read_at=new Date().toISOString();NB.unread=Math.max(0,NB.unread-1);nbPaint()}
  nbClose();const l=n.link||{};const tabs=(TABS[role()]||[]).map(t=>t[0]);if(l.tab&&tabs.includes(l.tab)){stopTimers();RUN.st=null;LG=null;S.page="app";S.tab=l.tab;S.r=l.r?{...l.r}:null;S.video=null;render();window.scrollTo(0,0)}}});
/* start or stop the bell whenever the page is drawn */
const _render1=render;render=async function(){if(user)nbStart();else if(NB.uid)nbStop();return _render1()};

/* staff: reset a student's password without email */
ACT.resetpw=async el=>{const def=el.dataset.pw||"";const pw=prompt(`New password for ${el.dataset.name}.\nThe default is last name + year of birth. You can type a different one (at least 6 characters).`,def);
 if(pw==null)return;if(pw.trim().length<6)return toast("The password must have at least 6 characters.");
 await rpc("staff_reset_password",{p_student:el.dataset.id,p_password:pw.trim()});toast(`Password reset. Tell ${el.dataset.name} to log in with: ${pw.trim()}`)};
TABS.teacher.push(["profile","Account"]);TABS.researcher.push(["profile","Account"]);

/* ---------- header: tabs that do not fit go into a "More" menu ---------- */
function fitNav(){const nav=$("nav");if(!nav)return;
 const old=nav.querySelector(".navmore");if(old){[...old.querySelectorAll(".more-menu button")].forEach(b=>nav.insertBefore(b,old));old.remove()}
 if(innerWidth<=800)return;
 if(nav.scrollWidth<=nav.clientWidth+1)return;
 const w=document.createElement("div");w.className="navmore";w.innerHTML='<button type="button" class="more-btn" aria-haspopup="true" aria-expanded="false">More ▾</button><div class="more-menu" role="menu"></div>';nav.appendChild(w);
 const menu=w.querySelector(".more-menu");let guard=0;
 while(nav.scrollWidth>nav.clientWidth+1&&guard++<40){const items=[...nav.children].filter(x=>x!==w);if(items.length<=1)break;menu.prepend(items[items.length-1])}
 if(menu.querySelector(".active"))w.querySelector(".more-btn").classList.add("active");
 w.querySelector(".more-btn").onclick=e=>{e.stopPropagation();const o=!w.classList.contains("open");w.classList.toggle("open",o);e.currentTarget.setAttribute("aria-expanded",String(o))}}
document.addEventListener("click",e=>{if(!e.target.closest(".navmore"))document.querySelectorAll(".navmore.open").forEach(x=>x.classList.remove("open"))});
const _buildNav0=buildNav;buildNav=function(){_buildNav0();fitNav()};
let _fitT;addEventListener("resize",()=>{clearTimeout(_fitT);_fitT=setTimeout(fitNav,120)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitNav);

/* =====================================================================
   v9 MODULE: live activities (no login for participants), quiz from
   pasted text or uploaded files, timers, motion
   ===================================================================== */
PURPOSE.live="Live quiz";
const TIMES=[10,15,20,30,45,60,90,120,180,300];
const fmtSec=s=>s>=60?(s%60?`${Math.floor(s/60)} min ${s%60} s`:`${s/60} min`):`${s} s`;

/* ---------- reading uploaded files: CSV / TXT / Excel (.xlsx) / Word (.docx) ---------- */
let _jszipP=null;
function loadJSZip(){if(window.JSZip)return Promise.resolve(window.JSZip);
 return _jszipP||(_jszipP=new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js";s.onload=()=>res(window.JSZip);s.onerror=()=>{_jszipP=null;rej(new Error("The file reader could not load. Check your internet connection, or copy and paste the text instead."))};document.head.appendChild(s)}))}
const xmlText=s=>String(s).replace(/<[^>]+>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCharCode(parseInt(n,16))).replace(/&amp;/g,"&");
async function docxText(buf){
 const z=await (await loadJSZip()).loadAsync(buf);let doc=await z.file("word/document.xml")?.async("string");if(!doc)throw new Error("This Word file could not be read.");
 const num=await z.file("word/numbering.xml")?.async("string")||"";
 const absFmt={},numAbs={};
 num.replace(/<w:abstractNum\b[^>]*w:abstractNumId="(\d+)"[^>]*>([\s\S]*?)<\/w:abstractNum>/g,(_,id,body)=>{absFmt[id]={};body.replace(/<w:lvl\b[^>]*w:ilvl="(\d+)"[^>]*>([\s\S]*?)<\/w:lvl>/g,(__,lv,lb)=>{absFmt[id][lv]=(lb.match(/<w:numFmt\b[^>]*w:val="([^"]+)"/)||[])[1]||"decimal"})});
 num.replace(/<w:num\b[^>]*w:numId="(\d+)"[^>]*>([\s\S]*?)<\/w:num>/g,(_,id,body)=>{const m=body.match(/<w:abstractNumId\b[^>]*w:val="(\d+)"/);if(m)numAbs[id]=m[1]});
 const sty=await z.file("word/styles.xml")?.async("string")||"",styNum={};
 sty.replace(/<w:style\b[^>]*w:styleId="([^"]+)"[^>]*>([\s\S]*?)<\/w:style>/g,(_,id,body)=>{const np=body.match(/<w:numPr>[\s\S]*?<\/w:numPr>/);if(np)styNum[id]=np[0]});
 const tables=[];doc=doc.replace(/<w:tbl>[\s\S]*?<\/w:tbl>/g,t=>{tables.push(t.split(/<\/w:tr>/).map(tr=>tr.split(/<\/w:tc>/).map(tc=>xmlText(tc.replace(/<\/w:p>/g," ")).trim()).filter((c,i,a)=>i<a.length-1||c)).filter(r=>r.some(Boolean)).map(r=>r.join("\t")).join("\n"));return `<w:p><w:t>@@TBL${tables.length-1}@@</w:t></w:p>`});
 const out=[];let qn=0,letter=0;
 for(const p of doc.split(/<\/w:p>/)){
  const t=xmlText(p.replace(/<w:tab\/>/g," ").replace(/<w:br\/>/g,"\n")).trim();
  const tm=t.match(/^@@TBL(\d+)@@$/);if(tm){out.push(tables[+tm[1]]);continue}
  let np=p.match(/<w:numPr>[\s\S]*?<\/w:numPr>/);if(!np){const ps=(p.match(/<w:pStyle\b[^>]*w:val="([^"]+)"/)||[])[1];if(ps&&styNum[ps])np=[styNum[ps]];else if(ps&&/^ListBullet/i.test(ps))np=['<w:numPr><w:ilvl w:val="0"/><w:numId w:val="__bullet"/></w:numPr>'];else if(ps&&/^ListNumber/i.test(ps))np=['<w:numPr><w:ilvl w:val="0"/><w:numId w:val="__decimal"/></w:numPr>']}
  if(np&&t){const il=(np[0].match(/w:ilvl\b[^>]*w:val="(\d+)"/)||[])[1]||"0",nid=(np[0].match(/w:numId\b[^>]*w:val="(\d+)"/)||[])[1];const fmt=nid==="__bullet"?"bullet":nid==="__decimal"?"decimal":(absFmt[numAbs[nid]]||{})[il]||"decimal";
   if(/letter|roman/i.test(fmt)||(fmt==="bullet"&&out.length&&letter<8)){out.push(`${"ABCDEFGH"[letter]||"D"}) ${t}`);letter++}
   else{qn++;letter=0;out.push(`${qn}. ${t}`)}}
  else if(t){out.push(t);if(!/^\(?[A-Da-d][).:]/.test(t))letter=0}}
 return out.join("\n")}
async function xlsxText(buf){
 const z=await (await loadJSZip()).loadAsync(buf);const ss=[];
 const sx=await z.file("xl/sharedStrings.xml")?.async("string");if(sx)sx.replace(/<si>([\s\S]*?)<\/si>/g,(_,b)=>{ss.push(xmlText(b.replace(/<rPh[\s\S]*?<\/rPh>/g,"")))});
 let path="xl/worksheets/sheet1.xml";
 try{const wb=await z.file("xl/workbook.xml").async("string"),rid=(wb.match(/<sheet\b[^>]*r:id="([^"]+)"/)||[])[1],rels=await z.file("xl/_rels/workbook.xml.rels").async("string");
  const rel=[...rels.matchAll(/<Relationship\b[^>]*>/g)].map(m=>m[0]).find(r=>r.includes(`Id="${rid}"`));const tg=rel&&(rel.match(/Target="([^"]+)"/)||[])[1];if(tg)path=tg.startsWith("/")?tg.slice(1):"xl/"+tg}catch{}
 const sh=await z.file(path)?.async("string");if(!sh)throw new Error("This Excel file has no readable sheet.");
 const rows=[];
 sh.replace(/<row\b[^>]*>([\s\S]*?)<\/row>/g,(_,rb)=>{const r=[];
  rb.replace(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g,(__,at,inner)=>{const ref=(at.match(/r="([A-Z]+)\d+"/)||[])[1];const col=ref?[...ref].reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1:r.length;const t=(at.match(/\bt="([^"]+)"/)||[])[1];let v="";
   if(inner){if(t==="s"){const m=inner.match(/<v>([\s\S]*?)<\/v>/);v=m?ss[+m[1]]||"":""}else if(t==="inlineStr")v=xmlText((inner.match(/<is>([\s\S]*?)<\/is>/)||[])[1]||"");else{const m=inner.match(/<v>([\s\S]*?)<\/v>/);v=m?xmlText(m[1]):""}}
   r[col]=v});
  rows.push(Array.from(r,x=>(x??"").replace(/[\t\r\n]+/g," ").trim()))});
 return rows.filter(r=>r.some(Boolean)).map(r=>r.join("\t")).join("\n")}
async function readQuizFile(file){
 if(!file)return "";if(file.size>8e6)throw new Error("That file is larger than 8 MB.");
 const n=file.name.toLowerCase();
 if(n.endsWith(".docx"))return docxText(await file.arrayBuffer());
 if(n.endsWith(".xlsx"))return xlsxText(await file.arrayBuffer());
 if(/\.(doc|xls|ppt|pptx)$/.test(n))throw new Error("Please save the file as .docx (Word), .xlsx (Excel) or .csv and upload it again.");
 if(n.endsWith(".pdf"))throw new Error("PDF files cannot be read here. Open the PDF, copy the questions and paste them into the box.");
 return (await file.text()).replace(/^﻿/,"")}
/* the editor in My library accepts the same files */
CHG.edfile=async el=>{try{const t=await readQuizFile(el.files[0]);$("edImportTxt").value=t;toast("File loaded. Check the text, then press Import.")}catch(e){toast(e.message)}el.value=""};

/* ---------- staff: Live activities page ---------- */
const LTYPES=[["quiz","Live quiz","◉","Many questions, a timer and a leaderboard"],["poll","Live poll","▤","One question, choices shown as growing bars"],["word","Word cloud","✺","Words grow as more people send them"],["open","Open response","✎","Short written answers appear as they arrive"]];
function timerSel(name,val,none){return `<select name="${name}" ${name==="seconds"?"":""}>${none?`<option value="">No timer</option>`:""}${TIMES.map(t=>`<option value="${t}" ${+val===t?"selected":""}>${fmtSec(t)}</option>`).join("")}</select>`}
async function liveTabStaff(){
 const r=R();if(S.present)return presentPage(S.present);if(r.view==="host")return hostPage();
 const t=r.lt||"quiz";
 const [ss,lq]=await Promise.all([ok(db.from("sessions").select("id,title,code,activity_type,is_open,created_at").order("created_at",{ascending:false}).limit(20)),ok(db.from("activities").select("id,title,questions,created_at,purpose,kind").eq("purpose","live").order("created_at",{ascending:false}))]);
 const card=LTYPES.map(([k,n,i,d])=>`<button type="button" class="ltype ${t===k?"on":""}" data-act="ltype" data-k="${k}"><i>${i}</i><b>${n}</b><span>${d}</span></button>`).join("");
 let form;
 if(t==="quiz")form=`<form data-form="lqcreate" class="card stack lbuild"><div class="form-grid"><label>Quiz title<input name="title" required value="${esc(r.lqTitle||"")}" placeholder="e.g. Coastal words, Week 2"></label><label>Time for each question${timerSel("seconds",r.lqSec||20)}</label></div>
  <label>Paste your questions, or upload a file<textarea name="txt" id="lqText" rows="10" placeholder="1. What is a tide?&#10;A) Rise and fall of the sea&#10;B) A fish&#10;C) A boat&#10;D) A net&#10;Answer: A&#10;Explanation: Tides are the rise and fall of the sea.">${esc(r.lqText||"")}</textarea></label>
  <div class="upl"><label class="filebtn"><input type="file" accept=".csv,.txt,.tsv,.xlsx,.docx" data-chg="lqfile">⬆ Upload a file</label><span class="muted small">Word (.docx), Excel (.xlsx), CSV or text. Numbered questions with A) B) C) D) options and "Answer: B", or the template columns.</span><button type="button" class="linklike" data-act="lqtemplate">Download the template</button></div>
  ${r.lqErrs?.length?`<div class="notice"><b>${r.lqErrs.length} part(s) could not be read:</b><ul class="small">${r.lqErrs.slice(0,10).map(e=>`<li>${esc(e)}</li>`).join("")}</ul></div>`:""}
  <label class="check"><input type="checkbox" name="collect_profile"> Collect each participant's details (subject, year, gender, native place, rural/urban) and consent before they can join — not needed for every live quiz</label>
  <label class="check"><input type="checkbox" name="ask_confidence"> Ask participants to rate how confident they are (1–10) after each answer</label>
  <fieldset class="lg-modepick"><legend>How should the questions move?</legend><label class="check"><input type="radio" name="pace" value="self"> <span><b>Own pace</b> — every student starts from question 1, even if they join late</span></label><label class="check"><input type="radio" name="pace" value="together" checked> <span><b>Together</b> — you move the whole class to the next question</span></label><label class="check"><input type="checkbox" name="auto_next"> <span><b>Move on automatically</b> (own pace) — as soon as a student answers, the next question opens. No Next button.</span></label></fieldset>
  <div class="actions" style="margin:0"><button type="button" class="soft" data-act="lqcheck">Check questions</button><button class="primary big-btn">Create and start ▶</button></div><div id="lqPreview">${r.lqPrev||""}</div></form>`;
 else form=`<form data-form="session" data-type="${t}" class="card stack lbuild"><div class="form-grid"><label>Title<input name="title" required placeholder="e.g. Warm-up"></label><label>Timer${timerSel("timer","",true)}</label></div>
  <label>${t==="word"?"Prompt (e.g. One word that describes the sea)":t==="open"?"Question":"Question"}<textarea name="prompt" rows="2" required></textarea></label>
  ${t==="poll"?`<label>Choices, one per line. Paste as many as you need, or upload a file<textarea name="options" id="pollOpts" rows="6" required placeholder="Listening&#10;Speaking&#10;Reading&#10;Writing" data-inp="pollcount"></textarea></label>
  <div class="upl"><label class="filebtn"><input type="file" accept=".csv,.txt,.tsv,.xlsx,.docx" data-chg="pollfile">⬆ Upload choices</label><span class="muted small" id="pollCount">Word (.docx), Excel (.xlsx), CSV or text: one choice per line or per cell. A first line ending in "?" (or starting with "Question:") becomes the question.</span><button type="button" class="linklike" data-act="polltemplate">Download the template</button></div>
  <label class="check"><input type="checkbox" name="show_results" checked> Show the live percentages on participants' phones after they vote</label>`:""}
  <label class="check"><input type="checkbox" name="collect_profile"> Collect each participant's details (subject, year, gender, native place, rural/urban) and consent before they can join — not needed for every live activity</label>
  <label class="check"><input type="checkbox" name="ask_confidence"> Ask participants to rate how confident they are (1–10) after they answer</label>
  <button class="primary big-btn">Create and start ▶</button></form>`;
 const lqList=lq.map(a=>`<div class="activity"><div class="badge">Quiz</div><div class="info"><b>${esc(a.title)}</b><small>${a.questions.length} questions · ${new Date(a.created_at).toLocaleDateString()}</small></div><button class="soft" data-act="lqhost" data-id="${a.id}">Start again</button><button class="soft" data-act="libedit2" data-id="${a.id}">Edit</button><button class="outline danger" data-act="lqdel" data-id="${a.id}">Delete</button></div>`).join("");
 const sList=ss.map(x=>`<div class="activity"><div class="badge">${({poll:"Poll",word:"Word cloud",quiz:"Question",open:"Open"})[x.activity_type]}</div><div class="info"><b>${esc(x.title)}</b><small>Code ${x.code} · ${x.is_open?"open":"closed"}</small></div><button class="soft" data-act="present" data-id="${x.id}">Open</button><button class="outline danger" data-act="sessdel" data-id="${x.id}">Delete</button></div>`).join("");
 return `${await liveCard()}<div class="head"><div class="eyebrow">LIVE CLASSROOM</div><h1>Live activities</h1><p>Participants go to <b>${esc(location.host)}</b>, open <b>Join live</b>, and type the six-digit code and their name. No login is needed.</p></div>
 <div class="ltypes">${card}</div>${form}
 <div class="card" style="margin-top:16px"><h3>Your live quizzes</h3>${lqList||'<p class="muted small">None yet.</p>'}</div>
 <div class="card" style="margin-top:16px"><h3>Polls, word clouds and open responses</h3>${sList||'<p class="muted small">None yet.</p>'}</div>`}
function lqParse(){const t=$("lqText")?.value||"";const r=parseImport(t,"quiz");return {t,...r}}
function lqPreview(out){return out.length?`<div class="lqprev"><b>${out.length} question${out.length>1?"s":""} ready</b><ol>${out.slice(0,50).map(x=>`<li>${esc(qLabel(x.q))} <span class="muted small">· ${typeName[x.q.type]}</span></li>`).join("")}</ol></div>`:""}
Object.assign(ACT,{
 ltype(el){setR({lt:el.dataset.k})},
 lqtemplate(){download("live_quiz_template.csv",templateCSV("quiz"))},
 lqcheck(){const f=document.querySelector("form[data-form=lqcreate]");const p=lqParse();Object.assign(R(),{lqText:p.t,lqErrs:p.errs,lqPrev:lqPreview(p.out),lqTitle:f.title.value,lqSec:f.seconds.value});render();toast(p.out.length?`${p.out.length} question(s) ready${p.errs.length?`, ${p.errs.length} part(s) skipped`:""}.`:"No questions found yet. Check the format or download the template.")},
 async lqhost(el){const sec=+(document.querySelector("form[data-form=lqcreate] [name=seconds]")?.value||20);const g=await hostLive({p_activity:el.dataset.id,p_seconds:sec,p_self_paced:false});LG={id:g.id,host:true};await lgPull();setR({view:"host",id:g.id})},
 async lqdel(el){if(!confirm("Delete this live quiz and its saved results?"))return;await ok(db.from("activities").delete().eq("id",el.dataset.id));toast("Deleted.");render()},
 async libedit2(el){await loadED(el.dataset.id);S.tab="library";S.r={view:"edit",id:el.dataset.id};render()},
 async sessdel(el){if(!confirm("Delete this activity and its responses?"))return;await ok(db.from("sessions").delete().eq("id",el.dataset.id));toast("Deleted.");render()},
 presentback(){S.present=null;stopTimers();if(channel){db.removeChannel(channel);channel=null}render()},
 async pause(el){await ok(db.from("sessions").update({is_open:el.dataset.open==="1"}).eq("id",el.dataset.id));render()},
 async sessend(el){await ok(db.from("sessions").update({is_open:false,ends_at:new Date().toISOString()}).eq("id",el.dataset.id));toast("Activity closed.");render()},
 async sessrestart(el){const sec=+($("sessTimer")?.value||0);await ok(db.from("sessions").update({is_open:true,timer_seconds:sec||null,ends_at:sec?new Date(Date.now()+sec*1000).toISOString():null}).eq("id",el.dataset.id));toast(sec?`Timer started: ${fmtSec(sec)}.`:"Open with no timer.");render()}});
CHG.lqfile=async el=>{try{const t=await readQuizFile(el.files[0]);const f=document.querySelector("form[data-form=lqcreate]");const p=parseImport(t,"quiz");
  Object.assign(R(),{lqText:t,lqErrs:p.errs,lqPrev:lqPreview(p.out),lqTitle:f.title.value||el.files[0].name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," "),lqSec:f.seconds.value});render();
  toast(p.out.length?`${p.out.length} question(s) found in the file${p.errs.length?`, ${p.errs.length} part(s) skipped`:""}. Press Create and start.`:"No questions were found in that file. Check the format or download the template.")}catch(e){toast(e.message)}el.value=""};
CHG.lgtimer=async el=>{await rpc("live_set_timer",{p_game:LG.id,p_seconds:+el.value});await lgPull();toast(`Time per question: ${fmtSec(+el.value)}.`)};
Object.assign(FORM,{
 async lqcreate(f,d){const p=parseImport(d.get("txt"),"quiz");if(!p.out.length)return toast(p.errs[0]?`No questions found. ${p.errs[0]}`:"Paste questions or upload a file first.");
  if(p.errs.length&&!confirm(`${p.out.length} question(s) are ready and ${p.errs.length} part(s) could not be read. Start with the ${p.out.length} question(s)?`))return;
  const id=await rpc("save_activity",{p_id:null,p_data:{kind:"quiz",purpose:"live",title:String(d.get("title")).trim(),questions:p.out.map(x=>x.q),status:"published"},p_keys:p.out.map(x=>x.k)});
  const g=await hostLive({p_activity:id,p_seconds:+d.get("seconds")||20,p_collect_profile:d.get("collect_profile")==="on",p_ask_confidence:d.get("ask_confidence")==="on",p_self_paced:d.get("pace")==="self"});if(d.get("auto_next")==="on"){const a=await db.rpc("live_set_auto",{p_game:g.id,p_on:true});if(a.error)toast(lgAutoMsg(a.error))}LG={id:g.id,host:true};await lgPull();S.r={view:"host",id:g.id};render();window.scrollTo(0,0)},
 async session(f,d){const type=f.dataset.type||d.get("type"),opts=type==="poll"?pollChoices(String(d.get("options")||"")).opts:String(d.get("options")||"").split("\n").map(x=>x.trim()).filter(Boolean);
  if((type==="poll"||type==="quiz")&&opts.length<2)return toast("Add at least two choices.");if(new Set(opts).size!==opts.length)return toast("Each choice must be different.");
  const sec=+d.get("timer")||0;let code,n=0;do{code=String(Math.floor(100000+Math.random()*900000));n++}while(n<6&&((await db.from("sessions").select("id").eq("code",code)).data||[]).length);
  const r=await ok(db.from("sessions").insert({owner_id:user.id,code,title:d.get("title"),prompt:d.get("prompt"),activity_type:type,options:(type==="poll"||type==="quiz")?opts:[],correct_answer:type==="quiz"?opts[0]:null,anonymous_allowed:true,show_results:type==="poll"?d.get("show_results")==="on":true,is_open:true,timer_seconds:sec||null,ends_at:sec?new Date(Date.now()+sec*1000).toISOString():null,collect_profile:d.get("collect_profile")==="on",ask_confidence:d.get("ask_confidence")==="on"}).select("id").single());
  S.present=r.id;render();window.scrollTo(0,0)}});

/* ---------- presenter screen with motion ---------- */
let PR=null; /* {s, words:{}, open:0, total} */
async function presentPage(id){
 const s=await ok(db.from("sessions").select("*").eq("id",id).single());sessionNow=s;PR={s,words:{},shown:0,total:-1,ended:false};
 stopTimers();S.after=()=>{refreshResults();every(2500,refreshResults);every(250,prTick);if(channel)db.removeChannel(channel);try{channel=db.channel("r-"+id).on("postgres_changes",{event:"INSERT",schema:"public",table:"responses",filter:`session_id=eq.${id}`},refreshResults).subscribe()}catch{}};
 const kind=({poll:"LIVE POLL",word:"WORD CLOUD",quiz:"QUESTION",open:"OPEN RESPONSE"})[s.activity_type];
 return `<div class="pres"><div class="pres-head"><div><div class="eyebrow">${kind}</div><h1>${esc(s.title)}</h1><p class="pres-q">${esc(s.prompt)}</p></div>
 <div class="joinbox"><span>Join at <b>${esc(location.host)}</b> → Join live</span><div class="code">${s.code.split("").map((c,i)=>`<i style="--i:${i}">${c}</i>`).join("")}</div></div></div>
 <div class="pres-bar"><div class="ptimer ${s.ends_at?"":"hidden"}"><b id="prSec">–</b><div class="tbar"><i id="prBar"></i></div></div><span class="pcount"><span class="livedot" aria-hidden="true"></span><b id="total">0</b> responses</span>${s.activity_type==="poll"?`<button class="chip ${s.show_results?"c-Completed":"c-Locked"}" data-act="showres" data-id="${s.id}" data-on="${s.show_results?1:0}" title="Show the live percentages on participants' phones">Phones: results ${s.show_results?"on":"off"}</button>`:""}
  <span class="chip ${s.is_open?"c-Completed":"c-Locked"}" id="prState">${s.is_open?"Open":"Closed"}</span>
  <div class="actions" style="margin:0"><select id="sessTimer" aria-label="Timer"><option value="">No timer</option>${TIMES.map(t=>`<option value="${t}" ${s.timer_seconds===t?"selected":""}>${fmtSec(t)}</option>`).join("")}</select><button class="soft" data-act="sessrestart" data-id="${s.id}">${s.is_open?"Restart timer":"Reopen"}</button>${s.is_open?`<button class="soft" data-act="pause" data-id="${s.id}" data-open="0">Pause</button><button class="outline danger" data-act="sessend" data-id="${s.id}">End</button>`:""}<button class="soft" data-act="csv" data-id="${s.id}">CSV</button><button class="outline" data-act="presentback">Back</button></div></div>
 <div class="card pres-stage"><div id="results" class="res-${s.activity_type}"><div class="waiting"><span></span><span></span><span></span><p>Waiting for responses…</p></div></div></div></div>`}
function prTick(){if(!PR||!PR.s.ends_at)return;const left=Math.max(0,(new Date(PR.s.ends_at).getTime()-Date.now())/1000),tot=PR.s.timer_seconds||60;const b=$("prBar"),t=$("prSec");if(!b)return;
 b.style.width=Math.min(100,100*left/tot)+"%";b.parentElement.classList.toggle("warn",left<=5);t.textContent=left>0?Math.ceil(left)+"s":"Time's up";
 if(left<=0&&PR.s.is_open&&!PR.ended){PR.ended=true;db.from("sessions").update({is_open:false}).eq("id",PR.s.id).then(()=>{PR.s.is_open=false;const st=$("prState");if(st){st.textContent="Closed";st.className="chip c-Locked"}})}}
const WCOL=["#5a4fcf","#0f9d90","#d9822b","#cf4f7a","#3d7be0","#7b5bd6","#139a6b"];
async function refreshResults(){
 const s=sessionNow;const box=$("results");if(!s||!box||!PR)return;
 const rows=(await db.from("responses").select("participant_name,answer,created_at").eq("session_id",s.id).order("created_at")).data||[];
 const tot=$("total");if(tot&&rows.length!==PR.total){tot.textContent=rows.length;tot.classList.remove("bump");void tot.offsetWidth;tot.classList.add("bump");PR.total=rows.length}
 if(!rows.length)return;box.querySelector(".waiting")?.remove();
 if(s.activity_type==="poll"||s.activity_type==="quiz"){
  const c={};rows.forEach(r=>c[r.answer]=(c[r.answer]||0)+1);const max=Math.max(...s.options.map(o=>c[o]||0));
  if(!box.querySelector(".pollbars"))box.innerHTML=`<div class="pollbars">${s.options.map((o,i)=>`<div class="pb" style="--i:${i}" data-o="${esc(o)}"><div class="pb-top"><b>${esc(o)}${s.correct_answer===o?" ✓":""}</b><span class="pb-n">0</span></div><div class="pb-track"><i class="c${i%4}"><em class="pb-pct">0%</em></i></div></div>`).join("")}</div>`;
  [...box.querySelectorAll(".pb")].forEach((el,i)=>{const o=s.options[i],n=c[o]||0,p=Math.round(100*n/rows.length);el.querySelector("i").style.width=Math.max(p,n?3:0)+"%";countTo(el,n,p);el.classList.toggle("lead",n===max&&n>0)})}
 else if(s.activity_type==="word"){
  const w={};rows.forEach(r=>r.answer.toLowerCase().split(/[\s,.;!?]+/).filter(x=>x.length>1).forEach(x=>w[x]=(w[x]||0)+1));
  let cl=box.querySelector(".cloud2");if(!cl){box.innerHTML='<div class="cloud2"></div>';cl=box.querySelector(".cloud2")}
  const max=Math.max(...Object.values(w));
  Object.entries(w).sort((a,b)=>b[1]-a[1]).slice(0,80).forEach(([k,n],i)=>{let el=PR.words[k];
   if(!el){el=document.createElement("b");el.textContent=k;el.style.color=WCOL[Object.keys(PR.words).length%WCOL.length];el.style.setProperty("--r",((k.length*37)%11-5)+"deg");el.className="wpop";PR.words[k]=el;cl.appendChild(el)}
   const size=16+Math.round(44*Math.sqrt(n/max));if(el.dataset.n!==String(n)){el.style.fontSize=size+"px";el.dataset.n=n;if(n>1){el.classList.remove("wgrow");void el.offsetWidth;el.classList.add("wgrow")}}el.title=`${n} ${n>1?"people":"person"}`})}
 else{let ls=box.querySelector(".resp");if(!ls){box.innerHTML='<div class="resp"></div>';ls=box.querySelector(".resp");PR.shown=0}
  rows.slice(PR.shown).forEach(r=>{const d=document.createElement("div");d.className="rcard";d.innerHTML=`<p>${esc(r.answer)}</p><small>${esc(r.participant_name||"Anonymous")}</small>`;ls.prepend(d)});PR.shown=rows.length}}

/* ---------- optional guest-details form: subject, year, gender, native place, rural/urban, consent ---------- */
let DEMO=null; /* {go} */
function demoForm(name,go){DEMO={go};const box=$("participant");if(!box)return;
 box.innerHTML=`<div class="pcard-in"><div class="eyebrow">A FEW DETAILS</div><p class="muted small">The presenter has asked for a few details before you can join${name?", "+esc(name.split(" ")[0]):""}. This is for the research record only.</p>
 <form data-form="demo" class="stack">
  <label>Subject / stream<input name="subject" required placeholder="e.g. Tamil, English"></label>
  <label>Study level<select name="study_level" required><option value="">Select</option><option value="UG">UG</option><option value="PG">PG</option></select></label>
  <label>Year<select name="year" required><option value="">Select</option><option value="1">I Year</option><option value="2">II Year</option><option value="3">III Year</option></select></label>
  <label>Gender<select name="gender" required><option value="">Select</option><option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option></select></label>
  <label>Native place<input name="native" required></label>
  <label>Rural / Urban<select name="locality" required><option value="">Select</option><option value="Rural">Rural</option><option value="Urban">Urban</option></select></label>
  <label class="check"><input type="checkbox" name="consent" required> I agree to take part and to share these details for this activity.</label>
  <button class="primary">Continue</button>
 </form></div>`;
 setTimeout(()=>box.scrollIntoView({behavior:"smooth",block:"start"}),60)}
Object.assign(FORM,{demo(f,d){const det={subject:String(d.get("subject")||"").trim(),study_level:d.get("study_level")||null,year:+d.get("year")||null,gender:String(d.get("gender")||"").trim(),native:String(d.get("native")||"").trim(),locality:d.get("locality")||null,consent:d.get("consent")==="on"};
 if(!det.subject||!det.study_level||!det.year||!det.gender||!det.native||!det.locality||!det.consent)return toast("Please fill in every field and tick the consent box.");
 DEMO?.go(det)}});
/* ---------- a simple 1-10 confidence tap before the answer is actually sent ---------- */
function confPicker(onPick){const box=$("participant");if(!box)return;
 box.innerHTML=`<div class="pcard-in"><div class="eyebrow">ONE MORE THING</div><div class="question">How confident are you in your answer?</div>
 <div class="conf10">${Array.from({length:10},(_,i)=>`<button type="button" class="confbtn" data-act="confpick" data-v="${i+1}">${i+1}</button>`).join("")}</div>
 <p class="muted small">1 = not at all confident · 10 = very confident</p></div>`;
 CONFPICK=onPick;setTimeout(()=>box.scrollIntoView({behavior:"smooth",block:"start"}),60)}
let CONFPICK=null;
ACT.confpick=el=>{const v=+el.dataset.v;const cb=CONFPICK;CONFPICK=null;cb?.(v)};
/* ---------- participants (no login needed) ---------- */
let PART=null;
function remember(n){try{sessionStorage.setItem("llc_name",n)}catch{}}
ACT.lookup=async(el)=>{if(ACT.lookup.busy)return;ACT.lookup.busy=true;const b=el?.tagName==="BUTTON"?el:null;if(b){b.disabled=true;b.dataset.t=b.textContent;b.textContent="Joining…"}
 try{await lookup0()}finally{ACT.lookup.busy=false;if(b&&b.isConnected){b.disabled=false;b.textContent=b.dataset.t||"Join"}}};
async function lookup0(){
 const code=($("joinCode")?.value||"").trim();if(!/^\d{6}$/.test(code))return toast("Type the six-digit code.");
 const name=($("displayName")?.value||"").trim();if(name)remember(name);
 if(await joinLiveQuiz(code))return;
 const r=await db.rpc("get_public_session",{join_code:code});if(r.error||!r.data?.length)return toast("No live activity found with that code. Check the code with your teacher.");
 const x=r.data[0];if(!x.session_open)return toast("This activity is closed.");
 if(!user&&name.length<2){$("displayName")?.focus();return toast("Type your name, then press Join.")}
 const begin=det=>{PART={code,x,name:user?(name||profile?.full_name||""):name,skew:new Date(x.server_now).getTime()-Date.now(),sent:0,det};sessionNow={code,activity_type:x.activity_type};partRender()};
 if(x.collect_profile)return demoForm(name,begin);
 begin(null)}
function partRender(){const P=PART,x=P.x,box=$("participant");if(!box)return;const opt=["poll","quiz"].includes(x.activity_type);
 box.innerHTML=`<div class="pcard-in"><div class="row"><div class="eyebrow">${esc(x.session_title)}</div>${x.ends_at?`<span class="ptimer small"><b id="paSec"></b></span>`:""}</div>${x.ends_at?'<div class="tbar"><i id="paBar"></i></div>':""}
 <div class="question">${esc(x.session_prompt)}</div>
 <div id="answers">${opt?x.activity_options.map((o,i)=>`<button type="button" class="answer" style="--i:${i}" data-act="pickans" data-a="${esc(o)}">${esc(o)}</button>`).join(""):`<textarea id="free" maxlength="${x.activity_type==="word"?"60":"600"}" placeholder="${x.activity_type==="word"?"Type a word or two":"Type your answer"}"></textarea>`}</div>
 <button class="primary sendbtn" data-act="send">Send</button><p class="muted small">Answering as <b>${esc(P.name||"Guest")}</b></p></div>`;
 setTimeout(()=>box.scrollIntoView({behavior:"smooth",block:"start"}),60);
 stopTimers();if(x.ends_at){const tot=Math.max(5,(new Date(x.ends_at).getTime()-(Date.now()+P.skew))/1000);every(250,()=>{const l=Math.max(0,(new Date(x.ends_at).getTime()-(Date.now()+P.skew))/1000),b=$("paBar"),t=$("paSec");if(!b){stopTimers();return}b.style.width=Math.min(100,100*l/tot)+"%";b.parentElement.classList.toggle("warn",l<=5);t.textContent=l>0?Math.ceil(l)+" s left":"Time's up";if(l<=0){document.querySelectorAll("#participant .answer,#participant .sendbtn,#free").forEach(e=>e.disabled=true)}})}}
ACT.pickans=el=>{document.querySelectorAll(".answer").forEach(b=>b.classList.remove("selected"));el.classList.add("selected");$("answers").dataset.a=el.dataset.a};
async function sendAnswer(ans,conf){const P=PART;
 const args={join_code:P.code,answer_text:ans,display_name:P.name||null};
 if(P.det)Object.assign(args,{p_subject:P.det.subject,p_study_level:P.det.study_level,p_year:P.det.year,p_locality:P.det.locality,p_gender:P.det.gender,p_native:P.det.native,p_consent:P.det.consent});
 if(conf!=null)args.p_confidence=conf;
 const r=await db.rpc("submit_session_response",args);if(r.error)return toast(r.error.message);P.sent++;
 const again=P.x.activity_type!=="poll"&&P.x.activity_type!=="quiz";stopTimers();
 if(P.x.activity_type==="poll"){const live=await pollLive(P,ans);if(live)return}
 $("participant").innerHTML=`<div class="sent"><svg viewBox="0 0 52 52" class="tick" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg><h3>Sent! Thank you${P.name?", "+esc(P.name.split(" ")[0]):""}.</h3><p class="muted">Your answer is on the presenter's screen.</p>${again?'<button class="soft" data-act="sendmore">Send another answer</button>':""}<button class="outline" data-act="joinother">Join another code</button></div>`}
ACT.send=async()=>{const P=PART;if(!P)return;const a=$("answers"),ans=a?.dataset.a||$("free")?.value.trim();if(!ans)return toast("Choose or type an answer.");
 if(P.x.ask_confidence)return confPicker(v=>sendAnswer(ans,v));
 await sendAnswer(ans,null)};
ACT.sendmore=()=>partRender();
ACT.joinother=()=>{PART=null;stopTimers();const p=$("participant");if(p)p.innerHTML="";const c=$("joinCode");if(c){c.value="";c.focus()}};
/* fill the name the participant used before */
const _joinPage0=joinPage;joinPage=function(inApp){let h=_joinPage0(inApp);let n="";try{n=sessionStorage.getItem("llc_name")||""}catch{};if(n&&!profile)h=h.replace('id="displayName" value=""',`id="displayName" value="${esc(n)}"`);
 const sv=lgSaved();if(sv)h=`<div class="card lg-resume"><div><div class="eyebrow">YOUR QUIZ IS STILL ON</div><h3>${esc(sv.title||"Live quiz")}</h3><p class="muted small">Code <b>${esc(sv.code||"")}</b>${sv.name?` · playing as <b>${esc(sv.name)}</b>`:""}</p></div><button type="button" class="primary big-btn" data-act="lgresume">Resume quiz →</button></div>`+h;
 return h};

/* ---------- live quiz host: timer control + motion ---------- */
const _hostPage0=hostPage;hostPage=async function(){let h=await _hostPage0();const g=LG?.game;
 if(g&&(g.phase==="lobby"||g.phase==="reveal"||(g.phase==="question"&&g.self_paced)))h=h.replace('<div class="actions">',`<label class="lgtimer">Time per question <select data-chg="lgtimer">${TIMES.map(t=>`<option value="${t}" ${g.seconds===t?"selected":""}>${fmtSec(t)}</option>`).join("")}</select></label><div class="actions">`);
 return h};

/* ---------- tab wiring ---------- */
TAB.live=async()=>{if(role()==="student"){if(R().view==="play")return playPage();return (await liveCard())+joinPage(true)}return liveTabStaff()};
const _nav2=ACT.nav;ACT.nav=async(el,e)=>{S.present=null;PR=null;return _nav2(el,e)};

/* ---------- v10: live percentages ---------- */
/* numbers count up smoothly to the new value */
function countTo(el,n,p){const lab=el.querySelector(".pb-n"),pc=el.querySelector(".pb-pct");const from=+(el.dataset.p||0);el.dataset.p=p;
 const fin=()=>{lab.textContent=`${n} · ${p}%`;if(pc)pc.textContent=p+"%"};
 if(from===p||matchMedia("(prefers-reduced-motion: reduce)").matches)return fin();
 const t0=performance.now(),dur=700;const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3),v=Math.round(from+(p-from)*e);lab.textContent=`${n} · ${v}%`;if(pc)pc.textContent=v+"%";if(k<1)requestAnimationFrame(step);else fin()};requestAnimationFrame(step)}
ACT.showres=async el=>{const on=el.dataset.on!=="1";await ok(db.from("sessions").update({show_results:on}).eq("id",el.dataset.id));sessionNow.show_results=on;PR.s.show_results=on;
 el.dataset.on=on?1:0;el.textContent=`Phones: results ${on?"on":"off"}`;el.className=`chip ${on?"c-Completed":"c-Locked"}`;toast(on?"Participants now see the live percentages after voting.":"Participants no longer see the results.")};
/* participant view after voting: the same bars, updating every 2 seconds */
async function pollLive(P,mine){const r=await db.rpc("get_poll_results",{join_code:P.code});if(r.error||!r.data)return false;
 const box=$("participant");const opts=r.data.options||P.x.activity_options;
 box.innerHTML=`<div class="sent pollsent"><svg viewBox="0 0 52 52" class="tick small" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg><h3>Vote sent${P.name?", "+esc(P.name.split(" ")[0]):""}!</h3>
 <div class="row livehead"><span class="livedot" aria-hidden="true"></span><b>Live results</b><span class="muted small" id="plTotal"></span></div>
 <div class="pollbars mini">${opts.map((o,i)=>`<div class="pb ${o===mine?"mine":""}" style="--i:${i}"><div class="pb-top"><b>${esc(o)}${o===mine?' <span class="yours">your vote</span>':""}</b><span class="pb-n">0 · 0%</span></div><div class="pb-track"><i class="c${i%4}"><em class="pb-pct">0%</em></i></div></div>`).join("")}</div>
 <p class="muted small" id="plState"></p><button class="outline" data-act="joinother">Join another code</button></div>`;
 const paint=d=>{if(!d){stopTimers();const st=$("plState");if(st)st.textContent="The presenter has hidden the results.";return}
  const tot=d.total||0,c=d.counts||{},max=Math.max(0,...opts.map(o=>c[o]||0));const t=$("plTotal");if(!t){stopTimers();return}t.textContent=`· ${tot} vote${tot===1?"":"s"}`;
  [...box.querySelectorAll(".pb")].forEach((el,i)=>{const n=c[opts[i]]||0,p=tot?Math.round(100*n/tot):0;el.querySelector("i").style.width=Math.max(p,n?3:0)+"%";countTo(el,n,p);el.classList.toggle("lead",n===max&&n>0)});
  const st=$("plState");if(st)st.textContent=d.open?"Updating live as people vote.":"Voting has closed. These are the final results."};
 paint(r.data);stopTimers();every(2000,async()=>{const q=await db.rpc("get_poll_results",{join_code:P.code});if(!q.error)paint(q.data)});return true}

/* ---------- v10: poll choices from a paste or a file (any number) ---------- */
function pollChoices(text,isCsv){
 const rows=isCsv?csvRows(String(text).replace(/\r/g,""),","):String(text).replace(/\r/g,"").split("\n").map(l=>l.split("\t"));
 let prompt="";const opts=[],seen=new Set();
 const clean=x=>String(x||"").replace(/^\s*(?:[-•*·▪●◦]\s*|\(?[A-Za-z]\)\s*|[A-Za-z][.)]\s+|\(?\d{1,3}[.)]\s+)/,"").replace(/\s+/g," ").trim();
 rows.forEach((cells,ri)=>cells.forEach((raw,ci)=>{let v=String(raw||"").trim();if(!v)return;
  const qm=v.match(/^(?:q(?:uestion)?|prompt|poll)\s*[:.-]\s*(.+)$/i);
  if(qm){prompt=qm[1].trim();return}
  if(!prompt&&!opts.length&&ci===0&&/\?\s*$/.test(v)){prompt=v.replace(/^\s*\d{1,3}[.)]\s*/,"");return}
  if(/^(choices?|options?|opinions?|answers?)\s*:?$/i.test(v))return;
  v=clean(v).slice(0,200);const k=v.toLowerCase();if(!v||seen.has(k))return;seen.add(k);opts.push(v)}));
 return {prompt,opts}}
ACT.polltemplate=()=>download("live_poll_template.csv","Question: Which skill do you find hardest?\nListening\nSpeaking\nReading\nWriting\nGrammar\nVocabulary\n");
function pollCount(el){const n=pollChoices(el.value).opts.length,c=$("pollCount");if(c)c.innerHTML=`<b>${n} choice${n===1?"":"s"} ready.</b> Repeated lines are counted once.`};
CHG.pollfile=async el=>{const file=el.files[0];try{const t=await readQuizFile(file);const r=pollChoices(t,/\.csv$/i.test(file.name));const f=el.closest("form");
  if(!r.opts.length)throw new Error("No choices were found in that file. Put one choice per line, or download the template.");
  f.options.value=r.opts.join("\n");if(r.prompt)f.prompt.value=r.prompt;if(!f.title.value)f.title.value=file.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ");
  pollCount(f.options);toast(`${r.opts.length} choice(s) loaded${r.prompt?" and the question":""}. Check them, then press Create and start.`)}catch(e){toast(e.message)}el.value=""};
document.addEventListener("input",e=>{const el=e.target.closest("[data-inp=pollcount]");if(el)pollCount(el)});

/* =====================================================================
   v10 MODULE: sky mood (time of day + live weather), movable / hideable
   Ask Coach button
   ===================================================================== */
const MOOD={key:"llc_mood",home:{lat:10.7905,lon:78.7047,label:"Tiruchirappalli"},w:null,t:null,
 get(){try{return JSON.parse(localStorage.getItem(this.key)||"{}")}catch{return{}}},
 set(o){const v={...this.get(),...o};try{localStorage.setItem(this.key,JSON.stringify(v))}catch{}return v}};
const WX_NAME={clear:"Clear",cloud:"Cloudy",fog:"Misty",rain:"Rain",storm:"Thunderstorm"};
const TOD_NAME={dawn:"Sunrise",day:"Day",dusk:"Sunset",night:"Night"};
function wxKind(code){if(code==null)return "clear";if(code>=95)return "storm";if((code>=51&&code<=67)||(code>=80&&code<=82)||(code>=71&&code<=77)||code===85||code===86)return "rain";if(code===45||code===48)return "fog";if(code>=2)return "cloud";return "clear"}
function todOf(w){const now=Date.now()/1000;
 if(w&&w.sunrise&&w.sunset){const r=w.sunrise,s=w.sunset;if(now>=r-2400&&now<r+3600)return "dawn";if(now>=r+3600&&now<s-3600)return "day";if(now>=s-3600&&now<s+2400)return "dusk";return "night"}
 const h=new Date().getHours()+new Date().getMinutes()/60;return h>=5.3&&h<7?"dawn":h>=7&&h<17.3?"day":h>=17.3&&h<19?"dusk":"night"}
async function wxFetch(force){const st=MOOD.get(),loc=st.loc||MOOD.home;
 try{const c=JSON.parse(localStorage.getItem("llc_wx")||"null");if(!force&&c&&c.lat===loc.lat&&c.lon===loc.lon&&Date.now()-c.at<15*60e3)return MOOD.w=c}catch{}
 try{const u=`https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current=weather_code,is_day&daily=sunrise,sunset&forecast_days=1&timeformat=unixtime&timezone=auto`;
  const j=await (await fetch(u)).json();const w={lat:loc.lat,lon:loc.lon,at:Date.now(),code:j.current?.weather_code,sunrise:j.daily?.sunrise?.[0],sunset:j.daily?.sunset?.[0]};
  try{localStorage.setItem("llc_wx",JSON.stringify(w))}catch{}return MOOD.w=w}catch{return MOOD.w=MOOD.w||null}}
/* a preview link such as ?mood=night-storm shows any mood */
function moodPreview(){const m=(new URLSearchParams(location.search).get("mood")||"").toLowerCase().split("-");return TOD_NAME[m[0]]?{tod:m[0],wx:WX_NAME[m[1]]?m[1]:"clear"}:null}
function moodApply(){const st=MOOD.get(),on=st.on!==false,b=document.body;
 [...b.classList].filter(c=>/^(m-|w-)/.test(c)).forEach(c=>b.classList.remove(c));b.classList.toggle("mood-on",on);
 const pv=moodPreview(),tod=pv?pv.tod:todOf(MOOD.w),wx=pv?pv.wx:wxKind(MOOD.w?.code);
 if(on){b.classList.add("m-"+tod,"w-"+wx)}MOOD.now={tod,wx};moodSky();moodBtnPaint()}
function moodSky(){const a=document.querySelector(".ambient-bg");if(!a||a.querySelector(".sky"))return;
 a.insertAdjacentHTML("afterbegin",`<div class="sky"></div><div class="sky-tint"></div><div class="stars"></div><div class="orb"></div><div class="cloudband c1"></div><div class="cloudband c2"></div><div class="fogband"></div><div class="rainwrap"><div class="rain r1"></div><div class="rain r2"></div></div><div class="flash"></div>`)}
const MOOD_IC={dawn:"🌅",day:"☀️",dusk:"🌇",night:"🌙",cloud:"⛅",fog:"🌫️",rain:"🌧️",storm:"⛈️"};
function moodIcon(){const n=MOOD.now||{tod:todOf(null),wx:"clear"};if(MOOD.get().on===false)return "◐";return n.wx!=="clear"?(n.wx==="cloud"&&n.tod==="night"?"☁️":MOOD_IC[n.wx]):MOOD_IC[n.tod]}
function moodBtnPaint(){const b=$("moodBtn");if(!b)return;b.textContent=moodIcon();const n=MOOD.now||{};b.setAttribute("aria-label",`Sky mood: ${MOOD.get().on===false?"off":`${TOD_NAME[n.tod]||""}, ${WX_NAME[n.wx]||""}`}. Open settings`);if(MOOD.open)moodPanel()}
function moodMount(){if($("moodBtn"))return;const acc=document.querySelector("header .account");if(!acc)return;
 const w=document.createElement("div");w.className="moodwrap";w.innerHTML=`<button id="moodBtn" type="button" class="moodbtn" aria-haspopup="true" aria-expanded="false"></button><div id="moodPanel" class="moodpanel" role="dialog" aria-label="Look and feel" hidden></div>`;
 acc.insertBefore(w,acc.firstChild);
 $("moodBtn").onclick=e=>{e.stopPropagation();MOOD.open=!MOOD.open;$("moodBtn").setAttribute("aria-expanded",MOOD.open);$("moodPanel").hidden=!MOOD.open;if(MOOD.open)moodPanel()};
 document.addEventListener("click",e=>{if(MOOD.open&&!e.target.closest(".moodwrap")){MOOD.open=false;$("moodPanel").hidden=true;$("moodBtn").setAttribute("aria-expanded","false")}});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&MOOD.open){MOOD.open=false;$("moodPanel").hidden=true}});
 $("moodPanel").addEventListener("click",moodAct);moodBtnPaint()}
function moodPanel(){const p=$("moodPanel");if(!p)return;const st=MOOD.get(),on=st.on!==false,n=MOOD.now||{},loc=st.loc||MOOD.home,cb=CB.get();
 p.innerHTML=`<b class="mp-title">Look and feel</b>
 <div class="mp-row"><div><b>Sky mood</b><span>The colours follow the time of day and the live weather.</span></div><button type="button" class="mswitch ${on?"on":""}" data-m="toggle" role="switch" aria-checked="${on}" aria-label="Sky mood"><i></i></button></div>
 ${on?`<div class="mp-now">${moodIcon()} <b>${TOD_NAME[n.tod]||""}</b> · ${WX_NAME[n.wx]||"Clear"} <span>in ${esc(loc.label)}</span></div>
 <button type="button" class="linklike" data-m="loc">${st.loc?"Update my location":"Use my location for the weather"}</button>${st.loc?' · <button type="button" class="linklike" data-m="home">Use Tiruchirappalli</button>':""}`:`<p class="muted small" style="margin:6px 0 0">Sky mood is off. The site uses its plain colours.</p>`}
 <div class="mp-row"><div><b>Ask Coach button</b><span>${cb.hidden?"Hidden.":"Drag it anywhere on the screen."}</span></div><button type="button" class="mswitch ${cb.hidden?"":"on"}" data-m="coach" role="switch" aria-checked="${!cb.hidden}" aria-label="Show the Ask Coach button"><i></i></button></div>
 ${!cb.hidden&&(cb.side||cb.y!=null)?'<button type="button" class="linklike" data-m="coachreset">Put it back in the corner</button>':""}
 <p class="mp-src">Weather from Open-Meteo, updated every 15 minutes.</p>`}
async function moodAct(e){const b=e.target.closest("[data-m]");if(!b)return;e.stopPropagation();const k=b.dataset.m;
 if(k==="toggle"){MOOD.set({on:MOOD.get().on===false});moodApply();toast(MOOD.get().on===false?"Sky mood off.":"Sky mood on.")}
 if(k==="loc"){if(!navigator.geolocation)return toast("This browser cannot share a location.");toast("Allow location to get your local weather…");
  navigator.geolocation.getCurrentPosition(async p=>{MOOD.set({loc:{lat:+p.coords.latitude.toFixed(2),lon:+p.coords.longitude.toFixed(2),label:"your area"}});await wxFetch(true);moodApply();toast("Weather now follows your area.")},()=>toast("Location was not shared. Using Tiruchirappalli."),{timeout:10000,maximumAge:3600e3})}
 if(k==="home"){MOOD.set({loc:null});await wxFetch(true);moodApply()}
 if(k==="coach"){const h=!CB.get().hidden;CB.set({hidden:h});cbApply();if(h)toast(`Ask Coach hidden. Bring it back from the ${moodIcon()} button at the top.`)}
 if(k==="coachreset"){CB.set({side:null,y:null});cbApply()}
 moodPanel()}
async function moodStart(){moodSky();moodApply();moodMount();await wxFetch();moodApply();
 setInterval(moodApply,60e3);setInterval(async()=>{if(!document.hidden){await wxFetch();moodApply()}},15*60e3);
 document.addEventListener("visibilitychange",async()=>{if(!document.hidden){await wxFetch();moodApply()}})}

/* ---------- Ask Coach: drag it anywhere, snap to the nearest side, or hide it ---------- */
const CB={key:"llc_coach",get(){try{return JSON.parse(localStorage.getItem(this.key)||"{}")}catch{return{}}},set(o){const v={...this.get(),...o};try{localStorage.setItem(this.key,JSON.stringify(v))}catch{}return v}};
function cbApply(){const w=$("chatbotWidget");if(!w)return;const c=CB.get();w.classList.toggle("cb-hidden",!!c.hidden);
 if(c.hidden){const p=$("chatbotPanel");if(p?.classList.contains("is-open"))$("chatbotClose")?.click()}
 if(c.side&&c.y!=null){const h=w.querySelector(".chatbot-toggle-wrap")?.offsetHeight||52,m=innerWidth<=600?12:22,top=Math.min(innerHeight-h-m,Math.max(70,c.y*innerHeight));
  w.style.top=top+"px";w.style.bottom="auto";w.style.left=c.side==="l"?m+"px":"auto";w.style.right=c.side==="r"?m+"px":"auto";w.classList.toggle("at-left",c.side==="l");w.classList.toggle("at-top",top<innerHeight/2)}
 else{w.style.top=w.style.left=w.style.right=w.style.bottom="";w.classList.remove("at-left","at-top")}}
function cbStart(){const w=$("chatbotWidget"),wrap=w?.querySelector(".chatbot-toggle-wrap"),btn=$("chatbotToggle");if(!w||!wrap||!btn||wrap.dataset.drag)return;wrap.dataset.drag=1;
 const x=document.createElement("button");x.type="button";x.className="cb-hide";x.setAttribute("aria-label","Hide the Ask Coach button");x.textContent="×";wrap.appendChild(x);
 x.addEventListener("click",e=>{e.stopPropagation();CB.set({hidden:true});cbApply();toast(`Ask Coach hidden. Bring it back from the ${moodIcon()} button at the top.`)});
 let d=null,moved=false;
 btn.addEventListener("pointerdown",e=>{if(e.button!==0)return;const r=w.getBoundingClientRect();d={x:e.clientX,y:e.clientY,l:r.left,t:r.top,id:e.pointerId};moved=false});
 addEventListener("pointermove",e=>{if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!moved&&Math.hypot(dx,dy)<8)return;if(!moved){moved=true;try{btn.setPointerCapture(d.id)}catch{}w.classList.add("cb-drag");if($("chatbotPanel").classList.contains("is-open"))$("chatbotClose").click()}
  const r=w.getBoundingClientRect();w.style.left=Math.min(innerWidth-r.width-4,Math.max(4,d.l+dx))+"px";w.style.top=Math.min(innerHeight-r.height-4,Math.max(4,d.t+dy))+"px";w.style.right=w.style.bottom="auto"});
 const end=e=>{if(!d)return;if(moved){const r=w.getBoundingClientRect();CB.set({side:r.left+r.width/2<innerWidth/2?"l":"r",y:r.top/innerHeight});w.classList.remove("cb-drag");w._dragEnd=Date.now();cbApply();setTimeout(()=>{moved=false},400)}d=null};
 addEventListener("pointerup",end);addEventListener("pointercancel",end);
 btn.addEventListener("click",e=>{if(moved||Date.now()-(w._dragEnd||0)<350){e.stopImmediatePropagation();e.preventDefault();moved=false}},true);
 /* on phones the open chat fills the screen, so the round button steps aside */
 new MutationObserver(()=>w.classList.toggle("cb-open",$("chatbotPanel").classList.contains("is-open"))).observe($("chatbotPanel"),{attributes:true,attributeFilter:["class"]});
 addEventListener("resize",cbApply);cbApply()}
(function(){const go=()=>{try{cbStart()}catch(e){console.warn(e)}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",go):go()})();
/* phones: when signed in, "Sign out" lives in the menu so the site name fits */
(function(){const go=()=>{const h=document.querySelector("header"),a=$("authBtn"),n=$("nav");if(!h||!a||!n)return;
 const mq=matchMedia("(max-width:600px)");const sync=()=>{const inn=/out/i.test(a.textContent);h.classList.toggle("signed-in",inn);let s=n.querySelector(".nav-signout");
  if(inn&&!mq.matches){s?.remove();return}
  if(inn&&!s){s=document.createElement("button");s.type="button";s.className="nav-signout";s.textContent="Sign out";s.onclick=()=>a.click();n.appendChild(s)}else if(!inn&&s)s.remove()};
 new MutationObserver(sync).observe(a,{childList:true,characterData:true,subtree:true});new MutationObserver(()=>{if(!n.querySelector(".nav-signout"))sync()}).observe(n,{childList:true});mq.addEventListener?.("change",sync);sync()};
 document.readyState==="loading"?document.addEventListener("DOMContentLoaded",go):go()})();

/* =====================================================================
   v19 MODULE: Tamil students' portal (general English, never research)
   and "move on automatically" for own-pace live quizzes
   ===================================================================== */
const v19missing=e=>/PGRST20[25]|schema cache|Could not find the (function|table)|relation .* does not exist|column .* does not exist/i.test(`${e?.message} ${e?.code}`);
const v19msg=e=>v19missing(e)?"This needs the database update: run database/schema_v19.sql in Supabase (SQL Editor).":(e?.message||String(e));
const lgAutoMsg=v19msg;
TABS.tamil=[["thome","Home"],["tflip","Flipbooks"],["tvideo","Videos"],["tassess","Assessments"],["tquiz","Quizzes"],["tlive","Live quiz"],["profile","Account"]];
[TABS.researcher,TABS.teacher].forEach(t=>{if(!t.some(x=>x[0]==="tamil")){const i=t.findIndex(x=>x[0]==="library");t.splice(i<0?t.length:i+1,0,["tamil","Tamil portal"])}});

/* ---------- Tamil student: data ---------- */
const TM={st:null,csv:{}};
async function tmLoad(){const r=await db.rpc("tamil_state");if(r.error)throw new Error(v19msg(r.error));TM.st=r.data;return r.data}
const tmDone=a=>(a.attempts||[]).filter(t=>t.status==="done");
const tmBest=a=>{const d=tmDone(a);return d.length?Math.max(...d.map(t=>+t.pct||0)):null};
const tmHead=(eye,h,p)=>`<div class="head"><div class="eyebrow">${eye}</div><h1>${h}</h1>${p?`<p>${p}</p>`:""}</div>`;
const tmOf=sec=>(TM.st?.media||[]).filter(m=>m.section===sec);
async function tmUrl(m){if(m.storage_path){const s=await db.storage.from("materials").createSignedUrl(m.storage_path,6*3600);return s.data?.signedUrl||null}return m.url||null}
const driveId=u=>{const m=String(u||"").match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/);return m?m[1]:null};
const tmIsPdf=(m,u)=>(m.storage_path?/\.pdf$/i.test(m.storage_path):/\.pdf(\?|#|$)/i.test(u||""));

/* ---------- Tamil student: home ---------- */
async function tamilHome(){
 const st=await tmLoad(),A=st.activities,M=st.media;
 const cnt={tflip:M.filter(m=>m.section==="flipbook").length,tvideo:M.filter(m=>m.section==="video").length,tassess:A.filter(a=>a.purpose==="tamil_assessment").length,tquiz:A.filter(a=>a.purpose==="tamil_quiz").length};
 const pend=A.filter(a=>a.purpose==="tamil_assessment"&&!tmDone(a).length).length;
 const tile=(k,ic,t,d)=>`<button type="button" class="tm-tile" data-act="tgo" data-k="${k}"><i aria-hidden="true">${ic}</i><b>${t}</b><span>${d}</span><em>${cnt[k]} ${cnt[k]===1?"item":"items"}</em></button>`;
 const sv=lgSaved();
 return `${sv?`<div class="card lg-resume"><div><div class="eyebrow">YOUR QUIZ IS STILL ON</div><h3>${esc(sv.title||"Live quiz")}</h3><p class="muted small">Code <b>${esc(sv.code||"")}</b></p></div><button type="button" class="primary big-btn" data-act="lgresume">Resume quiz →</button></div>`:""}
 ${tmHead("TAMIL STUDENTS · GENERAL ENGLISH",`Vanakkam, ${esc((profile?.full_name||"").split(" ")[0]||"friend")}!`,"Read, watch, practise and test your English. Everything here is for your own learning.")}
 ${pend?`<div class="notice">You have <b>${pend}</b> assessment${pend>1?"s":""} still to do.</div>`:""}
 <div class="tm-tiles">${tile("tflip","📖","Flipbooks","Turn the pages and read")}${tile("tvideo","▶","Videos","Watch short lessons")}${tile("tassess","✓","Assessments","One attempt · see your score")}${tile("tquiz","✎","Quizzes","Practise as often as you like")}</div>
 <div class="card tm-livecard"><div><div class="eyebrow">LIVE QUIZ</div><h3>Quiz in class?</h3><p class="muted small">Type the code your professor shows on the screen.</p></div><button class="primary" data-act="tgo" data-k="tlive">Join live quiz</button></div>`}

/* ---------- flipbooks: a PDF turns page by page; other links open in a frame ---------- */
async function tamilFlip(){
 const r=R(),st=await tmLoad();
 if(r.view==="book"){const m=st.media.find(x=>x.id===r.id);return m?flipPage(m):'<div class="card">This flipbook is no longer available.</div>'}
 const list=tmOf("flipbook");
 return tmHead("FLIPBOOKS","Flipbooks","Open a book and turn the pages. Swipe, or use the arrows.")+`<div class="tm-grid">${list.map(m=>`<button type="button" class="card tm-item" data-act="topen" data-v="book" data-id="${m.id}"><span class="tm-cover" aria-hidden="true">📖</span><b>${esc(m.title)}</b>${m.intro?`<span class="muted small">${esc(m.intro)}</span>`:""}</button>`).join("")||'<div class="empty">No flipbooks yet. Your professor will add them here.</div>'}</div>`}
const FB={doc:null,id:null,page:1,n:0,busy:false};
async function flipPage(m){
 const u=await tmUrl(m);const head=tmHead("FLIPBOOK",esc(m.title),m.intro?esc(m.intro):"");
 if(!u)return head+'<div class="card">This flipbook could not be opened.</div>';
 const openBtn=`<a class="soft linkbtn" href="${esc(u)}" target="_blank" rel="noopener">Open in a new tab ↗</a>`;
 if(tmIsPdf(m,u)){S.after=()=>fbStart(m.id,u);
  return head+`<div class="fbook" id="fbook"><div class="fb-stage" id="fbStage"><canvas id="fbCanvas" aria-label="Book page"></canvas><div class="fb-load" id="fbLoad">Opening the book…</div></div>
  <div class="actions fb-nav"><button type="button" class="outline" data-act="fbgo" data-d="-1" id="fbPrev" disabled>← Previous</button><span class="badge" id="fbNum">…</span><button type="button" class="primary" data-act="fbgo" data-d="1" id="fbNext" disabled>Next →</button></div></div><div class="actions">${openBtn}</div>`}
 const d=driveId(u),src=d?`https://drive.google.com/file/d/${d}/preview`:u;
 if(!/^https:\/\//i.test(src))return head+'<div class="card">This link cannot be shown here.</div>';
 return head+`<div class="fb-embed"><iframe src="${esc(src)}" title="${esc(m.title)}" allow="fullscreen" allowfullscreen loading="lazy"></iframe></div><div class="actions">${openBtn}</div>`}
let PDFJS=null;
function loadPdfJs(){if(PDFJS)return PDFJS;const base="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/";
 PDFJS=new Promise((res,rej)=>{if(window.pdfjsLib){window.pdfjsLib.GlobalWorkerOptions.workerSrc=base+"pdf.worker.min.js";return res(window.pdfjsLib)}
  const s=document.createElement("script");s.src=base+"pdf.min.js";s.onload=()=>{try{window.pdfjsLib.GlobalWorkerOptions.workerSrc=base+"pdf.worker.min.js";res(window.pdfjsLib)}catch(e){rej(e)}};
  s.onerror=()=>{PDFJS=null;rej(new Error("The book viewer could not load."))};document.head.appendChild(s)});return PDFJS}
async function fbStart(id,u){
 try{const lib=await loadPdfJs();if(FB.id!==id||!FB.doc){FB.doc=null;FB.doc=await lib.getDocument({url:u}).promise;FB.id=id;FB.n=FB.doc.numPages;FB.page=Math.min(Math.max(1,+(lsGet("llc_fb_"+id)||1)),FB.n)}
  await fbRender(0)}
 catch(e){console.error(e);const l=$("fbLoad");if(l)l.innerHTML=`This book could not be shown here. <a href="${esc(u)}" target="_blank" rel="noopener">Open it in a new tab ↗</a>`}}
async function fbRender(dir){const c=$("fbCanvas");if(!c||!FB.doc||FB.busy)return;FB.busy=true;
 try{const pg=await FB.doc.getPage(FB.page),stage=$("fbStage"),w=Math.round(Math.max(260,Math.min(stage?.clientWidth||600,860))*(FB.zoom||1)),v1=pg.getViewport({scale:1}),dpr=Math.min(window.devicePixelRatio||1,2),v=pg.getViewport({scale:w/v1.width*dpr});
  const tmp=document.createElement("canvas");tmp.width=Math.floor(v.width);tmp.height=Math.floor(v.height);await pg.render({canvasContext:tmp.getContext("2d"),viewport:v}).promise;
  if(!$("fbCanvas"))return;c.width=tmp.width;c.height=tmp.height;c.style.width=w+"px";c.style.height=Math.round(tmp.height/dpr)+"px";c.getContext("2d").drawImage(tmp,0,0);
  if(dir){c.classList.remove("turn-l","turn-r");void c.offsetWidth;c.classList.add(dir>0?"turn-l":"turn-r")}
  $("fbLoad")?.remove();$("fbNum").textContent=`Page ${FB.page} of ${FB.n}`;$("fbPrev").disabled=FB.page<=1;$("fbNext").disabled=FB.page>=FB.n;lsSet("llc_fb_"+FB.id,FB.page)}
 catch(e){console.error(e)}finally{FB.busy=false}}
function fbTurn(d){if(!FB.doc||FB.busy||!$("fbCanvas"))return;const p=FB.page+d;if(p<1||p>FB.n)return;FB.page=p;fbRender(d)}
(function(){let x0=null,y0=null;
 document.addEventListener("touchstart",e=>{if(!e.target.closest("#fbStage"))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 document.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>45&&Math.abs(dx)>1.4*Math.abs(dy))fbTurn(dx<0?1:-1)},{passive:true});
 document.addEventListener("keydown",e=>{if(!$("fbook")||/input|textarea|select/i.test(e.target.tagName))return;if(e.key==="ArrowRight")fbTurn(1);if(e.key==="ArrowLeft")fbTurn(-1)})})();

/* ---------- videos ---------- */
async function tmPlayer(m){const u=await tmUrl(m);if(!u)return '<p class="muted">This video could not be opened.</p>';const y=ytId(u);
 if(y)return `<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/${y}?rel=0" title="${esc(m.title)}" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
 const d=driveId(u);if(d)return `<div class="player"><iframe src="https://drive.google.com/file/d/${d}/preview" title="${esc(m.title)}" allow="autoplay; fullscreen" allowfullscreen></iframe></div>`;
 if(m.storage_path||/\.(mp4|webm|m4v|mov)(\?|$)/i.test(u))return `<video controls playsinline preload="metadata" src="${esc(u)}" class="tm-video"></video>`;
 return `<a class="soft linkbtn" href="${esc(u)}" target="_blank" rel="noopener">Open the video ↗</a>`}
async function tamilVideo(){
 const r=R(),st=await tmLoad();
 if(r.view==="watch"){const m=st.media.find(x=>x.id===r.id);if(!m)return '<div class="card">This video is no longer available.</div>';return tmHead("VIDEO",esc(m.title),m.intro?esc(m.intro):"")+`<div class="card">${await tmPlayer(m)}</div>`}
 const list=tmOf("video");
 return tmHead("VIDEOS","Videos","Short lessons to watch at your own pace.")+`<div class="tm-grid">${list.map(m=>{const y=m.url?ytId(m.url):null;
  return `<button type="button" class="card tm-item" data-act="topen" data-v="watch" data-id="${m.id}">${y?`<img class="tm-thumb" src="https://i.ytimg.com/vi/${y}/hqdefault.jpg" alt="" loading="lazy">`:'<span class="tm-cover" aria-hidden="true">▶</span>'}<b>${esc(m.title)}</b>${m.intro?`<span class="muted small">${esc(m.intro)}</span>`:""}</button>`}).join("")||'<div class="empty">No videos yet. Your professor will add them here.</div>'}</div>`}

/* ---------- assessments (one attempt) and quizzes (practice) ---------- */
async function tamilActs(purpose){
 const r=R();if(r.view==="run")return RUN.page();
 const st=await tmLoad(),isA=purpose==="tamil_assessment",list=st.activities.filter(a=>a.purpose===purpose);
 const row=a=>{const d=tmDone(a),last=d.slice(-1)[0],open=(a.attempts||[]).some(t=>t.status==="open");
  const right=isA&&d.length?`<span class="chip c-Completed">Completed · ${last.score}/${last.total}</span>`
   :`${d.length?`<span class="chip c-Completed">Best ${Math.round(tmBest(a))}%</span>`:""}<button class="${d.length&&!open?"soft":"primary"}" data-act="tstart" data-id="${a.id}">${open?"Continue":d.length?"Try again":"Start"}</button>`;
  return `<div class="card activity tm-row"><div class="badge">${a.kind==="reading"?"Reading":esc(a.skill||"Quiz")}</div><div class="info"><b>${esc(a.title)}</b><div class="muted small">${a.n} questions${a.intro?" · "+esc(a.intro):""}</div></div>${right}</div>`};
 return tmHead(isA?"ASSESSMENTS":"QUIZZES",isA?"Assessments":"Quizzes",isA?"Each assessment can be taken once. Answer every question, then submit to see your score.":"Practise as often as you like. After each question you see the right answer and an explanation.")
  +`<div class="stack">${list.map(row).join("")||`<div class="empty">No ${isA?"assessments":"quizzes"} yet.</div>`}</div>`}

/* ---------- live quiz: the roll number goes in as the name ---------- */
async function tamilLive(){if(R().view==="play")return playPage();
 const roll=(TM.st||await tmLoad().catch(()=>null))?.student?.roll_no||"";let h=joinPage(true);
 if(roll)h=h.replace(/id="displayName" value="[^"]*"/,`id="displayName" value="${esc(roll)}"`);return h}

Object.assign(TAB,{thome:tamilHome,tflip:tamilFlip,tvideo:tamilVideo,tassess:()=>tamilActs("tamil_assessment"),tquiz:()=>tamilActs("tamil_quiz"),tlive:tamilLive,tamil:tamilAdmin});
Object.assign(ACT,{
 tgo(el){RUN.st=null;S.r=null;go("app",el.dataset.k)},
 topen(el){setR({...R(),view:el.dataset.v,id:el.dataset.id})},
 fbgo(el){fbTurn(+el.dataset.d)},
 async tstart(el){const st=TM.st||await tmLoad();const a=st.activities.find(x=>x.id===el.dataset.id);if(!a)return;
  if(a.purpose==="tamil_assessment"&&!(a.attempts||[]).some(t=>t.status==="open")&&!confirm("You can take this assessment only once. Start now?"))return;
  await RUN.open(a,"",null);if(RUN.st)RUN.st.confDone=true},
 tmode(el){S.tm=el.dataset.v;render();setTimeout(()=>$("tamilBox")?.scrollIntoView({behavior:"smooth",block:"start"}),60)}});
const _profileTab19=profileTab0;profileTab0=async function(){if(role()!=="tamil")return _profileTab19();
 const t=(TM.st||await tmLoad().catch(()=>({})))?.student||{};
 return `<div class="head"><h1>My account</h1></div><div class="card"><div class="form-grid"><div><b>Name</b><br>${esc(profile?.full_name||"")}</div><div><b>Roll number</b><br>${esc(t.roll_no||"-")}</div><div><b>Department</b><br>${esc(t.department||"-")}</div><div><b>Year</b><br>${t.year?["","I","II","III","IV","V"][t.year]+" Year":"-"}</div><div><b>Email</b><br>${esc(profile?.email||user.email)}</div><div><b>Mobile number</b><br>${profile?.mobile?esc(tmMobShow(profile.mobile)):'<span class="muted">Not added yet</span>'}</div></div></div>
 <form data-form="tmmobile" class="card stack" id="tmMobForm"><h3 style="margin:0">${profile?.mobile?"Change your mobile number":"Add your mobile number"}</h3><p class="muted small">Your teacher uses it only to contact you about this course.</p><div class="form-grid"><label>Mobile number<input name="mobile" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" required value="${esc(profile?.mobile?tmMobShow(profile.mobile):"")}" placeholder="e.g. 98765 43210"></label></div><button class="primary" style="justify-self:start">Save</button></form>`};

/* ---------- Join live page: Tamil students log in or register just below the live quiz box ---------- */
function tamilAuthCard(){const reg=S.tm==="register",f=(n,l,t="text",x="")=>`<label>${l}<input name="${n}" type="${t}" ${x}></label>`;
 const login=`<form data-form="tlogin" class="stack"><label>Email<input name="email" type="email" required autocomplete="username"></label><label>Password<input name="password" type="password" required autocomplete="current-password"></label><button class="primary">Log in</button><p class="small"><a href="#" data-act="nav" data-k="forgot">Forgot password?</a></p><p class="muted small" style="margin:0">Researcher or professor? Log in here with your usual account to see the portal as students do. No registration needed.</p></form>`;
 const register=`<form data-form="tregister" class="stack"><div class="form-grid">${f("full_name","Full name","text",'required data-pwsrc="1" autocomplete="name"')}${f("roll_no","Roll number","text",'required maxlength="20" autocapitalize="characters" placeholder="e.g. 25UTA104"')}
  ${f("department","Department / course","text",'required value="B.A. Tamil"')}<label>Year<select name="year" required><option value="">Select</option><option value="1">I Year</option><option value="2">II Year</option><option value="3">III Year</option></select></label>
  ${f("email","Email address","email",'required autocomplete="email"')}${f("mobile","Mobile number","tel",'required inputmode="tel" autocomplete="tel" maxlength="16" placeholder="e.g. 98765 43210"')}${f("birth_year","Year of birth","number",'required min="1980" max="2012" data-pwsrc="1" placeholder="e.g. 2006"')}</div>
  <div class="pwbox"><div><div class="eyebrow">YOUR PASSWORD</div><output id="pwOut" class="pwout">Type your full name and year of birth</output><p class="muted small">Your password is your <b>last name</b> followed by your <b>year of birth</b>, for example <b>Aaron2006</b>. Write it down.</p></div><input type="hidden" name="password" id="pwVal"></div>
  <button class="primary">Create my account</button></form>`;
 return `<div class="card stack tm-auth" id="tamilBox"><div class="row"><div><div class="eyebrow">TAMIL STUDENTS</div><h3 style="margin:4px 0">Tamil students' English corner</h3></div><span class="tm-mark" aria-hidden="true">அ→A</span></div>
 <p class="muted small">Flipbooks, videos, assessments and quizzes in general English for Tamil department students. This is separate from the research.</p>
 <div class="seg"><button type="button" data-act="tmode" data-v="login" class="${reg?"":"on"}">Log in</button><button type="button" data-act="tmode" data-v="register" class="${reg?"on":""}">Register</button></div>${reg?register:login}</div>`}
const _joinPage19=joinPage;joinPage=function(inApp){const h=_joinPage19(inApp);return !inApp&&!user?h+tamilAuthCard():h};
const tmOut=async msg=>{await db.auth.signOut();user=null;profile=null;sp=null;buildNav();toast(msg)};
Object.assign(FORM,{
 async tlogin(f,d){const r=await db.auth.signInWithPassword({email:String(d.get("email")).trim(),password:d.get("password")});if(r.error)return toast(r.error.message);await loadUser();
  if(TV_ROLES.includes(realRole())){tvSet(true);RUN.st=null;S.r=null;go("app","thome");return setTimeout(()=>toast(`Signed in as ${ROLE_NAME[realRole()]}: you are seeing the Tamil portal as students see it.`),400)}
  if(role()!=="tamil")return tmOut(role()==="student"?"This is a research student account. Please use the Student portal.":"This account is not a Tamil student account. Please use your own portal.");
  go("app","thome")},
 async tregister(f,d){const meta={portal:"tamil"};["full_name","roll_no","department","year"].forEach(k=>meta[k]=String(d.get(k)||"").trim());meta.roll_no=meta.roll_no.toUpperCase();
  const mob=tmMobile(d.get("mobile"));if(!mob)return toast("Enter your 10-digit mobile number, e.g. 98765 43210.");meta.mobile=mob;
  const by=+d.get("birth_year"),pw=genPassword(meta.full_name,by);if(!(by>=1980&&by<=2012))return toast("Enter your year of birth, e.g. 2006.");if(!pw)return toast("Type your full name in English letters.");
  const chk=await db.rpc("tamil_state");if(chk.error&&v19missing(chk.error))return toast("Registration is not open yet. Please try again later.");
  const r=await db.auth.signUp({email:String(d.get("email")).trim(),password:pw,options:{data:meta}});
  if(r.error)return toast(/rate limit/i.test(r.error.message)?"Too many sign-ups from this network. Wait five minutes, or use mobile data.":/registered/i.test(r.error.message)?"This email already has an account. Choose Log in.":r.error.message);
  if(!r.data.session){S.tm="login";render();return toast("Account created. Open the email we sent to confirm it, then log in.")}
  await loadUser();if(role()!=="tamil")return tmOut("This email already belongs to another account. Use a different email, or log in to your own portal.");
  go("app","thome");setTimeout(()=>toast(`Welcome! Your password is ${pw}. Please write it down.`),450)}});

/* ---------- researcher and professors: Tamil portal ---------- */
async function tmRoster(){const [ps,ts]=await Promise.all([ok(db.from("profiles").select("id,full_name,email,mobile,created_at").eq("role","tamil")),ok(db.from("tamil_students").select("*"))]);
 const T={};ts.forEach(t=>T[t.user_id]=t);return ps.map(p=>({...p,t:T[p.id]||{}})).sort((a,b)=>lgKey(a.t.roll_no||a.full_name).localeCompare(lgKey(b.t.roll_no||b.full_name),undefined,{numeric:true}))}
async function tmActs(){const acts=await ok(db.from("activities").select("id,title,purpose,kind,status,questions,created_at,sort,unit,level").in("purpose",["tamil_assessment","tamil_quiz"]).order("sort").order("created_at"));
 const ids=acts.map(a=>a.id);const atts=ids.length?await fetchAll("activity_attempts","student_id,activity_id,attempt_no,score,total,pct,status,finished_at",q=>q.in("activity_id",ids).eq("status","done")):[];return {acts,atts}}
const tmYr=y=>y?["","I","II","III","IV","V"][y]||y:"";
async function tamilAdmin(){
 const r=R(),sec=r.ts||"students";
 if(r.view==="mview"){const m=await ok(db.from("tamil_media").select("*").eq("id",r.id).maybeSingle());if(!m)return '<div class="card">Not found.</div>';
  const body=m.section==="video"?tmHead("PREVIEW · VIDEO",esc(m.title),m.intro?esc(m.intro):"")+`<div class="card">${await tmPlayer(m)}</div>`:await flipPage(m);return `<div class="notice">Preview: this is what Tamil students see.</div>`+body}
 const seg=`<div class="seg" style="margin-bottom:16px">${[["students","Students"],["media","Flipbooks & videos"],["tests","Assessments & quizzes"],["results","Results"]].map(x=>`<button type="button" data-act="tsec" data-v="${x[0]}" class="${sec===x[0]?"on":""}">${x[1]}</button>`).join("")}</div>`;
 let body;try{body=sec==="media"?await tmMediaAdmin():sec==="tests"?await tmTestsAdmin():sec==="results"?await tmResults():await tmStudents()}catch(e){body=`<div class="notice">${esc(v19msg(e))}</div>`}
 return tmHead("TAMIL STUDENTS' PORTAL","Tamil portal","General English for Tamil students: their own login, flipbooks, videos, assessments and quizzes. Nothing here is part of the research.")+seg+body}
async function tmStudents(){
 const [st,{acts,atts}]=await Promise.all([tmRoster(),tmActs()]);const can=role()==="researcher";
 const rows=st.map((s,i)=>{const mine=atts.filter(t=>t.student_id===s.id),done=new Set(mine.map(t=>t.activity_id)).size,avg=mine.length?mine.reduce((a,t)=>a+(+t.pct||0),0)/mine.length:null;
  return {s,i,done,avg,cells:[i+1,s.full_name,s.t.roll_no,s.t.department,tmYr(s.t.year),s.email,s.mobile||"",fmtDT(s.created_at),done,avg==null?"":avg.toFixed(1)]}});
 TM.csv.students={name:"tamil_students.csv",head:["S.No","Name","Roll no","Department","Year","Email","Mobile","Registered","Activities done","Average %"],rows:rows.map(x=>x.cells)};
 return `<div class="card stack"><div class="row"><b>${st.length} Tamil student${st.length===1?"":"s"} registered</b>${st.length?'<button type="button" class="soft" data-act="tcsv" data-k="students">Download CSV</button>':""}</div>
 <p class="muted small">Students register themselves on the <b>Join live</b> page, in the <b>Tamil students</b> box below the live quiz. Their accounts cannot open the research. ${acts.length} assessment${acts.length===1?"":"s"} and quiz${acts.length===1?"":"zes"} so far.</p>
 ${st.length?`<div class="tm-scroll"><table><thead><tr><th>S.No</th><th>Name</th><th>Roll no</th><th>Department</th><th>Year</th><th>Email</th><th>Mobile</th><th>Registered</th><th>Done</th><th>Average</th>${can?"<th></th>":""}</tr></thead><tbody>${rows.map(x=>`<tr><td>${x.i+1}</td><td>${esc(x.s.full_name)}</td><td>${esc(x.s.t.roll_no||"")}</td><td>${esc(x.s.t.department||"")}</td><td>${tmYr(x.s.t.year)}</td><td>${esc(x.s.email||"")}</td><td>${x.s.mobile?`<a href="tel:+91${esc(x.s.mobile)}">${esc(tmMobShow(x.s.mobile))}</a>`:'<span class="muted">-</span>'}</td><td>${fmtDT(x.s.created_at)}</td><td>${x.done}</td><td>${x.avg==null?"-":Math.round(x.avg)+"%"}</td>${can?`<td><button type="button" class="linklike" data-act="tmrm" data-id="${x.s.id}" data-n="${esc(x.s.full_name||"")}">Remove</button></td>`:""}</tr>`).join("")}</tbody></table></div>`:'<div class="empty">No Tamil students have registered yet.</div>'}</div>`}
async function tmMediaAdmin(){
 const list=await ok(db.from("tamil_media").select("*").order("section").order("sort").order("created_at"));
 const form=`<form data-form="tmedia" class="card stack"><h3>Add a flipbook or a video</h3><div class="form-grid"><label>Type<select name="section"><option value="flipbook">Flipbook</option><option value="video">Video</option></select></label><label>Title<input name="title" required maxlength="120"></label><label>Order in the list<input name="sort" type="number" value="0"></label><label>Unit (optional)<input name="unit" placeholder="e.g. Unit I: Professional Communication"></label></div>
 <label>Short description (optional)<input name="intro" maxlength="200"></label>
 <label>Link<input name="url" type="url" placeholder="YouTube, Google Drive, a PDF link, or a FlipHTML5 / Heyzine / Canva link"></label>
 <label>Or upload a file: PDF for a flipbook, MP4 for a video (up to 50 MB)<input name="file" type="file" accept="application/pdf,.pdf,video/mp4,video/webm"></label>
 <p class="muted small">An uploaded PDF opens as a page-turning book that works on phones. For Google Drive links, set sharing to <b>Anyone with the link</b>.</p>
 <button class="primary">Add and publish</button></form>`;
 const row=m=>`<div class="card activity tm-row"><div class="badge">${m.section==="video"?"Video":"Flipbook"}</div><div class="info"><b>${esc(m.title)}</b><div class="muted small">${m.storage_path?"Uploaded file":esc(m.url||"")}${m.intro?" · "+esc(m.intro):""}</div></div><span class="chip ${m.status==="published"?"c-Completed":""}">${m.status==="published"?"Published":"Hidden"}</span><button type="button" class="soft" data-act="tmview" data-id="${m.id}">Preview</button><button type="button" class="outline" data-act="tmtoggle" data-id="${m.id}" data-s="${m.status==="published"?"draft":"published"}">${m.status==="published"?"Hide":"Publish"}</button><button type="button" class="outline danger" data-act="tmdel" data-id="${m.id}">Remove</button></div>`;
 return form+`<h3 class="libh">Added so far (${list.length})</h3><div class="stack">${list.map(row).join("")||'<div class="empty">Nothing added yet.</div>'}</div>`}
async function tmTestsAdmin(){
 const {acts,atts}=await tmActs();
 const row=a=>{const n=new Set(atts.filter(t=>t.activity_id===a.id).map(t=>t.student_id)).size;
  return `<div class="card activity tm-row"><div class="badge">${a.purpose==="tamil_assessment"?"Assessment":"Quiz"}</div><div class="info"><b>${esc(a.title)}</b><div class="muted small">${(a.questions||[]).length} questions · ${n} student${n===1?"":"s"} done</div></div><span class="chip ${a.status==="published"?"c-Completed":""}">${a.status==="published"?"Published":"Draft"}</span><button type="button" class="soft" data-act="libedit2" data-id="${a.id}">Open</button></div>`};
 return `<div class="card stack"><p class="muted">Build these in <b>My library → Tamil students</b>, with the same question types and import as the research activities. <b>Assessment</b>: one attempt, answers checked at the end. <b>Quiz</b>: as many attempts as they like, with the answer and explanation after each question.</p>
 <div class="createbar">${[["quiz","✎","Quiz or assessment","Multiple choice, true/false, assertion-reason, matching"],["reading","☰","Reading passage","A passage with questions beside it"]].map(c=>`<button type="button" class="createtile" data-act="tnew" data-k="${c[0]}"><i>${c[1]}</i><b>${c[2]}</b><span>${c[3]}</span></button>`).join("")}</div>
 <div class="actions" style="margin-top:0"><button type="button" class="outline" data-act="tlib">Open My library → Tamil students</button></div></div>
 <div class="stack" style="margin-top:14px">${acts.map(row).join("")||'<div class="empty">No Tamil assessments or quizzes yet.</div>'}</div>`}
async function tmResults(){
 const [st,{acts,atts}]=await Promise.all([tmRoster(),tmActs()]);const P={},A={};st.forEach(s=>P[s.id]=s);acts.forEach(a=>A[a.id]=a);
 const list=atts.filter(t=>P[t.student_id]&&A[t.activity_id]).sort((a,b)=>(b.finished_at||"").localeCompare(a.finished_at||""));
 const cells=list.map((t,i)=>{const s=P[t.student_id],a=A[t.activity_id];return [i+1,s.full_name,s.t.roll_no,a.title,a.purpose==="tamil_assessment"?"Assessment":"Quiz",t.attempt_no,t.score,t.total,t.pct,t.finished_at?fmtDT(t.finished_at):""]});
 TM.csv.results={name:"tamil_results.csv",head:["S.No","Name","Roll no","Activity","Type","Attempt","Score","Out of","Percent","Finished"],rows:cells};
 return `<div class="card stack"><div class="row"><b>${list.length} finished attempt${list.length===1?"":"s"}</b>${list.length?'<button type="button" class="soft" data-act="tcsv" data-k="results">Download CSV</button>':""}</div>
 ${list.length?`<div class="tm-scroll"><table><thead><tr>${["S.No","Name","Roll no","Activity","Type","Try","Score","%","Finished"].map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${cells.map(c=>`<tr><td>${c[0]}</td><td>${esc(c[1])}</td><td>${esc(c[2]||"")}</td><td>${esc(c[3])}</td><td>${c[4]}</td><td>${c[5]}</td><td>${c[6]}/${c[7]}</td><td>${Math.round(+c[8]||0)}%</td><td>${c[9]}</td></tr>`).join("")}</tbody></table></div>`:'<div class="empty">No results yet.</div>'}</div>`}
Object.assign(ACT,{
 tsec(el){setR({ts:el.dataset.v})},
 tmview(el){setR({...R(),view:"mview",id:el.dataset.id})},
 async tmtoggle(el){const r=await db.from("tamil_media").update({status:el.dataset.s}).eq("id",el.dataset.id);if(r.error)return toast(v19msg(r.error));toast(el.dataset.s==="published"?"Published.":"Hidden from students.");render()},
 async tmdel(el){if(!confirm("Remove this for everyone?"))return;const m=await ok(db.from("tamil_media").select("storage_path").eq("id",el.dataset.id).maybeSingle());
  const r=await db.from("tamil_media").delete().eq("id",el.dataset.id);if(r.error)return toast(v19msg(r.error));if(m?.storage_path)await db.storage.from("materials").remove([m.storage_path]);toast("Removed.");render()},
 async tmrm(el){if(!confirm(`Remove ${el.dataset.n||"this student"} and all their saved work? This cannot be undone.`))return;try{await rpc("tamil_remove",{p_user:el.dataset.id})}catch{return}toast("Removed.");render()},
 tcsv(el){const c=TM.csv[el.dataset.k];if(c)download(c.name,"﻿"+[csvLine(c.head),...c.rows.map(csvLine)].join("\n"))},
 tnew(el){newED(el.dataset.k,"tamil");S.tab="library";S.r={view:"edit",id:null};render();window.scrollTo(0,0)},
 tlib(){S.tab="library";S.r={lcat:"tamil",f:"all"};render();window.scrollTo(0,0)}});
Object.assign(FORM,{
 async tmedia(f,d){const file=d.get("file"),url=String(d.get("url")||"").trim(),has=file&&file.size;let storage_path=null;
  if(!has&&!url)return toast("Paste a link or choose a file.");if(!has&&!/^https:\/\//i.test(url))return toast("The link must start with https://");
  if(has){if(file.size>50*1048576)return toast("File is larger than 50 MB.");storage_path=`${user.id}/tamil_${Date.now()}_${file.name.replace(/[^\w.-]/g,"_")}`;const u=await db.storage.from("materials").upload(storage_path,file);if(u.error)return toast(u.error.message)}
  const r=await db.from("tamil_media").insert({section:d.get("section"),title:String(d.get("title")).trim(),intro:String(d.get("intro")||"").trim()||null,url:has?null:url,storage_path,sort:+d.get("sort")||0,status:"published",unit:String(d.get("unit")||"").trim()||null});
  if(r.error){if(storage_path)await db.storage.from("materials").remove([storage_path]);return toast(v19msg(r.error))}
  toast("Added. Tamil students can see it now.");render()}});

/* ---------- live quiz: "move on automatically" (own pace) ---------- */
const lgAuto=g=>!!(g&&g.self_paced&&g.auto_next&&LG&&!LG.host);
function lgAutoCheck(){if(!LG||LG.host)return;const g=LG.game;if(!lgAuto(g)||g.phase!=="question"||g.paused_at)return;
 const e=lgEff();if(!e||!e.q_started_at||!LG.myq||LG.myq.q_index>=g.n)return;
 const answered=e.current?.type==="match"?LG.matchSent:LG.picked!=null;if(!answered)return;
 if(g.ask_confidence&&!LG.confSent&&LG.picked!==-1)return;
 if(LG.autoNext===e.q_index)return;LG.autoNext=e.q_index;const me=LG,qi=e.q_index;
 setTimeout(async()=>{for(let w=0;(me.sending||me.want)&&w<40;w++)await new Promise(r=>setTimeout(r,150));
  if(LG!==me||me.myq?.q_index!==qi)return;try{await lgNext()}catch(err){console.warn(err)}
  setTimeout(()=>{if(LG===me&&me.myq?.q_index===qi){me.autoFail=qi;render()}},4000)},900)}
const _lgTick19=lgTick;lgTick=function(){_lgTick19();try{lgAutoCheck()}catch(e){console.warn(e)}};
const _hostPage19=hostPage;hostPage=async function(){let h=await _hostPage19();const g=LG?.game;
 if(g&&(g.phase==="lobby"||(g.self_paced&&g.phase==="question")))h=h.replace('<div class="actions">',`<label class="check lg-auto"><input type="checkbox" data-chg="lgauto" ${g.auto_next?"checked":""}> <span><b>Move on automatically</b>${g.self_paced?"":" (works in Own pace)"} — as soon as a student answers, their next question opens. No Next button.</span></label><div class="actions">`);
 return h};
CHG.lgauto=async el=>{const on=el.checked,r=await db.rpc("live_set_auto",{p_game:LG.id,p_on:on});if(r.error){el.checked=!on;return toast(lgAutoMsg(r.error))}
 await lgPull();toast(on?"Students now move on by themselves after answering.":"Students press Next to move on.")};

/* ---------- v19b: Tamil portal look: warm band of tabs, greeting card, subject chips, recent cards ---------- */
const TI={home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 all:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3"/><path d="M3 12h18"/>',
 book:'<path d="M3 5h6a3 3 0 013 3v12a2 2 0 00-2-2H3z"/><path d="M21 5h-6a3 3 0 00-3 3v12a2 2 0 012-2h7z"/>',
 video:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M10 9.5v5l4.5-2.5z"/>',
 check:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h11"/>',
 quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9.3a2.9 2.9 0 115 2c-.9.6-2.2 1.2-2.2 2.7"/><path d="M12 17.3v.2"/>',
 live:'<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 000 7M15.5 8.5a5 5 0 010 7M5.6 5.6a9 9 0 000 12.8M18.4 5.6a9 9 0 010 12.8"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
 doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'};
const ti=(k,s=20)=>`<svg class="ti" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TI[k]||TI.doc}</svg>`;
const TMNAV=[["thome","Home","home"],["tall","All","all"],["tflip","Flipbooks","book"],["tvideo","Videos","video"],["tassess","Assessments","check"],["tquiz","Quizzes","quiz"],["tlive","Live quiz","live"],["profile","Account","user"]];
TABS.tamil=TMNAV.map(x=>[x[0],x[1]]);
const tmBand=()=>`<div class="tmx-band" role="navigation" aria-label="Tamil students' portal">${TMNAV.map(([k,l,i])=>`<button type="button" class="${S.tab===k?"on":""}" data-act="tgo" data-k="${k}"${S.tab===k?' aria-current="page"':""}>${ti(i)}<span>${l}</span></button>`).join("")}</div>`;
const tmShell=h=>tmSideWrap(h);
const tmPl=w=>w==="Quiz"?"Quizzes":w+"s";
const TT={flipbook:["Flipbook","book","tflip","c1"],video:["Video","video","tvideo","c2"],assessment:["Assessment","check","tassess","c3"],quiz:["Quiz","quiz","tquiz","c4"]};
function tmItems(st){
 const M=(st.media||[]).map(m=>({id:m.id,type:m.section==="video"?"video":"flipbook",title:m.title,intro:m.intro,skill:null,created_at:m.created_at,url:m.url}));
 const A=(st.activities||[]).map(a=>({id:a.id,type:a.purpose==="tamil_assessment"?"assessment":"quiz",title:a.title,intro:a.intro,skill:a.skill,created_at:a.created_at,n:a.n,a}));
 return [...M,...A]}
function tmCard(it,me){
 const [lab,ic,tab,c]=TT[it.type],y=it.type==="video"&&it.url?ytId(it.url):null;
 const cover=y?`<img src="https://i.ytimg.com/vi/${y}/mqdefault.jpg" alt="" loading="lazy">`:`<span class="tmx-cover ${c}">${ti(ic,30)}<b>${esc(it.title)}</b></span>`;
 let status="",tag="button",attrs=`type="button" data-id="${it.id}" data-t="${tab}"`;
 if(it.a){const d=tmDone(it.a),open=(it.a.attempts||[]).some(t=>t.status==="open");
  if(it.type==="assessment"&&d.length){const l=d.slice(-1)[0];status=`<span class="tmx-done">Completed · ${l.score}/${l.total}</span>`;tag="div";attrs=`aria-label="${esc(it.title)}: completed"`}
  else{status=open?`<span class="tmx-open">In progress</span>`:d.length?`<span class="tmx-done">Best ${Math.round(tmBest(it.a))}%</span>`:it.type==="assessment"?`<span class="tmx-open">To do</span>`:"";attrs+=` data-act="tstart2"`}}
 else attrs+=` data-act="topen2" data-v="${it.type==="video"?"watch":"book"}"`;
 const extra=it.a?`<span>${it.n} questions</span>`:it.intro?`<span>${esc(it.intro)}</span>`:"";
 return `<${tag} ${attrs} class="tmx-card"><span class="tmx-thumb">${cover}</span><span class="tmx-body"><span class="tmx-tag">${ti(ic,15)}${lab}</span><b class="tmx-title">${esc(it.title)}</b></span><span class="tmx-meta"><span>Department: ${esc(me.department||"B.A. Tamil")}</span><span>Medium: English</span>${it.skill?`<span>Skill: ${esc(it.skill)}</span>`:""}${extra}${status}</span></${tag}>`}
const tmSearch=(q,t)=>`<form data-form="tsearch" class="tmx-search" role="search"><span class="tmx-radios"><label><input type="radio" name="t" value="all" ${t!=="video"?"checked":""}> All</label><label><input type="radio" name="t" value="video" ${t==="video"?"checked":""}> Video</label></span><span class="box">${ti("search",18)}<input type="search" name="q" value="${esc(q||"")}" placeholder="Type your search query" aria-label="Search"><button class="go">Search</button></span></form>`;
async function tamilHome2(){
 const st=await tmLoad(),me=st.student||{},items=tmItems(st),A=st.activities;
 const cnt=k=>items.filter(i=>i.type===k).length;
 const pend=A.filter(a=>a.purpose==="tamil_assessment"&&!tmDone(a).length).length,sv=lgSaved();
 const chip=(k,l,ic,c,n)=>`<button type="button" class="tmx-chip ${c}" data-act="tgo" data-k="${k}"><i>${ti(ic,26)}</i><span>${l}</span>${n!=null?`<em>${n}</em>`:""}</button>`;
 const skills=[...new Set(items.map(i=>i.skill).filter(Boolean))];
 const recent=[...items].sort((a,b)=>String(b.created_at||"").localeCompare(String(a.created_at||""))).slice(0,6);
 return `${sv?`<div class="card lg-resume"><div><div class="eyebrow">YOUR QUIZ IS STILL ON</div><h3>${esc(sv.title||"Live quiz")}</h3></div><button type="button" class="primary big-btn" data-act="lgresume">Resume quiz →</button></div>`:""}
 <section class="tmx-hello"><div><h2>Hi ${esc(profile?.full_name||"there")}</h2><p class="tmx-pref">Your details ${ti("info",14)}</p><p class="tmx-det"><span>Roll no: <b>${esc(me.roll_no||"-")}</b></span><span>Department: <b>${esc(me.department||"-")}</b></span><span>Year: <b>${me.year?tmYr(me.year):"-"}</b></span></p></div><button type="button" class="tmx-pill" data-act="tgo" data-k="profile">My profile</button></section>
 ${pend?`<p class="tmx-note">${ti("check",18)} You have <b>${pend}</b> assessment${pend>1?"s":""} still to do.</p>`:""}
 ${tmSearch("","all")}
 <section class="tmx-sec"><div class="tmx-h"><h3>Browse by type</h3><button type="button" class="tmx-more" data-act="tgo" data-k="tall">View all</button></div>
  <div class="tmx-chips">${chip("tflip","Flipbooks","book","c1",cnt("flipbook"))}${chip("tvideo","Videos","video","c2",cnt("video"))}${chip("tassess","Assessments","check","c3",cnt("assessment"))}${chip("tquiz","Quizzes","quiz","c4",cnt("quiz"))}${chip("tlive","Live quiz","live","c5",null)}</div></section>
 ${skills.length?`<section class="tmx-sec"><div class="tmx-h"><h3>Browse by skill</h3></div><div class="tmx-chips">${skills.map((s,i)=>`<button type="button" class="tmx-chip ${["c5","c3","c6","c1","c2","c4"][i%6]}" data-act="tskill" data-v="${esc(s)}"><i>${ti("doc",26)}</i><span>${esc(s)}</span></button>`).join("")}</div></section>`:""}
 <section class="tmx-sec"><div class="tmx-h"><h3>${ti("book",22)} Recently added <span class="tmx-count">${items.length}</span></h3><button type="button" class="tmx-more" data-act="tgo" data-k="tall">View all</button></div>
  <div class="tmx-cards">${recent.map(i=>tmCard(i,me)).join("")||'<div class="empty">Nothing added yet. Your professor will add flipbooks, videos and quizzes here.</div>'}</div></section>`}
async function tmListPage(types,title,lead){
 const r=R(),st=await tmLoad(),me=st.student||{};let items=tmItems(st).filter(i=>types.includes(i.type));
 const f=r.t&&r.t!=="all"?r.t:null,sk=r.skill||null,q=(r.q||"").trim().toLowerCase();
 if(types.length>1){if(f)items=items.filter(i=>i.type===f);if(sk)items=items.filter(i=>i.skill===sk);if(q)items=items.filter(i=>`${i.title} ${i.intro||""} ${i.skill||""}`.toLowerCase().includes(q))}
 const all=tmItems(st),skills=[...new Set(all.map(i=>i.skill).filter(Boolean))];
 const fb=(k,v,l,on)=>`<button type="button" data-act="tfilt" data-f="${k}" data-v="${esc(v)}" class="${on?"on":""}">${l}</button>`;
 const filters=types.length>1?`${tmSearch(r.q,f==="video"?"video":"all")}<div class="tmx-filter">${fb("t","all","All",!f)}${Object.entries(TT).map(([k,v])=>fb("t",k,tmPl(v[0]),f===k)).join("")}</div>${skills.length?`<div class="tmx-filter tmx-skills"><span>Skill:</span>${fb("skill","","Any",!sk)}${skills.map(s=>fb("skill",s,esc(s),sk===s)).join("")}</div>`:""}`:"";
 return `<div class="tmx-top"><h2>${title}</h2><p>${lead}</p></div>${filters}<section class="tmx-sec"><div class="tmx-cards">${items.map(i=>tmCard(i,me)).join("")||`<div class="empty">${q||f||sk?"Nothing matches. Try another word or filter.":"Nothing here yet. Your professor will add it."}</div>`}</div></section>`}
const tamilAll=()=>tmListPage(["flipbook","video","assessment","quiz"],"All learning material","Flipbooks, videos, assessments and quizzes in general English.");
const tamilFlip2=()=>R().view==="book"?tamilFlip():tmListPage(["flipbook"],"Flipbooks","Open a book and turn the pages. Swipe, or use the arrows.");
const tamilVideo2=()=>R().view==="watch"?tamilVideo():tmListPage(["video"],"Videos","Short lessons to watch at your own pace.");
const tamilActs2=p=>R().view==="run"?RUN.page():p==="tamil_assessment"?tmListPage(["assessment"],"Assessments","Each assessment can be taken once. Answer every question, then submit to see your score."):tmListPage(["quiz"],"Quizzes","Practise as often as you like. After each question you see the right answer and an explanation.");
const tmWrap=f=>async()=>{const h=await f();return S.page==="app"&&role()==="tamil"?tmShell(h):h};
const _profileTAB19=TAB.profile;
Object.assign(TAB,{thome:tmWrap(tamilHome2),tall:tmWrap(tamilAll),tflip:tmWrap(tamilFlip2),tvideo:tmWrap(tamilVideo2),tassess:tmWrap(()=>tamilActs2("tamil_assessment")),tquiz:tmWrap(()=>tamilActs2("tamil_quiz")),tlive:tmWrap(tamilLive),profile:tmWrap(_profileTAB19)});
Object.assign(ACT,{
 topen2(el){RUN.st=null;S.tab=el.dataset.t;S.r={view:el.dataset.v,id:el.dataset.id};buildNav();render();window.scrollTo(0,0)},
 async tstart2(el){if(S.tab!==el.dataset.t){S.tab=el.dataset.t;S.r=null;buildNav()}await ACT.tstart(el);window.scrollTo(0,0)},
 tskill(el){RUN.st=null;S.tab="tall";S.r={skill:el.dataset.v};buildNav();render();window.scrollTo(0,0)},
 tfilt(el){const r={...R()};r[el.dataset.f]=el.dataset.v||undefined;setR(r)}});
FORM.tsearch=(f,d)=>{RUN.st=null;S.tab="tall";S.r={q:String(d.get("q")||"").trim(),t:d.get("t")==="video"?"video":undefined};buildNav();render();window.scrollTo(0,0)};
const _buildNav19b=buildNav;buildNav=function(){_buildNav19b();document.body.classList.remove("tm-theme")};

/* ---------- v19c: detail pages (reader + side panel) and results with a filter sidebar ---------- */
TI.share='<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>';
TI.full='<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>';
TI.filter='<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>';
TI.reset='<path d="M4 12a8 8 0 108-8 8 8 0 00-5.7 2.3L4 8.5"/><path d="M4 4v4.5h4.5"/>';
TI.left='<path d="M15 5l-7 7 7 7"/>';TI.right='<path d="M9 5l7 7-7 7"/>';
TI.speak='<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>';
TI.stop='<rect x="6" y="6" width="12" height="12" rx="2"/>';
const tmDate=d=>d?new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"-";

/* ---- read aloud (the phone's own voice reads the page text) ---- */
const RA={on:false,rate:1,voice:"female"};
const raOK=()=>"speechSynthesis" in window&&typeof SpeechSynthesisUtterance!=="undefined";
function raVoice(){const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
 const fem=/female|zira|samantha|susan|hazel|heera|veena|kate|serena|karen|moira|tessa|fiona|victoria|aria|jenny/i,male=/(^|\W)male|david|mark|daniel|alex|ravi|rishi|fred|guy|george|ryan/i;
 const pick=RA.voice==="male"?vs.find(v=>male.test(v.name)&&!/female/i.test(v.name)):vs.find(v=>fem.test(v.name));
 return pick||vs.find(v=>/en-IN/i.test(v.lang))||vs[0]||null}
async function raText(){if(!FB.doc)return"";const tc=await(await FB.doc.getPage(FB.page)).getTextContent();return tc.items.map(i=>i.str).join(" ").replace(/\s+/g," ").trim()}
function raBtn(){const b=$("raBtn");if(b){b.classList.toggle("on",RA.on);b.innerHTML=RA.on?`${ti("stop",16)} Stop`:`${ti("speak",16)} Read aloud`}}
async function raSpeak(){if(!RA.on||!$("fbook"))return;speechSynthesis.cancel();const t=await raText();
 if(!t){toast("This page is a picture with no text to read.");RA.on=false;return raBtn()}
 const u=new SpeechSynthesisUtterance(t);u.rate=RA.rate;u.lang="en-IN";const v=raVoice();if(v)u.voice=v;
 u.onend=()=>{if(!RA.on)return;if(FB.page<FB.n)fbTurn2(1);else{RA.on=false;raBtn()}};speechSynthesis.speak(u)}
function raStop(){RA.on=false;try{speechSynthesis.cancel()}catch(e){}raBtn()}
function fbTurn2(d){const p=FB.page;fbTurn(d);if(RA.on&&FB.page!==p)setTimeout(raSpeak,650)}
ACT.fbgo=el=>fbTurn2(+el.dataset.d);
const _render19c=render;render=async function(){const r=await _render19c();if(RA.on&&!$("fbook"))raStop();return r};

/* ---- detail page: title band, reader or player, side panel, description ---- */
async function tmDetail(m,st){
 const me=st.student||{},isV=m.section==="video",u=await tmUrl(m),pdf=!isV&&u&&tmIsPdf(m,u);
 const band=`<div class="tmd-band"><span class="tmd-logo">${ti(isV?"video":"book",26)}</span><div><h1>${esc(m.title)}</h1><p>${esc(me.department||"B.A. Tamil")}<i>•</i>English<i>•</i>${isV?"Video":"Flipbook"}</p></div><button type="button" class="tmd-share" data-act="tshare" data-n="${esc(m.title)}">${ti("share",16)} Share</button></div>`;
 let reader;
 if(pdf){S.after=()=>fbStart(m.id,u);
  reader=`<div class="tmd-tools">${raOK()?`<button type="button" class="tmd-ra" id="raBtn" data-act="raToggle">${ti("speak",16)} Read aloud</button>
   <select data-chg="raRate" aria-label="Reading speed"><option value="0.75" ${RA.rate==.75?"selected":""}>Slow</option><option value="1" ${RA.rate==1?"selected":""}>Speed: normal</option><option value="1.25" ${RA.rate==1.25?"selected":""}>Fast</option></select>
   <select data-chg="raVoice" aria-label="Voice"><option value="female" ${RA.voice==="female"?"selected":""}>Female</option><option value="male" ${RA.voice==="male"?"selected":""}>Male</option></select>`:""}
   <span class="tmd-zoom"><button type="button" data-act="fbzoom" data-d="-1" aria-label="Zoom out">−</button><button type="button" data-act="fbzoom" data-d="1" aria-label="Zoom in">+</button></span>
   <span class="tmd-page"><input id="fbPageIn" type="number" min="1" value="${FB.id===m.id?FB.page:1}" data-chg="fbjump" aria-label="Page number"> / <b id="fbTotal">…</b></span>
   <span class="tmd-nav"><button type="button" class="outline" data-act="fbgo" data-d="-1" id="fbPrev" disabled aria-label="Previous page">${ti("left",18)}</button><button type="button" class="primary" data-act="fbgo" data-d="1" id="fbNext" disabled aria-label="Next page">${ti("right",18)}</button></span></div>
   <div class="fbook" id="fbook"><div class="fb-stage" id="fbStage"><canvas id="fbCanvas" aria-label="Book page"></canvas><div class="fb-load" id="fbLoad">Opening the book…</div></div></div>
   <p class="tmd-prog" id="fbNum">Page …</p>`}
 else if(isV)reader=`<div class="tmd-player">${await tmPlayer(m)}</div>`;
 else{const d=driveId(u),src=d?`https://drive.google.com/file/d/${d}/preview`:u;reader=src&&/^https:\/\//i.test(src)?`<div class="fb-embed"><iframe src="${esc(src)}" title="${esc(m.title)}" allow="fullscreen" allowfullscreen loading="lazy"></iframe></div>`:'<p class="muted">This flipbook could not be opened.</p>'}
 const items=tmItems(st).filter(i=>i.id!==m.id),pf=R().pf||"all";
 const sec=(type,label)=>{const L=items.filter(i=>i.type===type);if(!L.length||(pf!=="all"&&pf!==type))return"";
  return `<details class="tmd-acc" open><summary>${label}<span class="tmd-dot"></span></summary>${L.map(i=>{const [lab,ic,tab]=TT[i.type];
   return `<button type="button" class="tmd-item" ${i.a?`data-act="tstart2" data-t="${tab}"`:`data-act="topen2" data-t="${tab}" data-v="${i.type==="video"?"watch":"book"}"`} data-id="${i.id}"><span class="tmd-mini ${TT[i.type][3]}">${ti(ic,16)}</span>${esc(i.title)}</button>`}).join("")}</details>`};
 const pfb=(k,l,ic)=>`<button type="button" class="${pf===k?"on":""}" data-act="tpf" data-v="${k}">${ic?ti(ic,16):""}${l}</button>`;
 const side=`<aside class="tmd-side"><div class="tmd-ptabs">${pfb("all","All")}${pfb("video","Video","video")}${pfb("flipbook","Books","book")}${pfb("quiz","Quizzes","quiz")}</div>
  <div class="tmd-list"><h3>More to learn</h3>${sec("flipbook","Flipbooks")}${sec("video","Video content")}${sec("quiz","Quizzes")}${sec("assessment","Assessments")}${items.length?"":'<p class="muted small">More material will appear here.</p>'}</div></aside>`;
 const back=`<button type="button" class="tmd-back" data-act="tgo" data-k="${isV?"tvideo":"tflip"}">${ti("left",16)} All ${isV?"videos":"flipbooks"}</button>`;
 return `${back}${band}<div class="tmd-grid"><div class="tmd-main"><div class="tmd-reader" id="tmReader">${reader}</div>
  <div class="tmd-actions"><h2>${esc(m.title)}</h2><span><button type="button" data-act="tshare" data-n="${esc(m.title)}">${ti("share",22)}<small>Share</small></button><button type="button" data-act="tfull">${ti("full",22)}<small>Full screen</small></button></span></div>
  <div class="tmd-card"><h3>Description</h3><p>${m.intro?esc(m.intro):`${isV?"A short video lesson":"A flipbook"} in general English for ${esc(me.department||"Tamil")} students.`}</p></div>
  <details class="tmd-acc2"><summary>About the content</summary><dl><dt>Type</dt><dd>${isV?"Video":"Flipbook"}</dd><dt>Added on</dt><dd>${tmDate(m.created_at)}</dd><dt>Medium</dt><dd>English</dd>${pdf?`<dt>Pages</dt><dd id="fbPagesDd">…</dd>`:""}</dl></details>
  <details class="tmd-acc2"><summary>This is relevant for</summary><dl><dt>Department</dt><dd>${esc(me.department||"B.A. Tamil")}</dd><dt>Year</dt><dd>All years</dd><dt>Skill</dt><dd>${isV?"Listening and grammar":"Reading and vocabulary"}</dd></dl></details>
 </div>${side}</div>`}
const _fbRender19c=fbRender;fbRender=async function(dir){await _fbRender19c(dir);if(!FB.doc)return;
 const pi=$("fbPageIn");if(pi){pi.value=FB.page;pi.max=FB.n}const tt=$("fbTotal");if(tt)tt.textContent=FB.n;const pd=$("fbPagesDd");if(pd)pd.textContent=FB.n;
 const nb=$("fbNum");if(nb&&$("tmReader"))nb.textContent=`Page ${FB.page} of ${FB.n} · ${Math.round(FB.page/FB.n*100)}%`};
Object.assign(ACT,{
 raToggle(){if(!raOK())return;RA.on=!RA.on;raBtn();if(RA.on)raSpeak();else raStop()},
 fbzoom(el){FB.zoom=Math.min(2.5,Math.max(1,(FB.zoom||1)+(+el.dataset.d)*0.25));$("fbStage")?.classList.toggle("zoomed",FB.zoom>1);FB.busy=false;fbRender(0)},
 async tshare(el){const d={title:el.dataset.n,text:`${el.dataset.n}: Tamil students' English corner, Live Language Coach`,url:"https://www.livelanguagecoach.in/"};
  try{if(navigator.share){await navigator.share(d);return}}catch(e){if(e&&e.name==="AbortError")return}
  try{await navigator.clipboard.writeText(`${d.text} ${d.url}`);toast("Link copied. Paste it to share.")}catch(e){toast(`Share this link: ${d.url}`)}},
 tfull(){const el=$("tmReader");const v=el?.querySelector("video");const t=v||el;if(!t?.requestFullscreen)return toast("Full screen is not available on this device.");t.requestFullscreen().then(()=>setTimeout(()=>{FB.busy=false;fbRender(0)},250)).catch(()=>toast("Full screen is not available here."))},
 tpf(el){setR({...R(),pf:el.dataset.v})}});
Object.assign(CHG,{
 raRate(el){RA.rate=+el.value||1;if(RA.on)raSpeak()},
 raVoice(el){RA.voice=el.value;if(RA.on)raSpeak()},
 fbjump(el){const p=Math.round(+el.value);if(!FB.doc||!(p>=1&&p<=FB.n)){el.value=FB.page;return}const d=p-FB.page;FB.page=p;fbRender(d?Math.sign(d):0);if(RA.on)setTimeout(raSpeak,650)}});
document.addEventListener("fullscreenchange",()=>{if($("fbCanvas")){FB.busy=false;setTimeout(()=>fbRender(0),200)}});

/* ---- results with a filter sidebar ---- */
async function tmResults2(types,label){
 const r=R(),st=await tmLoad(),me=st.student||{},all=tmItems(st);let items=all.filter(i=>types.includes(i.type));
 const multi=types.length>1,f=multi&&r.t&&r.t!=="all"?r.t:null,sk=r.skill||null,stt=r.st||null,q=(r.q||"").trim().toLowerCase();
 if(f)items=items.filter(i=>i.type===f);if(sk)items=items.filter(i=>i.skill===sk);
 if(q)items=items.filter(i=>`${i.title} ${i.intro||""} ${i.skill||""}`.toLowerCase().includes(q));
 if(stt)items=items.filter(i=>{if(!i.a)return stt==="new";const d=tmDone(i.a).length;return stt==="done"?d>0:d===0});
 const skills=[...new Set(all.filter(i=>types.includes(i.type)).map(i=>i.skill).filter(Boolean))];
 const opt=(v,l,cur)=>`<option value="${esc(v)}" ${String(cur||"")===v?"selected":""}>${esc(l)}</option>`;
 const side=`<aside class="tmr-side ${r.fo?"open":""}" id="tmSide"><div class="tmr-side-h"><span class="tmr-fic">${ti("filter",22)}</span><button type="button" class="tmr-reset" data-act="treset">Reset ${ti("reset",14)}</button></div>
  <p class="tmr-hint">Filters matching your profile details</p>
  ${multi?`<label>Type<select data-chg="tsel" data-f="t">${opt("","All types",f)}${Object.entries(TT).map(([k,v])=>opt(k,tmPl(v[0]),f)).join("")}</select></label>`:""}
  <label>Department<select disabled>${opt("x",me.department||"B.A. Tamil","x")}</select></label>
  <label>Medium<select disabled>${opt("x","English","x")}</select></label>
  <label>Skill<select data-chg="tsel" data-f="skill" ${skills.length?"":"disabled"}>${opt("","Any skill",sk)}${skills.map(s=>opt(s,s,sk)).join("")}</select></label>
  <label>Progress<select data-chg="tsel" data-f="st">${opt("","Any",stt)}${opt("new","Not done yet",stt)}${opt("done","Done",stt)}</select></label></aside>`;
 const groups=Object.keys(TT).filter(k=>items.some(i=>i.type===k)).map(k=>[tmPl(TT[k][0]),items.filter(i=>i.type===k)]);
 const what=q?`“${esc(r.q)}”`:f?tmPl(TT[f][0]).toLowerCase():label.toLowerCase();
 return `${multi?tmSearch(r.q,f==="video"?"video":"all"):""}<div class="tmr"><button type="button" class="tmr-ftoggle" data-act="tfo">${ti("filter",18)} Filters</button>${side}
  <section class="tmr-main"><h2 class="tmr-title">Showing results for ${what} <span class="tmx-count">${items.length}</span></h2>
  ${groups.map(([g,L])=>`<div class="tmr-group"><h3>${ti("book",20)} ${g} <span class="tmx-count">${L.length}</span></h3><div class="tmx-cards">${L.map(i=>tmCard(i,me)).join("")}</div></div>`).join("")||`<div class="empty">${q||f||sk||stt?"Nothing matches these filters. Try Reset.":"Nothing here yet. Your professor will add it."}</div>`}</section></div>`}
Object.assign(ACT,{
 treset(){setR({fo:R().fo})},
 tfo(){setR({...R(),fo:!R().fo})}});
CHG.tsel=el=>{const r={...R()};r[el.dataset.f]=el.value||undefined;setR(r)};
async function tamilFlip3(){const r=R();if(r.view==="book"){const st=await tmLoad(),m=st.media.find(x=>x.id===r.id);return m?tmDetail(m,st):'<div class="card">This flipbook is no longer available.</div>'}return tmResults2(["flipbook"],"Flipbooks")}
async function tamilVideo3(){const r=R();if(r.view==="watch"){const st=await tmLoad(),m=st.media.find(x=>x.id===r.id);return m?tmDetail(m,st):'<div class="card">This video is no longer available.</div>'}return tmResults2(["video"],"Videos")}
Object.assign(TAB,{tall:tmWrap(()=>tmResults2(["flipbook","video","assessment","quiz"],"All material")),tflip:tmWrap(tamilFlip3),tvideo:tmWrap(tamilVideo3),
 tassess:tmWrap(()=>R().view==="run"?RUN.page():tmResults2(["assessment"],"Assessments")),tquiz:tmWrap(()=>R().view==="run"?RUN.page():tmResults2(["quiz"],"Quizzes"))});

/* ---------- v19d: units, Bloom's levels (K1 to K5) and writing tasks ---------- */
TI.pencil='<path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>';
TI.layers='<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>';
TI.flag='<path d="M5 21V4h11l-2 4 2 4H5"/>';
TT.task=["Task","pencil","ttasks","c6"];
if(!TMNAV.some(x=>x[0]==="tunits")){TMNAV.splice(2,0,["tunits","Units","layers"]);TMNAV.splice(TMNAV.findIndex(x=>x[0]==="tquiz")+1,0,["ttasks","Tasks","pencil"])}
TABS.tamil=TMNAV.map(x=>[x[0],x[1]]);
const LEVELS=[["Read","Read the text","Start here: the model text, with words and expressions to learn.","book"],
 ["Vocabulary","Vocabulary","Learn and use the words and expressions of the unit.","doc"],
 ["K1","K1 Remembering","Recall facts from the text.","quiz"],["K2","K2 Understanding","Explain the ideas in your own words.","quiz"],
 ["K3","K3 Applying","Use what you learnt in your own writing and speaking.","pencil"],["K4","K4 Analysing","Look closely at how texts and ideas are built.","pencil"],
 ["K5","K5 Evaluating","Judge, justify and suggest improvements.","pencil"],["Unit test","Unit test","One attempt. See how much you remember.","check"],
 ["Practical","Practical activities","Practice alone, in pairs and in groups.","flag"],["Reflection","Reflection","Look back on what you can do now.","user"]];
const LV=Object.fromEntries(LEVELS.map(l=>[l[0],l]));
const tmLevelOf=i=>i.level||((i.type==="flipbook"||i.type==="video")?"Read":null);
function tmTaskState(k){const r=k.response;return !r?"new":r.status}
function tmItems(st){
 const M=(st.media||[]).map(m=>({id:m.id,type:m.section==="video"?"video":"flipbook",title:m.title,intro:m.intro,skill:null,created_at:m.created_at,url:m.url,unit:m.unit||null}));
 const A=(st.activities||[]).map(a=>({id:a.id,type:a.purpose==="tamil_assessment"?"assessment":"quiz",title:a.title,intro:a.intro,skill:a.skill,created_at:a.created_at,n:a.n,a,unit:a.unit||null,level:a.level||null}));
 const K=(st.tasks||[]).map(k=>({id:k.id,type:"task",title:k.title,intro:k.intro,skill:"Writing",created_at:k.created_at,n:(k.questions||[]).length,k,unit:k.unit||null,level:k.level||null}));
 return [...M,...A,...K]}
const tmDoneItem=i=>i.a?tmDone(i.a).length>0:i.k?["submitted","reviewed"].includes(tmTaskState(i.k)):false;
function tmCard(it,me){
 const [lab,ic,tab,c]=TT[it.type],y=it.type==="video"&&it.url?ytId(it.url):null;
 const cover=y?`<img src="https://i.ytimg.com/vi/${y}/mqdefault.jpg" alt="" loading="lazy">`:`<span class="tmx-cover ${c}">${ti(ic,30)}<b>${esc(it.title)}</b></span>`;
 let status="",tag="button",attrs=`type="button" data-id="${it.id}" data-t="${tab}"`;
 if(it.a){const d=tmDone(it.a),open=(it.a.attempts||[]).some(t=>t.status==="open");
  if(it.type==="assessment"&&d.length){const l=d.slice(-1)[0];status=`<span class="tmx-done">Completed · ${l.score}/${l.total}</span>`;tag="div";attrs=`aria-label="${esc(it.title)}: completed"`}
  else{status=open?`<span class="tmx-open">In progress</span>`:d.length?`<span class="tmx-done">Best ${Math.round(tmBest(it.a))}%</span>`:it.type==="assessment"?`<span class="tmx-open">To do</span>`:"";attrs+=` data-act="tstart2"`}}
 else if(it.k){const s=tmTaskState(it.k),r=it.k.response;
  status=s==="reviewed"?`<span class="tmx-done">Reviewed${r.score!=null?` · ${r.score}/10`:""}</span>`:s==="submitted"?`<span class="tmx-done">Submitted</span>`:s==="draft"?`<span class="tmx-open">Draft saved</span>`:"";
  attrs+=` data-act="topen2" data-v="task"`}
 else attrs+=` data-act="topen2" data-v="${it.type==="video"?"watch":"book"}"`;
 const lv=it.level&&LV[it.level]?`<span>${esc(LV[it.level][1])}</span>`:it.skill?`<span>Skill: ${esc(it.skill)}</span>`:"";
 const extra=it.k?`<span>${it.k.kind==="checklist"?`${it.n} statements`:`${it.n} answer${it.n===1?"":"s"}`}${it.k.minutes?` · ${it.k.minutes} min`:""}</span>`:it.a?`<span>${it.n} question${it.n===1?"":"s"}</span>`:it.intro?`<span>${esc(it.intro)}</span>`:"";
 return `<${tag} ${attrs} class="tmx-card"><span class="tmx-thumb">${cover}</span><span class="tmx-body"><span class="tmx-tag">${ti(ic,15)}${lab}</span><b class="tmx-title">${esc(it.title)}</b></span><span class="tmx-meta">${it.unit?`<span>${esc(it.unit.split(":")[0])}</span>`:`<span>Department: ${esc(me.department||"B.A. Tamil")}</span>`}<span>Medium: English</span>${lv}${extra}${status}</span></${tag}>`}
const tmUnits=items=>{const m=new Map();items.forEach(i=>{if(i.unit){if(!m.has(i.unit))m.set(i.unit,[]);m.get(i.unit).push(i)}});return [...m.entries()]};
async function tamilHome2(){
 const st=await tmLoad(),me=st.student||{},items=tmItems(st),A=st.activities;
 const cnt=k=>items.filter(i=>i.type===k).length;
 const pend=A.filter(a=>a.purpose==="tamil_assessment"&&!tmDone(a).length).length,sv=lgSaved();
 const fb=items.filter(i=>i.k&&tmTaskState(i.k)==="reviewed"&&i.k.response.reviewed_at&&Date.now()-new Date(i.k.response.reviewed_at)<14*864e5).length;
 const chip=(k,l,ic,c,n)=>`<button type="button" class="tmx-chip ${c}" data-act="tgo" data-k="${k}"><i>${ti(ic,26)}</i><span>${l}</span>${n!=null?`<em>${n}</em>`:""}</button>`;
 const skills=[...new Set(items.map(i=>i.skill).filter(Boolean))],units=tmUnits(items);
 const recent=[...items].sort((a,b)=>String(b.created_at||"").localeCompare(String(a.created_at||""))).slice(0,6);
 return `${sv?`<div class="card lg-resume"><div><div class="eyebrow">YOUR QUIZ IS STILL ON</div><h3>${esc(sv.title||"Live quiz")}</h3></div><button type="button" class="primary big-btn" data-act="lgresume">Resume quiz →</button></div>`:""}
 <section class="tmx-hello"><div><h2>Hi ${esc(profile?.full_name||"there")}</h2><p class="tmx-pref">Your details ${ti("info",14)}</p><p class="tmx-det"><span>Roll no: <b>${esc(me.roll_no||"-")}</b></span><span>Department: <b>${esc(me.department||"-")}</b></span><span>Year: <b>${me.year?tmYr(me.year):"-"}</b></span></p></div><button type="button" class="tmx-pill" data-act="tgo" data-k="profile">My profile</button></section>
 ${pend?`<p class="tmx-note">${ti("check",18)} You have <b>${pend}</b> assessment${pend>1?"s":""} still to do.</p>`:""}
 ${fb?`<p class="tmx-note">${ti("pencil",18)} Your professor has commented on <b>${fb}</b> task${fb>1?"s":""}. <button type="button" class="linklike" data-act="tgo" data-k="ttasks">See feedback</button></p>`:""}
 ${tmSearch("","all")}
 ${units.length?`<section class="tmx-sec"><div class="tmx-h"><h3>Browse by unit</h3><button type="button" class="tmx-more" data-act="tgo" data-k="tunits">View all</button></div><div class="tmu-row">${units.map(([u,L])=>tmUnitCard(u,L)).join("")}</div></section>`:""}
 <section class="tmx-sec"><div class="tmx-h"><h3>Browse by type</h3><button type="button" class="tmx-more" data-act="tgo" data-k="tall">View all</button></div>
  <div class="tmx-chips">${chip("tflip","Flipbooks","book","c1",cnt("flipbook"))}${chip("tvideo","Videos","video","c2",cnt("video"))}${chip("tassess","Assessments","check","c3",cnt("assessment"))}${chip("tquiz","Quizzes","quiz","c4",cnt("quiz"))}${chip("ttasks","Writing tasks","pencil","c6",cnt("task"))}${chip("tlive","Live quiz","live","c5",null)}</div></section>
 ${skills.length?`<section class="tmx-sec"><div class="tmx-h"><h3>Browse by skill</h3></div><div class="tmx-chips">${skills.map((s,i)=>`<button type="button" class="tmx-chip ${["c5","c3","c6","c1","c2","c4"][i%6]}" data-act="tskill" data-v="${esc(s)}"><i>${ti("doc",26)}</i><span>${esc(s)}</span></button>`).join("")}</div></section>`:""}
 <section class="tmx-sec"><div class="tmx-h"><h3>${ti("book",22)} Recently added <span class="tmx-count">${items.length}</span></h3><button type="button" class="tmx-more" data-act="tgo" data-k="tall">View all</button></div>
  <div class="tmx-cards">${recent.map(i=>tmCard(i,me)).join("")||'<div class="empty">Nothing added yet. Your professor will add flipbooks, videos and quizzes here.</div>'}</div></section>`}
function tmUnitCard(u,L){const doable=L.filter(i=>i.a||i.k),done=doable.filter(tmDoneItem).length,pct=doable.length?Math.round(done/doable.length*100):0;const [no,...rest]=u.split(":");
 return `<button type="button" class="tmu-card" data-act="tunit" data-v="${esc(u)}"><span class="tmu-no">${esc(no.trim())}</span><b>${esc((rest.join(":")||u).trim())}</b><span class="tmu-meta">${L.length} items · ${done} of ${doable.length} done</span><span class="tmu-bar" aria-label="${pct}% done"><i style="width:${pct}%"></i></span></button>`}
async function tamilUnits(){
 const r=R(),st=await tmLoad(),me=st.student||{},items=tmItems(st),units=tmUnits(items);
 if(r.view==="unit"){const L=items.filter(i=>i.unit===r.id);if(!L.length)return '<div class="card">This unit is not available.</div>';
  const doable=L.filter(i=>i.a||i.k),done=doable.filter(tmDoneItem).length,pct=doable.length?Math.round(done/doable.length*100):0;
  const lvls=LEVELS.filter(l=>L.some(i=>tmLevelOf(i)===l[0])),other=L.filter(i=>!LV[tmLevelOf(i)]);
  const sec=(key,title,desc,ic,list)=>{const d=list.filter(tmDoneItem).length,n=list.filter(i=>i.a||i.k).length;
   return `<section class="tmu-sec" id="lv-${esc(key).replace(/\s+/g,"-")}"><div class="tmu-sh"><span class="tmu-lv">${ti(ic,20)}</span><div><h3>${esc(title)}</h3><p>${esc(desc)}</p></div>${n?`<span class="tmx-count">${d}/${n} done</span>`:""}</div><div class="tmx-cards">${list.map(i=>tmCard(i,me)).join("")}</div></section>`};
  return `<button type="button" class="tmd-back" data-act="tgo" data-k="tunits">${ti("left",16)} All units</button>
   <div class="tmd-band"><span class="tmd-logo">${ti("layers",26)}</span><div><h1>${esc(r.id)}</h1><p>${esc(me.department||"B.A. Tamil")}<i>•</i>English<i>•</i>${L.length} items</p></div><div class="tmu-prog"><b>${pct}%</b><span>${done} of ${doable.length} done</span></div></div>
   <div class="tmu-steps" role="navigation" aria-label="Levels">${lvls.map(l=>`<button type="button" data-act="tjump" data-v="lv-${l[0].replace(/\s+/g,"-")}">${esc(l[0])}</button>`).join("")}</div>
   ${lvls.map(l=>sec(l[0],l[1],l[2],l[3],L.filter(i=>tmLevelOf(i)===l[0]))).join("")}${other.length?sec("More","More","Other material in this unit.","doc",other):""}`}
 return `<div class="tmx-top"><h2>Units</h2><p>Each unit has a text to read, vocabulary, exercises from K1 to K5, practical activities and a reflection.</p></div>
  <section class="tmx-sec"><div class="tmu-row">${units.map(([u,L])=>tmUnitCard(u,L)).join("")||'<div class="empty">No units yet.</div>'}</div></section>`}

/* ---- results: unit filter, tasks grouped by level ---- */
async function tmResults2(types,label){
 const r=R(),st=await tmLoad(),me=st.student||{},all=tmItems(st);let items=all.filter(i=>types.includes(i.type));
 const multi=types.length>1,f=multi&&r.t&&r.t!=="all"?r.t:null,sk=r.skill||null,stt=r.st||null,un=r.unit||null,q=(r.q||"").trim().toLowerCase();
 if(f)items=items.filter(i=>i.type===f);if(sk)items=items.filter(i=>i.skill===sk);if(un)items=items.filter(i=>i.unit===un);
 if(q)items=items.filter(i=>`${i.title} ${i.intro||""} ${i.skill||""} ${i.unit||""}`.toLowerCase().includes(q));
 if(stt)items=items.filter(i=>{if(!i.a&&!i.k)return stt==="new";return stt==="done"?tmDoneItem(i):!tmDoneItem(i)});
 const pool=all.filter(i=>types.includes(i.type)),skills=[...new Set(pool.map(i=>i.skill).filter(Boolean))],units=[...new Set(pool.map(i=>i.unit).filter(Boolean))];
 const opt=(v,l,cur)=>`<option value="${esc(v)}" ${String(cur||"")===v?"selected":""}>${esc(l)}</option>`;
 const side=`<aside class="tmr-side ${r.fo?"open":""}" id="tmSide"><div class="tmr-side-h"><span class="tmr-fic">${ti("filter",22)}</span><button type="button" class="tmr-reset" data-act="treset">Reset ${ti("reset",14)}</button></div>
  <p class="tmr-hint">Filters matching your profile details</p>
  ${multi?`<label>Type<select data-chg="tsel" data-f="t">${opt("","All types",f)}${Object.entries(TT).map(([k,v])=>opt(k,tmPl(v[0]),f)).join("")}</select></label>`:""}
  ${units.length?`<label>Unit<select data-chg="tsel" data-f="unit">${opt("","All units",un)}${units.map(u=>opt(u,u,un)).join("")}</select></label>`:""}
  <label>Department<select disabled>${opt("x",me.department||"B.A. Tamil","x")}</select></label>
  <label>Medium<select disabled>${opt("x","English","x")}</select></label>
  <label>Skill<select data-chg="tsel" data-f="skill" ${skills.length?"":"disabled"}>${opt("","Any skill",sk)}${skills.map(s=>opt(s,s,sk)).join("")}</select></label>
  <label>Progress<select data-chg="tsel" data-f="st">${opt("","Any",stt)}${opt("new","Not done yet",stt)}${opt("done","Done",stt)}</select></label></aside>`;
 const byLevel=types.length===1&&types[0]==="task";
 const groups=byLevel?[...LEVELS.map(l=>[l[1],items.filter(i=>i.level===l[0])]),["More",items.filter(i=>!LV[i.level])]].filter(g=>g[1].length)
  :Object.keys(TT).filter(k=>items.some(i=>i.type===k)).map(k=>[tmPl(TT[k][0]),items.filter(i=>i.type===k)]);
 const what=q?`“${esc(r.q)}”`:f?tmPl(TT[f][0]).toLowerCase():label.toLowerCase();
 return `${multi?tmSearch(r.q,f==="video"?"video":"all"):""}<div class="tmr"><button type="button" class="tmr-ftoggle" data-act="tfo">${ti("filter",18)} Filters</button>${side}
  <section class="tmr-main"><h2 class="tmr-title">Showing results for ${what} <span class="tmx-count">${items.length}</span></h2>
  ${groups.map(([g,L])=>`<div class="tmr-group"><h3>${ti(byLevel?"pencil":"book",20)} ${esc(g)} <span class="tmx-count">${L.length}</span></h3><div class="tmx-cards">${L.map(i=>tmCard(i,me)).join("")}</div></div>`).join("")||`<div class="empty">${q||f||sk||stt||un?"Nothing matches these filters. Try Reset.":"Nothing here yet. Your professor will add it."}</div>`}</section></div>`}

/* ---- writing task page ---- */
const TK={timer:null,dirty:false};
async function tamilTasks(){
 const r=R();if(r.view!=="task")return tmResults2(["task"],"Writing tasks");
 const st=await tmLoad(),me=st.student||{},k=(st.tasks||[]).find(x=>x.id===r.id);if(!k)return '<div class="card">This task is no longer available.</div>';
 const resp=k.response||{},s=tmTaskState(k),ans=Array.isArray(resp.answers)?resp.answers:[],locked=s==="reviewed",chk=k.kind==="checklist";
 const lv=k.level&&LV[k.level]?LV[k.level][1]:k.level||"Task";
 const band=`<div class="tmd-band"><span class="tmd-logo">${ti(chk?"check":"pencil",26)}</span><div><h1>${esc(k.title)}</h1><p>${k.unit?`${esc(k.unit.split(":")[0])}<i>•</i>`:""}${esc(lv)}<i>•</i>${esc(k.mode||"Individual")}${k.minutes?`<i>•</i>${k.minutes} minutes`:""}</p></div></div>`;
 const fb=locked?`<div class="tmk-fb"><div class="tmk-fbh">${ti("pencil",18)} Feedback from your professor${resp.score!=null?`<span class="tmk-score">${resp.score}/10</span>`:""}</div><p>${esc(resp.feedback||"Reviewed.")}</p><small>${tmDate(resp.reviewed_at)}</small></div>`:"";
 const guide=(k.guide||[]).map(g=>`<div class="tmk-guide"><h3>${esc(g.h||"")}</h3><ul>${(g.items||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");
 const CH=["Yes","To some extent","Not yet"];
 const boxes=chk?`<div class="tmk-chk">${(k.questions||[]).map((q,i)=>`<fieldset class="tmk-ci"><legend><span class="tmk-n">${i+1}</span>${esc(q)}</legend><div class="tmk-pills">${CH.map(c=>`<label><input type="radio" name="c${i}" value="${c}" ${ans[i]===c?"checked":""} ${locked?"disabled":""}><span>${c}</span></label>`).join("")}</div></fieldset>`).join("")}</div>`
  :(k.questions||[]).map((q,i)=>`<div class="tmk-q"><label for="tk${i}"><span class="tmk-n">${i+1}</span>${esc(q)}</label><textarea id="tk${i}" data-tk="${i}" rows="${/resume|report|letter|email|notice|memo|document/i.test(q)?8:4}" ${locked?"readonly":""} placeholder="Type your answer here">${esc(ans[i]||"")}</textarea></div>`).join("");
 const statusLine=s==="reviewed"?"Reviewed by your professor.":s==="submitted"?`Submitted on ${tmDate(resp.submitted_at)}. You can still change it and submit again until your professor reviews it.`:s==="draft"?"Draft saved. Your professor sees it only after you submit.":"Your answers are saved as a draft while you type.";
 TK.dirty=false;
 return `<button type="button" class="tmd-back" data-act="tgo" data-k="ttasks">${ti("left",16)} All tasks</button>${band}
  <div class="tmd-grid tmk"><div class="tmd-main">${fb}${k.intro?`<div class="tmd-card"><h3>Task</h3><p>${esc(k.intro)}</p></div>`:""}
  <form id="taskForm" class="tmd-card tmk-form" data-id="${k.id}">${boxes}
   ${locked?"":`<div class="tmk-actions"><span id="tkSaved" class="muted small" role="status">${statusLine}</span><button type="button" class="outline" data-act="tksave">Save draft</button><button type="button" class="primary" data-act="tksubmit">${s==="submitted"?"Submit again":"Submit to professor"}</button></div>`}</form></div>
  <aside class="tmd-side">${guide||'<div class="tmk-guide"><h3>Tip</h3><ul><li>Write in full sentences. Check grammar, spelling and names before you submit.</li></ul></div>'}</aside></div>`}
function tkCollect(){const f=$("taskForm");if(!f)return null;const id=f.dataset.id;
 const radios=f.querySelectorAll("fieldset.tmk-ci");
 if(radios.length)return {id,answers:[...radios].map((tr,i)=>f.querySelector(`input[name="c${i}"]:checked`)?.value||"")};
 return {id,answers:[...f.querySelectorAll("textarea[data-tk]")].map(t=>t.value)}}
async function tkSave(submit){const c=tkCollect();if(!c)return;clearTimeout(TK.timer);
 if(submit&&!c.answers.some(a=>String(a).trim()))return toast("Write at least one answer before you submit.");
 const out=$("tkSaved");if(out)out.textContent="Saving…";
 const r=await db.rpc("tamil_task_save",{p_task:c.id,p_answers:c.answers,p_submit:!!submit});
 if(r.error){if(out)out.textContent="Not saved. Check your connection.";return toast(v19msg(r.error))}
 TK.dirty=false;const k=(TM.st?.tasks||[]).find(x=>x.id===c.id);if(k)k.response={...(k.response||{}),...r.data};
 if(submit){toast("Submitted. Your professor will read it.");render()}else if(out)out.textContent=`Draft saved at ${new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})}.`}
document.addEventListener("input",e=>{if(!e.target.closest?.("#taskForm"))return;TK.dirty=true;const o=$("tkSaved");if(o)o.textContent="Typing…";clearTimeout(TK.timer);TK.timer=setTimeout(()=>{if(TK.dirty&&$("taskForm"))tkSave(false)},2500)});
document.addEventListener("change",e=>{if(e.target.closest?.("#taskForm")&&e.target.type==="radio"){clearTimeout(TK.timer);TK.timer=setTimeout(()=>tkSave(false),600)}});
Object.assign(ACT,{
 tksave(){tkSave(false)},
 async tksubmit(){if(!confirm("Submit this to your professor?"))return;await tkSave(true)},
 tunit(el){RUN.st=null;S.tab="tunits";S.r={view:"unit",id:el.dataset.v};buildNav();render();window.scrollTo(0,0)},
 tjump(el){const t=$(el.dataset.v);if(t){if(t.tagName==="DETAILS"&&!t.open){t.open=true}t.scrollIntoView({behavior:"smooth",block:"start"})}}});
Object.assign(TAB,{tunits:tmWrap(tamilUnits),ttasks:tmWrap(tamilTasks)});

/* ---- researcher and professors: writing tasks ---- */
async function tamilAdmin(){
 const r=R(),sec=r.ts||"students";
 if(r.view==="mview"){const m=await ok(db.from("tamil_media").select("*").eq("id",r.id).maybeSingle());if(!m)return '<div class="card">Not found.</div>';
  const body=m.section==="video"?tmHead("PREVIEW · VIDEO",esc(m.title),m.intro?esc(m.intro):"")+`<div class="card">${await tmPlayer(m)}</div>`:await flipPage(m);return `<div class="notice">Preview: this is what Tamil students see.</div>`+body}
 if(r.view==="treview")return tmReview(r.id);
 const seg=`<div class="seg" style="margin-bottom:16px">${[["students","Students"],["media","Flipbooks & videos"],["tests","Assessments & quizzes"],["tasks","Writing tasks"],["results","Results"]].map(x=>`<button type="button" data-act="tsec" data-v="${x[0]}" class="${sec===x[0]?"on":""}">${x[1]}</button>`).join("")}</div>`;
 let body;try{body=sec==="media"?await tmMediaAdmin():sec==="tests"?await tmTestsAdmin():sec==="tasks"?await tmTasksAdmin():sec==="results"?await tmResults():await tmStudents()}catch(e){body=`<div class="notice">${esc(v19msg(e))}</div>`}
 return tmHead("TAMIL STUDENTS' PORTAL","Tamil portal","General English for Tamil students: their own login, units, flipbooks, videos, assessments, quizzes and writing tasks. Nothing here is part of the research.")+seg+body}
async function tmTasksAdmin(){
 const [tasks,resp]=await Promise.all([ok(db.from("tamil_tasks").select("*").order("unit").order("sort").order("created_at")),ok(db.from("tamil_responses").select("task_id,status"))]);
 const c=(id,s)=>resp.filter(x=>x.task_id===id&&(!s||x.status===s)).length,waiting=resp.filter(x=>x.status==="submitted").length;
 const lvOpts=LEVELS.filter(l=>l[0]!=="Read").map(l=>`<option value="${l[0]}">${l[1]}</option>`).join("");
 const form=`<details class="card"><summary><b>Add a writing task</b></summary><form data-form="tmtask" class="stack" style="margin-top:12px"><div class="form-grid"><label>Title<input name="title" required maxlength="140"></label><label>Unit<input name="unit" list="tmUnitList" placeholder="e.g. Unit II: Creative Writing"></label><label>Level<select name="level">${lvOpts}</select></label>
  <label>Who<select name="mode"><option>Individual</option><option>Pair</option><option>Group</option></select></label><label>Minutes<input name="minutes" type="number" min="1" max="240"></label><label>Kind<select name="kind"><option value="write">Written answers</option><option value="checklist">Self-assessment checklist</option></select></label></div>
  <label>The task (what students must do)<textarea name="intro" rows="2"></textarea></label>
  <label>Instructions, one per line (optional)<textarea name="guide" rows="4"></textarea></label>
  <label>Answer boxes: one question per line (for a checklist, one statement per line)<textarea name="questions" rows="5" required></textarea></label>
  <button class="primary">Add and publish</button></form><datalist id="tmUnitList">${[...new Set(tasks.map(t=>t.unit).filter(Boolean))].map(u=>`<option value="${esc(u)}">`).join("")}</datalist></details>`;
 const row=t=>`<div class="card activity tm-row"><div class="badge">${esc(t.level||"Task")}</div><div class="info"><b>${esc(t.title)}</b><div class="muted small">${esc(t.unit||"No unit")} · ${(t.questions||[]).length} ${t.kind==="checklist"?"statements":"answers"} · ${c(t.id,"submitted")} waiting · ${c(t.id,"reviewed")} reviewed · ${c(t.id,"draft")} drafts</div></div><span class="chip ${t.status==="published"?"c-Completed":""}">${t.status==="published"?"Published":"Hidden"}</span><button type="button" class="${c(t.id,"submitted")?"primary":"soft"}" data-act="tkopen" data-id="${t.id}">Read answers</button><button type="button" class="outline" data-act="tktoggle" data-id="${t.id}" data-s="${t.status==="published"?"draft":"published"}">${t.status==="published"?"Hide":"Publish"}</button><button type="button" class="outline danger" data-act="tkdel" data-id="${t.id}">Remove</button></div>`;
 return `<div class="notice">${waiting?`<b>${waiting}</b> answer${waiting>1?"s are":" is"} waiting for your feedback.`:"No answers waiting for feedback."} Students see your comment and score (out of 10) on their task page.</div>${form}
  <div class="stack" style="margin-top:14px">${tasks.map(row).join("")||'<div class="empty">No writing tasks yet. Run database/content_unit1.sql to add Unit I, or add one above.</div>'}</div>`}
async function tmReview(id){
 const [t,resp,roster]=await Promise.all([ok(db.from("tamil_tasks").select("*").eq("id",id).maybeSingle()),ok(db.from("tamil_responses").select("*").eq("task_id",id)),tmRoster()]);
 if(!t)return '<div class="card">Task not found.</div>';const P={};roster.forEach(s=>P[s.id]=s);
 const f=R().rf||"submitted",list=resp.filter(x=>f==="all"||x.status===f).sort((a,b)=>String(b.updated_at).localeCompare(String(a.updated_at)));
 const card=x=>{const s=P[x.student_id]||{full_name:"(removed)",t:{}};const a=Array.isArray(x.answers)?x.answers:[];
  return `<div class="card stack tmk-rev"><div class="row"><b>${esc(s.full_name||"")} <span class="muted">${esc(s.t.roll_no||"")}</span></b><span class="chip ${x.status==="reviewed"?"c-Completed":""}">${x.status==="reviewed"?"Reviewed":x.status==="submitted"?"Waiting":"Draft"}</span></div>
   ${(t.questions||[]).map((q,i)=>`<div class="tmk-ans"><div class="muted small">${i+1}. ${esc(q)}</div><div>${a[i]?esc(a[i]).replace(/\n/g,"<br>"):'<span class="muted">No answer</span>'}</div></div>`).join("")}
   ${x.status==="draft"?'<p class="muted small">Not submitted yet.</p>':`<form data-form="tkreview" class="stack" data-task="${t.id}" data-student="${x.student_id}"><label>Feedback for the student<textarea name="feedback" rows="3">${esc(x.feedback||"")}</textarea></label><div class="row"><label>Score out of 10 (optional)<select name="score"><option value="">No score</option>${Array.from({length:11},(_,n)=>`<option ${x.score===n?"selected":""}>${n}</option>`).join("")}</select></label><button class="primary">${x.status==="reviewed"?"Update feedback":"Send feedback"}</button></div></form>`}</div>`};
 return `<button type="button" class="tmd-back" data-act="tsec" data-v="tasks">${ti("left",16)} Writing tasks</button>${tmHead(esc(t.unit||"WRITING TASK"),esc(t.title),t.intro?esc(t.intro):"")}
  <div class="seg" style="margin-bottom:14px">${[["submitted","Waiting"],["reviewed","Reviewed"],["draft","Drafts"],["all","All"]].map(o=>`<button type="button" data-act="tkrf" data-v="${o[0]}" class="${f===o[0]?"on":""}">${o[1]} (${o[0]==="all"?resp.length:resp.filter(x=>x.status===o[0]).length})</button>`).join("")}</div>
  <div class="stack">${list.map(card).join("")||'<div class="empty">Nothing here.</div>'}</div>`}
Object.assign(ACT,{
 tkopen(el){setR({ts:"tasks",view:"treview",id:el.dataset.id})},
 tkrf(el){setR({...R(),rf:el.dataset.v})},
 async tktoggle(el){const r=await db.from("tamil_tasks").update({status:el.dataset.s}).eq("id",el.dataset.id);if(r.error)return toast(v19msg(r.error));render()},
 async tkdel(el){if(!confirm("Remove this task and all students' answers to it?"))return;const r=await db.from("tamil_tasks").delete().eq("id",el.dataset.id);if(r.error)return toast(v19msg(r.error));toast("Removed.");render()}});
Object.assign(FORM,{
 async tmtask(f,d){const lines=k=>String(d.get(k)||"").split("\n").map(x=>x.trim()).filter(Boolean);const qs=lines("questions"),gd=lines("guide");
  if(!qs.length)return toast("Add at least one answer box.");
  const r=await db.from("tamil_tasks").insert({title:String(d.get("title")).trim(),unit:String(d.get("unit")||"").trim()||null,level:d.get("level"),mode:d.get("mode"),minutes:+d.get("minutes")||null,kind:d.get("kind"),
   intro:String(d.get("intro")||"").trim()||null,guide:gd.length?[{h:"Instructions",items:gd}]:[],questions:qs,status:"published"});
  if(r.error)return toast(v19msg(r.error));toast("Task added. Tamil students can see it now.");render()},
 async tkreview(f,d){const sc=d.get("score");const r=await db.rpc("tamil_task_review",{p_task:f.dataset.task,p_student:f.dataset.student,p_feedback:String(d.get("feedback")||""),p_score:sc===""?null:+sc});
  if(r.error)return toast(v19msg(r.error));toast("Feedback sent.");render()}});

/* ---- quizzes: set the unit and level of a Tamil quiz or assessment ---- */
async function tmTestsAdmin(){
 const {acts,atts}=await tmActs();const units=[...new Set(acts.map(a=>a.unit).filter(Boolean))];
 const lv=cur=>`<option value="">No level</option>`+LEVELS.filter(l=>l[0]!=="Read").map(l=>`<option value="${l[0]}" ${cur===l[0]?"selected":""}>${l[1]}</option>`).join("");
 const row=a=>{const n=new Set(atts.filter(t=>t.activity_id===a.id).map(t=>t.student_id)).size;
  return `<div class="card activity tm-row"><div class="badge">${a.purpose==="tamil_assessment"?"Assessment":"Quiz"}</div><div class="info"><b>${esc(a.title)}</b><div class="muted small">${(a.questions||[]).length} questions · ${n} student${n===1?"":"s"} done</div>
   <form data-form="tmactunit" data-id="${a.id}" class="tm-unitform"><input name="unit" list="tmActUnits" value="${esc(a.unit||"")}" placeholder="Unit" aria-label="Unit"><select name="level" aria-label="Level">${lv(a.level)}</select><button class="soft">Save</button></form></div>
   <span class="chip ${a.status==="published"?"c-Completed":""}">${a.status==="published"?"Published":"Draft"}</span><button type="button" class="soft" data-act="libedit2" data-id="${a.id}">Open</button></div>`};
 return `<div class="card stack"><p class="muted">Build these in <b>My library → Tamil students</b>, with the same question types and import as the research activities. <b>Assessment</b>: one attempt, answers checked at the end. <b>Quiz</b>: as many attempts as they like, with the answer and explanation after each question. Give each one a unit and a level so it appears in the right place on the unit page.</p>
 <div class="createbar">${[["quiz","✎","Quiz or assessment","Multiple choice, true/false, assertion-reason, matching"],["reading","☰","Reading passage","A passage with questions beside it"]].map(c=>`<button type="button" class="createtile" data-act="tnew" data-k="${c[0]}"><i>${c[1]}</i><b>${c[2]}</b><span>${c[3]}</span></button>`).join("")}</div>
 <div class="actions" style="margin-top:0"><button type="button" class="outline" data-act="tlib">Open My library → Tamil students</button></div></div>
 <datalist id="tmActUnits">${units.map(u=>`<option value="${esc(u)}">`).join("")}</datalist>
 <div class="stack" style="margin-top:14px">${acts.map(row).join("")||'<div class="empty">No Tamil assessments or quizzes yet.</div>'}</div>`}
FORM.tmactunit=async(f,d)=>{const r=await db.from("activities").update({unit:String(d.get("unit")||"").trim()||null,level:d.get("level")||null}).eq("id",f.dataset.id);if(r.error)return toast(v19msg(r.error));toast("Saved.")};

/* ---------- v19e: Tamil students' portal on the landing page, the Portals page and the menu ---------- */
function tamilLanding(){
 return `<div class="tm-land tm-land-page"><span class="tm-land-mark" aria-hidden="true">அ→A</span><div class="tm-land-text"><div class="tm-land-eye">FOR TAMIL DEPARTMENT STUDENTS</div><h2>Tamil General English Portal</h2><p>General English for Tamil Department students. This portal is separate from the research.</p></div></div>
 <div class="tm-land-grid"><div>${tamilAuthCard()}</div><div class="card tm-land-what"><h3>What you will find inside</h3><ul>
  <li><b>Units</b> with a text to read, vocabulary, exercises from K1 to K5, practical activities and a reflection</li>
  <li><b>Flipbooks</b> you can turn page by page, with read aloud</li><li><b>Videos</b>: short lessons</li>
  <li><b>Quizzes</b> with the answer and explanation after each question, and one-attempt <b>assessments</b></li>
  <li><b>Writing tasks</b> your professor reads and comments on</li><li><b>Live quiz</b> in class with a code</li></ul>
  <p class="muted small">Your password is your last name followed by your year of birth, for example Selvam2006.</p></div></div>`}
ACT.tland=el=>{S.tm=el.dataset.v==="register"?"register":"login";go("tamil");setTimeout(()=>window.scrollTo(0,0),200)};

/* =====================================================================
   v20: Tamil portal in the site's own style; flip textbook (drag the page,
   paper sound, read aloud, tap a word); vocabulary with the teacher's own
   voice; K6 Creating with document formats
   ===================================================================== */
TABS.tamil=[["thome","Home"],["tunits","Units"],["tall","Library"],["ttasks","Tasks"],["tvocab","Words"],["tlive","Live quiz"],["profile","Account"],
 ["tflip","Flipbooks",1],["tvideo","Videos",1],["tassess","Assessments",1],["tquiz","Quizzes",1]];
TI.cards='<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 012 2v12"/>';
TI.sound='<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 010 7"/>';
TI.mute='<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/>';
TI.mic='<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>';
TI.ra='<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>';
TI.toc='<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>';
TI.eye='<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
if(!LEVELS.some(l=>l[0]==="K6")){LEVELS.splice(LEVELS.findIndex(l=>l[0]==="K5")+1,0,["K6","K6 Creating","Create your own documents in the correct format.","pencil"]);LV.K6=LEVELS.find(l=>l[0]==="K6")}
const TT6={flipbook:"c1",video:"c2",assessment:"c3",quiz:"c4",task:"c6"};

/* ---------- items and cards (compact) ---------- */
function tmItems(st){
 const M=(st.media||[]).map(m=>({id:m.id,type:m.section==="video"?"video":"flipbook",title:m.title,intro:m.intro,skill:null,created_at:m.created_at,url:m.url,unit:m.unit||null,book:m.book_url||null}));
 const A=(st.activities||[]).map(a=>({id:a.id,type:a.purpose==="tamil_assessment"?"assessment":"quiz",title:a.title,intro:a.intro,skill:a.skill,created_at:a.created_at,n:a.n,a,unit:a.unit||null,level:a.level||null}));
 const K=(st.tasks||[]).map(k=>({id:k.id,type:"task",title:k.title,intro:k.intro,skill:"Writing",created_at:k.created_at,n:(k.questions||[]).length,k,unit:k.unit||null,level:k.level||null}));
 return [...M,...A,...K]}
function tmStatus(it){
 if(it.a){const d=tmDone(it.a),open=(it.a.attempts||[]).some(t=>t.status==="open");
  if(it.type==="assessment"&&d.length){const l=d.slice(-1)[0];return [`<span class="tmc-st ok">Done · ${l.score}/${l.total}</span>`,true]}
  return [open?'<span class="tmc-st go">In progress</span>':d.length?`<span class="tmc-st ok">Best ${Math.round(tmBest(it.a))}%</span>`:it.type==="assessment"?'<span class="tmc-st go">To do</span>':"",false]}
 if(it.k){const s=tmTaskState(it.k),r=it.k.response;
  return [s==="reviewed"?`<span class="tmc-st ok">Reviewed${r.score!=null?` · ${r.score}/10`:""}</span>`:s==="submitted"?'<span class="tmc-st ok">Submitted</span>':s==="draft"?'<span class="tmc-st go">Draft</span>':"",false]}
 return ["",false]}
function tmCard(it){
 const [lab,ic,tab]=TT[it.type],[st,locked]=tmStatus(it);
 const act=it.a?`data-act="tstart2" data-t="${tab}"`:it.k?`data-act="topen2" data-t="ttasks" data-v="task"`:`data-act="topen2" data-t="${tab}" data-v="${it.type==="video"?"watch":"book"}"`;
 const lv=it.level&&LV[it.level]?LV[it.level][1]:"";
 const meta=[lab,lv,it.a?`${it.n} question${it.n===1?"":"s"}`:it.k?(it.k.kind==="format"?"Format":`${it.n} answer${it.n===1?"":"s"}`):""].filter(Boolean).join(" · ");
 return `<${locked?"div":"button type=\"button\""} class="tmc" ${locked?"":act} data-id="${it.id}"><span class="tmc-ic ${TT6[it.type]}">${ti(ic,18)}</span><span class="tmc-b"><b>${esc(it.title)}</b><small>${esc(meta)}</small></span>${st}</${locked?"div":"button"}>`}

/* ---------- home ---------- */
async function tamilHome2(){
 const st=await tmLoad(),me=st.student||{},items=tmItems(st),A=st.activities;
 const pend=A.filter(a=>a.purpose==="tamil_assessment"&&!tmDone(a).length).length,sv=lgSaved();
 const fb=items.filter(i=>i.k&&tmTaskState(i.k)==="reviewed"&&i.k.response.reviewed_at&&Date.now()-new Date(i.k.response.reviewed_at)<14*864e5).length;
 const units=tmUnits(items),cnt=k=>items.filter(i=>i.type===k).length;
 const q=(k,l,ic,n,t)=>`<button type="button" class="tmq" data-act="${t?"tlib":"tgo"}" data-k="${k}"><span class="tmc-ic ${TT6[k]||"c5"}">${ti(ic,16)}</span><span>${l}</span>${n!=null?`<em>${n}</em>`:""}</button>`;
 const recent=[...items].sort((a,b)=>String(b.created_at||"").localeCompare(String(a.created_at||""))).slice(0,5);
 return `${sv?`<div class="card lg-resume"><div><div class="eyebrow">YOUR QUIZ IS STILL ON</div><h3>${esc(sv.title||"Live quiz")}</h3></div><button type="button" class="primary" data-act="lgresume">Resume quiz →</button></div>`:""}
 <section class="tmh"><div><div class="eyebrow">TAMIL GENERAL ENGLISH PORTAL</div><h1>Vanakkam, ${esc((profile?.full_name||"").split(" ")[0]||"friend")}</h1><p class="muted">${esc(me.roll_no||"")}${me.department?` · ${esc(me.department)}`:""}${me.year?` · ${tmYr(me.year)} Year`:""}</p></div>
  ${tmSearch20("")}</section>
 ${pend||fb?`<div class="tmn">${pend?`<span>${ti("check",16)} ${pend} assessment${pend>1?"s":""} to do</span>`:""}${fb?`<button type="button" class="linklike" data-act="tgo" data-k="ttasks">${ti("pencil",16)} New feedback on ${fb} task${fb>1?"s":""}</button>`:""}</div>`:""}
 ${units.length?`<section class="tms"><div class="tms-h"><h2>Continue your unit</h2><button type="button" class="linklike" data-act="tgo" data-k="tunits">All units</button></div><div class="tmu-row">${units.map(([u,L])=>tmUnitCard(u,L)).join("")}</div></section>`:""}
 <section class="tms"><div class="tms-h"><h2>Library</h2></div><div class="tmq-row">${q("flipbook","Books","book",cnt("flipbook"),1)}${q("video","Videos","video",cnt("video"),1)}${q("quiz","Quizzes","quiz",cnt("quiz"),1)}${q("assessment","Tests","check",cnt("assessment"),1)}${q("ttasks","Tasks","pencil",cnt("task"))}${q("tvocab","Words","cards",(st.vocab||[]).length)}${q("tlive","Live quiz","live",null)}</div></section>`}
ACT.tlib=el=>{RUN.st=null;S.tab="tall";S.r={t:el.dataset.k};buildNav();render();window.scrollTo(0,0)};
function tmUnitCard(u,L){const doable=L.filter(i=>i.a||i.k),done=doable.filter(tmDoneItem).length,pct=doable.length?Math.round(done/doable.length*100):0;const [no,...rest]=u.split(":");
 return `<button type="button" class="tmu-card" data-act="tunit" data-v="${esc(u)}"><span class="tmu-no">${esc(no.trim())}</span><b>${esc((rest.join(":")||u).trim())}</b><span class="tmu-bar" aria-hidden="true"><i style="width:${pct}%"></i></span><span class="tmu-meta">${done} of ${doable.length} done · ${pct}%</span></button>`}

/* ---------- units ---------- */
async function tamilUnits(){
 const r=R(),st=await tmLoad(),items=tmItems(st),units=tmUnits(items);
 if(r.view==="unit"){const L=items.filter(i=>i.unit===r.id);if(!L.length)return '<div class="card">This unit is not available.</div>';
  const doable=L.filter(i=>i.a||i.k),done=doable.filter(tmDoneItem).length,pct=doable.length?Math.round(done/doable.length*100):0;
  const lvls=LEVELS.filter(l=>L.some(i=>tmLevelOf(i)===l[0])),other=L.filter(i=>!LV[tmLevelOf(i)]);
  const words=(st.vocab||[]).filter(v=>v.unit===r.id);
  const sec=(key,title,desc,list,extra="")=>{const d=list.filter(tmDoneItem).length,n=list.filter(i=>i.a||i.k).length;
   return `<section class="tmu-sec" id="lv-${esc(key).replace(/\s+/g,"-")}"><div class="tmu-sh"><div><h2>${esc(title)}</h2><p class="muted">${esc(desc)}</p></div>${n?`<span class="tmc-st ${d===n?"ok":""}">${d}/${n}</span>`:""}</div><div class="tmc-list">${extra}${list.map(tmCard).join("")}</div></section>`};
  const wordsCard=words.length?`<button type="button" class="tmc" data-act="tgo" data-k="tvocab"><span class="tmc-ic c5">${ti("cards",18)}</span><span class="tmc-b"><b>Word bank: ${words.length} words</b><small>Meaning · pronunciation · how to use · flashcards</small></span></button>`:"";
  return `<button type="button" class="tmd-back" data-act="tgo" data-k="tunits">${ti("left",16)} All units</button>
   <div class="card tmu-head"><div><div class="eyebrow">${esc(r.id.split(":")[0])}</div><h1>${esc((r.id.split(":").slice(1).join(":")||r.id).trim())}</h1><p class="muted">${L.length} items · ${done} of ${doable.length} done</p></div><div class="tmu-ring" style="--p:${pct}"><b>${pct}%</b></div></div>
   <div class="tmu-steps" role="navigation" aria-label="Levels">${lvls.map(l=>`<button type="button" data-act="tjump" data-v="lv-${l[0].replace(/\s+/g,"-")}">${esc(l[0])}</button>`).join("")}</div>
   ${lvls.map(l=>sec(l[0],l[1],l[2],L.filter(i=>tmLevelOf(i)===l[0]),l[0]==="Vocabulary"?wordsCard:"")).join("")}${other.length?sec("More","More","Other material in this unit.",other):""}`}
 return `<div class="head"><div class="eyebrow">TAMIL GENERAL ENGLISH PORTAL</div><h1>Units</h1><p>Each unit has a book to read, vocabulary, exercises from K1 to K6, practical activities and a reflection.</p></div>
  <div class="tmu-row">${units.map(([u,L])=>tmUnitCard(u,L)).join("")||'<div class="empty">No units yet.</div>'}</div>`}

/* ---------- library (all items) with a compact filter bar ---------- */
async function tmResults2(types,label){
 const r=R(),st=await tmLoad(),all=tmItems(st);let items=all.filter(i=>types.includes(i.type));
 const multi=types.length>1,f=multi&&r.t&&r.t!=="all"?r.t:null,un=r.unit||null,stt=r.st||null,q=(r.q||"").trim().toLowerCase();
 if(f)items=items.filter(i=>i.type===f);if(un)items=items.filter(i=>i.unit===un);
 if(q)items=items.filter(i=>`${i.title} ${i.intro||""} ${i.skill||""} ${i.unit||""} ${i.level||""}`.toLowerCase().includes(q));
 if(stt)items=items.filter(i=>(i.a||i.k)&&(stt==="done"?tmDoneItem(i):!tmDoneItem(i)));
 const units=[...new Set(all.filter(i=>types.includes(i.type)).map(i=>i.unit).filter(Boolean))];
 const chip=(k,v,l,on)=>`<button type="button" class="tmf ${on?"on":""}" data-act="tfilt" data-f="${k}" data-v="${esc(v)}">${l}</button>`;
 const byLevel=types.length===1&&types[0]==="task";
 const groups=byLevel?[...LEVELS.map(l=>[l[1],items.filter(i=>i.level===l[0])]),["More",items.filter(i=>!LV[i.level])]].filter(g=>g[1].length):[[null,items]];
 return `<div class="head"><div class="eyebrow">TAMIL GENERAL ENGLISH PORTAL</div><h1>${esc(label)}</h1></div>
  ${multi?tmSearch20(r.q):""}
  <div class="tmf-bar">${multi?chip("t","","All",!f)+Object.entries(TT).map(([k,v])=>chip("t",k,tmPl(v[0]),f===k)).join(""):""}
   ${units.length>1?`<select data-chg="tsel" data-f="unit" aria-label="Unit"><option value="">All units</option>${units.map(u=>`<option ${un===u?"selected":""}>${esc(u)}</option>`).join("")}</select>`:""}
   <select data-chg="tsel" data-f="st" aria-label="Progress"><option value="">Any progress</option><option value="new" ${stt==="new"?"selected":""}>Not done yet</option><option value="done" ${stt==="done"?"selected":""}>Done</option></select></div>
  ${groups.map(([g,L])=>`${g?`<h2 class="tmf-g">${esc(g)}</h2>`:""}<div class="tmc-list">${L.map(tmCard).join("")}</div>`).join("")||`<div class="empty">${q||f||stt||un?"Nothing matches. Try another filter.":"Nothing here yet."}</div>`}`}
const tmSearch20=(q)=>`<form data-form="tsearch" class="tms-search" role="search">${ti("search",18)}<input type="search" name="q" value="${esc(q||"")}" placeholder="Search books, quizzes, tasks" aria-label="Search"><button class="primary">Search</button></form>`;
Object.assign(TAB,{tall:tmWrap(()=>tmResults2(["flipbook","video","assessment","quiz","task"],"Library")),
 tassess:tmWrap(()=>R().view==="run"?RUN.page():tmResults2(["assessment"],"Tests")),tquiz:tmWrap(()=>R().view==="run"?RUN.page():tmResults2(["quiz"],"Quizzes")),
 tflip:tmWrap(async()=>{const r=R();if(r.view==="book"){const st=await tmLoad(),m=st.media.find(x=>x.id===r.id);return m?tmDetail(m,st):'<div class="card">Not available.</div>'}return tmResults2(["flipbook"],"Books")}),
 tvideo:tmWrap(async()=>{const r=R();if(r.view==="watch"){const st=await tmLoad(),m=st.media.find(x=>x.id===r.id);return m?tmDetail(m,st):'<div class="card">Not available.</div>'}return tmResults2(["video"],"Videos")})});
FORM.tsearch=(f,d)=>{RUN.st=null;S.tab="tall";S.r={q:String(d.get("q")||"").trim()};buildNav();render();window.scrollTo(0,0)};

/* ---------- book and video page ---------- */
async function tmDetail(m,st){
 const isV=m.section==="video",back=`<button type="button" class="tmd-back" data-act="tgo" data-k="${m.unit?"tunits":isV?"tvideo":"tflip"}">${ti("left",16)} ${m.unit?"Back":isV?"All videos":"All books"}</button>`;
 const head=`<div class="tmd-head"><span class="tmc-ic ${isV?"c2":"c1"}">${ti(isV?"video":"book",18)}</span><div><h1>${esc(m.title)}</h1>${m.intro?`<p class="muted">${esc(m.intro)}</p>`:""}</div><button type="button" class="soft tmd-sh" data-act="tshare" data-n="${esc(m.title)}">${ti("share",16)}<span>Share</span></button></div>`;
 if(m.book_url){S.after=()=>bookStart(m);return back+head+bookShell()}
 const u=await tmUrl(m);let body;
 if(isV)body=`<div class="card">${await tmPlayer(m)}</div>`;
 else if(u&&tmIsPdf(m,u)){S.after=()=>fbStart(m.id,u);body=`<div class="card tmd-reader" id="tmReader"><div class="tmd-tools"><span class="tmd-page"><input id="fbPageIn" type="number" min="1" value="1" data-chg="fbjump" aria-label="Page number"> / <b id="fbTotal">…</b></span><span class="tmd-nav"><button type="button" class="outline" data-act="fbgo" data-d="-1" id="fbPrev" disabled aria-label="Previous page">${ti("left",18)}</button><button type="button" class="primary" data-act="fbgo" data-d="1" id="fbNext" disabled aria-label="Next page">${ti("right",18)}</button></span></div><div class="fbook" id="fbook"><div class="fb-stage" id="fbStage"><canvas id="fbCanvas" aria-label="Book page"></canvas><div class="fb-load" id="fbLoad">Opening…</div></div></div><p class="tmd-prog" id="fbNum"></p></div>`}
 else{const d=driveId(u),src=d?`https://drive.google.com/file/d/${d}/preview`:u;body=src&&/^https:\/\//i.test(src)?`<div class="fb-embed"><iframe src="${esc(src)}" title="${esc(m.title)}" allow="fullscreen" allowfullscreen loading="lazy"></iframe></div>`:'<div class="card">This book could not be opened.</div>'}
 return back+head+body}

/* ---------- the flip textbook ---------- */
const BK={pf:null,book:null,url:null,page:0,n:0,sound:true,ctx:null,snd:false,unit:null,reading:false};
try{BK.sound=localStorage.getItem("llc_bk_sound")!=="0"}catch(e){}
const bookShell=()=>`<div class="bk-wrap" id="bkWrap"><div class="bk-tools">
  ${raOK()?`<button type="button" class="bk-btn bk-ra" id="bkRa" data-act="bkRead">${ti("ra",16)}<span>Read aloud</span></button><select data-chg="raRate" aria-label="Reading speed"><option value="0.8" ${RA.rate<1?"selected":""}>Slow</option><option value="1" ${RA.rate==1?"selected":""}>Normal</option><option value="1.2" ${RA.rate>1?"selected":""}>Fast</option></select><select data-chg="raVoice" aria-label="Voice"><option value="female" ${RA.voice==="female"?"selected":""}>Female</option><option value="male" ${RA.voice==="male"?"selected":""}>Male</option></select>`:""}
  <button type="button" class="bk-btn" data-act="bkSound" id="bkSnd" aria-label="Page sound">${ti(BK.sound?"sound":"mute",16)}</button>
  <span class="bk-nav"><button type="button" class="bk-btn" data-act="bkGo" data-d="-1" aria-label="Previous page">${ti("left",16)}</button>
   <form class="bk-pg" data-form="bkPg" novalidate><label for="bkPg" class="sr-only">Go to page</label><input id="bkPg" name="p" type="number" inputmode="numeric" min="1" placeholder="…" aria-label="Page number"><span id="bkOf">/ …</span></form>
   <button type="button" class="bk-btn" data-act="bkGo" data-d="1" aria-label="Next page">${ti("right",16)}</button></span>
  <button type="button" class="bk-btn" data-act="bkContents" aria-label="Contents" title="Contents">${ti("toc",16)}</button>
  <button type="button" class="bk-btn" data-act="bkFull" aria-label="Full screen">${ti("full",16)}</button></div>
 <div class="bk-stage" id="bkStage"><div class="bk-load" id="bkLoad">Opening the book…</div></div>
 <p class="bk-hint muted small">Type a page number, open the contents, drag a page corner or swipe. Tap an <span class="vw-demo">underlined word</span> to hear it and see its meaning.</p></div>`;
function loadPageFlip(){if(window.St&&window.St.PageFlip)return Promise.resolve(window.St);
 return new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/page-flip@2.0.7/dist/js/page-flip.browser.js";s.onload=()=>res(window.St);s.onerror=()=>rej(new Error("The book could not load. Check your internet connection."));document.head.appendChild(s)})}
function vocabFor(unit){return (TM.st?.vocab||[]).filter(v=>!unit||v.unit===unit)}
function vocabRegex(list){const alts=[];list.forEach(v=>{String(v.word).split(/\s*[()\/]\s*/).map(x=>x.trim()).filter(x=>x.length>2).forEach(x=>alts.push([x,v.id]))});
 alts.sort((a,b)=>b[0].length-a[0].length);return {alts,re:alts.length?new RegExp("\\b("+alts.map(a=>a[0].replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")(s|es)?\\b","i"):null}}
function bkBlock(b,base,H,vmap){
 const hid=b.hid!=null?` data-hid="${b.hid}"`:"";
 switch(b.t){
  case "h1":return `<h1 class="bk-h1"${hid}>${esc(b.x)}</h1>`;
  case "h2":return `<h2 class="bk-h2"${hid}>${esc(b.x)}</h2>`;
  case "h3":return `<h3 class="bk-h3"${hid}>${esc(b.x)}</h3>`;
  case "say":return b.cont?`<p class="bk-say bk-cont">${esc(b.x)}</p>`:`<p class="bk-say"><b class="bk-who bk-${b.c!=null?"c"+(b.c%6):b.who==="Manager"?"m":"s"}">${esc(b.who)}</b> ${esc(b.x)}</p>`;
  case "img":{const mw=(BK.W||400)-2*bkPad(BK.W||400),k=Math.min(mw/b.w,H*.34/b.h,1),iw=Math.floor(b.w*k),ih=Math.floor(b.h*k); /* exact size, so the page is measured right before the picture loads */
   return `<figure class="bk-fig"><img src="${base}${b.src}" width="${iw}" height="${ih}" alt="${esc(b.cap||"")}" style="width:${iw}px;height:${ih}px;max-width:100%">${b.cap?`<figcaption>${esc(b.cap)}</figcaption>`:""}</figure>`}
  case "ul":case "ol":return `<${b.t} class="bk-list"${b.t==="ol"&&b.start>1?` start="${b.start}"`:""}>${b.items.map(i=>`<li>${i}</li>`).join("")}</${b.t}>`;
  case "table":{const tick=b.head.map((h,i)=>i>0&&b.rows.every(r=>String(r[i]||"").trim().length<=2));
   return `<table class="bk-tab"><thead><tr>${b.head.map((h,i)=>`<th${tick[i]?' class="bk-tick"':""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map((c,i)=>`<td${tick[i]?' class="bk-tick"':""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`}
  case "vocab":{const v=vmap[String(b.w).toLowerCase()];return `<div class="bk-voc">${v?`<button type="button" class="vw vw-head" data-act="vw" data-id="${v.id}">${esc(b.w)}</button>`:`<b>${esc(b.w)}</b>`}${v&&v.ipa?` <span class="bk-ipa">${esc(v.ipa)}</span>`:""}<span>${esc(b.m)}</span><i>${esc(b.e)}</i></div>`}
  default:return `<p${b.cont?' class="bk-cont"':""}>${b.h||esc(b.x||"")}</p>`}}
/* split inline html (only <b>, <i>) after k words, closing and reopening tags */
function bkWords(h){const tk=String(h).split(/(<[^>]+>)/).flatMap(p=>p.startsWith("<")?[p]:p.split(/(\s+)/)).filter(x=>x!=="");
 const n=tk.filter(t=>!t.startsWith("<")&&t.trim()).length;
 const cut=k=>{let w=0,i=0;const st=[];for(;i<tk.length;i++){const t=tk[i];if(t.startsWith("</"))st.pop();else if(t.startsWith("<"))st.push(t.match(/^<(\w+)/)[1]);else if(t.trim()){if(w===k)break;w++}}
  const head=tk.slice(0,i).join("").trimEnd()+st.slice().reverse().map(x=>`</${x}>`).join(""),tail=st.map(x=>`<${x}>`).join("")+tk.slice(i).join("").trimStart();return [head,tail]};
 return {n,cut}}
function bkSplitter(b){
 if(b.t==="p"){const w=bkWords(b.h||esc(b.x||""));return w.n>=10?{n:w.n,min:4,make:k=>{const [a,r]=w.cut(k);return [{...b,h:a},{...b,h:r,cont:1}]}}:null}
 if(b.t==="say"){const w=String(b.x).split(/\s+/);return w.length>=10?{n:w.length,min:4,make:k=>[{...b,x:w.slice(0,k).join(" ")},{...b,x:w.slice(k).join(" "),cont:1}]}:null}
 if(b.t==="ul"||b.t==="ol"){const n=b.items.length;return n>1?{n,min:1,make:k=>[{...b,items:b.items.slice(0,k)},{...b,items:b.items.slice(k),start:(b.start||1)+k}]}:null}
 if(b.t==="table"){const n=b.rows.length;return n>1?{n,min:1,make:k=>[{...b,rows:b.rows.slice(0,k)},{...b,rows:b.rows.slice(k)}]}:null}
 return null}
const bkPad=W=>Math.round(W*.06);
const bkInStyle=W=>`--bkf:${bkFont(W)}px;padding:${bkPad(W)}px ${bkPad(W)}px ${Math.round(bkPad(W)*1.55)}px`;
/* fill each page to the bottom: paragraphs, dialogue, lists and tables continue on the next page */
function bkPaginate(book,W,H,base,unit){BK.W=W;
 const list=vocabFor(unit),vmap={};list.forEach(v=>vmap[String(v.word).toLowerCase()]=v);
 const meas=document.createElement("div");meas.className="bk-page";meas.style.cssText=`position:absolute;left:-10000px;top:0;width:${W}px;height:${H}px;visibility:hidden`;
 const inner=document.createElement("div");inner.className="bk-in";inner.style.cssText=bkInStyle(W);meas.appendChild(inner);document.body.appendChild(meas);
 const {re,alts}=vocabRegex(list);let seen=new Set(); /* words are underlined while the page is measured (a tappable word never breaks across lines) */
 const R=b=>bkBlock(b,base,H,vmap),isH=h=>/^<h[123]/.test(h);
 const mk=html=>{if(!re||isH(html))return [html,[]];const s2=new Set(seen),out=bkMark(html,re,alts,s2);return [out,[...s2].filter(x=>!seen.has(x))]};
 const pages=[];let cur=[];const deferred=[];
 const fits=()=>inner.scrollHeight<=inner.clientHeight+1;
 const tryAdd=html=>{const [m,ids]=mk(html);inner.insertAdjacentHTML("beforeend",m);if(fits()){cur.push(m);ids.forEach(x=>seen.add(x));return true}inner.lastElementChild.remove();return false};
 const force=html=>{const [m,ids]=mk(html);inner.insertAdjacentHTML("beforeend",m);cur.push(m);ids.forEach(x=>seen.add(x))};
 const hasContent=()=>cur.some(h=>!isH(h));
 const newPage=()=>{const carry=[];while(cur.length&&isH(cur[cur.length-1]))carry.unshift(cur.pop());
  if(cur.length)pages.push(cur.join(""));cur=carry;inner.innerHTML=carry.join("");seen=new Set();
  deferred.splice(0).forEach(b=>{const h=R(b);if(!tryAdd(h))force(h)})};
 const place=b=>{const html=R(b);if(tryAdd(html))return;
  const sp=bkSplitter(b);
  if(sp){let lo=sp.min,hi=sp.n-sp.min,best=0;
   while(lo<=hi){const mid=(lo+hi)>>1;inner.insertAdjacentHTML("beforeend",mk(R(sp.make(mid)[0]))[0]);const ok=fits();inner.lastElementChild.remove();if(ok){best=mid;lo=mid+1}else hi=mid-1}
   if(best){const [a,r]=sp.make(best);force(R(a));newPage();return place(r)}}
  if(hasContent()){newPage();return place(b)}
  force(html)};
 let hid=0;const heads=[];
 for(const b0 of book.blocks){const b={...b0};
  if(/^h[123]$/.test(b.t)){b.hid=hid++;heads.push({id:b.hid,t:b.t,x:b.x});if(deferred.length&&hasContent())newPage()}
  if(b.t==="img"&&hasContent()){const h=R(b);if(!tryAdd(h))deferred.push(b);continue} /* a picture that does not fit waits; the text keeps flowing */
  place(b)}
 if(deferred.length)newPage();
 if(cur.length)pages.push(cur.join(""));
 /* contents page */
 const where=id=>pages.findIndex(p=>p.includes(` data-hid="${id}"`));
 const mkToc=all=>`<h2 class="bk-h2">Contents</h2><ol class="bk-toc">${heads.filter(h=>h.t==="h2"||(all&&h.t==="h3"&&/^K\d/.test(h.x))).map(h=>`<li class="${h.t}"><button type="button" class="bk-tocl" data-act="bkTo" data-p="${where(h.id)+2}"><span>${esc(h.x.replace(/^UNIT I:\s*/i,""))}</span><i></i><b>${where(h.id)+2}</b></button></li>`).join("")}</ol>`;
 inner.innerHTML=mkToc(true);const toc=fits()?inner.innerHTML:mkToc(false);meas.remove();
 return {pages:[toc,...pages]}}
function bkMark(html,re,alts,seen=new Set()){ /* underline the first use of each word on a page */
 const box=document.createElement("div");box.innerHTML=html;
 const walk=n=>{for(const c of [...n.childNodes]){if(c.nodeType===3){let m,frag=null,last=0;const s=c.nodeValue;
    const g=new RegExp(re.source,"gi");while((m=g.exec(s))){const hit=alts.find(a=>a[0].toLowerCase()===m[1].toLowerCase());if(!hit||seen.has(hit[1]))continue;seen.add(hit[1]);
     frag=frag||document.createDocumentFragment();frag.append(s.slice(last,m.index));const b=document.createElement("button");b.type="button";b.className="vw";b.dataset.act="vw";b.dataset.id=hit[1];b.textContent=m[0];frag.append(b);last=m.index+m[0].length}
    if(frag){frag.append(s.slice(last));c.replaceWith(frag)}}
   else if(c.nodeType===1&&!["BUTTON","FIGCAPTION","H1","H2","H3","B"].includes(c.tagName))walk(c)}};
 walk(box);return box.innerHTML}
const bkFont=W=>Math.max(11,Math.min(16,Math.round(W/29)));
function bkGoTo(p){if(!BK.pf)return;const last=BK.n-2,idx=Math.max(1,Math.min(last,Math.round(+p)||1)),cur=BK.pf.getCurrentPageIndex();
 if(Math.abs(idx-cur)<=2)BK.pf.flip(idx);else{paperSound();BK.pf.turnToPage(idx);BK.upd&&BK.upd()}}
async function bookStart(m){
 const stage=$("bkStage");if(!stage)return;
 try{
  const [St,book]=await Promise.all([loadPageFlip(),fetch(m.book_url,{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("The book file is missing.");return r.json()})]);
  if(!$("bkStage"))return;
  const cw=stage.clientWidth,vh=window.innerHeight,two=cw>=760;
  let W=two?Math.min(Math.floor(cw/2)-4,470):Math.min(cw-4,480),H=Math.round(W*1.414);
  const maxH=Math.max(400,vh-(two?130:150));if(H>maxH){H=maxH;W=Math.round(H/1.414)}
  const base=m.book_url.replace(/[^/]*$/,"");const {pages}=bkPaginate(book,W,H,base,m.unit);
  const [no,...rest]=(book.title||m.title).split(":");
  const cover=`<div class="bk-page bk-cover" data-density="hard"><div class="bk-cv"><span class="bk-cv-mark">அ→A</span><div class="bk-cv-no">${esc(no.trim())}</div><div class="bk-cv-t">${esc((rest.join(":")||no).trim())}</div><div class="bk-cv-s">Tamil General English Portal<br>Live Language Coach</div></div></div>`;
  const back=`<div class="bk-page bk-cover bk-back" data-density="hard"><div class="bk-cv"><div class="bk-cv-s">End of ${esc(no.trim())}</div><div class="bk-cv-t" style="font-size:1.4em">Well done!</div><div class="bk-cv-s">Try the quizzes and tasks in this unit.</div></div></div>`;
  const notes=`<h2 class="bk-h2">My notes</h2><div class="bk-lines"></div>`;
  const all=pages.length%2?[...pages,notes]:pages;
  const body=all.map((h,i)=>`<div class="bk-page" data-density="soft"><div class="bk-in" style="${bkInStyle(W)}">${h}</div><span class="bk-pn">${i+1}</span></div>`).join("");
  stage.innerHTML=`<div class="bk-book" id="bkBook" style="width:${two?W*2:W}px;height:${H}px">${cover}${body}${back}</div>`;
  if(BK.pf){try{BK.pf.destroy()}catch(e){}}
  let start=0;try{start=+localStorage.getItem("llc_bk_"+m.id)||0}catch(e){}
  BK.pf=new St.PageFlip($("bkBook"),{width:W,height:H,size:"fixed",showCover:true,usePortrait:!two,autoSize:true,maxShadowOpacity:.45,mobileScrollSupport:false,flippingTime:700,swipeDistance:25,clickEventForward:true,useMouseEvents:true,showPageCorners:true,startPage:Math.min(start,all.length),drawShadow:true});
  BK.pf.loadFromHTML(document.querySelectorAll("#bkBook .bk-page"));
  /* on a phone one page fills the screen: let go past the middle and the page turns (the library waits for the far edge) */
  const fc=BK.pf.flipController||BK.pf.getFlipController?.();if(fc&&fc.stopMove&&!fc.__half){const sm=fc.stopMove.bind(fc);fc.__half=1;fc.stopMove=function(){try{if(this.calc&&BK.pf.getOrientation()==="portrait"){const t=this.calc.getPosition(),e=this.getBoundsRect(),y=this.calc.getCorner()==="bottom"?e.height:0;return t.x<=e.pageWidth*.55?this.animateFlippingTo(t,{x:-e.pageWidth,y},true):this.animateFlippingTo(t,{x:e.pageWidth,y},false)}}catch(err){}return sm()}}
  BK.n=BK.pf.getPageCount();BK.id=m.id;BK.unit=m.unit;
  const upd=BK.upd=()=>{BK.page=BK.pf.getCurrentPageIndex();const last=BK.n-2,p=Math.min(BK.page,last),inp=$("bkPg"),of=$("bkOf");
   if(inp){if(document.activeElement!==inp)inp.value=BK.page===0?"":p;inp.placeholder=BK.page===0?"Cover":"";}if(of)of.textContent=`/ ${last}`;try{localStorage.setItem("llc_bk_"+BK.id,BK.page)}catch(e){}};
  BK.pf.on("flip",()=>{upd();if(RA.on&&BK.reading)setTimeout(bkSpeak,500)});
  BK.pf.on("changeState",e=>{if((e.data==="flipping"||e.data==="user_fold")&&!BK.snd){BK.snd=true;paperSound()}if(e.data==="read")BK.snd=false});
  upd();if(!two&&!document.fullscreenElement){const w=$("bkWrap");if(w)window.scrollTo({top:w.getBoundingClientRect().top+window.scrollY-78,behavior:"smooth"})}}
 catch(e){console.error(e);const l=$("bkLoad");if(l)l.textContent=e.message||"This book could not be opened."}}
FORM.bkPg=(f,d)=>{$("bkPg")?.blur();bkGoTo(d.get("p"));setTimeout(()=>BK.upd&&BK.upd(),50)};
Object.assign(ACT,{bkTo(el,e){e?.preventDefault?.();bkGoTo(el.dataset.p)},bkContents(){bkGoTo(1)}});
document.addEventListener("focusin",e=>{if(e.target.id==="bkPg")e.target.select()});
const _raRate20=CHG.raRate,_raVoice20=CHG.raVoice;
CHG.raRate=el=>{if($("bkBook")){RA.rate=+el.value||1;if(RA.on&&BK.reading)bkSpeak()}else _raRate20?.(el)};
CHG.raVoice=el=>{if($("bkBook")){RA.voice=el.value;if(RA.on&&BK.reading)bkSpeak()}else _raVoice20?.(el)};
function paperSound(){if(!BK.sound)return;try{const C=BK.ctx||(BK.ctx=new(window.AudioContext||window.webkitAudioContext)());if(C.state==="suspended")C.resume();
 const d=.42,n=Math.floor(C.sampleRate*d),buf=C.createBuffer(1,n,C.sampleRate),ch=buf.getChannelData(0);let crack=0;
 for(let i=0;i<n;i++){const t=i/n,env=Math.pow(Math.sin(Math.PI*Math.min(1,t*1.1)),1.4);if(Math.random()<.0009)crack=1;crack*=.96;ch[i]=(Math.random()*2-1)*(env*(.45+.55*(1-t))*.7+crack*.5)}
 const src=C.createBufferSource();src.buffer=buf;const bp=C.createBiquadFilter();bp.type="bandpass";bp.Q.value=.8;bp.frequency.setValueAtTime(3200,C.currentTime);bp.frequency.exponentialRampToValueAtTime(1100,C.currentTime+d);
 const hp=C.createBiquadFilter();hp.type="highpass";hp.frequency.value=500;const g=C.createGain();g.gain.value=.55;src.connect(bp);bp.connect(hp);hp.connect(g);g.connect(C.destination);src.start()}catch(e){}}
function bkVisibleText(){const pages=[...document.querySelectorAll("#bkBook .bk-page")],i=BK.pf?.getCurrentPageIndex()||0,two=BK.pf?.getOrientation()==="landscape";
 const idx=two&&i>0?[i,i+1]:[i];return idx.map(k=>pages[k]?.querySelector(".bk-in")?.innerText||"").join(" ").replace(/\s+/g," ").trim()}
function bkSpeak(){if(!RA.on||!$("bkBook"))return;speechSynthesis.cancel();const t=bkVisibleText();
 if(!t){if(BK.pf&&BK.page<BK.n-1){BK.pf.flipNext();return}RA.on=false;BK.reading=false;return bkRaBtn()}
 const u=new SpeechSynthesisUtterance(t);u.rate=RA.rate;u.lang="en-IN";const v=raVoice();if(v)u.voice=v;
 u.onend=()=>{if(!RA.on)return;if(BK.pf&&BK.pf.getCurrentPageIndex()<BK.n-1)BK.pf.flipNext();else{RA.on=false;BK.reading=false;bkRaBtn()}};speechSynthesis.speak(u)}
function bkRaBtn(){const b=$("bkRa");if(b){b.classList.toggle("on",RA.on);b.innerHTML=RA.on?`${ti("stop",16)}<span>Stop</span>`:`${ti("ra",16)}<span>Read aloud</span>`}}
Object.assign(ACT,{
 bkRead(){if(!raOK())return;RA.on=!RA.on;BK.reading=RA.on;bkRaBtn();if(RA.on)bkSpeak();else{try{speechSynthesis.cancel()}catch(e){}}},
 bkGo(el){if(!BK.pf)return;+el.dataset.d>0?BK.pf.flipNext():BK.pf.flipPrev()},
 bkSound(el){BK.sound=!BK.sound;try{localStorage.setItem("llc_bk_sound",BK.sound?"1":"0")}catch(e){}el.innerHTML=ti(BK.sound?"sound":"mute",16);if(BK.sound)paperSound()},
 bkFull(){const w=$("bkWrap");if(!w?.requestFullscreen)return toast("Full screen is not available on this device.");w.requestFullscreen().catch(()=>toast("Full screen is not available here."))}});
document.addEventListener("keydown",e=>{if(!$("bkBook")||!BK.pf||/input|textarea|select/i.test(e.target.tagName))return;if(e.key==="ArrowRight")BK.pf.flipNext();if(e.key==="ArrowLeft")BK.pf.flipPrev()});
document.addEventListener("fullscreenchange",()=>{const st=$("bkStage");if(st&&BK.id){const m=(TM.st?.media||[]).find(x=>x.id===BK.id);if(m)setTimeout(()=>bookStart(m),250)}});
const _render20=render;render=async function(){const r=await _render20();if(BK.pf&&!$("bkBook")){try{BK.pf.destroy()}catch(e){}BK.pf=null;if(BK.reading){RA.on=false;BK.reading=false;try{speechSynthesis.cancel()}catch(e){}}}return r};

/* ---------- a word: meaning, pronunciation, how to use it ---------- */
function vwFind(id){return (TM.st?.vocab||[]).find(v=>v.id===id)||(TM.vadmin||[]).find(v=>v.id===id)}
function vwSheet(v){document.querySelector(".vw-sheet")?.remove();const d=document.createElement("div");d.className="vw-sheet";
 d.innerHTML=`<div class="vw-card" role="dialog" aria-modal="true" aria-label="${esc(v.word)}"><button type="button" class="vw-x" data-act="vwclose" aria-label="Close">×</button>
  <div class="vw-top"><h3>${esc(v.word)}</h3>${v.pos?`<span class="vw-pos">${esc(v.pos)}</span>`:""}</div>
  <div class="vw-say">${v.ipa?`<span class="vw-ipa">${esc(v.ipa)}</span>`:""}<button type="button" class="primary vw-play" data-act="vwplay" data-id="${v.id}">${ti("speak",16)} ${v.audio_path?"Hear your teacher":"Hear it"}</button></div>
  <dl><dt>Meaning</dt><dd>${esc(v.meaning||"")}</dd>${v.example?`<dt>Example</dt><dd><i>${esc(v.example)}</i> <button type="button" class="linklike" data-act="vwex" data-id="${v.id}">${ti("speak",14)} Listen</button></dd>`:""}${v.usage?`<dt>How to use it</dt><dd>${esc(v.usage)}</dd>`:""}</dl></div>`;
 d.addEventListener("click",e=>{if(e.target===d)d.remove()});document.body.appendChild(d);d.querySelector(".vw-play")?.focus()}
async function vwPlay(v,text){
 if(!text&&v.audio_path){try{const s=await db.storage.from("materials").createSignedUrl(v.audio_path,3600);if(s.data?.signedUrl){const a=new Audio(s.data.signedUrl);await a.play();return}}catch(e){console.warn(e)}}
 if(!raOK())return toast("This device cannot speak the word.");speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text||String(v.word).replace(/\s*\(.*\)/,""));u.lang="en-IN";u.rate=text?.95:.8;const vo=raVoice();if(vo)u.voice=vo;speechSynthesis.speak(u)}
Object.assign(ACT,{
 vw(el,e){e?.preventDefault?.();e?.stopPropagation?.();const v=vwFind(el.dataset.id);if(v)vwSheet(v)},
 vwclose(){document.querySelector(".vw-sheet")?.remove()},
 vwplay(el){const v=vwFind(el.dataset.id);if(v)vwPlay(v)},
 vwex(el){const v=vwFind(el.dataset.id);if(v)vwPlay(v,v.example)}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelector(".vw-sheet")?.remove()});

/* ---------- Words tab: word bank and flashcards ---------- */
async function tamilVocab(){
 const r=R(),st=await tmLoad(),V=st.vocab||[];const units=[...new Set(V.map(v=>v.unit))];
 if(!V.length)return '<div class="head"><h1>Words</h1></div><div class="empty">No words yet.</div>';
 const un=r.unit||units[0],L=V.filter(v=>v.unit===un),q=(r.q||"").toLowerCase();
 const quizzes=tmItems(st).filter(i=>i.unit===un&&i.a&&i.level==="Vocabulary");
 if(r.view==="cards"){const i=Math.max(0,Math.min(L.length-1,+r.i||0)),v=L[i];
  return `<button type="button" class="tmd-back" data-act="tvback">${ti("left",16)} Word bank</button><div class="head"><div class="eyebrow">FLASHCARDS · ${i+1} OF ${L.length}</div><h1>${esc(un.split(":")[0])} words</h1></div>
   <div class="fc ${r.flip?"flip":""}" data-act="tvflip" role="button" tabindex="0" aria-label="Flip the card"><div class="fc-in"><div class="fc-f"><b>${esc(v.word)}</b>${v.ipa?`<span class="vw-ipa">${esc(v.ipa)}</span>`:""}<small>Tap to see the meaning</small></div>
    <div class="fc-b"><b>${esc(v.word)}</b><p>${esc(v.meaning)}</p>${v.example?`<p><i>${esc(v.example)}</i></p>`:""}</div></div></div>
   <div class="fc-actions"><button type="button" class="outline" data-act="tvcard" data-i="${i-1}" ${i?"":"disabled"} aria-label="Previous">${ti("left",16)}</button><button type="button" class="soft" data-act="vwplay" data-id="${v.id}">${ti("speak",16)} Hear it</button><button type="button" class="soft" data-act="vw" data-id="${v.id}">More</button><button type="button" class="outline" data-act="tvcard" data-i="${i+1}" ${i<L.length-1?"":"disabled"} aria-label="Next">${ti("right",16)}</button></div>`}
 const shown=L.filter(v=>!q||`${v.word} ${v.meaning}`.toLowerCase().includes(q));
 return `<div class="head"><div class="eyebrow">TAMIL GENERAL ENGLISH PORTAL</div><h1>Words</h1><p>Tap a word to see its meaning, hear it, and learn how to use it.</p></div>
  <div class="tmf-bar">${units.length>1?`<select data-chg="tsel" data-f="unit">${units.map(u=>`<option ${u===un?"selected":""}>${esc(u)}</option>`).join("")}</select>`:`<span class="tmf on">${esc(un)}</span>`}
   <button type="button" class="primary" data-act="tvcard" data-i="0">${ti("cards",16)} Flashcards</button>${quizzes.map(a=>`<button type="button" class="soft" data-act="tstart2" data-t="tquiz" data-id="${a.id}">${ti("quiz",16)} ${esc(a.title)}</button>`).join("")}</div>
  <form data-form="tvsearch" class="tms-search" role="search">${ti("search",18)}<input type="search" name="q" value="${esc(r.q||"")}" placeholder="Find a word" aria-label="Find a word"><button class="primary">Find</button></form>
  <div class="vw-grid">${shown.map(v=>`<button type="button" class="vw-tile" data-act="vw" data-id="${v.id}"><b>${esc(v.word)}</b>${v.ipa?`<span>${esc(v.ipa)}</span>`:""}<small>${esc(v.meaning)}</small>${v.audio_path?`<i title="Your teacher's voice">${ti("mic",14)}</i>`:""}</button>`).join("")||'<div class="empty">No word matches.</div>'}</div>`}
Object.assign(ACT,{tvcard(el){setR({...R(),view:"cards",i:+el.dataset.i,flip:0})},tvflip(){setR({...R(),flip:R().flip?0:1})},tvback(){setR({unit:R().unit})}});
FORM.tvsearch=(f,d)=>setR({...R(),q:String(d.get("q")||"").trim()});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList?.contains("fc")){e.preventDefault();ACT.tvflip()}});
TAB.tvocab=tmWrap(tamilVocab);

/* ---------- K6: write in the correct format ---------- */
const FMT={
 notice:{label:"Notice",fields:[["org","Name of the organisation"],["date","Date","date"],["heading","Heading (what the notice is about)"],["body","The notice: what, when, where, who, how to register","area"],["name","Name of the issuing authority"],["desig","Designation"]],
  view:v=>`<div class="fd fd-notice"><div class="fd-c fd-org">${v.org||"NAME OF THE ORGANISATION"}</div><div class="fd-c fd-box">NOTICE</div><div class="fd-r">${v.date||"Date"}</div><div class="fd-c fd-u">${v.heading||"HEADING"}</div><div class="fd-body">${v.body||"Body of the notice"}</div><div class="fd-sign">${v.name||"Name"}<br>${v.desig||"Designation"}</div></div>`},
 memo:{label:"Memo",fields:[["org","Name of the organisation"],["to","To"],["from","From"],["date","Date","date"],["subject","Subject"],["body","Message: the task, what it must contain, the deadline","area"],["initials","Initials / name of the sender"]],
  view:v=>`<div class="fd fd-memo"><div class="fd-c fd-org">${v.org||"NAME OF THE ORGANISATION"}</div><div class="fd-c fd-box">MEMORANDUM</div><table class="fd-t"><tr><th>To</th><td>${v.to||""}</td></tr><tr><th>From</th><td>${v.from||""}</td></tr><tr><th>Date</th><td>${v.date||""}</td></tr><tr><th>Subject</th><td>${v.subject||""}</td></tr></table><hr><div class="fd-body">${v.body||"Message"}</div><div class="fd-sign">${v.initials||"Initials"}</div></div>`},
 email:{label:"Email",fields:[["to","To (email address)"],["cc","Cc (optional)"],["subject","Subject line"],["salutation","Salutation, e.g. Dear Sir/Madam,"],["body","Message: purpose first, then details, then the request","area"],["closing","Closing, e.g. Yours sincerely,"],["name","Your name"],["desig","Designation / class"],["attach","Attachment (file name, optional)"]],
  view:v=>`<div class="fd fd-email"><div class="fd-mail"><div><span>To</span>${v.to||""}</div>${v.cc?`<div><span>Cc</span>${v.cc}</div>`:""}<div><span>Subject</span><b>${v.subject||""}</b></div>${v.attach?`<div><span>Attached</span>📎 ${v.attach}</div>`:""}</div><div class="fd-body">${v.salutation||"Salutation,"}\n\n${v.body||"Message"}\n\n${v.closing||"Closing,"}\n${v.name||"Name"}\n${v.desig||""}</div></div>`},
 letter:{label:"Letter",fields:[["from","Your address","area"],["date","Date","date"],["to","To: name, designation, organisation, address","area"],["subject","Subject"],["salutation","Salutation, e.g. Dear Sir/Madam,"],["body","Body: opening, main paragraph(s), closing paragraph","area"],["closing","Complimentary close, e.g. Yours faithfully,"],["name","Your name"],["encl","Enclosure (optional)"]],
  view:v=>`<div class="fd fd-letter"><div class="fd-r fd-pre">${v.from||"Your address"}</div><div class="fd-r">${v.date||"Date"}</div><div class="fd-pre">${v.to||"To,\nName, designation\nOrganisation\nAddress"}</div><div class="fd-sub"><b>Subject:</b> ${v.subject||""}</div><div class="fd-body">${v.salutation||"Dear Sir/Madam,"}\n\n${v.body||"Body of the letter"}</div><div class="fd-sign fd-l">${v.closing||"Yours faithfully,"}<br><br>${v.name||"Name"}</div>${v.encl?`<div class="fd-small">Encl.: ${v.encl}</div>`:""}</div>`},
 resume:{label:"Resume",fields:[["name","Full name"],["contact","Phone · Email · Place"],["objective","Career objective (2 lines)","area"],["education","Education: one per line (course, college, year, result)","area"],["skills","Skills: one per line","area"],["experience","Experience / internships: one per line","area"],["projects","Projects: one per line","area"],["achievements","Achievements: one per line","area"],["languages","Languages known"]],
  view:v=>{const L=(t,x)=>x?`<h4>${t}</h4><ul>${x.split("\n").filter(s=>s.trim()).map(s=>`<li>${s}</li>`).join("")}</ul>`:"";return `<div class="fd fd-resume"><div class="fd-name">${v.name||"YOUR NAME"}</div><div class="fd-c fd-small">${v.contact||"Phone · Email · Place"}</div><hr>${v.objective?`<h4>Career objective</h4><div>${v.objective}</div>`:""}${L("Education",v.education)}${L("Skills",v.skills)}${L("Experience and internships",v.experience)}${L("Projects",v.projects)}${L("Achievements",v.achievements)}${v.languages?`<h4>Languages known</h4><div>${v.languages}</div>`:""}</div>`}},
 report:{label:"Report",fields:[["title","Title of the report"],["by","Prepared by (name, designation)"],["date","Date","date"],["intro","Introduction: purpose, date, venue, resource person","area"],["activities","Activities: what happened","area"],["findings","Findings / participant feedback","area"],["conclusion","Conclusion: outcomes","area"],["recs","Recommendations","area"]],
  view:v=>`<div class="fd fd-report"><div class="fd-c fd-u">${v.title||"TITLE OF THE REPORT"}</div><div class="fd-small fd-c">${v.by||"Prepared by"} · ${v.date||"Date"}</div>${[["Introduction",v.intro],["Activities",v.activities],["Findings",v.findings],["Conclusion",v.conclusion],["Recommendations",v.recs]].map(([h,x])=>`<h4>${h}</h4><div class="fd-body">${x||""}</div>`).join("")}</div>`}};
const fmtEsc=v=>Object.fromEntries(Object.entries(v||{}).map(([k,x])=>[k,esc(String(x||""))]));
const fmtDate=s=>{if(!/^\d{4}-\d\d-\d\d$/.test(s||""))return s;const d=new Date(s+"T00:00");return d.toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})};
function fmtView(type,v){const F=FMT[type];if(!F)return "";const e=fmtEsc(v);if(e.date)e.date=fmtDate(v.date);return F.view(e)}
function fmtEditor(i,q,ans,locked){const F=FMT[q.format];if(!F)return "";const v=ans||{};
 return `<div class="fmt" data-fmt="${q.format}" data-i="${i}"><div class="fmt-p"><div class="fmt-tag">${ti("doc",14)} ${F.label} format</div>${q.prompt?`<p class="fmt-q">${esc(q.prompt)}</p>`:""}</div>
  <div class="fmt-g"><div class="fmt-form">${F.fields.map(([k,l,t])=>`<label>${esc(l)}${t==="area"?`<textarea data-fk="${k}" rows="${k==="body"?7:3}" ${locked?"readonly":""}>${esc(v[k]||"")}</textarea>`:`<input data-fk="${k}" type="${t==="date"?"date":"text"}" value="${esc(v[k]||"")}" ${locked?"readonly":""}>`}</label>`).join("")}</div>
  <div class="fmt-pv"><div class="fmt-pvh">${ti("eye",14)} How it looks</div><div class="fmt-paper" data-pv="${i}">${fmtView(q.format,v)}</div></div></div></div>`}
document.addEventListener("input",e=>{const f=e.target.closest?.(".fmt");if(!f)return;const v={};f.querySelectorAll("[data-fk]").forEach(x=>v[x.dataset.fk]=x.value);const p=f.querySelector(".fmt-paper");if(p)p.innerHTML=fmtView(f.dataset.fmt,v)});

/* ---------- task page: written answers, checklist, or a format ---------- */
async function tamilTasks(){
 const r=R();if(r.view!=="task")return tmResults2(["task"],"Writing tasks");
 const st=await tmLoad(),k=(st.tasks||[]).find(x=>x.id===r.id);if(!k)return '<div class="card">This task is no longer available.</div>';
 const resp=k.response||{},s=tmTaskState(k),ans=Array.isArray(resp.answers)?resp.answers:[],locked=s==="reviewed",kind=k.kind;
 const lv=k.level&&LV[k.level]?LV[k.level][1]:k.level||"Task";
 const fb=locked?`<div class="tmk-fb"><div class="tmk-fbh">${ti("pencil",18)} Feedback from your professor${resp.score!=null?`<span class="tmk-score">${resp.score}/10</span>`:""}</div><p>${esc(resp.feedback||"Reviewed.")}</p><small>${tmDate(resp.reviewed_at)}</small></div>`:"";
 const guide=(k.guide||[]).map(g=>`<details class="tmk-guide" ${(k.guide||[]).length<3?"open":""}><summary>${esc(g.h||"")}</summary><ul>${(g.items||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`).join("");
 const CH=["Yes","To some extent","Not yet"];
 const boxes=kind==="format"?(k.questions||[]).map((q,i)=>fmtEditor(i,typeof q==="string"?{format:q}:q,ans[i],locked)).join("")
  :kind==="checklist"?`<div class="tmk-chk">${(k.questions||[]).map((q,i)=>`<fieldset class="tmk-ci"><legend><span class="tmk-n">${i+1}</span>${esc(q)}</legend><div class="tmk-pills">${CH.map(c=>`<label><input type="radio" name="c${i}" value="${c}" ${ans[i]===c?"checked":""} ${locked?"disabled":""}><span>${c}</span></label>`).join("")}</div></fieldset>`).join("")}</div>`
  :(k.questions||[]).map((q,i)=>`<div class="tmk-q"><label for="tk${i}"><span class="tmk-n">${i+1}</span>${esc(q)}</label><textarea id="tk${i}" data-tk="${i}" rows="${/resume|report|letter|email|notice|memo|document/i.test(q)?7:4}" ${locked?"readonly":""} placeholder="Type your answer here">${esc(ans[i]||"")}</textarea></div>`).join("");
 const statusLine=s==="reviewed"?"Reviewed by your professor.":s==="submitted"?`Submitted on ${tmDate(resp.submitted_at)}. You can change it until your professor reviews it.`:s==="draft"?"Draft saved. Your professor sees it after you submit.":"Saved as a draft while you type.";
 TK.dirty=false;
 return `<button type="button" class="tmd-back" data-act="tgo" data-k="${k.unit?"tunits":"ttasks"}">${ti("left",16)} Back</button>
  <div class="tmd-head"><span class="tmc-ic c6">${ti(kind==="checklist"?"check":"pencil",18)}</span><div><h1>${esc(k.title)}</h1><p class="muted">${[k.unit&&k.unit.split(":")[0],lv,k.mode,k.minutes&&`${k.minutes} min`].filter(Boolean).map(esc).join(" · ")}</p></div></div>
  ${fb}${k.intro?`<p class="tmk-intro">${esc(k.intro)}</p>`:""}${guide?`<div class="tmk-guides">${guide}</div>`:""}
  <form id="taskForm" class="card tmk-form ${kind==="format"?"is-fmt":""}" data-id="${k.id}" data-kind="${kind}">${boxes}
   ${locked?"":`<div class="tmk-actions"><span id="tkSaved" class="muted small" role="status">${statusLine}</span><button type="button" class="outline" data-act="tksave">Save draft</button><button type="button" class="primary" data-act="tksubmit">${s==="submitted"?"Submit again":"Submit"}</button></div>`}</form>`}
function tkCollect(){const f=$("taskForm");if(!f)return null;const id=f.dataset.id,kind=f.dataset.kind;
 if(kind==="format")return {id,answers:[...f.querySelectorAll(".fmt")].map(b=>{const v={};b.querySelectorAll("[data-fk]").forEach(x=>v[x.dataset.fk]=x.value);return v})};
 if(kind==="checklist")return {id,answers:[...f.querySelectorAll("fieldset.tmk-ci")].map((x,i)=>f.querySelector(`input[name="c${i}"]:checked`)?.value||"")};
 return {id,answers:[...f.querySelectorAll("textarea[data-tk]")].map(t=>t.value)}}
async function tkSave(submit){const c=tkCollect();if(!c)return;clearTimeout(TK.timer);
 const filled=c.answers.some(a=>typeof a==="object"?Object.values(a).some(x=>String(x).trim()):String(a).trim());
 if(submit&&!filled)return toast("Write something before you submit.");
 const out=$("tkSaved");if(out)out.textContent="Saving…";
 const r=await db.rpc("tamil_task_save",{p_task:c.id,p_answers:c.answers,p_submit:!!submit});
 if(r.error){if(out)out.textContent="Not saved. Check your connection.";return toast(v19msg(r.error))}
 TK.dirty=false;const k=(TM.st?.tasks||[]).find(x=>x.id===c.id);if(k)k.response={...(k.response||{}),...r.data};
 if(submit){toast("Submitted. Your professor will read it.");render()}else if(out)out.textContent=`Draft saved at ${new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})}.`}

/* ---------- staff: review shows formats as documents ---------- */
async function tmReview(id){
 const [t,resp,roster]=await Promise.all([ok(db.from("tamil_tasks").select("*").eq("id",id).maybeSingle()),ok(db.from("tamil_responses").select("*").eq("task_id",id)),tmRoster()]);
 if(!t)return '<div class="card">Task not found.</div>';const P={};roster.forEach(s=>P[s.id]=s);
 const f=R().rf||"submitted",list=resp.filter(x=>f==="all"||x.status===f).sort((a,b)=>String(b.updated_at).localeCompare(String(a.updated_at)));
 const crit=(t.guide||[]).find(g=>/teacher looks for|criteria/i.test(g.h||""));
 const ansView=(q,a)=>t.kind==="format"?`<div class="fmt-paper fmt-paper-rev">${fmtView((typeof q==="string"?q:q.format),a||{})}</div>`:`<div>${a?esc(String(a)).replace(/\n/g,"<br>"):'<span class="muted">No answer</span>'}</div>`;
 const card=x=>{const s=P[x.student_id]||{full_name:"(removed)",t:{}};const a=Array.isArray(x.answers)?x.answers:[];
  return `<div class="card stack tmk-rev"><div class="row"><b>${esc(s.full_name||"")} <span class="muted">${esc(s.t.roll_no||"")}</span></b><span class="chip ${x.status==="reviewed"?"c-Completed":""}">${x.status==="reviewed"?"Reviewed":x.status==="submitted"?"Waiting":"Draft"}</span></div>
   ${(t.questions||[]).map((q,i)=>`<div class="tmk-ans"><div class="muted small">${i+1}. ${esc(typeof q==="string"?q:(q.prompt||FMT[q.format]?.label||""))}</div>${ansView(q,a[i])}</div>`).join("")}
   ${crit?`<div class="tmk-crit"><b>Check for:</b> ${crit.items.map(esc).join("; ")}</div>`:""}
   ${x.status==="draft"?'<p class="muted small">Not submitted yet.</p>':`<form data-form="tkreview" class="stack" data-task="${t.id}" data-student="${x.student_id}"><label>Feedback for the student<textarea name="feedback" rows="3">${esc(x.feedback||"")}</textarea></label><div class="row"><label>Score out of 10 (optional)<select name="score"><option value="">No score</option>${Array.from({length:11},(_,n)=>`<option ${x.score===n?"selected":""}>${n}</option>`).join("")}</select></label><button class="primary">${x.status==="reviewed"?"Update feedback":"Send feedback"}</button></div></form>`}</div>`};
 return `<button type="button" class="tmd-back" data-act="tsec" data-v="tasks">${ti("left",16)} Writing tasks</button>${tmHead(esc(t.unit||"WRITING TASK"),esc(t.title),t.intro?esc(t.intro):"")}
  <div class="seg" style="margin-bottom:14px">${[["submitted","Waiting"],["reviewed","Reviewed"],["draft","Drafts"],["all","All"]].map(o=>`<button type="button" data-act="tkrf" data-v="${o[0]}" class="${f===o[0]?"on":""}">${o[1]} (${o[0]==="all"?resp.length:resp.filter(x=>x.status===o[0]).length})</button>`).join("")}</div>
  <div class="stack">${list.map(card).join("")||'<div class="empty">Nothing here.</div>'}</div>`}

/* ---------- staff: words, and recording your own voice ---------- */
const VREC={mr:null,chunks:[],id:null,stream:null,timer:null};
async function tmVocabAdmin(){
 const V=await ok(db.from("tamil_vocab").select("*").order("unit").order("sort").order("word"));TM.vadmin=V;
 const units=[...new Set(V.map(v=>v.unit))],un=R().vu||units[0]||"",L=V.filter(v=>v.unit===un);
 const row=v=>`<div class="card tmv-row"><div class="tmv-top"><b>${esc(v.word)}</b><span class="muted">${esc(v.ipa||"")}</span>
   <span class="tmv-rec">${v.audio_path?`<button type="button" class="soft" data-act="vwplay" data-id="${v.id}">${ti("speak",14)} Play</button><button type="button" class="outline danger" data-act="vdel" data-id="${v.id}">Delete voice</button>`:'<span class="muted small">Device voice</span>'}
   <button type="button" class="primary vrec" data-act="vrec" data-id="${v.id}">${ti("mic",14)} ${v.audio_path?"Record again":"Record my voice"}</button></span></div>
  <details><summary>Edit meaning, pronunciation and use</summary><form data-form="vsave" data-id="${v.id}" class="stack"><div class="form-grid"><label>Word<input name="word" value="${esc(v.word)}" required></label><label>Pronunciation (IPA)<input name="ipa" value="${esc(v.ipa||"")}"></label><label>Part of speech<input name="pos" value="${esc(v.pos||"")}"></label></div>
   <label>Meaning<textarea name="meaning" rows="2">${esc(v.meaning||"")}</textarea></label><label>Example<textarea name="example" rows="2">${esc(v.example||"")}</textarea></label><label>How to use it<textarea name="usage" rows="2">${esc(v.usage||"")}</textarea></label><button class="primary">Save</button></form></details></div>`;
 return `<div class="notice">Record each word in your own voice. Students then hear <b>your</b> voice when they tap the word in the book, the word bank or the flashcards. Words you have not recorded use the device's voice.</div>
  ${units.length>1?`<div class="seg" style="margin:12px 0">${units.map(u=>`<button type="button" data-act="vunit" data-v="${esc(u)}" class="${u===un?"on":""}">${esc(u.split(":")[0])}</button>`).join("")}</div>`:""}
  <p class="muted small">${L.filter(v=>v.audio_path).length} of ${L.length} words recorded in your voice.</p>
  <div class="stack">${L.map(row).join("")||'<div class="empty">No words yet. Run database/content_unit1_v20.sql.</div>'}</div>`}
async function vSaveAudio(id,blob){const v=(TM.vadmin||[]).find(x=>x.id===id);const ext=/mp4|aac|m4a/.test(blob.type)?"m4a":/ogg/.test(blob.type)?"ogg":"webm";
 const path=`${user.id}/vocab/${id}_${Date.now()}.${ext}`;const u=await db.storage.from("materials").upload(path,blob,{contentType:blob.type||"audio/webm"});if(u.error)return toast(u.error.message);
 const r=await db.from("tamil_vocab").update({audio_path:path,updated_at:new Date().toISOString()}).eq("id",id);if(r.error)return toast(v19msg(r.error));
 if(v?.audio_path)await db.storage.from("materials").remove([v.audio_path]);toast("Saved. Students will hear your voice.");render()}
Object.assign(ACT,{
 vunit(el){setR({...R(),vu:el.dataset.v})},
 async vrec(el){if(VREC.mr){clearTimeout(VREC.timer);VREC.mr.stop();return}
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return toast("This browser cannot record. Try Chrome on your phone or computer.");
  try{VREC.stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return toast("Allow the microphone to record your voice.")}
  const mime=["audio/webm;codecs=opus","audio/mp4","audio/webm","audio/ogg"].find(t=>MediaRecorder.isTypeSupported?.(t))||"";
  VREC.mr=new MediaRecorder(VREC.stream,mime?{mimeType:mime}:undefined);VREC.chunks=[];VREC.id=el.dataset.id;
  VREC.mr.ondataavailable=e=>{if(e.data.size)VREC.chunks.push(e.data)};
  VREC.mr.onstop=async()=>{VREC.stream.getTracks().forEach(t=>t.stop());const type=VREC.mr.mimeType||"audio/webm";const blob=new Blob(VREC.chunks,{type});VREC.mr=null;
   document.querySelectorAll(".vrec.rec").forEach(b=>b.classList.remove("rec"));if(blob.size<800)return toast("Nothing was recorded. Try again.");await vSaveAudio(VREC.id,blob)};
  VREC.mr.start();el.classList.add("rec");el.innerHTML=`${ti("stop",14)} Stop`;VREC.timer=setTimeout(()=>VREC.mr&&VREC.mr.stop(),8000);toast("Recording… say the word clearly. It stops by itself after 8 seconds.")},
 async vdel(el){if(!confirm("Delete your recording of this word?"))return;const v=(TM.vadmin||[]).find(x=>x.id===el.dataset.id);
  const r=await db.from("tamil_vocab").update({audio_path:null}).eq("id",el.dataset.id);if(r.error)return toast(v19msg(r.error));if(v?.audio_path)await db.storage.from("materials").remove([v.audio_path]);toast("Deleted.");render()}});
FORM.vsave=async(f,d)=>{const o={};["word","ipa","pos","meaning","example","usage"].forEach(k=>o[k]=String(d.get(k)||"").trim()||null);o.updated_at=new Date().toISOString();
 const r=await db.from("tamil_vocab").update(o).eq("id",f.dataset.id);if(r.error)return toast(v19msg(r.error));toast("Saved.");render()};

/* ---------- staff: Tamil portal sections ---------- */
async function tamilAdmin(){
 const r=R(),sec=r.ts||"students";
 if(r.view==="mview"){const m=await ok(db.from("tamil_media").select("*").eq("id",r.id).maybeSingle());if(!m)return '<div class="card">Not found.</div>';
  TM.st=TM.st||{media:[m],vocab:[]};if(!TM.st.vocab?.length){TM.st.vocab=await ok(db.from("tamil_vocab").select("*"))}
  return `<div class="notice">Preview: this is what Tamil students see.</div>`+await tmDetail(m,TM.st)}
 if(r.view==="treview")return tmReview(r.id);
 const seg=`<div class="seg tm-adseg" style="margin-bottom:16px">${[["students","Students"],["media","Books & videos"],["tests","Quizzes & tests"],["tasks","Writing tasks"],["vocab","Words & voice"],["results","Results"]].map(x=>`<button type="button" data-act="tsec" data-v="${x[0]}" class="${sec===x[0]?"on":""}">${x[1]}</button>`).join("")}</div>`;
 let body;try{body=sec==="media"?await tmMediaAdmin():sec==="tests"?await tmTestsAdmin():sec==="tasks"?await tmTasksAdmin():sec==="vocab"?await tmVocabAdmin():sec==="results"?await tmResults():await tmStudents()}catch(e){body=`<div class="notice">${esc(v19msg(e))}</div>`}
 return tmHead("TAMIL GENERAL ENGLISH PORTAL","Tamil portal","For Tamil Department students: units, books, quizzes, writing tasks and words. Nothing here is part of the research.")+seg+body}

/* =====================================================================
   v21: CEFR level test for the Tamil Unit I pilot study
   Form A (pre-test) and Form B (post-test); every question tagged A1-C2 and skill.
   The level is worked out on the server, level by level (default 60%).
   ===================================================================== */
const CEFR=["Pre-A1","A1","A2","B1","B2","C1","C2"];
const CEFR_INFO={"Pre-A1":["Below A1","Is starting to recognise very simple words and phrases."],
 A1:["Beginner","Can understand and use familiar everyday expressions and very simple sentences."],
 A2:["Elementary","Can manage simple, routine tasks and short messages on familiar topics."],
 B1:["Intermediate","Can follow the main points of clear texts on familiar matters and handle most everyday situations."],
 B2:["Upper intermediate","Can understand the main ideas of complex texts and give clear, detailed views."],
 C1:["Advanced","Can understand long, demanding texts, notice implied meaning and use English flexibly."],
 C2:["Proficient","Can understand almost everything heard or read and express fine shades of meaning."]};
const CF_SKILLS=["grammar","vocabulary","reading","listening","writing"];
const CF_SK_IC={grammar:"check",vocabulary:"cards",reading:"book",listening:"sound",writing:"pencil"};
const cfCode=l=>CEFR.indexOf(l);
const cfCap=s=>s?s[0].toUpperCase()+s.slice(1):"";
const cfBadge=(l,cls="")=>l?`<span class="cf-lv cf-${String(l).replace(/[^A-Z0-9]/gi,"")} ${cls}">${esc(l)}</span>`:'<span class="cf-lv cf-none">–</span>';
PURPOSE.tamil_cefr="English level test";
TABS.tamil.push(["tcefr","Level test",1]);
TM.cefr=null;
async function cfLoad(){try{const r=await db.rpc("tamil_cefr_state");TM.cefr=r.error?null:r.data}catch(e){TM.cefr=null}return TM.cefr}
const _tmLoad21=tmLoad;tmLoad=async function(){const [st]=await Promise.all([_tmLoad21(),cfLoad()]);return st};

/* ---------- student: the card on the home page ---------- */
function cfHomeCard(){const c=TM.cefr;if(!c)return "";const pre=c.pre,post=c.post;
 const start=(f,lab,eye)=>`<section class="cf-card"><div class="cf-ic">${ti("check",20)}</div><div class="cf-b"><div class="eyebrow">${eye}</div><h3>${lab}</h3><p class="muted small">${f.n} questions · about ${cfMins(f.n+(f.written||0)*9)} minutes · ${esc(cfSkillText(f.skill).toLowerCase())}</p></div><button type="button" class="primary" data-act="cfstart" data-id="${f.id}">${f.status==="open"?"Continue":"Start"}</button></section>`;
 if(pre&&pre.status!=="done"&&c.pre_open)return start(pre,"Find your English level"+(pre.skill?` · ${cfCap(pre.skill)}`:""),"LEVEL TEST · BEFORE UNIT I");
 if(post&&pre?.status==="done"&&post.status!=="done"&&c.post_open)return start(post,"Take the level test again"+(post.skill?` · ${cfCap(post.skill)}`:""),"LEVEL TEST · AFTER UNIT I");
 if(pre?.status==="done"){
  if(!c.show_level)return `<section class="cf-card done"><div class="cf-ic">${ti("check",20)}</div><div class="cf-b"><div class="eyebrow">LEVEL TEST</div><h3>${post?.status==="done"?"Both level tests are submitted.":"Your level test is submitted."}</h3><p class="muted small">Your teacher will share your level with you.</p></div></section>`;
  const p=pre.level,q=post?.status==="done"?post.level:null;if(!p)return `<section class="cf-card done"><div class="cf-ic">${ti("check",20)}</div><div class="cf-b"><div class="eyebrow">LEVEL TEST</div><h3>Your test is submitted.</h3><p class="muted small">${pre.pending?"Your teacher is rating your writing. Your level will appear here.":"Your level will appear here."}</p></div></section>`;
  return `<section class="cf-card done"><div class="cf-ic">${ti("check",20)}</div><div class="cf-b"><div class="eyebrow">MY ENGLISH LEVEL (CEFR)${(c.post?.skill||pre.skill)?" · "+esc((pre.skill||c.post.skill).toUpperCase()):""}</div>
   <div class="cf-path">${cfBadge(p)}<small>before Unit I</small>${q?`<span class="cf-arrow">→</span>${cfBadge(q)}<small>after Unit I</small>`:""}</div>
   <p class="muted small">${esc(CEFR_INFO[q||p]?.[1]||"")}</p></div></section>`}
 return ""}
TAB.thome=tmWrap(async()=>{const h=await tamilHome2(),c=cfHomeCard();return (c.includes('data-act="cfstart"')?c:"")+h});

/* ---------- student: information and agreement, then the test ---------- */
async function cfOpen(id){await RUN.open({id},"",null);if(RUN.st){RUN.st.confDone=true;RUN.st.plays={}}window.scrollTo(0,0)}
Object.assign(ACT,{
 async cfstart(el){const id=el.dataset.id;RUN.st=null;S.tab="tcefr";S.r={id};buildNav();if(!TM.cefr?.consent){render();window.scrollTo(0,0);return}await cfOpen(id)},
 async cfagree(el){const box=$("cfAgree");if(!box?.checked)return toast("Tick the box to agree first.");await rpc("tamil_cefr_consent");if(TM.cefr)TM.cefr.consent=new Date().toISOString();await cfOpen(el.dataset.id)},
 cfsay(el){const s=RUN.st,i=+el.dataset.i,q=s?.act?.questions[i];if(!q?.say)return;if(!raOK())return toast("This device cannot play the audio. Tell your teacher.");
  s.plays=s.plays||{};const used=s.plays[i]||0;if(used>=2)return;s.plays[i]=used+1;
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(q.say);u.lang="en-IN";u.rate=.9;const v=raVoice();if(v)u.voice=v;speechSynthesis.speak(u);render()}});
function cfConsentPage(fid){const id=fid||R()?.id,c=TM.cefr,f=[c?.pre,c?.post].find(x=>x&&x.id===id);
 return `<div class="head"><div class="eyebrow">ENGLISH LEVEL TEST (CEFR)</div><h1>Before you start</h1></div>
 <div class="card cf-consent"><p>This test shows your English level on the <b>CEFR scale</b>, from <b>A1</b> (beginner) to <b>C2</b> (proficient). It is part of a <b>pilot study</b> on Unit I: Professional Communication.</p>
  <ul><li>You take it twice: <b>now</b>, before the unit, and <b>again after</b> the unit.</li><li>${f?.n||""} questions on ${esc(cfSkillText(f?.skill).toLowerCase())}, about ${cfMins((f?.n||0)+(f?.written||0)*9)} minutes. They start easy and get harder. Answer every question; if you are not sure, choose the answer you think is best.</li>
  ${!f?.skill||f.skill==="listening"?"<li>Listening questions: press <b>Play</b>. You can play each one <b>twice</b>. Use earphones if you can.</li>":""}<li>Your answers are saved on this phone as you go. Press <b>Submit</b> at the end.</li>
  <li>Your results are used only for research and teaching. Your name will not appear in any report. Taking part does not affect your marks.</li></ul>
  <label class="cf-agree"><input type="checkbox" id="cfAgree"> <span>I have read this and I agree to take part.</span></label>
  <div class="actions"><button type="button" class="primary" data-act="cfagree" data-id="${esc(id||"")}">Agree and start</button><button type="button" class="outline" data-act="tgo" data-k="thome">Not now</button></div></div>`}
function cfNext(){const c=TM.cefr;if(!c)return null;if(c.pre&&c.pre.status!=="done"&&c.pre_open)return c.pre;if(c.post&&c.pre?.status==="done"&&c.post.status!=="done"&&c.post_open)return c.post;return null}
TAB.tcefr=tmWrap(async()=>{const r=R();if(r?.view==="run"&&RUN.st)return RUN.page();await cfLoad();const f=cfNext();
 if(!f)return `<div class="card stack"><h3>No level test is open now</h3><p class="muted">Your teacher will open it in class.</p><div class="actions"><button type="button" class="primary" data-act="tgo" data-k="thome">Home</button></div></div>`;
 if(TM.cefr.consent)return `<div class="card stack"><div class="eyebrow">ENGLISH LEVEL TEST (CEFR)</div><h3>${f.status==="open"?"Continue your level test":"Ready to start"}</h3><p class="muted small">${f.n} questions. Your answers so far are kept on this phone.</p><div class="actions"><button type="button" class="primary" data-act="cfstart" data-id="${f.id}">${f.status==="open"?"Continue":"Start"}</button></div></div>`;
 return cfConsentPage(f.id)});

/* the test screen: skill label, the text to read, and listening with two plays */
const _qbody21=RUN.qbody.bind(RUN);
RUN.qbody=function(q,i,given,locked){let h=_qbody21(q,i,given,locked);if(RUN.st?.act?.purpose!=="tamil_cefr")return h;
 if(q.say){const used=RUN.st.plays?.[i]||0,left=2-used;
  h=h.replace(/<div class="saybar">[\s\S]*?<\/div>/,`<div class="saybar cf-say"><button type="button" class="${left?"primary":"outline"}" data-act="cfsay" data-i="${i}" ${left?"":"disabled"}>${ti("sound",16)} ${used?"Play again":"Play"}</button><span class="muted small">${left===2?"Listen, then answer. You can play it twice.":left===1?"You can play it once more.":"You have used both plays."}</span></div>`)}
 const sk=q.skill?`<div class="cf-sk cf-sk-${q.skill}">${ti(CF_SK_IC[q.skill]||"check",14)} ${cfCap(q.skill)}</div>`:"";
 const pass=q.passage?`<div class="cf-pass"><div class="cf-pass-h">Read the text</div>${esc(q.passage)}</div>`:"";
 return sk+pass+h};
const _result21=RUN.result.bind(RUN);
RUN.result=function(){const s=RUN.st;if(s?.act?.purpose!=="tamil_cefr")return _result21();
 const c=TM.cefr,isPre=c?.pre?.id===s.act.id,f=isPre?c?.pre:c?.post,l=f?.level;
 const back=`<div class="actions"><button type="button" class="primary" data-act="tgo" data-k="thome">Back to home</button></div>`;
 if(!c?.show_level)return `<div class="card result cf-res"><div class="eyebrow">LEVEL TEST SUBMITTED</div><h1>Thank you!</h1><p class="muted">Your answers are saved. Your teacher will share your level with you.</p>${back}</div>`;
 if(!l)return f?.pending?`<div class="card result cf-res"><div class="eyebrow">LEVEL TEST SUBMITTED</div><h1>Thank you!</h1><p class="muted">Your teacher will read your writing and give it a level. Your level will appear on your home page.</p>${back}</div>`:`<div class="card result cf-res"><div class="eyebrow">LEVEL TEST SUBMITTED</div><h1>Working out your level…</h1>${back}</div>`;
 const sk=f.skills||{};
 return `<div class="card result cf-res"><div class="eyebrow">YOUR ENGLISH LEVEL (CEFR)${f.skill?" · "+esc(f.skill.toUpperCase()):""}</div>${cfBadge(l,"big")}<h2>${esc(CEFR_INFO[l][0])}</h2><p>${esc(CEFR_INFO[l][1])}</p>
  ${!isPre&&c.pre?.level?`<p class="cf-path">${cfBadge(c.pre.level)}<small>before Unit I</small><span class="cf-arrow">→</span>${cfBadge(l)}<small>now</small></p>`:""}
  <div class="cf-skrow">${f.skill?"":CF_SKILLS.filter(k=>sk[k]).map(k=>`<span>${ti(CF_SK_IC[k],14)} ${cfCap(k)} ${cfBadge(sk[k])}</span>`).join("")}</div>
  <p class="muted small">${isPre?"You will take the test again after Unit I to see your progress.":"Well done for completing Unit I."}</p>${back}</div>`};
const _qfinish21=ACT.qfinish;ACT.qfinish=async function(...a){await _qfinish21.apply(this,a);if(RUN.st?.act?.purpose==="tamil_cefr"&&RUN.st.phase==="result"){await cfLoad();render()}};

/* ---------- researcher: CEFR level test section ---------- */
const CF={rep:null};
const cfPct=(c,n)=>n?Math.round(100*c/n):null;
function cfRows(rep){return rep.students.map(s=>{const a=s.pre?.detail,b=s.post?.detail;const pl=a?.cefr||null,ql=b?.cefr||null;
 return {...s,pl,ql,chg:pl&&ql?cfCode(ql)-cfCode(pl):null}})}
/* item statistics for one form: facility (share correct), discrimination (upper 27% minus lower 27%), KR-20 */
function cfItems(form,attempts){const k=form.questions.length,n=attempts.length;if(!n)return null;
 const M=attempts.map(t=>(t.detail?.correct||[]).map(x=>x?1:0)),tot=M.map(r=>r.reduce((a,b)=>a+b,0));
 const g=Math.max(1,Math.round(n*.27)),ord=tot.map((t,i)=>[t,i]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]),up=ord.slice(0,g),lo=ord.slice(-g);
 const items=form.questions.map((q,j)=>{const p=M.reduce((a,r)=>a+(r[j]||0),0)/n;const d=up.reduce((a,i)=>a+(M[i][j]||0),0)/g-lo.reduce((a,i)=>a+(M[i][j]||0),0)/g;
  const flag=p<.2?"Very hard":p>.9?"Very easy":n>=10&&d<.2?"Weak":"";return {j,q,p,d,flag}});
 const mean=tot.reduce((a,b)=>a+b,0)/n,vr=tot.reduce((a,b)=>a+(b-mean)**2,0)/n,spq=items.reduce((a,x)=>a+x.p*(1-x.p),0);
 const kr20=n>1&&vr>0?(k/(k-1))*(1-spq/vr):null;
 const byLevel=CEFR.slice(1).map(l=>{const L=items.filter(x=>x.q.level===l);return [l,L.length?L.reduce((a,x)=>a+x.p,0)/L.length:null]});
 return {n,k,items,kr20,mean,byLevel}}
async function cfAdmin(){
 const r=R(),view=r.cv||"overview";let rep;
 try{rep=await rpc("tamil_cefr_report")}catch(e){return `<div class="notice">The level test is not set up on the database yet. Run <b>database/schema_v21.sql</b> and <b>database/content_cefr.sql</b>.</div>`}
 CF.rep=rep;const cs=rep.settings||{},forms=rep.forms,F=id=>forms.find(f=>f.id===id),rows=cfRows(rep);
 const sub=`<div class="seg cf-sub">${[["overview","Overview"],["students","Students"],["rate",`Rate writing${(()=>{const n=rep.students.reduce((a,s)=>a+(s.pre?.detail?.pending?1:0)+(s.post?.detail?.pending?1:0),0);return n?` (${n})`:""})()}`],["items","Item analysis"],["questions","Questions"],["settings","Settings"]].map(x=>`<button type="button" data-act="cfview" data-v="${x[0]}" class="${view===x[0]?"on":""}">${x[1]}</button>`).join("")}</div>`;
 const status=`<div class="cf-status"><span class="${cs.pre_open?"on":""}">Pre-test: <b>${cs.pre_open?"open":"closed"}</b> · ${esc(F(cs.pre_form)?(cfSkillText(F(cs.pre_form).skill)+", "+F(cs.pre_form).questions.length+" q"):"not set")}</span><span class="${cs.post_open?"on":""}">Post-test: <b>${cs.post_open?"open":"closed"}</b> · ${esc(F(cs.post_form)?(cfSkillText(F(cs.post_form).skill)+", "+F(cs.post_form).questions.length+" q"):"not set")}</span><span>Pass mark per level: <b>${cs.pass_pct}%</b></span><span>Students see their level: <b>${cs.show_level?"yes":"no"}</b></span></div>`;
 let body="";
 if(view==="overview"){
  const pre=rows.filter(x=>x.pl),post=rows.filter(x=>x.ql),both=rows.filter(x=>x.chg!=null);
  const dist=CEFR.map(l=>[l,pre.filter(x=>x.pl===l).length,post.filter(x=>x.ql===l).length]);const mx=Math.max(1,...dist.flatMap(d=>[d[1],d[2]]));
  const up=both.filter(x=>x.chg>0).length,same=both.filter(x=>x.chg===0).length,down=both.filter(x=>x.chg<0).length;
  const med=L=>{if(!L.length)return null;const v=L.map(x=>x).sort((a,b)=>a-b),m=Math.floor(v.length/2);return v.length%2?v[m]:(v[m-1]+v[m])/2};
  const mp=med(pre.map(x=>cfCode(x.pl))),mq=med(post.map(x=>cfCode(x.ql)));const lab=v=>v==null?"–":Number.isInteger(v)?CEFR[v]:`${CEFR[Math.floor(v)]}/${CEFR[Math.ceil(v)]}`;
  body=`<div class="cf-tiles"><div><b>${rows.length}</b><span>Tamil students</span></div><div><b>${pre.length}</b><span>took the pre-test</span></div><div><b>${post.length}</b><span>took the post-test</span></div><div><b>${both.length?`${up}`:"–"}</b><span>moved up a level${both.length?` (of ${both.length})`:""}</span></div></div>
   <div class="card"><div class="cf-h"><h3>Class levels: before and after Unit I</h3><span class="cf-key"><i class="k1"></i>Pre-test <i class="k2"></i>Post-test</span></div>
    <div class="cf-dist">${dist.map(([l,a,b])=>`<div class="cf-drow"><span class="cf-dl">${cfBadge(l)}</span><div class="cf-dbars"><div class="cf-bar k1" style="width:${a/mx*100}%"><em>${a||""}</em></div><div class="cf-bar k2" style="width:${b/mx*100}%"><em>${b||""}</em></div></div></div>`).join("")}</div>
    <p class="muted small">Median level: pre-test <b>${lab(mp)}</b>${post.length?`, post-test <b>${lab(mq)}</b>`:""}.${both.length?` Of ${both.length} students with both tests: ${up} moved up, ${same} stayed the same, ${down} moved down.`:""}</p></div>
   <div class="card stack"><h3>Download for SPSS</h3><p class="muted small">Participant codes, department, year, levels (also as numbers: Pre-A1 = 0, A1 = 1 … C2 = 6), the change, and the percentage at each level and in each skill, before and after. No names, emails or roll numbers.</p>
    <div class="actions"><button type="button" class="primary" data-act="cfcsv">Download results (CSV)</button><button type="button" class="outline" data-act="cfcsvitems">Download item scores (CSV)</button></div></div>`}
 if(view==="students"){
  const pct=s=>s?(s.total?`${s.score}/${s.total}`:"rated"):"–";
  body=`<div class="card cf-tablewrap"><table class="cf-table"><thead><tr><th>Student</th><th>Pre-test</th><th>Post-test</th><th>Change</th></tr></thead><tbody>
   ${rows.map(s=>`<tr class="cf-tr" data-act="cfrow" data-id="${s.id}"><td><b>${esc(s.name||"")}</b><small>${esc(s.roll||"")}${s.consent?"":" · not agreed yet"}${(s.open||[]).length?" · test in progress":""}</small></td><td>${cfBadge(s.pl)}<small>${s.pre?.detail?.pending?'<span class="cf-pend">rate writing</span>':pct(s.pre)}</small></td><td>${cfBadge(s.ql)}<small>${s.post?.detail?.pending?'<span class="cf-pend">rate writing</span>':pct(s.post)}</small></td><td>${s.chg==null?"–":s.chg>0?`<span class="cf-up">▲ ${s.chg}</span>`:s.chg<0?`<span class="cf-down">▼ ${-s.chg}</span>`:'<span class="muted">same</span>'}</td></tr>
    ${r.sid===s.id?`<tr class="cf-detail"><td colspan="4">${cfStudentDetail(s)}</td></tr>`:""}`).join("")||'<tr><td colspan="4" class="empty">No Tamil students yet.</td></tr>'}</tbody></table></div>
   <p class="muted small">Tap a student to see their score at each level and their level in each skill.</p>`}
 if(view==="items"){
  const att=fid=>rep.students.map(s=>fid===cs.pre_form?s.pre:fid===cs.post_form?s.post:null).filter(Boolean);
  body=forms.filter(f=>f.id===cs.pre_form||f.id===cs.post_form).map(f=>{const st=cfItems(f,att(f.id));if(!st)return `<div class="card"><h3>${esc(f.title)}</h3><p class="muted">No one has taken this form yet.</p></div>`;
   const ok=st.byLevel.filter(x=>x[1]!=null).every((x,i,a)=>i===0||x[1]<=a[i-1][1]+.05);
   return `<div class="card stack"><div class="cf-h"><h3>${esc(f.title)}</h3><span class="muted small">${st.n} students</span></div>
    <div class="cf-tiles sm"><div><b>${st.kr20==null?"–":st.kr20.toFixed(2)}</b><span>reliability (KR-20)</span></div><div><b>${st.mean.toFixed(1)}/${st.k}</b><span>mean score</span></div><div><b>${st.items.filter(x=>x.flag).length}</b><span>questions flagged</span></div></div>
    <div><b class="small">Share correct at each level</b> <span class="small ${ok?"cf-up":"cf-down"}">${ok?"gets harder level by level, as it should":"does not always get harder level by level: check the flagged levels"}</span>
     <div class="cf-lvp">${st.byLevel.map(([l,p])=>`<span>${cfBadge(l)}<b>${p==null?"–":Math.round(p*100)+"%"}</b></span>`).join("")}</div></div>
    <div class="cf-tablewrap"><table class="cf-table cf-items"><thead><tr><th>#</th><th>Level · skill</th><th>Correct</th><th>Discrimination</th><th></th></tr></thead><tbody>
     ${st.items.map(x=>`<tr class="${x.flag?"flag":""}"><td>${x.j+1}</td><td>${cfBadge(x.q.level)} ${esc(x.q.skill||"")}<small>${esc(x.q.point||"")}</small></td><td>${Math.round(x.p*100)}%</td><td>${x.d.toFixed(2)}</td><td>${x.flag?`<span class="cf-flag">${x.flag}</span>`:""} <button type="button" class="linklike" data-act="cfedit" data-f="${f.id}" data-i="${x.j}">Edit</button></td></tr>`).join("")}</tbody></table></div>
    <p class="muted small">Correct = share of students who got it right (below 20% very hard, above 90% very easy). Discrimination = top 27% minus bottom 27% of students; below 0.20 means the question does not separate stronger and weaker students well (shown from 10 students). KR-20 of 0.70 or more is usually acceptable.</p></div>`}).join("")||'<div class="empty">No forms yet.</div>'}
 if(view==="questions")body=cfQuestionsView(rep,cs,forms,r);
 if(view==="rate")body=cfRateView(rep,cs,forms,r);
 if(view==="settings"){
  const sel=(n,v)=>`<select name="${n}">${forms.filter(f=>f.status!=="draft"||f.id===v).map(f=>`<option value="${f.id}" ${f.id===v?"selected":""}>${esc(f.title)} · ${f.skill?cfCap(f.skill):"all skills"} · ${f.questions.length} q</option>`).join("")}</select>`;
  const pf=F(cs.pre_form),qf=F(cs.post_form);
  const warn=[pf&&qf&&(pf.skill||"")!==(qf.skill||"")?`The pre-test checks <b>${esc(cfSkillText(pf.skill))}</b> but the post-test checks <b>${esc(cfSkillText(qf.skill))}</b>. For a fair before/after comparison both should check the same skill.`:"",
   pf&&!pf.questions.length?"The pre-test has no questions yet: add them under Questions before you open it.":"",qf&&!qf.questions.length?"The post-test has no questions yet.":""].filter(Boolean);
  body=`${warn.map(w=>`<div class="notice small">${w}</div>`).join("")}<form data-form="cfset" class="card stack"><div class="form-grid"><label>Pre-test (before Unit I)${sel("pre_form",cs.pre_form)}</label><label>Post-test (after Unit I)${sel("post_form",cs.post_form)}</label></div>
   <label class="cf-sw"><input type="checkbox" name="pre_open" ${cs.pre_open?"checked":""}> <span><b>Open the pre-test</b><small>Students see "Find your English level" on their home page.</small></span></label>
   <label class="cf-sw"><input type="checkbox" name="post_open" ${cs.post_open?"checked":""}> <span><b>Open the post-test</b><small>Only students who took the pre-test can take it.</small></span></label>
   <label class="cf-sw"><input type="checkbox" name="show_level" ${cs.show_level?"checked":""}> <span><b>Show students their level</b><small>After they submit, and on their home page. You always see it.</small></span></label>
   <label>Pass mark for each level (%)<input type="number" name="pass_pct" min="30" max="100" value="${cs.pass_pct}"><small class="muted">A student reaches a level when they score at least this on that level's questions and on every level below. Changing it re-marks everyone.</small></label>
   <div class="actions"><button class="primary">Save settings</button><button type="button" class="outline" data-act="cfregrade">Re-mark everyone</button></div></form>`}
 return sub+status+body}
function cfStudentDetail(s){const a=s.pre?.detail,b=s.post?.detail;
 const cell=(d,l)=>{const x=d?.by_level?.[l];return x?`${x.c}/${x.n} <small>${cfPct(x.c,x.n)}%</small>`:"–"};
 const sk=(d,k)=>{const x=d?.by_skill?.[k];return x?`${cfBadge(d.cefr_skill?.[k])} <small>${cfPct(x.c,x.n)}%</small>`:"–"};
 return `<div class="cf-det"><table class="cf-mini"><thead><tr><th>Level</th><th>Pre</th><th>Post</th></tr></thead><tbody>${CEFR.slice(1).map(l=>`<tr><td>${cfBadge(l)}</td><td>${cell(a,l)}</td><td>${cell(b,l)}</td></tr>`).join("")}</tbody></table>
  <table class="cf-mini"><thead><tr><th>Skill</th><th>Pre</th><th>Post</th></tr></thead><tbody>${CF_SKILLS.map(k=>`<tr><td>${cfCap(k)}</td><td>${sk(a,k)}</td><td>${sk(b,k)}</td></tr>`).join("")}</tbody></table>
  <p class="muted small">Skill levels use the same rule on fewer questions, so treat them as a guide. ${s.pre?.at?`Pre-test ${tmDate(s.pre.at)}.`:""} ${s.post?.at?`Post-test ${tmDate(s.post.at)}.`:""}</p></div>`}
async function cfItemEdit(){const r=R(),rep=CF.rep||await rpc("tamil_cefr_report");CF.rep=rep;const f=rep.forms.find(x=>x.id===r.cf),j=+r.ci,q=f?.questions?.[j],k=f?.keys?.[j]||{};
 if(!q)return '<div class="card">Question not found.</div>';const lock=f.taken>0;
 return `<button type="button" class="tmd-back" data-act="cfview" data-v="${r.from||"questions"}">${ti("left",16)} Back</button>${tmHead(esc(f.title),`Question ${j+1}`,lock?"Students have taken this form: the wording is locked. You can correct the answer, the level and the skill.":"")}
  <form data-form="cfitem" class="card stack" data-f="${f.id}" data-i="${j}">
   <div class="form-grid"><label>CEFR level<select name="level">${CEFR.slice(1).map(l=>`<option ${q.level===l?"selected":""}>${l}</option>`).join("")}</select></label>
    <label>Skill<select name="skill">${CF_SKILLS.map(s=>`<option value="${s}" ${q.skill===s?"selected":""}>${cfCap(s)}</option>`).join("")}</select></label>
    <label>What it tests<input name="point" value="${esc(q.point||"")}"></label></div>
   ${q.passage!=null?`<label>Reading text<textarea name="passage" rows="4" ${lock?"readonly":""}>${esc(q.passage)}</textarea></label>`:""}
   ${q.say!=null?`<label>Listening script (read aloud by the device)<textarea name="say" rows="3" ${lock?"readonly":""}>${esc(q.say)}</textarea></label>`:""}
   <label>Question<textarea name="q" rows="2" ${lock?"readonly":""}>${esc(q.q)}</textarea></label>
   <fieldset class="cf-optedit"><legend>Options: tick the correct one</legend>${(q.options||[]).map((o,oi)=>`<label><input type="radio" name="answer" value="${oi}" ${oi===k.answer?"checked":""}><span>${"ABCD"[oi]}</span><input name="o${oi}" value="${esc(o)}" ${lock?"readonly":""}></label>`).join("")}</fieldset>
   <div class="actions"><button class="primary">Save question</button></div></form>`}
Object.assign(ACT,{
 cfview(el){setR({ts:"cefr",cv:el.dataset.v})},
 cfform(el){setR({...R(),cf:el.dataset.v})},
 cfrow(el){const r=R();setR({...r,sid:r.sid===el.dataset.id?null:el.dataset.id})},
 cfedit(el){setR({ts:"cefr",view:"cfitem",cf:el.dataset.f,ci:el.dataset.i,from:R().cv||"questions"})},
 async cfregrade(){const n=await rpc("tamil_cefr_regrade");toast(`Re-marked ${n} test${n===1?"":"s"}.`);render()},
 cfcsv(){const rep=CF.rep;if(!rep)return;const L=CEFR.slice(1);
  const head=["code","department","year","consent_date","pre_date","pre_score","pre_total","pre_pct","pre_level","pre_level_code",...L.map(l=>"pre_"+l+"_pct"),...CF_SKILLS.map(k=>"pre_"+k+"_pct"),...CF_SKILLS.map(k=>"pre_"+k+"_level"),
   "pre_mcq_level","pre_writing_rating","post_date","post_score","post_total","post_pct","post_level","post_level_code",...L.map(l=>"post_"+l+"_pct"),...CF_SKILLS.map(k=>"post_"+k+"_pct"),...CF_SKILLS.map(k=>"post_"+k+"_level"),"post_mcq_level","post_writing_rating","level_change","pass_mark"];
  const part=t=>{const d=t?.detail;if(!d)return Array(8+L.length+CF_SKILLS.length*2).fill("");
   return [String(t.at||"").slice(0,10),t.score,t.total,t.pct,d.cefr,cfCode(d.cefr),...L.map(l=>{const x=d.by_level?.[l];return x?cfPct(x.c,x.n):""}),...CF_SKILLS.map(k=>{const x=d.by_skill?.[k];return x?cfPct(x.c,x.n):""}),...CF_SKILLS.map(k=>d.cefr_skill?.[k]||""),d.cefr_auto||"",d.writing_rating||""]};
  const rows=rep.students.filter(s=>s.pre||s.post).map(s=>{const a=s.pre?.detail?.cefr,b=s.post?.detail?.cefr;return [s.id.replace(/-/g,"").slice(-8),s.dept||"",s.year||"",String(s.consent||"").slice(0,10),...part(s.pre),...part(s.post),a&&b?cfCode(b)-cfCode(a):"",rep.settings.pass_pct]});
  download(`cefr_results_${new Date().toISOString().slice(0,10)}.csv`,[head,...rows].map(csvLine).join("\n"));toast("Downloaded.")},
 cfcsvitems(){const rep=CF.rep;if(!rep)return;const cs=rep.settings,out=[];
  [["pre",cs.pre_form],["post",cs.post_form]].forEach(([w,fid])=>{const f=rep.forms.find(x=>x.id===fid);if(!f)return;
   out.push(["code","test",...f.questions.map((q,j)=>`q${j+1}_${q.level}_${q.skill}`),"total"]);
   rep.students.forEach(s=>{const t=s[w];if(!t?.detail?.correct)return;const c=t.detail.correct.map(x=>x==null?"":x?1:0);out.push([s.id.replace(/-/g,"").slice(-8),w,...c,c.reduce((a,b)=>a+(+b||0),0)])});out.push([])});
  download(`cefr_item_scores_${new Date().toISOString().slice(0,10)}.csv`,out.map(r=>r.length?csvLine(r):"").join("\n"));toast("Downloaded.")}});
Object.assign(FORM,{
 async cfset(f,d){const o={pre_form:d.get("pre_form")||null,post_form:d.get("post_form")||null,pre_open:!!d.get("pre_open"),post_open:!!d.get("post_open"),show_level:!!d.get("show_level"),pass_pct:Math.max(30,Math.min(100,+d.get("pass_pct")||60)),updated_at:new Date().toISOString()};
  if(o.pre_form&&o.pre_form===o.post_form)return toast("Choose different forms for the pre-test and the post-test.");
  const old=CF.rep?.settings?.pass_pct;const r=await db.from("tamil_cefr_settings").update(o).eq("id",1);if(r.error)return toast(v19msg(r.error));
  if(old!=null&&old!==o.pass_pct){const n=await rpc("tamil_cefr_regrade");toast(`Saved. Re-marked ${n} test${n===1?"":"s"} with the new pass mark.`)}else toast("Saved.");render()},
 async cfitem(f,d){const rep=CF.rep,fm=rep.forms.find(x=>x.id===f.dataset.f),j=+f.dataset.i,old=fm.questions[j];
  const q={...old,level:d.get("level"),skill:d.get("skill"),point:String(d.get("point")||"").trim(),q:String(d.get("q")||"").trim(),options:old.options.map((o,oi)=>String(d.get("o"+oi)??o).trim())};
  if(old.passage!=null)q.passage=String(d.get("passage")||"").trim();if(old.say!=null)q.say=String(d.get("say")||"").trim();
  if(d.get("answer")==null)return toast("Tick the correct option.");const ans=+d.get("answer");
  const k={...(fm.keys?.[j]||{}),answer:ans,explanation:`${q.level} ${q.skill}: ${q.point}. Correct: ${q.options[ans]}`};
  const n=await rpc("tamil_cefr_save_item",{p_activity:fm.id,p_idx:j,p_q:q,p_k:k});CF.rep=null;toast(n?`Saved. Re-marked ${n} test${n===1?"":"s"}.`:"Saved.");setR({ts:"cefr",cv:R().from||"questions",cf:fm.id})}});
const tmPortalHead=()=>tmHead("TAMIL GENERAL ENGLISH PORTAL","Tamil portal","For Tamil Department students: units, books, quizzes, writing tasks, words and the CEFR level test for the pilot study.");
async function tamilAdmin(){
 const r=R(),sec=r.ts||"students";
 if(r.view==="mview"){const m=await ok(db.from("tamil_media").select("*").eq("id",r.id).maybeSingle());if(!m)return '<div class="card">Not found.</div>';
  TM.st=TM.st||{media:[m],vocab:[]};if(!TM.st.vocab?.length){TM.st.vocab=await ok(db.from("tamil_vocab").select("*"))}
  return `<div class="notice">Preview: this is what Tamil students see.</div>`+await tmDetail(m,TM.st)}
 if(r.view==="treview")return tmReview(r.id);
 if(r.view==="cfitem")return cfItemEdit();
 const seg=`<div class="seg tm-adseg" style="margin-bottom:16px">${[["students","Students"],["cefr","Level test (CEFR)"],["media","Books & videos"],["tests","Quizzes & tests"],["tasks","Writing tasks"],["vocab","Words & voice"],["results","Results"]].map(x=>`<button type="button" data-act="tsec" data-v="${x[0]}" class="${sec===x[0]?"on":""}">${x[1]}</button>`).join("")}</div>`;
 let body;try{body=sec==="cefr"?await cfAdmin():sec==="media"?await tmMediaAdmin():sec==="tests"?await tmTestsAdmin():sec==="tasks"?await tmTasksAdmin():sec==="vocab"?await tmVocabAdmin():sec==="results"?await tmResults():await tmStudents()}catch(e){body=`<div class="notice">${esc(v19msg(e))}</div>`}
 return tmPortalHead()+seg+body}

/* ---------- v21b: side bar with recently added items (Tamil students) ---------- */
TI.clock='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
TI.close='<path d="M6 6l12 12M18 6L6 18"/>';
function tmAgo(d){if(!d)return "";const t=new Date(d),days=Math.floor((Date.now()-t)/864e5);
 return days<=0?"Today":days===1?"Yesterday":days<7?`${days} days ago`:t.toLocaleDateString("en-IN",{day:"numeric",month:"short"})}
function tmRecentList(){const items=tmItems(TM.st).filter(i=>i.created_at).sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at))).slice(0,10);
 const fresh=i=>Date.now()-new Date(i.created_at)<7*864e5;
 return `<div class="tsd-h"><h2>${ti("clock",16)} Recently added</h2><button type="button" class="tsd-x" data-act="tside" aria-label="Close">${ti("close",18)}</button></div>
  <div class="tsd-list" role="list">${items.map(it=>{const [lab,ic,tab]=TT[it.type];const act=it.a?`data-act="tstart2" data-t="${tab}"`:it.k?`data-act="topen2" data-t="ttasks" data-v="task"`:`data-act="topen2" data-t="${tab}" data-v="${it.type==="video"?"watch":"book"}"`;
   return `<button type="button" class="tsd-i" ${act} data-id="${it.id}"><span class="tmc-ic ${TT6[it.type]}">${ti(ic,14)}</span><span class="tsd-b"><b>${esc(it.title)}</b><small>${esc(lab)} · ${tmAgo(it.created_at)}</small></span>${fresh(it)?'<i class="tsd-new">New</i>':""}</button>`}).join("")||'<p class="muted small">Nothing yet.</p>'}</div>
  <button type="button" class="tsd-all" data-act="trecent">See everything, newest first</button>`}
function tmSideWrap(h){const r=R()||{};const focus=["run","book","watch","task","cards"].includes(r.view)||S.tab==="tcefr";
 if(focus||!TM.st)return `<div class="tmx">${h}</div>`;
 const n=tmItems(TM.st).filter(i=>i.created_at&&Date.now()-new Date(i.created_at)<7*864e5).length;
 return `<div class="tmx tmx-side"><aside class="tsd" id="tmSide" aria-label="Recently added">${tmRecentList()}</aside><div class="tsd-back" data-act="tside"></div>
  <div class="tmx-main"><button type="button" class="tsd-open" data-act="tside" aria-controls="tmSide">${ti("clock",16)} Recently added${n?` <em>${n} new</em>`:""}</button>${h}</div></div>`}
Object.assign(ACT,{
 tside(){document.body.classList.toggle("tsd-on")},
 trecent(){document.body.classList.remove("tsd-on");RUN.st=null;S.tab="tall";S.r={sort:"new"};buildNav();render();window.scrollTo(0,0)}});
const _tstart2b=ACT.tstart2,_topen2b=ACT.topen2;
ACT.tstart2=function(...a){document.body.classList.remove("tsd-on");return _tstart2b.apply(this,a)};
ACT.topen2=function(...a){document.body.classList.remove("tsd-on");return _topen2b.apply(this,a)};
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.body.classList.remove("tsd-on")});
/* Library: newest first */
const _tmResults2b=tmResults2;
tmResults2=async function(types,label){const r=R()||{};let h=await _tmResults2b(types,label);
 if(r.sort!=="new"||!TM.st)return h.replace('<div class="tmf-bar">',`<div class="tmf-bar"><button type="button" class="tmf" data-act="tsortnew">${ti("clock",14)} Newest first</button>`);
 const items=tmItems(TM.st).filter(i=>types.includes(i.type)).sort((a,b)=>String(b.created_at||"").localeCompare(String(a.created_at||"")));
 return `<div class="head"><div class="eyebrow">TAMIL GENERAL ENGLISH PORTAL</div><h1>Recently added</h1><p>Everything in the portal, newest first.</p></div>
  <div class="tmf-bar"><button type="button" class="tmf on" data-act="tsortnew">${ti("clock",14)} Newest first</button><button type="button" class="tmf" data-act="tlib" data-k="all">Back to the library</button></div>
  ${(()=>{let last="",out="";items.forEach(i=>{const g=tmAgo(i.created_at);const grp=/day|Today|Yesterday/.test(g)?g:new Date(i.created_at).toLocaleDateString("en-IN",{month:"long",year:"numeric"});if(grp!==last){out+=`${last?"</div>":""}<h2 class="tmf-g">${esc(grp)}</h2><div class="tmc-list">`;last=grp}out+=tmCard(i)});return out+(last?"</div>":"")})()||'<div class="empty">Nothing yet.</div>'}`};
ACT.tsortnew=()=>{const r=R()||{};setR(r.sort==="new"?{}:{sort:"new"})};
/* the tabs captured tmResults2 earlier: point them at the new one */
Object.assign(TAB,{tall:tmWrap(()=>tmResults2(["flipbook","video","assessment","quiz","task"],"Library"))});

/* ---------- v21b: setting the level test questions yourself ---------- */
const CF_SKILL_OPTS=[["","All skills (mixed)"],["grammar","Grammar only"],["vocabulary","Vocabulary only"],["reading","Reading only"],["listening","Listening only"],["writing","Writing only (multiple choice + writing tasks you rate)"]];
const cfSkillText=sk=>sk?cfCap(sk):"All skills";
const cfMins=n=>Math.max(5,Math.round(n*.85/5)*5);
const CF_CSV_HEAD=["level","skill","question","reading text","listening script","option A","option B","option C","option D","correct","what it tests","type","words"];
function cfParseCsv(txt,form){
 const sep=[",",";","\t"].map(c=>[c,(txt.split("\n")[0].match(new RegExp(c==="\t"?"\\t":"\\"+c,"g"))||[]).length]).sort((a,b)=>b[1]-a[1])[0][0];
 const rows=csvRows(txt.replace(/^﻿/,""),sep);if(rows.length<2)throw new Error("The file has no questions under the heading row.");
 const H=rows[0].map(h=>h.toLowerCase().replace(/[^a-z ]/g,"").trim());
 const col=(...names)=>H.findIndex(h=>names.some(n=>h===n||h.startsWith(n)));
 const C={level:col("level","cefr"),skill:col("skill"),q:col("question"),pass:col("reading text","reading","passage","text"),say:col("listening script","listening","script","audio"),type:col("type","question type","kind"),words:col("words","length"),
  a:col("option a","a"),b:col("option b","b"),c:col("option c","c"),d:col("option d","d"),ok:col("correct","answer","key"),point:col("what it tests","point","tests")};
 if(C.level<0||C.q<0||C.a<0||C.b<0||C.ok<0)throw new Error("Use the template: the file needs the columns level, question, option A, option B and correct.");
 const LV=CEFR.slice(1),SK=CF_SKILLS,out=[];
 rows.slice(1).forEach((r,n)=>{const line=n+2,g=i=>i>=0?(r[i]||"").trim():"";
  const level=g(C.level).toUpperCase().replace(/\s/g,"");if(!LV.includes(level))throw new Error(`Row ${line}: level must be A1, A2, B1, B2, C1 or C2.`);
  let skill=(g(C.skill)||form.skill||"").toLowerCase();if(form.skill&&!skill)skill=form.skill;if(!SK.includes(skill))throw new Error(`Row ${line}: skill must be grammar, vocabulary, reading, listening or writing.`);
  if(form.skill&&skill!==form.skill)throw new Error(`Row ${line} is ${skill}, but this test checks only ${form.skill}.`);
  if(/^(writ|task|essay|rate)/i.test(g(C.type))){if(skill!=="writing")throw new Error(`Row ${line}: a writing task must have the skill "writing".`);const wq={type:"write",q:g(C.q),level,skill,point:g(C.point)};if(g(C.words))wq.words=g(C.words);if(!wq.q)throw new Error(`Row ${line}: the writing task is empty.`);out.push([wq,{type:"write"}]);return}
  const opts=[g(C.a),g(C.b),g(C.c),g(C.d)];const ok=g(C.ok).toUpperCase().replace(/[^A-D1-4]/g,"");
  let ai=/^[A-D]$/.test(ok)?"ABCD".indexOf(ok):/^[1-4]$/.test(ok)?+ok-1:-1;
  if(ai<0||!opts[ai])throw new Error(`Row ${line}: "correct" must be the letter of a filled option (A, B, C or D).`);
  const keep=opts.map((o,i)=>[o,i]).filter(x=>x[0]);if(keep.length<2)throw new Error(`Row ${line}: give at least two options.`);
  const q={type:"mcq",q:g(C.q),options:keep.map(x=>x[0]),level,skill,point:g(C.point)};if(!q.q)throw new Error(`Row ${line}: the question is empty.`);
  if(g(C.pass))q.passage=g(C.pass);if(g(C.say))q.say=g(C.say);
  const answer=keep.findIndex(x=>x[1]===ai);out.push([q,{answer,explanation:`${level} ${skill}${q.point?": "+q.point:""}. Correct: ${q.options[answer]}`}])});
 out.sort((x,y)=>LV.indexOf(x[0].level)-LV.indexOf(y[0].level));return out}
/* Publish / Unpublish on the right of the test's Save row: sets this test as the pre- or post-test and opens it for students */
function cfPubBtns(f,cs){if(f.status==="draft")return "";const st=f.id===cs.pre_form?"pre":f.id===cs.post_form?"post":null;
 if(st){const on=!!cs[st+"_open"];return `<span class="cf-pubwrap">${on?`<span class="cf-live">● Live for students as the ${st}-test</span><button type="button" class="outline" data-act="cfpub" data-f="${f.id}" data-st="${st}" data-on="0">Unpublish</button>`:`<button type="button" class="primary cf-pub" data-act="cfpub" data-f="${f.id}" data-st="${st}" data-on="1">Publish ${st}-test</button>`}</span>`}
 return `<span class="cf-pubwrap"><button type="button" class="outline" data-act="cfpub" data-f="${f.id}" data-st="post" data-on="1">Publish as post-test</button><button type="button" class="primary cf-pub" data-act="cfpub" data-f="${f.id}" data-st="pre" data-on="1">Publish as pre-test</button></span>`}
function cfQuestionsView(rep,cs,forms,r){
 const F=id=>forms.find(f=>f.id===id),f=F(r.cf)||F(cs.pre_form)||forms[0];
 const chips=`<div class="tmf-bar">${forms.map(x=>`<button type="button" class="tmf ${f&&x.id===f.id?"on":""}" data-act="cfform" data-v="${x.id}">${esc(x.title)}${x.id===cs.pre_form?" · pre":x.id===cs.post_form?" · post":x.status==="draft"?" · sample":""}</button>`).join("")}<button type="button" class="tmf" data-act="cfnew">+ New test</button></div>`;
 if(!f)return chips+'<div class="empty">No tests yet.</div>';
 const taken=f.taken>0,used=f.id===cs.pre_form?"the pre-test":f.id===cs.post_form?"the post-test":"",n=f.questions.length;
 const counts=CEFR.slice(1).map(l=>[l,f.questions.filter(q=>q.level===l&&q.type!=="write").length]),nw=f.questions.filter(q=>q.type==="write").length;
 const firstGap=counts.findIndex(([,c],i)=>c===0&&counts.slice(i+1).some(x=>x[1]>0));
 const few=counts.filter(([,c])=>c>0&&c<4).map(x=>x[0]);
 const samples=forms.filter(x=>x.status==="draft"&&x.id!==f.id&&x.questions.some(q=>!f.skill||q.skill===f.skill));
 const head=`<form data-form="cfformset" data-id="${f.id}" class="card stack cf-fhead">
   <div class="form-grid"><label>Test title<input name="title" value="${esc(f.title)}" required></label>
    <label>This test checks${taken?`<input value="${esc(cfSkillText(f.skill))}" readonly>`:`<select name="skill">${CF_SKILL_OPTS.map(([v,l])=>`<option value="${v}" ${(f.skill||"")===v?"selected":""}>${l}</option>`).join("")}</select>`}</label></div>
   <label>Instructions for students<textarea name="intro" rows="2">${esc(f.intro||"")}</textarea></label>
   <div class="cf-fmeta"><span>${used?`Used as <b>${used}</b>`:f.status==="draft"?"Sample questions (students never see this)":"Not used yet: choose it in Settings"}</span><span><b>${n}</b> question${n===1?"":"s"}${nw?` (${nw} writing task${nw>1?"s":""})`:""}${n?` · about ${cfMins(n+nw*9)} minutes`:""}</span>${taken?`<span>Taken by <b>${f.taken}</b></span>`:""}</div>
   <div class="cf-lvp">${counts.map(([l,c])=>`<span>${cfBadge(l)}<b>${c}</b></span>`).join("")}</div>
   ${firstGap>=0?`<div class="notice small">There are no ${counts[firstGap][0]} questions, so no student can be placed above ${firstGap?counts[firstGap-1][0]:"Pre-A1"}. Add ${counts[firstGap][0]} questions.</div>`:""}
   ${few.length?`<p class="muted small">Levels with fewer than 4 questions (${few.join(", ")}) give a less reliable level. 5–10 per level is a good aim.</p>`:""}
   <div class="actions cf-fact"><button class="primary">Save</button>${!taken&&!used?`<button type="button" class="outline danger" data-act="cfdelform" data-f="${f.id}">Delete this test</button>`:""}${cfPubBtns(f,cs)}</div></form>`;
 const tools=taken?`<div class="notice small">${f.taken} student${f.taken>1?"s have":" has"} taken this test, so its questions are locked. You can still correct an answer, a level or a skill: open a question and press Edit. Everyone is then re-marked.</div>`
  :`<div class="card cf-tools"><h3>Add questions</h3><div class="actions">
    <button type="button" class="primary" data-act="cfedit" data-f="${f.id}" data-i="new">${ti("pencil",16)} Add a question</button>
    <label class="outline cf-file">${ti("doc",16)} Import from a spreadsheet (CSV)<input type="file" accept=".csv,text/csv,text/plain" data-chg="cfimport" data-f="${f.id}" hidden></label>
    <button type="button" class="soft" data-act="cftemplate" data-f="${f.id}">Download the CSV template</button>
    ${samples.map(x=>`<button type="button" class="soft" data-act="cfsample" data-from="${x.id}" data-f="${f.id}">Use ${esc(x.title.replace(/^Sample questions - /,"sample "))} (${x.questions.filter(q=>!f.skill||q.skill===f.skill).length} questions)</button>`).join("")}
    ${n?`<button type="button" class="outline danger" data-act="cfclear" data-f="${f.id}">Remove all questions</button>`:""}</div>
    <p class="muted small">Spreadsheet: fill in the template in Excel or Google Sheets (one question per row) and save it as CSV. Importing replaces all the questions in this test. Questions are put in order from A1 to C2.</p></div>`;
 const list=CEFR.slice(1).map(l=>{const L=f.questions.map((q,j)=>[q,j]).filter(([q])=>q.level===l);if(!L.length)return "";
  return `<h3 class="cf-lh">${cfBadge(l)} ${esc(CEFR_INFO[l][0])} <span class="muted small">${L.length} question${L.length===1?"":"s"}</span></h3><div class="stack">${L.map(([q,j])=>{const k=f.keys?.[j]||{};
   return `<div class="card cf-q"><div class="cf-qh"><b>${j+1}.</b> <span class="cf-sk cf-sk-${q.skill}">${esc(q.skill||"")}</span> <span class="muted small">${esc(q.point||"")}</span><span class="cf-qa"><button type="button" class="linklike" data-act="cfedit" data-f="${f.id}" data-i="${j}">Edit</button>${taken?"":`<button type="button" class="linklike cf-del" data-act="cfdelq" data-f="${f.id}" data-i="${j}">Delete</button>`}</span></div>
    ${q.passage?`<div class="cf-pass small">${esc(q.passage)}</div>`:""}${q.say?`<div class="cf-pass small"><b>Listening script:</b> ${esc(q.say)}</div>`:""}
    <p class="cf-qt">${esc(q.q)}</p>${q.type==="write"?`<p class="cf-wtask">${ti("pencil",14)} Writing task${q.words?` · ${esc(q.words)} words`:""} · you rate it A1–C2</p>`:`<ol class="cf-opts" type="A">${(q.options||[]).map((o,oi)=>`<li class="${oi===k.answer?"ok":""}">${esc(o)}${oi===k.answer?" ✓":""}</li>`).join("")}</ol>`}</div>`}).join("")}</div>`}).join("");
 return chips+head+tools+(list||(taken?"":'<div class="empty">No questions yet. Add them one by one, import a spreadsheet, or start from the sample questions.</div>'))}
async function cfItemEdit(){const r=R(),rep=CF.rep||await rpc("tamil_cefr_report");CF.rep=rep;const f=rep.forms.find(x=>x.id===r.cf);if(!f)return '<div class="card">Test not found.</div>';
 const isNew=r.ci==="new",j=isNew?-1:+r.ci,q=isNew?{level:R().lv||"A1",skill:f.skill||"grammar",q:"",options:["","","",""],point:""}:f.questions?.[j],k=isNew?{}:(f.keys?.[j]||{});
 if(!q)return '<div class="card">Question not found.</div>';const lock=!isNew&&f.taken>0;const opts=[...(q.options||[])];while(opts.length<4&&!lock)opts.push("");
 const skillSel=f.skill?`<input value="${esc(cfCap(f.skill))}" readonly><input type="hidden" name="skill" value="${f.skill}">`:`<select name="skill">${CF_SKILLS.map(s=>`<option value="${s}" ${q.skill===s?"selected":""}>${cfCap(s)}</option>`).join("")}</select>`;
 return `<button type="button" class="tmd-back" data-act="cfview" data-v="questions">${ti("left",16)} Back to the questions</button>${tmHead(esc(f.title),isNew?"Add a question":`Question ${j+1}`,lock?"Students have taken this test: the wording is locked. You can correct the answer, the level and the skill.":"Write the question, give up to four options, and tick the correct one.")}
  <form data-form="cfitem" class="card stack" data-f="${f.id}" data-i="${isNew?"new":j}">
   <div class="form-grid"><label>CEFR level<select name="level">${CEFR.slice(1).map(l=>`<option ${q.level===l?"selected":""}>${l}</option>`).join("")}</select></label>
    <label>Skill${skillSel}</label><label>What it tests (for you; optional)<input name="point" value="${esc(q.point||"")}" placeholder="e.g. past simple, main idea"></label></div>
   <label>Reading text <small class="muted">(only for reading questions; students read it above the question)</small><textarea name="passage" rows="4" ${lock?"readonly":""}>${esc(q.passage||"")}</textarea></label>
   <label>Listening script <small class="muted">(only for listening questions; read aloud by the phone, students can play it twice)</small><textarea name="say" rows="3" ${lock?"readonly":""}>${esc(q.say||"")}</textarea></label>
   <label>Question<textarea name="q" rows="2" required ${lock?"readonly":""}>${esc(q.q)}</textarea></label>
   <fieldset class="cf-optedit"><legend>Options: tick the correct one (leave an option empty if you need fewer)</legend>${opts.map((o,oi)=>`<label><input type="radio" name="answer" value="${oi}" ${oi===k.answer?"checked":""}><span>${"ABCD"[oi]}</span><input name="o${oi}" value="${esc(o)}" ${lock?"readonly":""}></label>`).join("")}</fieldset>
   <div class="actions"><button class="primary">${isNew?"Add the question":"Save the question"}</button>${isNew?`<button type="button" class="outline" data-act="cfview" data-v="questions">Cancel</button>`:""}</div></form>`}
FORM.cfitem=async(f,d)=>{const rep=CF.rep,fm=rep.forms.find(x=>x.id===f.dataset.f),isNew=f.dataset.i==="new",j=isNew?-1:+f.dataset.i,old=isNew?{}:fm.questions[j];
 const raw=[0,1,2,3].map(i=>String(d.get("o"+i)??"").trim());const ai=d.get("answer")==null?-1:+d.get("answer");
 if(ai<0||!raw[ai])return toast("Tick the correct option (it must not be empty).");
 const keep=raw.map((o,i)=>[o,i]).filter(x=>x[0]);if(keep.length<2)return toast("Give at least two options.");
 const q={...old,type:"mcq",level:d.get("level"),skill:d.get("skill"),point:String(d.get("point")||"").trim(),q:String(d.get("q")||"").trim(),options:keep.map(x=>x[0])};
 if(!q.q)return toast("Write the question.");
 const ps=String(d.get("passage")||"").trim(),sy=String(d.get("say")||"").trim();if(ps)q.passage=ps;else delete q.passage;if(sy)q.say=sy;else delete q.say;
 if(q.skill==="listening"&&!q.say)return toast("A listening question needs a listening script.");
 const answer=keep.findIndex(x=>x[1]===ai);const k={...(isNew?{}:fm.keys?.[j]||{}),answer,explanation:`${q.level} ${q.skill}${q.point?": "+q.point:""}. Correct: ${q.options[answer]}`};
 const n=await rpc("tamil_cefr_save_item",{p_activity:fm.id,p_idx:j,p_q:q,p_k:k});CF.rep=null;
 toast(isNew?"Question added.":n?`Saved. Re-marked ${n} test${n===1?"":"s"}.`:"Saved.");setR({ts:"cefr",cv:"questions",cf:fm.id})};
FORM.cfformset=async(f,d)=>{const args={p_id:f.dataset.id,p_title:String(d.get("title")||"").trim(),p_skill:d.get("skill")??(CF.rep?.forms.find(x=>x.id===f.dataset.id)?.skill||""),p_intro:String(d.get("intro")||""),p_drop_other:false};
 let r=await db.rpc("tamil_cefr_form",args);
 if(r.error&&/other skills/.test(r.error.message)){const fm=CF.rep.forms.find(x=>x.id===args.p_id),m=fm.questions.filter(q=>q.skill!==args.p_skill).length;
  if(!confirm(`This test has ${m} question${m===1?"":"s"} on other skills. Remove them and keep only ${args.p_skill}?`))return;r=await db.rpc("tamil_cefr_form",{...args,p_drop_other:true})}
 if(r.error)return toast(v19msg(r.error));toast("Saved.");render()};
CHG.cfimport=async el=>{const file=el.files?.[0];if(!file)return;const fm=CF.rep.forms.find(x=>x.id===el.dataset.f);let rows;
 try{rows=cfParseCsv(await file.text(),fm)}catch(e){el.value="";return toast(e.message)}
 if(!confirm(`Import ${rows.length} question${rows.length===1?"":"s"} from "${file.name}"?${fm.questions.length?` This replaces the ${fm.questions.length} question${fm.questions.length===1?"":"s"} now in the test.`:""}`)){el.value="";return}
 const n=await rpc("tamil_cefr_import",{p_activity:fm.id,p_qs:rows.map(x=>x[0]),p_ks:rows.map(x=>x[1])});CF.rep=null;toast(`Imported ${n} questions.`);render()};
Object.assign(ACT,{
 async cfpub(el){const id=el.dataset.f,st=el.dataset.st,on=el.dataset.on==="1",rep=CF.rep,cs=rep?.settings||{},fm=rep?.forms.find(x=>x.id===id);if(!fm)return;
  const fe=el.closest("form");if(fe){const d=new FormData(fe),args={p_id:id,p_title:String(d.get("title")||"").trim()||fm.title,p_skill:d.get("skill")??(fm.skill||""),p_intro:String(d.get("intro")||""),p_drop_other:false};
   if(args.p_title!==fm.title||args.p_skill!==(fm.skill||"")||args.p_intro!==(fm.intro||"")){const r=await db.rpc("tamil_cefr_form",args);if(r.error)return toast(r.error.message&&/other skills/.test(r.error.message)?"Press Save first to choose which questions to keep for this skill.":v19msg(r.error))}}
  if(on){if(!fm.questions.length)return toast("Add questions before publishing this test.");
   const other=st==="pre"?cs.post_form:cs.pre_form;if(other===id)return toast(`This test is already the ${st==="pre"?"post":"pre"}-test. Use a different test for the ${st}-test.`);
   if(!confirm(`Publish "${fm.title}" as the ${st}-test? Students will see it on their home page now.`))return}
  const o={updated_at:new Date().toISOString()};o[st+"_open"]=on;if(on)o[st+"_form"]=id;
  const r=await db.from("tamil_cefr_settings").update(o).eq("id",1);if(r.error)return toast(v19msg(r.error));
  CF.rep=null;toast(on?`Published. Students can now take the ${st}-test.`:`Unpublished. Students can no longer start the ${st}-test.`);render()},
 async cfnew(){const id=await rpc("tamil_cefr_form",{p_id:null,p_title:"New level test",p_skill:"",p_intro:"Choose the best answer for every question. The questions start easy and get harder.",p_drop_other:false});CF.rep=null;toast("New test made. Give it a title and choose the skill it checks.");setR({ts:"cefr",cv:"questions",cf:id})},
 async cfdelform(el){if(!confirm("Delete this test and its questions?"))return;await rpc("tamil_cefr_delete_form",{p_activity:el.dataset.f});CF.rep=null;toast("Deleted.");setR({ts:"cefr",cv:"questions"})},
 async cfdelq(el){if(!confirm(`Delete question ${+el.dataset.i+1}?`))return;await rpc("tamil_cefr_delete_item",{p_activity:el.dataset.f,p_idx:+el.dataset.i});CF.rep=null;toast("Deleted.");render()},
 async cfclear(el){if(!confirm("Remove all the questions in this test?"))return;await rpc("tamil_cefr_import",{p_activity:el.dataset.f,p_qs:[],p_ks:[]});CF.rep=null;toast("All questions removed.");render()},
 async cfsample(el){const fm=CF.rep.forms.find(x=>x.id===el.dataset.f);if(fm.questions.length&&!confirm(`This replaces the ${fm.questions.length} questions now in the test. Continue?`))return;
  const n=await rpc("tamil_cefr_copy",{p_from:el.dataset.from,p_to:fm.id});CF.rep=null;toast(`Copied ${n} sample question${n===1?"":"s"}. Review and edit them before you open the test.`);render()},
 cftemplate(el){const fm=CF.rep?.forms.find(x=>x.id===el.dataset.f),sk=fm?.skill;
  const ex=[["A1","grammar","My sister ___ a teacher.","","","is","are","am","be","A","be: is/are/am","",""],
   ["A2","reading","When is the library open on Saturday?","COLLEGE LIBRARY. Open Monday to Friday, 8 a.m. to 6 p.m. Saturday: 9 a.m. to 1 p.m.","","8 a.m. to 6 p.m.","9 a.m. to 1 p.m.","All day","It is closed.","B","reading a notice","",""],
   ["B1","listening","Why will the computer lab be closed?","","Because of repair work, the computer lab will be closed from Monday to Wednesday next week.","Because of an exam","Because of repair work","Because of a holiday","","B","announcement: reason","",""],
   ["B2","vocabulary","Despite the difficulties, the team managed to ___ the deadline.","","","fill","win","meet","gain","C","collocation","",""],
   ["B1","writing","The hotel was expensive. ___, the rooms were very comfortable.","","","However","Therefore","For example","Similarly","A","linking contrast","",""],
   ["B1","writing","Write an email to your teacher asking for two days' leave. Give the reason and the dates.","","","","","","","","short functional email","writing task","60-80"]].filter(r=>!sk||r[1]===sk);
  download(`level_test_template${sk?"_"+sk:""}.csv`,"﻿"+[CF_CSV_HEAD,...ex].map(csvLine).join("\n"));toast("Template downloaded. Replace the example rows with your questions.")}});

/* =====================================================================
   v22 (Tamil students): Progress page instead of Library, a Videos step in every unit,
   a side bar that can be minimised, a cleaner home page
   ===================================================================== */
if(!LV.Videos){LEVELS.splice(1,0,["Videos","Videos","Watch the videos for this unit.","video"]);LV.Videos=LEVELS[1]}
TABS.tamil=[["thome","Home"],["tunits","Units"],["tprogress","Progress"],["ttasks","Tasks"],["tvocab","Words"],["tlive","Live quiz"],["profile","Account"],
 ["tall","Library",1],["tflip","Flipbooks",1],["tvideo","Videos",1],["tassess","Assessments",1],["tquiz","Quizzes",1],["tcefr","Level test",1]];
TI.chart='<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>';
TI.chevl='<path d="M15 6l-6 6 6 6"/>';
/* videos are their own step (books stay under "Read") */
function tmItems(st){
 const M=(st.media||[]).map(m=>({id:m.id,type:m.section==="video"?"video":"flipbook",title:m.title,intro:m.intro,skill:null,created_at:m.created_at,url:m.url,unit:m.unit||null,book:m.book_url||null,level:m.section==="video"?"Videos":null}));
 const A=(st.activities||[]).map(a=>({id:a.id,type:a.purpose==="tamil_assessment"?"assessment":"quiz",title:a.title,intro:a.intro,skill:a.skill,created_at:a.created_at,n:a.n,a,unit:a.unit||null,level:a.level||null}));
 const K=(st.tasks||[]).map(k=>({id:k.id,type:"task",title:k.title,intro:k.intro,skill:"Writing",created_at:k.created_at,n:(k.questions||[]).length,k,unit:k.unit||null,level:k.level||null}));
 return [...M,...A,...K]}
const tmInProg=i=>!tmDoneItem(i)&&(i.a?(i.a.attempts||[]).some(t=>t.status==="open"):i.k?tmTaskState(i.k)==="draft":false);
const tmLvKey=k=>"lv-"+String(k).replace(/\s+/g,"-");

/* ---------- unit page: every step has a button, with how much is done ---------- */
async function tamilUnits(){
 const r=R()||{},st=await tmLoad(),items=tmItems(st),units=tmUnits(items);
 if(r.view==="unit"){const L=items.filter(i=>i.unit===r.id);if(!L.length)return '<div class="card">This unit is not available.</div>';
  const doable=L.filter(i=>i.a||i.k),done=doable.filter(tmDoneItem).length,pct=doable.length?Math.round(done/doable.length*100):0;
  const steps=LEVELS.filter(l=>["Read","Videos"].includes(l[0])||L.some(i=>tmLevelOf(i)===l[0])),other=L.filter(i=>!LV[tmLevelOf(i)]);
  const words=(st.vocab||[]).filter(v=>v.unit===r.id);
  const wordsCard=words.length?`<button type="button" class="tmc" data-act="tgo" data-k="tvocab"><span class="tmc-ic c5">${ti("cards",18)}</span><span class="tmc-b"><b>Word bank: ${words.length} words</b><small>Meaning · pronunciation · how to use · flashcards</small></span></button>`:"";
  const cnt=k=>{const S=L.filter(i=>tmLevelOf(i)===k),D=S.filter(i=>i.a||i.k);return D.length?`${D.filter(tmDoneItem).length}/${D.length}`:String(S.length)};
  const sec=l=>{const list=L.filter(i=>tmLevelOf(i)===l[0]),D=list.filter(i=>i.a||i.k),d=D.filter(tmDoneItem).length;
   const empty=l[0]==="Videos"?"No videos for this unit yet. Your teacher will add them here.":"Nothing here yet.";
   const id=tmLvKey(l[0]),open=TMU_OPEN.has(r.id+"|"+id),n=list.length+(l[0]==="Vocabulary"&&wordsCard?1:0);
   return `<details class="tmu-sec tmu-fold" id="${id}" data-u="${esc(r.id)}"${open?" open":""}><summary class="tmu-sh"><span class="tmc-ic ${l[0]==="Videos"?"c2":"c1"} tmu-si">${ti(l[3]||"book",16)}</span><div><h2>${esc(l[1])}</h2><p class="muted">${esc(l[2])}</p></div><span class="tmu-n muted small">${n} item${n===1?"":"s"}</span>${D.length?`<span class="tmc-st ${d===D.length?"ok":""}">${d}/${D.length}</span>`:""}<span class="tmu-chev" aria-hidden="true">${TMU_CHEV}</span></summary>
    <div class="tmc-list">${l[0]==="Vocabulary"?wordsCard:""}${list.map(tmCard).join("")||`<p class="muted small tmu-empty">${empty}</p>`}</div></details>`};
  return `<div class="card tmu-head"><div><div class="eyebrow">${esc(r.id.split(":")[0])}</div><h1>${esc((r.id.split(":").slice(1).join(":")||r.id).trim())}</h1><p class="muted">${done} of ${doable.length} activities done</p></div><div class="tmu-ring" style="--p:${pct}"><b>${pct}%</b></div></div>
   <div class="tmu-steps" role="navigation" aria-label="Steps in this unit">${steps.map(l=>`<button type="button" data-act="tjump" data-v="${tmLvKey(l[0])}">${ti(l[3]||"book",14)}<span>${esc(l[0])}</span><em>${cnt(l[0])}</em></button>`).join("")}</div>
   ${steps.map(sec).join("")}${other.length?`<details class="tmu-sec tmu-fold" id="lv-More" data-u="${esc(r.id)}"${TMU_OPEN.has(r.id+"|lv-More")?" open":""}><summary class="tmu-sh"><div><h2>More</h2><p class="muted">Other material in this unit.</p></div><span class="tmu-n muted small">${other.length} item${other.length===1?"":"s"}</span><span class="tmu-chev" aria-hidden="true">${TMU_CHEV}</span></summary><div class="tmc-list">${other.map(tmCard).join("")}</div></details>`:""}`}
 return `<div class="head tmu-listhead"><div><div class="eyebrow">TAMIL GENERAL ENGLISH PORTAL</div><h1>Units</h1><p>Each unit has a book, videos, vocabulary, exercises from K1 to K6, practical activities and a reflection.</p></div>${tmViewSwitch()}</div>
  <div class="${tmRowCls()}">${units.map(([u,L])=>tmUnitCard(u,L)).join("")||'<div class="empty">No units yet.</div>'}</div>`}

/* ---------- Progress: what I have done, step by step ---------- */
async function tamilProgress(){
 const r=R()||{},st=await tmLoad(),all=tmItems(st),units=tmUnits(all);
 const un=r.unit&&units.some(u=>u[0]===r.unit)?r.unit:"all",L=un==="all"?all:all.filter(i=>i.unit===un);
 const OTHER=["Other","Other activities","Quizzes, tests and tasks that are not part of a unit.","quiz"],lvOf=i=>LV[tmLevelOf(i)]?tmLevelOf(i):"Other";
 const doable=L.filter(i=>i.a||i.k),done=doable.filter(tmDoneItem),prog=doable.filter(tmInProg),todo=doable.filter(i=>!tmDoneItem(i)&&!tmInProg(i));
 const pct=doable.length?Math.round(done.length/doable.length*100):0;
 const steps=[...LEVELS,OTHER].filter(l=>L.some(i=>lvOf(i)===l[0]&&(i.a||i.k)));
 const lv=r.lv&&steps.some(l=>l[0]===r.lv)?r.lv:"all",sf=r.sf||"all";
 let list=doable.filter(i=>lv==="all"||lvOf(i)===lv);
 if(sf==="done")list=list.filter(tmDoneItem);if(sf==="todo")list=list.filter(i=>!tmDoneItem(i));
 const c=TM.cefr,lvlCard=c?.show_level&&c.pre?.level?`<div class="tpg-cefr"><span class="muted small">My English level</span><span class="cf-path">${cfBadge(c.pre.level)}${c.post?.level?`<span class="cf-arrow">→</span>${cfBadge(c.post.level)}`:""}</span></div>`:"";
 const stepBtn=l=>{const S=doable.filter(i=>lvOf(i)===l[0]),d=S.filter(tmDoneItem).length;
  return `<button type="button" class="tpg-step ${lv===l[0]?"on":""} ${d===S.length?"full":""}" data-act="tpgset" data-k="lv" data-v="${esc(l[0])}"><b>${esc(l[0])}</b><span class="tpg-mini" aria-hidden="true"><i style="width:${S.length?Math.round(d/S.length*100):0}%"></i></span><em>${d}/${S.length}</em></button>`};
 const groups=lv==="all"?steps.map(l=>[l,list.filter(i=>lvOf(i)===l[0])]).filter(g=>g[1].length):[[steps.find(l=>l[0]===lv),list]];
 return `<div class="head"><div class="eyebrow">TAMIL GENERAL ENGLISH PORTAL</div><h1>My progress</h1></div>
  ${units.length?`<div class="tmf-bar"><button type="button" class="tmf ${un==="all"?"on":""}" data-act="tpgset" data-k="unit" data-v="all">Everything</button>${units.map(([u])=>`<button type="button" class="tmf ${u===un?"on":""}" data-act="tpgset" data-k="unit" data-v="${esc(u)}">${esc(u)}</button>`).join("")}</div>`:""}
  <div class="card tpg-head"><div class="tmu-ring" style="--p:${pct}"><b>${pct}%</b></div>
   <div class="tpg-counts"><button type="button" class="${sf==="done"?"on":""}" data-act="tpgset" data-k="sf" data-v="done"><b>${done.length}</b><span>Done</span></button><button type="button" class="${sf==="todo"?"on":""}" data-act="tpgset" data-k="sf" data-v="todo"><b>${prog.length}</b><span>In progress</span></button><button type="button" class="${sf==="todo"?"on":""}" data-act="tpgset" data-k="sf" data-v="todo"><b>${todo.length}</b><span>To do</span></button></div>${lvlCard}</div>
  <div class="tpg-steps" role="navigation" aria-label="Steps"><button type="button" class="tpg-step ${lv==="all"?"on":""}" data-act="tpgset" data-k="lv" data-v="all"><b>All</b><em>${done.length}/${doable.length}</em></button>${steps.map(stepBtn).join("")}</div>
  <div class="seg tpg-seg">${[["all","All"],["done","Done"],["todo","Not done yet"]].map(([k,l])=>`<button type="button" data-act="tpgset" data-k="sf" data-v="${k}" class="${sf===k?"on":""}">${l}</button>`).join("")}</div>
  ${groups.map(([l,G])=>`<h2 class="tmf-g">${esc(l[1])}</h2><div class="tmc-list">${G.map(tmCard).join("")}</div>`).join("")||`<div class="empty">${sf==="done"?"Nothing done here yet. Start with the first step.":"All done here. Well done!"}</div>`}`}
ACT.tpgset=el=>{const r=R()||{};setR({...r,[el.dataset.k]:r[el.dataset.k]===el.dataset.v&&el.dataset.k==="sf"?"all":el.dataset.v})};
TAB.tprogress=tmWrap(tamilProgress);

/* ---------- home: no repeated library row; a short progress summary instead ---------- */
async function tamilHome2(){
 const st=await tmLoad(),me=st.student||{},items=tmItems(st),A=st.activities;
 const pend=A.filter(a=>a.purpose==="tamil_assessment"&&!tmDone(a).length).length,sv=lgSaved();
 const fb=items.filter(i=>i.k&&tmTaskState(i.k)==="reviewed"&&i.k.response.reviewed_at&&Date.now()-new Date(i.k.response.reviewed_at)<14*864e5).length;
 const units=tmUnits(items),doable=items.filter(i=>i.a||i.k),done=doable.filter(tmDoneItem).length,prog=doable.filter(tmInProg).length,pct=doable.length?Math.round(done/doable.length*100):0;
 return `${sv?`<div class="card lg-resume"><div><div class="eyebrow">YOUR QUIZ IS STILL ON</div><h3>${esc(sv.title||"Live quiz")}</h3></div><button type="button" class="primary" data-act="lgresume">Resume quiz →</button></div>`:""}
 <section class="tmh"><div><div class="eyebrow">TAMIL GENERAL ENGLISH PORTAL</div><h1>Vanakkam, ${esc((profile?.full_name||"").split(" ")[0]||"friend")}</h1><p class="muted">${esc(me.roll_no||"")}${me.department?` · ${esc(me.department)}`:""}${me.year?` · ${tmYr(me.year)} Year`:""}</p></div>
  ${tmSearch20("")}</section>
 ${pend||fb?`<div class="tmn">${pend?`<button type="button" class="linklike" data-act="tpggo" data-v="todo">${ti("check",16)} ${pend} assessment${pend>1?"s":""} to do</button>`:""}${fb?`<button type="button" class="linklike" data-act="tgo" data-k="ttasks">${ti("pencil",16)} New feedback on ${fb} task${fb>1?"s":""}</button>`:""}</div>`:""}
 <div class="tmh-grid">
  ${units.length?`<section><div class="tms-h"><h2>Continue your unit</h2><span class="tms-tools">${tmViewSwitch()}<button type="button" class="linklike" data-act="tgo" data-k="tunits">All units</button></span></div><div class="${tmRowCls(true)}">${units.map(([u,L])=>tmUnitCard(u,L)).join("")}</div></section>`:""}
  <section class="tme-col">${tmMeCard(me)}
   <div class="tms-h"><h2>My progress</h2><button type="button" class="linklike" data-act="tgo" data-k="tprogress">Open</button></div>
   <div class="card tme-prog"><button type="button" class="tpg-sum" data-act="tgo" data-k="tprogress"><span class="tmu-ring" style="--p:${pct}"><b>${pct}%</b></span><span class="tpg-sumc"><span><b>${done}</b> done</span><span><b>${prog}</b> in progress</span><span><b>${doable.length-done-prog}</b> to do</span></span></button>
    ${units.length?`<h3 class="tme-h">Progress in each unit</h3><div class="tme-units">${units.map(([u,L])=>tmUnitLine(u,L)).join("")}</div>`:""}</div></section>
 </div>`}
ACT.tpggo=el=>{RUN.st=null;S.tab="tprogress";S.r={sf:el.dataset.v};buildNav();render();window.scrollTo(0,0)};

/* ---------- side bar: can be minimised (remembered on this device) ---------- */
let TSD_MIN=false;try{TSD_MIN=localStorage.getItem("llc_tsd_min")==="1"}catch(e){}
function tmSideWrap(h){const r=R()||{};const focus=["run","book","watch","task","cards"].includes(r.view)||S.tab==="tcefr";
 if(focus||!TM.st)return `<div class="tmx">${h}</div>`;
 const n=tmItems(TM.st).filter(i=>i.created_at&&Date.now()-new Date(i.created_at)<7*864e5).length;
 return `<div class="tmx tmx-side ${TSD_MIN?"min":""}"><aside class="tsd" id="tmSide" aria-label="Recently added">
   <button type="button" class="tsd-rail" data-act="tsdmin" aria-label="Show recently added" title="Show recently added">${ti("clock",18)}${n?`<em>${n}</em>`:""}<span>Recently added</span></button>
   <div class="tsd-body">${tmRecentList().replace('<button type="button" class="tsd-x" data-act="tside" aria-label="Close">',`<button type="button" class="tsd-minb" data-act="tsdmin" aria-label="Minimise" title="Minimise">${ti("chevl",18)}</button><button type="button" class="tsd-x" data-act="tside" aria-label="Close">`)}</div></aside><div class="tsd-back" data-act="tside"></div>
  <div class="tmx-main"><button type="button" class="tsd-open" data-act="tside" aria-controls="tmSide">${ti("clock",16)} Recently added${n?` <em>${n} new</em>`:""}</button>${h}</div></div>`}
ACT.tsdmin=()=>{TSD_MIN=!TSD_MIN;try{localStorage.setItem("llc_tsd_min",TSD_MIN?"1":"0")}catch(e){}document.querySelector(".tmx-side")?.classList.toggle("min",TSD_MIN)};

/* ---------- v22: WRITING in the level test ---------- */
const CF_WRITE_DESC={"Pre-A1":"Writes a few isolated words or copies short phrases.",
 A1:"Simple phrases and sentences about self and familiar things; basic form-filling; frequent errors.",
 A2:"Short, simple notes, messages and emails; links ideas with and, but, because; basic errors, but the meaning is clear.",
 B1:"Connected text on familiar topics, organised in paragraphs; can write a simple formal or informal email; generally accurate.",
 B2:"Clear, detailed text; gives reasons for and against a point; good range; few errors; suitable register.",
 C1:"Well-structured text on complex topics; flexible and cohesive; consistently accurate; tone suits the reader.",
 C2:"Smooth, precise and sophisticated text; fine shades of meaning; virtually no errors."};
const cfWords=t=>String(t||"").trim().split(/\s+/).filter(Boolean).length;
function cfWriteBody(q,i,given,locked){
 return `<div class="qtext">${esc(q.q)}</div>${q.words?`<p class="muted small">Write about ${esc(q.words)} words.</p>`:""}
  <textarea class="cf-write" data-wi="${i}" rows="9" ${locked?"readonly":""} placeholder="Write your answer here" aria-label="Your answer">${esc(typeof given==="string"?given:"")}</textarea>
  <p class="muted small cf-wc" id="cfWc${i}">${cfWords(given)} words · saved on this phone as you type</p>`}
const _qbody22=RUN.qbody;
RUN.qbody=function(q,i,given,locked){if(q.type==="write")return cfWriteBody(q,i,given,locked);return _qbody22.call(RUN,q,i,given,locked)};
document.addEventListener("input",e=>{const t=e.target;if(!t.classList?.contains("cf-write")||!RUN.st)return;const i=+t.dataset.wi,v=t.value;
 RUN.st.ans[i]=v.trim()?v:null;try{lsSet(RUN.key(),RUN.st.ans)}catch(err){}const w=$("cfWc"+i);if(w)w.textContent=`${cfWords(v)} words · saved on this phone as you type`;
 const pb=document.querySelector(`.palette [data-i="${i}"]`);if(pb)pb.classList.toggle("ans",!!v.trim())});
/* item analysis: writing tasks are rated, not marked, so they are left out */
const _cfItems22=cfItems;
cfItems=function(form,attempts){const J=form.questions.map((q,j)=>j).filter(j=>(form.questions[j].type||"mcq")!=="write");if(!J.length)return null;
 const f2={...form,questions:J.map(j=>form.questions[j])},a2=attempts.map(t=>({...t,detail:{...(t.detail||{}),correct:J.map(j=>(t.detail?.correct||[])[j])}}));
 const st=_cfItems22(f2,a2);if(st)st.items.forEach(x=>x.j=J[x.j]);return st};
/* rating writing */
function cfRateView(rep,cs,forms,r){
 const F=id=>forms.find(f=>f.id===id),rows=[];
 [["pre",cs.pre_form,"Pre-test"],["post",cs.post_form,"Post-test"]].forEach(([w,fid,lab])=>{const f=F(fid);if(!f)return;
  f.questions.forEach((q,j)=>{if(q.type!=="write")return;rep.students.forEach(s=>{const t=s[w];if(!t)return;rows.push({s,t,f,q,j,lab,rating:t.ratings?.[j]||null})})})});
 const flt=r.rf||"todo",list=rows.filter(x=>flt==="all"||(flt==="todo"?!x.rating:!!x.rating));
 if(!rows.length)return `<div class="empty">No writing to rate yet. Writing tasks appear here when students submit a level test that has them.</div>`;
 const rubric=`<details class="card cf-rubric"><summary>Rating guide: what each level looks like in writing</summary><dl>${CEFR.map(l=>`<dt>${cfBadge(l)}</dt><dd>${esc(CF_WRITE_DESC[l])}</dd>`).join("")}</dl></details>`;
 return `${rubric}<div class="seg" style="margin:0 0 12px">${[["todo","To rate"],["done","Rated"],["all","All"]].map(([k,l])=>`<button type="button" data-act="cfrf" data-v="${k}" class="${flt===k?"on":""}">${l} (${k==="all"?rows.length:rows.filter(x=>k==="todo"?!x.rating:!!x.rating).length})</button>`).join("")}</div>
  <div class="stack">${list.map(x=>{const ans=x.t.answers?.[x.j]||"";return `<div class="card cf-rate"><div class="cf-qh"><b>${esc(x.s.name||"")}</b> <span class="muted small">${esc(x.s.roll||"")} · ${x.lab} · task ${x.j+1}</span>${x.rating?`<span class="cf-qa">${cfBadge(x.rating.level)}</span>`:""}</div>
   <p class="muted small cf-task">${esc(x.q.q)}${x.q.words?` (${esc(x.q.words)} words)`:""}</p>
   <div class="cf-answer">${esc(ans)||'<span class="muted">No answer</span>'}</div><p class="muted small">${cfWords(ans)} words</p>
   <div class="cf-rbtns" role="group" aria-label="Choose a level">${CEFR.map(l=>`<button type="button" class="${x.rating?.level===l?"on":""}" data-act="cfrate" data-t="${x.t.id}" data-i="${x.j}" data-v="${l}" title="${esc(CF_WRITE_DESC[l])}">${l}</button>`).join("")}${x.rating?`<button type="button" class="linklike" data-act="cfrate" data-t="${x.t.id}" data-i="${x.j}" data-v="">Clear</button>`:""}</div>
   <input class="cf-note" data-note="${x.t.id}-${x.j}" placeholder="Note for yourself (optional)" value="${esc(x.rating?.note||"")}"></div>`}).join("")||`<div class="empty">${flt==="todo"?"Everything is rated.":"Nothing here."}</div>`}</div>`}
Object.assign(ACT,{
 cfrf(el){setR({...R(),rf:el.dataset.v})},
 async cfrate(el){const note=document.querySelector(`[data-note="${el.dataset.t}-${el.dataset.i}"]`)?.value||null;
  const r=await rpc("tamil_cefr_rate",{p_attempt:el.dataset.t,p_idx:+el.dataset.i,p_level:el.dataset.v||null,p_note:note});
  toast(el.dataset.v?(r?.pending?`Rated ${el.dataset.v}. This student has more writing to rate.`:`Rated ${el.dataset.v}. Level: ${r?.cefr||r?.writing||"–"}.`):"Rating cleared.");render()}});
/* question editor: multiple choice or writing task */
async function cfItemEdit(){const r=R(),rep=CF.rep||await rpc("tamil_cefr_report");CF.rep=rep;const f=rep.forms.find(x=>x.id===r.cf);if(!f)return '<div class="card">Test not found.</div>';
 const isNew=r.ci==="new",j=isNew?-1:+r.ci;
 const q=isNew?{type:r.qt||(f.skill==="writing"?"mcq":"mcq"),level:"A1",skill:f.skill||"grammar",q:"",options:["","","",""],point:""}:f.questions?.[j],k=isNew?{}:(f.keys?.[j]||{});
 if(!q)return '<div class="card">Question not found.</div>';const lock=!isNew&&f.taken>0,isW=q.type==="write";const opts=[...(q.options||[])];while(opts.length<4&&!lock)opts.push("");
 const skillSel=f.skill?`<input value="${esc(cfCap(f.skill))}" readonly><input type="hidden" name="skill" value="${f.skill}">`:`<select name="skill">${CF_SKILLS.map(s=>`<option value="${s}" ${q.skill===s?"selected":""}>${cfCap(s)}</option>`).join("")}</select>`;
 const canWrite=!f.skill||f.skill==="writing";
 return `<button type="button" class="tmd-back" data-act="cfview" data-v="questions">${ti("left",16)} Back to the questions</button>${tmHead(esc(f.title),isNew?"Add a question":`Question ${j+1}`,lock?"Students have taken this test: the wording is locked. You can correct the answer, the level and the skill.":"")}
  <form data-form="cfitem" class="card stack cf-itemf ${isW?"is-write":""}" data-f="${f.id}" data-i="${isNew?"new":j}">
   ${canWrite&&(isNew||!lock)?`<fieldset class="cf-type"><legend>Kind of question</legend><label><input type="radio" name="qtype" value="mcq" data-chg="cftype" ${!isW?"checked":""} ${lock?"disabled":""}><span><b>Multiple choice</b><small>Marked automatically</small></span></label><label><input type="radio" name="qtype" value="write" data-chg="cftype" ${isW?"checked":""} ${lock?"disabled":""}><span><b>Writing task</b><small>Students write; you rate it A1–C2</small></span></label></fieldset>`:`<input type="hidden" name="qtype" value="${isW?"write":"mcq"}">`}
   <div class="form-grid"><label><span class="cf-mcq-only">CEFR level</span><span class="cf-write-only">Level it is aimed at</span><select name="level">${CEFR.slice(1).map(l=>`<option ${q.level===l?"selected":""}>${l}</option>`).join("")}</select></label>
    <label class="cf-mcq-only">Skill${skillSel}</label><label>What it tests (for you; optional)<input name="point" value="${esc(q.point||"")}" placeholder="e.g. past simple, formal email"></label>
    <label class="cf-write-only">Suggested length (words)<input name="words" value="${esc(q.words||"")}" placeholder="e.g. 80-100"></label></div>
   <label class="cf-mcq-only">Reading text <small class="muted">(only for reading questions; students read it above the question)</small><textarea name="passage" rows="4" ${lock?"readonly":""}>${esc(q.passage||"")}</textarea></label>
   <label class="cf-mcq-only">Listening script <small class="muted">(only for listening questions; read aloud by the phone, students can play it twice)</small><textarea name="say" rows="3" ${lock?"readonly":""}>${esc(q.say||"")}</textarea></label>
   <label><span class="cf-mcq-only">Question</span><span class="cf-write-only">The writing task (what students must write)</span><textarea name="q" rows="3" required ${lock?"readonly":""}>${esc(q.q)}</textarea></label>
   <fieldset class="cf-optedit cf-mcq-only"><legend>Options: tick the correct one (leave an option empty if you need fewer)</legend>${opts.map((o,oi)=>`<label><input type="radio" name="answer" value="${oi}" ${oi===k.answer?"checked":""}><span>${"ABCD"[oi]}</span><input name="o${oi}" value="${esc(o)}" ${lock?"readonly":""}></label>`).join("")}</fieldset>
   <p class="muted small cf-write-only">Students type their answer in a box. You rate each answer under <b>Rate writing</b>, with a guide to the levels beside it.</p>
   <div class="actions"><button class="primary">${isNew?"Add the question":"Save the question"}</button>${isNew?`<button type="button" class="outline" data-act="cfview" data-v="questions">Cancel</button>`:""}</div></form>`}
CHG.cftype=el=>{el.closest("form")?.classList.toggle("is-write",el.value==="write")};
const _cfitem22=FORM.cfitem;
FORM.cfitem=async(f,d)=>{if(d.get("qtype")!=="write")return _cfitem22(f,d);
 const rep=CF.rep,fm=rep.forms.find(x=>x.id===f.dataset.f),isNew=f.dataset.i==="new",j=isNew?-1:+f.dataset.i;
 const q={type:"write",q:String(d.get("q")||"").trim(),level:d.get("level"),skill:"writing",point:String(d.get("point")||"").trim()};const w=String(d.get("words")||"").trim();if(w)q.words=w;
 if(!q.q)return toast("Write the task students must do.");
 const n=await rpc("tamil_cefr_save_item",{p_activity:fm.id,p_idx:j,p_q:q,p_k:{type:"write"}});CF.rep=null;toast(isNew?"Writing task added.":n?`Saved. Re-marked ${n} tests.`:"Saved.");setR({ts:"cefr",cv:"questions",cf:fm.id})};

/* ---------- v24: units as a list or a grid; unit steps as bars that open; "My details" with the CEFR level ---------- */
let TM_VIEW="list";try{TM_VIEW=localStorage.getItem("llc_tm_view")||"list"}catch(e){}
const TMU_OPEN=new Set();
const TMU_CHEV='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
const TM_VIEW_IC={list:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
 grid:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'};
const tmViewSwitch=()=>`<span class="tmv" role="group" aria-label="Show units as">${["list","grid"].map(v=>`<button type="button" class="${TM_VIEW===v?"on":""}" data-act="tmview" data-v="${v}" aria-pressed="${TM_VIEW===v}" title="${v==="list"?"List":"Grid"}">${TM_VIEW_IC[v]}<span>${v==="list"?"List":"Grid"}</span></button>`).join("")}</span>`;
const tmRowCls=home=>"tmu-row"+(TM_VIEW==="grid"?" grid"+(home?" g2":""):" one");
ACT.tmview=el=>{TM_VIEW=el.dataset.v;try{localStorage.setItem("llc_tm_view",TM_VIEW)}catch(e){}render()};
document.addEventListener("toggle",e=>{const d=e.target;if(d?.classList?.contains("tmu-fold")){const k=d.dataset.u+"|"+d.id;d.open?TMU_OPEN.add(k):TMU_OPEN.delete(k)}},true);
function tmUnitLine(u,L){const D=L.filter(i=>i.a||i.k),d=D.filter(tmDoneItem).length,pct=D.length?Math.round(d/D.length*100):0,[no,...rest]=u.split(":");
 return `<button type="button" class="tme-u ${pct===100?"full":""}" data-act="topenunit" data-v="${esc(u)}"><span class="tme-un"><b>${esc(no.trim())}</b><span>${esc(rest.join(":").trim())}</span></span><span class="tpg-mini" aria-hidden="true"><i style="width:${pct}%"></i></span><em>${pct===100?"✓ Completed":`${d}/${D.length}`}</em></button>`}
ACT.topenunit=el=>{RUN.st=null;S.tab="tunits";S.r={view:"unit",id:el.dataset.v};buildNav();render();window.scrollTo(0,0)};
function tmMeCard(me){const c=TM.cefr,name=profile?.full_name||"",ini=name.split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase()||"?";
 const pre=c?.pre,post=c?.post,info=l=>CEFR_INFO[l]?`<b>${esc(CEFR_INFO[l][0])}</b> · ${esc(CEFR_INFO[l][1])}`:"";
 let lv;
 if(!c||!pre)lv=`<p class="muted small">The level test is not open yet.</p>`;
 else if(pre.status!=="done")lv=`<p class="muted small">Not tested yet.</p>${c.pre_open?`<button type="button" class="primary small-btn" data-act="cfstart" data-id="${pre.id}">${pre.status==="open"?"Continue the level test":"Find your level"}</button>`:""}`;
 else if(!c.show_level||!pre.level)lv=`<p class="muted small">Your test is submitted. Your teacher will share your level with you.</p>`;
 else{const now=post?.status==="done"&&post.level?post.level:pre.level;
  lv=`<div class="tme-lv">${cfBadge(now,"big")}<p class="small">${info(now)}</p></div>
   <div class="cf-path tme-path">${cfBadge(pre.level)}<small>before Unit I</small>${post?.status==="done"&&post.level?`<span class="cf-arrow">→</span>${cfBadge(post.level)}<small>after Unit I</small>`:post&&c.post_open?`<button type="button" class="linklike" data-act="cfstart" data-id="${post.id}">Take the test after Unit I</button>`:""}</div>
   <div class="tme-scale" aria-label="CEFR scale">${CEFR.map(l=>`<span class="${l===now?"on":""}">${l}</span>`).join("")}</div>`}
 return `<div class="tms-h"><h2>My details</h2><button type="button" class="linklike" data-act="tgo" data-k="profile">Edit</button></div>
  <div class="card tme"><div class="tme-id"><span class="tme-av" aria-hidden="true">${esc(ini)}</span><div><b>${esc(name)}</b><span class="muted small">${esc(profile?.email||"")}</span></div></div>
   <dl class="tme-dl"><div><dt>Roll no</dt><dd>${esc(me.roll_no||"-")}</dd></div><div><dt>Department</dt><dd>${esc(me.department||"-")}</dd></div><div><dt>Year</dt><dd>${me.year?tmYr(me.year):"-"}</dd></div><div><dt>Mobile</dt><dd>${profile?.mobile?esc(tmMobShow(profile.mobile)):`<button type="button" class="linklike" data-act="tmmobadd">Add</button>`}</dd></div></dl>
   <div class="tme-cefr"><div class="eyebrow">MY ENGLISH LEVEL (CEFR)</div>${lv}</div></div>`}

/* ---------- v25: mobile number for Tamil students (sign-up, My details, Account, researcher list) ---------- */
function tmMobile(v){let m=String(v||"").replace(/[^\d+]/g,"");if(m.startsWith("+91"))m=m.slice(3);else if(m.length===12&&m.startsWith("91"))m=m.slice(2);else if(m.length===11&&m.startsWith("0"))m=m.slice(1);return /^[6-9]\d{9}$/.test(m)?m:null}
const tmMobShow=m=>/^\d{10}$/.test(String(m))?String(m).replace(/^(\d{5})(\d{5})$/,"$1 $2"):String(m||"");
FORM.tmmobile=async(f,d)=>{const m=tmMobile(d.get("mobile"));if(!m)return toast("Enter your 10-digit mobile number, e.g. 98765 43210.");
 const r=await db.from("profiles").update({mobile:m}).eq("id",user.id).select("mobile").maybeSingle();if(r.error)return toast(r.error.message);
 if(profile)profile.mobile=m;toast("Mobile number saved.");render()};
ACT.tmmobadd=()=>{RUN.st=null;S.tab="profile";S.r=null;buildNav();render();setTimeout(()=>{const i=document.querySelector("#tmMobForm input");if(i){i.scrollIntoView({behavior:"smooth",block:"center"});i.focus()}},80)};

/* ---------- v26: landing page as a professional English forum ---------- */
ACT.ldskill=el=>{if(typeof selectedSkill!=="undefined")selectedSkill=el.dataset.k;go("framework")};
ACT.ldcoach=()=>{document.getElementById("chatbotToggle")?.click()};

/* ---------- v27: researcher / professor in the Tamil portal with their own account ----------
   They log in through the Tamil login box with their usual email and password (no registration).
   They see everything students see; tests open as a preview and nothing is saved, so students' results stay clean. */
{
 // other logins always start outside the Tamil student view
 ["login","staff","staffnew","tregister"].forEach(k=>{const f=FORM[k];if(f)FORM[k]=async(...a)=>{tvSet(false);return f(...a)}});
 if(db)db.auth.onAuthStateChange(ev=>{if(ev==="SIGNED_OUT")tvSet(false)});
 // the quiz, assessment and level test open as a preview with the answer key, nothing recorded
 const _open=RUN.open;
 RUN.open=async function(a,ctx,conf){if(!tview())return _open.call(RUN,a,ctx,conf);
  const [act,k]=await Promise.all([ok(db.from("activities").select("*").eq("id",a.id).single()),ok(db.from("activity_keys").select("keys").eq("activity_id",a.id).maybeSingle())]);
  RUN.st={phase:"q",preview:true,tview:true,act,keys:k?.keys||[],learn:true,i:0,ans:{},fb:{},ctx};setR({...R(),view:"run"});
  setTimeout(()=>toast("Preview: answers are checked but not saved."),300)};
 const _fin=ACT.qfinish;
 ACT.qfinish=async function(...a){if(RUN.st?.tview){RUN.st=null;setR({});return toast("Preview finished. Nothing was saved.")}return _fin.apply(this,a)};
 // writing tasks, consent and other saves: only for Tamil student accounts
 const WRITES=new Set(["start_activity","answer_question","finish_activity","tamil_task_save","tamil_cefr_consent"]);
 if(db){const _rpc=db.rpc.bind(db);db.rpc=(n,a,o)=>tview()&&WRITES.has(n)?Promise.resolve({data:null,error:{message:"You are viewing the portal as staff, so nothing is saved. Only Tamil student accounts can submit work."}}):_rpc(n,a,o)}
 // a band on every page of the student view, with the way back
 const _nav=buildNav;
 buildNav=function(){_nav();let b=document.getElementById("tvBar");
  if(user&&tview()){if(!b){b=document.createElement("div");b.id="tvBar";b.setAttribute("role","status");
    b.style.cssText="position:sticky;top:0;z-index:60;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;padding:8px 14px;background:#13A99B;color:#fff;font-size:14px;font-weight:600";
    document.body.prepend(b)}
   b.innerHTML=`<span>${ROLE_NAME[realRole()]} view of the Tamil General English Portal · nothing you do here is saved</span><button type="button" data-act="tvexit" style="background:#fff;color:#0e7d73;border:0;border-radius:999px;padding:5px 14px;font-weight:700;cursor:pointer">Back to ${ROLE_NAME[realRole()].toLowerCase()} portal</button>`;
   const w=$("who");if(w)w.textContent=`${profile?.full_name||user.email} · ${ROLE_NAME[realRole()]} (student view)`}
  else if(b)b.remove()};
 ACT.tvexit=()=>{tvSet(false);RUN.st=null;S={page:"app",tab:homeTab(),r:null};render();window.scrollTo(0,0)};
 ACT.tventer=()=>{tvSet(true);RUN.st=null;S={page:"app",tab:"thome",r:null};render();window.scrollTo(0,0)};
 // and a button in the staff Tamil portal tab to open the student view directly
 const _adm=TAB.tamil;
 if(_adm)TAB.tamil=async(...a)=>{const h=await _adm(...a);return `<div class="actions" style="margin:0 0 12px;justify-content:flex-end"><button type="button" class="outline" data-act="tventer">Open the student view</button></div>`+h};
}

/* ---------- v28: K-level locks, "finished reading", acceptance, one device per student, K-level data ----------
   Server side: database/schema_v28.sql (already applied on the live database).
   Students: Read the unit book -> K1 -> K2 ... -> K6 -> Unit test. A K level opens only when the researcher has
   opened it (Tamil portal -> K-level locks) AND the student has finished every step before it.
   New Tamil students wait for the researcher's acceptance. A new login signs the older device out. */
{
 const KST=["Read","K1","K2","K3","K4","K5","K6","Unit test"],KGT=KST.slice(1);
 const klab=s=>s==="Read"?"Reading the unit book":(LV[s]?.[1]||s);
 TI.lock='<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
 const V28={approved:null,kicked:false,timer:null,wt:null,rp:null};
 const isTam=()=>!!user&&realRole()==="tamil"&&!tview();
 const ELSE=/opened on another phone or computer/i,WAIT=/waiting for acceptance/i;

 /* 1. every server call: notice "opened elsewhere" and "waiting for acceptance" */
 if(db){const _r=db.rpc.bind(db);
  db.rpc=(n,a,o)=>Promise.resolve(_r(n,a,o)).then(r=>{const m=r?.error?.message||"";
   if(ELSE.test(m))setTimeout(v28Kicked,0);
   else if(WAIT.test(m)&&V28.approved!==false&&isTam()){V28.approved=false;setTimeout(()=>render(),0)}
   return r})}

 /* 2. a fresh login or sign-up claims the account for this device */
 if(db)["signInWithPassword","signUp"].forEach(k=>{const f=db.auth[k].bind(db.auth);
  db.auth[k]=async(...a)=>{const r=await f(...a);
   if(!r.error&&r.data?.session){try{const c=await db.rpc("tamil_claim_session");V28.approved=c.data?.tamil?!!c.data.approved:null}catch(e){}}
   return r}});
 if(db)db.auth.onAuthStateChange(ev=>{if(ev==="SIGNED_OUT"){V28.approved=null;clearInterval(V28.timer);V28.timer=null}});

 async function v28Kicked(){if(V28.kicked)return;V28.kicked=true;clearInterval(V28.timer);V28.timer=null;
  try{await db.auth.signOut({scope:"local"})}catch(e){}
  user=null;profile=null;sp=null;RUN.st=null;V28.approved=null;
  S={page:"tamil"};S.after=()=>$("app").insertAdjacentHTML("afterbegin",`<div class="notice v28-kick"><b>You have been signed out on this device.</b> Your account was opened on another phone or computer, and only one device can use an account at a time. If this was not you, log in again and tell your teacher.</div>`);
  render();window.scrollTo(0,0);setTimeout(()=>{V28.kicked=false},5000)}

 async function v28Ping(){if(!isTam())return;
  try{const r=await db.rpc("tamil_ping");if(r.error||!r.data)return;const d=r.data;
   if(d.elsewhere)return v28Kicked();
   const was=V28.approved;V28.approved=!!d.approved;
   if(was===false&&V28.approved){toast("You have been accepted. Welcome!");render()}}catch(e){}}
 function v28Beat(){clearInterval(V28.timer);V28.timer=setInterval(()=>{if(document.visibilityState==="visible")v28Ping()},120000)}
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&isTam())v28Ping()});

 /* 3. waiting room until the researcher accepts the student */
 function v28WaitPage(){const n=(profile?.full_name||"").split(" ")[0]||"friend";
  clearTimeout(V28.wt);V28.wt=setTimeout(function w(){if(V28.approved===false&&isTam()&&S.page==="app"){v28Ping();V28.wt=setTimeout(w,45000)}},45000);
  return `<div class="v28-wait card"><span class="v28-wic" aria-hidden="true">${ti("clock",30)}</span>
   <div class="eyebrow">TAMIL GENERAL ENGLISH PORTAL</div><h1>Vanakkam, ${esc(n)}!</h1>
   <p>Your registration is received. Your teacher will <b>accept</b> it soon. Then the units, books and quizzes open here.</p>
   <dl class="v28-dl"><div><dt>Name</dt><dd>${esc(profile?.full_name||"-")}</dd></div><div><dt>Email</dt><dd>${esc(profile?.email||user?.email||"-")}</dd></div></dl>
   <p class="muted small">Keep this page open or come back later: it opens by itself once you are accepted. Do not register again. Remember: your password is your last name followed by your year of birth.</p>
   <div class="actions" style="justify-content:center"><button type="button" class="primary" data-act="v28check">Check again</button><button type="button" class="outline" data-act="v28out">Sign out</button></div></div>`}
 const _render28=render;
 render=async function(...a){
  if(S.page==="app"&&isTam()){
   if(V28.approved==null){await v28Ping();if(!user||S.page!=="app")return}
   if(!V28.timer)v28Beat();
   if(V28.approved===false&&S.tab!=="profile"){if(typeof stopPlayer==="function")stopPlayer();buildNav();$("app").innerHTML=v28WaitPage();return}}
  return _render28.apply(this,a)};

 /* 4. locks on the student's side */
 let GM=null,GMsrc=null;
 const gmap=()=>{if(GMsrc!==TM.st){GMsrc=TM.st;GM={};(TM.st?.steps||[]).forEach(s=>GM[s.unit+"|"+s.step]=s)}return GM};
 const lockOf=it=>{if(!isTam()||!TM.st?.steps||!it?.unit||!KGT.includes(it.level))return null;
  const g=gmap()[it.unit+"|"+it.level];if(!g||g.open)return null;
  return g.gate?`Finish ${g.wait==="Read"?"reading the unit book":g.wait} first`:"Locked. Your teacher will open it soon."};
 const _card28=tmCard;
 tmCard=function(it,...x){const L=lockOf(it);if(!L)return _card28.call(this,it,...x);
  const lab=(TT[it.type]||["Task"])[0],lv=it.level&&LV[it.level]?LV[it.level][1]:"";
  return `<div class="tmc tmc-lock" role="button" tabindex="0" aria-disabled="true" data-act="v28locked" data-m="${esc(L)}"><span class="tmc-ic c0">${ti("lock",18)}</span><span class="tmc-b"><b>${esc(it.title)}</b><small>${esc([lab,lv].filter(Boolean).join(" · "))}</small><small class="tmc-why">${esc(L)}</small></span><span class="tmc-st lock">${ti("lock",12)} Locked</span></div>`};
 const _st28=tmStatus;
 tmStatus=function(it){if(it?.type==="flipbook"&&it.unit&&isTam()&&TM.st?.reads){const read=TM.st.reads.includes(it.id);
   return [read?'<span class="tmc-st ok">✓ Read</span>':'<span class="tmc-st go">Start here</span>',false]}return _st28(it)};
 const findItem=id=>TM.st?tmItems(TM.st).find(i=>i.id===id):null;
 const _ts28=ACT.tstart,_ts228=ACT.tstart2,_to28=ACT.topen2;
 ACT.tstart=async function(el,...a){const L=isTam()&&lockOf(findItem(el.dataset.id));if(L)return toast(L);return _ts28.call(this,el,...a)};
 ACT.tstart2=async function(el,...a){const L=isTam()&&lockOf(findItem(el.dataset.id));if(L){document.body.classList.remove("tsd-on");return toast(L)}return _ts228.call(this,el,...a)};
 ACT.topen2=function(el,...a){const L=isTam()&&el.dataset.v==="task"&&lockOf(findItem(el.dataset.id));if(L){document.body.classList.remove("tsd-on");return toast(L)}return _to28.call(this,el,...a)};
 ACT.v28locked=el=>toast(el.dataset.m);
 const _tt28=TAB.ttasks;
 TAB.ttasks=async(...a)=>{const r=R()||{};
  if(r.view==="task"&&isTam()){const st=await tmLoad(),k=(st.tasks||[]).find(x=>x.id===r.id),L=k&&lockOf({unit:k.unit,level:k.level});
   if(L)return tmShell(`<div class="card v28-lockcard">${ti("lock",28)}<h2>${esc(k.title)}</h2><p>${esc(L)}</p><button type="button" class="primary" data-act="topenunit" data-v="${esc(k.unit)}">Back to ${esc(k.unit.split(":")[0])}</button></div>`)}
  return _tt28(...a)};

 /* the unit page: "your path" from the book to the unit test */
 const _tu28=TAB.tunits;
 TAB.tunits=async(...a)=>{let h=await _tu28(...a);const r=R()||{};
  if(r.view!=="unit"||!isTam()||!TM.st?.steps)return h;
  const P=TM.st.steps.filter(s=>s.unit===r.id);if(!P.length)return h;
  const chip=s=>{const st=s.d>=s.n?"done":s.open?"open":"lock",why=st==="done"?"Done":st==="open"?"Open now":s.gate?`Finish ${s.wait==="Read"?"reading the book":s.wait} first`:"Locked by your teacher";
   return `<li class="v28-p ${st}" title="${esc(why)}"><span class="v28-pi">${st==="done"?"✓":st==="lock"?ti("lock",12):"●"}</span><b>${esc(s.step)}</b><em>${s.d}/${s.n}</em></li>`};
  const next=P.find(s=>s.open&&s.d<s.n),wait=P.find(s=>s.d<s.n&&!s.open);
  const msg=next?`Next: <b>${esc(klab(next.step))}</b>`:P.every(s=>s.d>=s.n)?"You have finished every step in this unit. Well done!":wait&&!wait.gate?`<b>${esc(wait.step)}</b> opens when your teacher unlocks it.`:"";
  const bar=`<div class="card v28-path"><div class="v28-ph"><b>Your path in this unit</b><span class="small">${msg}</span></div><ol class="v28-steps">${P.map(chip).join("")}</ol></div>`;
  h=h.replace('<div class="tmu-steps"',bar+'<div class="tmu-steps"');
  P.forEach(s=>{if(!s.open&&s.d<s.n&&LV[s.step]&&s.step!=="Read")h=h.replace(`<h2>${esc(LV[s.step][1])}</h2>`,`<h2>${esc(LV[s.step][1])} <span class="v28-pill">${ti("lock",11)} Locked</span></h2>`)});
  return h};

 /* "I have finished reading" under each unit book */
 const _det28=tmDetail;
 tmDetail=async function(m,st){const h=await _det28(m,st);
  if(m.section==="video"||!m.unit||!isTam())return h;
  const read=(st?.reads||TM.st?.reads||[]).includes(m.id);
  if(read)return h+`<div class="card v28-read done"><span class="v28-ok">✓</span><div><b>You have finished reading this book.</b><p class="muted small">Now go on with K1 in ${esc(m.unit.split(":")[0])}.</p></div><button type="button" class="primary" data-act="topenunit" data-v="${esc(m.unit)}">Go to the unit →</button></div>`;
  setTimeout(()=>v28ReadPoll(m.id),0);
  return h+`<div class="card v28-read" id="v28ReadBox"><div><b>Finished the book?</b><p class="muted small">Turn to the last page, then tap the button. K1 opens after this, once your teacher has unlocked it.</p></div><button type="button" class="primary" id="v28Read" data-act="v28read" data-id="${m.id}" data-u="${esc(m.unit)}" disabled>I have finished reading</button></div>`};
 function v28ReadPoll(id){clearInterval(V28.rp);const key="llc_v28_end_"+id;
  V28.rp=setInterval(()=>{const b=$("v28Read");if(!b){clearInterval(V28.rp);return}
   let end=false;try{end=localStorage.getItem(key)==="1"}catch(e){}
   try{if(!end&&BK.pf&&BK.id===id){const i=BK.pf.getCurrentPageIndex(),n=BK.n||BK.pf.getPageCount();end=n>0&&i>=n-3}
    else if(!end&&FB.doc&&FB.id===id)end=FB.page>=FB.n-1;
    else if(!end&&!$("bkWrap")&&!$("tmReader"))end=true}catch(e){}
   if(end){try{localStorage.setItem(key,"1")}catch(e){}b.disabled=false;$("v28ReadBox")?.classList.add("ready");clearInterval(V28.rp)}},1000)}
 ACT.v28read=async el=>{el.disabled=true;const r=await db.rpc("tamil_mark_read",{p_media:el.dataset.id});
  if(r.error){el.disabled=false;return toast(r.error.message)}
  if(TM.st){TM.st.reads=[...new Set([...(TM.st.reads||[]),el.dataset.id])];TM.st.steps=r.data||TM.st.steps}
  const k1=(r.data||[]).find(s=>s.unit===el.dataset.u&&s.step==="K1");
  toast(k1?.open?"Well done! K1 is open now.":"Well done! K1 opens when your teacher unlocks it.");
  RUN.st=null;S.tab="tunits";S.r={view:"unit",id:el.dataset.u};buildNav();render();window.scrollTo(0,0)};
 ACT.v28check=async()=>{await v28Ping();if(V28.approved===false)toast("Not accepted yet. Please wait a little and check again.")};
 ACT.v28out=async()=>{clearTimeout(V28.wt);try{await db.auth.signOut({scope:"local"})}catch(e){}user=null;profile=null;sp=null;V28.approved=null;go("tamil")};

 /* 5. researcher and professors: acceptance, K-level locks, K-level data */
 const KL={rep:null,af:"pending",unit:null,basis:"first",lv:"all",who:"accepted",q:""};
 const roman=u=>{const m=/Unit\s+([IVXL]+)/i.exec(u||"");if(!m)return 99;const v={I:1,V:5,X:10,L:50};let t=0,p=0;[...m[1].toUpperCase()].reverse().forEach(c=>{const x=v[c];t+=x<p?-x:x;p=Math.max(p,x)});return t};
 const usort=(a,b)=>roman(a)-roman(b)||String(a).localeCompare(String(b));
 const unitsOf=rep=>[...new Set(rep.items.map(i=>i.unit))].sort(usort);
 const shortU=u=>String(u).split(":")[0].trim();
 const niceMax=n=>Math.max(4,Math.ceil(n/4)*4);
 const loadRep=async()=>{KL.rep=await rpc("tamil_klevel_report");return KL.rep};
 const SEGX=[["klock","K-level locks"],["kdata","K-level data"]];
 const segBtns=cur=>SEGX.map(x=>`<button type="button" data-act="tsec" data-v="${x[0]}" class="${cur===x[0]?"on":""}">${x[1]}</button>`).join("");
 const segFull=cur=>`<div class="seg tm-adseg" style="margin-bottom:16px">${[["students","Students"],...SEGX,["cefr","Level test (CEFR)"],["media","Books & videos"],["tests","Quizzes & tests"],["tasks","Writing tasks"],["vocab","Words & voice"],["results","Results"]].map(x=>`<button type="button" data-act="tsec" data-v="${x[0]}" class="${cur===x[0]?"on":""}">${x[1]}</button>`).join("")}</div>`;
 const _adm28=TAB.tamil;
 TAB.tamil=async(...a)=>{const r=R()||{};
  if(SEGX.some(x=>x[0]===r.ts)){let body;try{body=r.ts==="klock"?await v28Locks():await v28Data()}catch(e){body=`<div class="notice">${esc(e.message||e)}</div>`}
   return `<div class="actions" style="margin:0 0 12px;justify-content:flex-end"><button type="button" class="outline" data-act="tventer">Open the student view</button></div>`+tmPortalHead()+segFull(r.ts)+body}
  const h=await _adm28(...a);
  return h.replace(/(<div class="seg tm-adseg"[^>]*>[\s\S]*?<\/button>)/,"$1"+segBtns(""))};

 /* acceptance list, at the top of Students */
 const _stu28=tmStudents;
 tmStudents=async function(){const [h,rep]=await Promise.all([_stu28().catch(e=>`<div class="notice">${esc(v19msg(e))}</div>`),loadRep().catch(()=>null)]);return (rep?v28Accept(rep):"")+h};
 function v28Accept(rep){const all=rep.students,pend=all.filter(s=>!s.approved),acc=all.filter(s=>s.approved),can=rep.can,need=rep.settings?.need_approval!==false;
  const list=KL.af==="pending"?pend:KL.af==="accepted"?acc:all;
  const row=(s,i)=>`<tr data-k="${esc(((s.name||"")+" "+(s.roll||"")+" "+(s.email||"")).toLowerCase())}">${can&&!s.approved?`<td><input type="checkbox" class="v28ck" value="${s.id}" aria-label="Select ${esc(s.name||"")}"></td>`:can?"<td></td>":""}<td>${i+1}</td><td>${esc(s.name||"")}</td><td>${esc(s.roll||"")}</td><td>${esc(s.dept||"")}</td><td>${tmYr(s.year)}</td><td>${s.mobile?esc(tmMobShow(s.mobile)):"-"}</td><td>${fmtDT(s.created)}</td>
   <td>${s.approved?`<span class="chip c-Completed">Accepted</span>`:`<span class="chip v28-chip-wait">Waiting</span>`}</td><td>${s.logins||0}</td>
   ${can?`<td>${s.approved?`<button type="button" class="linklike" data-act="v28acc" data-m="undo" data-id="${s.id}">Withdraw</button>`:`<button type="button" class="soft small-btn" data-act="v28acc" data-m="one" data-id="${s.id}">Accept</button>`}</td>`:""}</tr>`;
  return `<div class="card stack v28-acc"><div class="row" style="flex-wrap:wrap;gap:10px"><div><div class="eyebrow">ACCEPTANCE</div><h3 style="margin:2px 0">${pend.length} waiting · ${acc.length} accepted</h3></div>
   <span style="flex:1"></span><button type="button" class="outline" data-act="v28refresh">Refresh</button>${can&&pend.length?`<button type="button" class="primary" data-act="v28acc" data-m="all">Accept all waiting (${pend.length})</button>`:""}</div>
   <p class="muted small">${need?"New Tamil students see a waiting page until you accept them. Tick students and press <b>Accept selected</b>, or accept everyone waiting at once.":"Acceptance is switched <b>off</b> (K-level locks → Settings): new students go straight in."} Each login on a new device signs the older device out; <b>Logins</b> counts how often a student has logged in.</p>
   <div class="row" style="flex-wrap:wrap;gap:8px"><div class="seg">${[["pending",`Waiting (${pend.length})`],["accepted",`Accepted (${acc.length})`],["all",`All (${all.length})`]].map(([k,l])=>`<button type="button" data-act="v28af" data-v="${k}" class="${KL.af===k?"on":""}">${l}</button>`).join("")}</div>
    <input id="v28q" class="v28q" type="search" placeholder="Search name, roll no or email" value="${esc(KL.q)}" aria-label="Search students">
    ${can&&KL.af!=="accepted"&&pend.length?`<button type="button" class="soft" data-act="v28acc" data-m="sel">Accept selected</button>`:""}</div>
   ${list.length?`<div class="tm-scroll"><table id="v28tbl"><thead><tr>${can?`<th>${KL.af!=="accepted"&&pend.length?`<input type="checkbox" data-act="v28ckall" aria-label="Select all">`:""}</th>`:""}<th>S.No</th><th>Name</th><th>Roll no</th><th>Department</th><th>Year</th><th>Mobile</th><th>Registered</th><th>Status</th><th>Logins</th>${can?"<th></th>":""}</tr></thead><tbody>${list.map(row).join("")}</tbody></table></div>`:`<div class="empty">${KL.af==="pending"?"Nobody is waiting.":"No students here yet."}</div>`}</div>`}
 const v28Filter=()=>{const q=(KL.q||"").trim().toLowerCase();document.querySelectorAll("#v28tbl tbody tr, #v28dt tbody tr").forEach(tr=>{tr.style.display=!q||(tr.dataset.k||"").includes(q)?"":"none"})};
 document.addEventListener("input",e=>{if(e.target?.id==="v28q"){KL.q=e.target.value;v28Filter()}});
 Object.assign(ACT,{
  v28af(el){KL.af=el.dataset.v;render()},
  v28refresh(){render()},
  v28ckall(el){document.querySelectorAll(".v28ck").forEach(c=>{if(c.closest("tr")?.style.display!=="none")c.checked=el.checked})},
  async v28acc(el){const m=el.dataset.m;let ids=[];
   if(m==="one"||m==="undo")ids=[el.dataset.id];
   else if(m==="sel")ids=[...document.querySelectorAll(".v28ck:checked")].map(c=>c.value);
   else ids=(KL.rep?.students||[]).filter(s=>!s.approved).map(s=>s.id);
   if(!ids.length)return toast("Tick at least one student first.");
   el.disabled=true;try{const n=await rpc("tamil_approve",{p_users:ids,p_on:m!=="undo"});toast(m==="undo"?"Acceptance withdrawn.":`${n} student${n===1?"":"s"} accepted. They can start now.`)}finally{el.disabled=false}render()}});

 /* K-level locks */
 async function v28Locks(){const rep=await loadRep(),can=rep.can,units=unitsOf(rep),G={};rep.gates.forEach(g=>G[g.unit+"|"+g.level]=g.open);
  const C=v28Calc(rep,"first"),stu=rep.students.filter(s=>s.approved);
  const has=(u,l)=>rep.items.some(i=>i.unit===u&&i.level===l);
  const doneN=(u,l)=>{const I=rep.items.filter(i=>i.unit===u&&i.level===l);return stu.filter(s=>I.every(i=>C.cell(s.id,i).done)).length};
  const cols=KGT.filter(l=>units.some(u=>has(u,l)));
  const set=rep.settings||{},tog=(k,on,t,d)=>`<button type="button" class="v28-tog ${on?"on":""}" data-act="v28set" data-k="${k}" ${can?"":"disabled"} aria-pressed="${on}"><span class="v28-sw" aria-hidden="true"><i></i></span><span><b>${t}</b><small>${d}</small></span></button>`;
  const cell=(u,l)=>{if(!has(u,l))return `<td class="v28-na">—</td>`;const o=!!G[u+"|"+l],n=rep.items.filter(i=>i.unit===u&&i.level===l).length;
   return `<td><button type="button" class="v28g ${o?"on":""}" data-act="v28gate" data-u="${esc(u)}" data-l="${l}" data-o="${o?0:1}" ${can?"":"disabled"} title="${o?"Open: tap to lock":"Locked: tap to open"}">${ti(o?"check":"lock",14)}<b>${o?"Open":"Locked"}</b></button><small class="muted">${n} item${n===1?"":"s"} · ${doneN(u,l)} done</small></td>`};
  const openCount=Object.values(G).filter(Boolean).length;
  return `<div class="card stack"><div class="eyebrow">SETTINGS</div>${can?"":'<p class="notice small">Only the researcher can change these.</p>'}
   <div class="v28-togs">${tog("need_approval",set.need_approval!==false,"Students need my acceptance","New registrations wait on a waiting page until you accept them (Students tab).")}
   ${tog("sequential",set.sequential!==false,"One step after another","Read the unit book → K1 → K2 … → K6 → Unit test. A level opens only when the one before it is finished.")}
   ${tog("one_login",set.one_login!==false,"One device at a time","A new login signs the older phone or computer out, so an account cannot be shared.")}</div></div>
  <div class="card stack"><div class="row" style="flex-wrap:wrap;gap:8px"><div><div class="eyebrow">K-LEVEL LOCKS</div><h3 style="margin:2px 0">${openCount} open · everything else locked</h3></div><span style="flex:1"></span>
    ${can?`<button type="button" class="outline" data-act="v28gate" data-u="*" data-l="${KGT.join(",")}" data-o="0">Lock everything</button><button type="button" class="soft" data-act="v28gate" data-u="*" data-l="${KGT.join(",")}" data-o="1">Open everything</button>`:""}</div>
   <p class="muted small">Tap a level to open or lock it for all Tamil students. An open level still waits until each student has finished the step before it${set.sequential===false?" (switched off above)":""}. Books, videos, vocabulary, practical activities and reflection are never locked. "done" counts accepted students who finished every item in that level.</p>
   <div class="tm-scroll"><table class="v28-gt"><thead><tr><th>Unit</th>${cols.map(l=>`<th>${esc(l)}${can?`<div class="v28-colb"><button type="button" class="linklike" data-act="v28gate" data-u="*" data-l="${l}" data-o="1">open</button> · <button type="button" class="linklike" data-act="v28gate" data-u="*" data-l="${l}" data-o="0">lock</button></div>`:""}</th>`).join("")}${can?"<th></th>":""}</tr></thead>
   <tbody>${units.map(u=>`<tr><th scope="row"><b>${esc(shortU(u))}</b><small class="muted">${esc(u.split(":").slice(1).join(":").trim())}</small></th>${cols.map(l=>cell(u,l)).join("")}${can?`<td class="v28-rowb"><button type="button" class="linklike" data-act="v28gate" data-u="${esc(u)}" data-l="${KGT.join(",")}" data-o="1">Open all</button><button type="button" class="linklike" data-act="v28gate" data-u="${esc(u)}" data-l="${KGT.join(",")}" data-o="0">Lock all</button></td>`:""}</tr>`).join("")}</tbody></table></div></div>`}
 Object.assign(ACT,{
  async v28gate(el){const units=el.dataset.u==="*"?unitsOf(KL.rep||await loadRep()):[el.dataset.u],lv=el.dataset.l.split(","),on=el.dataset.o==="1";
   el.disabled=true;try{await Promise.all(units.map(u=>rpc("tamil_set_gate",{p_unit:u,p_levels:lv,p_open:on})))}finally{el.disabled=false}
   toast(`${lv.length>1?"Levels":lv[0]} ${on?"opened":"locked"}${units.length>1?" in every unit":""}.`);render()},
  async v28set(el){const k=el.dataset.k,cur=(KL.rep?.settings||{})[k]!==false,a={p_need_approval:null,p_sequential:null,p_one_login:null};a["p_"+k]=!cur;
   await rpc("tamil_set_settings",a);toast("Saved.");render()}});

 /* K-level data and charts */
 function v28Calc(rep,basis){const Q={},T={},Rd={},O={};
  rep.quiz.forEach(([s,a,f,b,n])=>Q[s+"|"+a]={pct:basis==="best"?b:f,n});
  rep.task.forEach(([s,k,st,sc])=>T[s+"|"+k]={st,sc});
  rep.read.forEach(([s,m])=>Rd[s+"|"+m]=1);
  rep.open.forEach(([s,a])=>O[s+"|"+a]=1);
  const cell=(s,i)=>{const k=s+"|"+i.id;
   if(i.kind==="read")return Rd[k]?{done:1,score:null}:{done:0};
   if(i.kind==="quiz"){const q=Q[k];return q?{done:1,score:q.pct==null?null:+q.pct,tries:q.n}:{done:0,started:!!O[k]}}
   const t=T[k];if(!t)return {done:0};if(t.st==="reviewed")return {done:1,score:t.sc==null?null:t.sc*10};if(t.st==="submitted")return {done:1,score:null,wait:1};return {done:0,started:1}};
  const agg=(s,I)=>{let d=0,st=0,sc=[],wait=0;I.forEach(i=>{const c=cell(s,i);if(c.done)d++;else if(c.started)st++;if(c.score!=null)sc.push(c.score);if(c.wait)wait++});
   return {n:I.length,d,started:st,wait,avg:sc.length?mean(sc):null,status:!I.length?"na":d===I.length?"done":d||st?"part":"none"}};
  return {cell,agg}}
 const band=v=>v==null?"":v<40?"b0":v<60?"b1":v<80?"b2":"b3";
 async function v28Data(){const rep=await loadRep(),units=unitsOf(rep);if(KL.unit==null||(KL.unit!=="all"&&!units.includes(KL.unit)))KL.unit=units[0]||"all";
  const items=rep.items.filter(i=>KL.unit==="all"||i.unit===KL.unit);
  const stu=rep.students.filter(s=>KL.who==="all"||s.approved);
  const C=v28Calc(rep,KL.basis);
  const lvls=KST.filter(l=>items.some(i=>i.level===l)),kl=lvls.filter(l=>l!=="Read");
  const I=l=>items.filter(i=>i.level===l);
  const A={};stu.forEach(s=>{A[s.id]={};lvls.forEach(l=>A[s.id][l]=C.agg(s.id,I(l)))});
  const N=stu.length;
  const lvStat=l=>{const rows=stu.map(s=>A[s.id][l]),sc=rows.map(r=>r.avg).filter(v=>v!=null);
   return {done:rows.filter(r=>r.status==="done").length,part:rows.filter(r=>r.status==="part").length,none:rows.filter(r=>r.status==="none").length,avg:sc.length?mean(sc):null,
    bands:[0,1,2,3].map(b=>sc.filter(v=>band(v)==="b"+b).length)}};
  const LS={};lvls.forEach(l=>LS[l]=lvStat(l));
  const overall=s=>{const v=kl.map(l=>A[s.id][l].avg).filter(x=>x!=null);return v.length?mean(v):null};
  const started=stu.filter(s=>kl.some(l=>A[s.id][l].d>0)).length,finished=stu.filter(s=>kl.length&&kl.every(l=>A[s.id][l].status==="done")).length;
  const allAvg=(()=>{const v=stu.map(overall).filter(x=>x!=null);return v.length?mean(v):null})();
  const pend=rep.students.filter(s=>!s.approved).length;
  const filt=`<div class="card v28-filt"><label>Unit<select data-chg="v28f" data-k="unit"><option value="all">All units</option>${units.map(u=>`<option value="${esc(u)}" ${KL.unit===u?"selected":""}>${esc(u)}</option>`).join("")}</select></label>
   <label>Quiz score<select data-chg="v28f" data-k="basis"><option value="first" ${KL.basis==="first"?"selected":""}>First attempt</option><option value="best" ${KL.basis==="best"?"selected":""}>Best attempt</option></select></label>
   <label>Students<select data-chg="v28f" data-k="who"><option value="accepted" ${KL.who==="accepted"?"selected":""}>Accepted only</option><option value="all" ${KL.who==="all"?"selected":""}>Everyone registered</option></select></label>
   <button type="button" class="outline" data-act="v28refresh">Refresh</button></div>`;
  if(!N)return filt+`<div class="empty">No ${KL.who==="accepted"?"accepted ":""}Tamil students yet.${pend?` ${pend} waiting for acceptance (Students tab).`:""}</div>`;
  const kpi=`<div class="statrow v28-kpi"><div class="card stat"><b>${N}</b><span>Students${pend&&KL.who==="accepted"?` · ${pend} waiting`:""}</span></div><div class="card stat"><b>${started}</b><span>Started the K levels</span></div><div class="card stat"><b>${finished}</b><span>Finished every K level</span></div><div class="card stat"><b>${allAvg==null?"–":Math.round(allAvg)+"%"}</b><span>Average K-level score</span></div></div>`;
  const ch1=kl.length?barChart(kl,[{name:"Average score %",vals:kl.map(l=>LS[l].avg==null?null:Math.round(LS[l].avg)),color:"#13A99B"},{name:"Students who finished %",vals:kl.map(l=>Math.round(100*LS[l].done/N)),color:"#9aa4d6"}]):"";
  const mx=niceMax(N);
  const ch2=barChart(lvls,[{name:"Finished",vals:lvls.map(l=>LS[l].done),color:"#13A99B"},{name:"In progress",vals:lvls.map(l=>LS[l].part),color:"#F2A541"},{name:"Not started",vals:lvls.map(l=>LS[l].none),color:"#c9cfdf"}],{max:mx});
  const bmx=niceMax(Math.max(1,...kl.flatMap(l=>LS[l].bands)));
  const ch3=kl.length?barChart(kl,[["0–39%","#E4572E"],["40–59%","#F2A541"],["60–79%","#9aa4d6"],["80–100%","#13A99B"]].map(([n,c],b)=>({name:n,color:c,vals:kl.map(l=>LS[l].bands[b])})),{max:bmx}):"";
  // unit x level grid
  const grid=`<div class="tm-scroll"><table class="v28-heat"><thead><tr><th>Unit</th>${kl.map(l=>`<th>${esc(l)}</th>`).join("")}</tr></thead><tbody>${(KL.unit==="all"?units:[KL.unit]).map(u=>`<tr><th scope="row">${esc(shortU(u))}</th>${kl.map(l=>{const J=rep.items.filter(i=>i.unit===u&&i.level===l);if(!J.length)return '<td class="v28-na">—</td>';
    const R2=stu.map(s=>C.agg(s.id,J)),sc=R2.map(r=>r.avg).filter(v=>v!=null),av=sc.length?mean(sc):null,dn=R2.filter(r=>r.status==="done").length;
    return `<td class="v28-h ${band(av)}"><b>${av==null?"–":Math.round(av)+"%"}</b><small>${dn}/${N} done</small></td>`}).join("")}</tr>`).join("")}</tbody></table></div>`;
  // the student table (all levels, or one level item by item)
  const lv=KL.lv!=="all"&&lvls.includes(KL.lv)?KL.lv:"all";
  const lvSeg=`<div class="seg v28-lvseg">${[["all","All levels"],...lvls.map(l=>[l,l])].map(([k,t])=>`<button type="button" data-act="v28lv" data-v="${esc(k)}" class="${lv===k?"on":""}">${esc(t)}</button>`).join("")}</div>`;
  const cellH=a=>a.status==="na"?'<td class="v28-na">—</td>':a.avg!=null?`<td class="v28-h ${band(a.avg)}" title="${a.d}/${a.n} done"><b>${Math.round(a.avg)}%</b>${a.d<a.n?`<small>${a.d}/${a.n}</small>`:""}</td>`
   :a.status==="done"?`<td class="v28-h done" title="Done${a.wait?", waiting for your review":""}">✓${a.wait?"<small>to review</small>":""}</td>`:a.status==="part"?`<td class="v28-h part">${a.d}/${a.n}</td>`:'<td class="v28-h none">·</td>';
  const icell=(s,i)=>{const c=C.cell(s.id,i);return c.score!=null?`<td class="v28-h ${band(c.score)}"><b>${Math.round(c.score)}%</b>${c.tries>1?`<small>${c.tries} tries</small>`:""}</td>`:c.done?`<td class="v28-h done">✓${c.wait?"<small>to review</small>":""}</td>`:c.started?'<td class="v28-h part">started</td>':'<td class="v28-h none">·</td>'};
  const LI=lv==="all"?[]:I(lv);
  const key=s=>esc(((s.name||"")+" "+(s.roll||"")).toLowerCase());
  const head=lv==="all"?`<th>S.No</th><th>Name</th><th>Roll no</th>${lvls.map(l=>`<th>${esc(l)}</th>`).join("")}<th>Average</th>`
   :`<th>S.No</th><th>Name</th><th>Roll no</th>${LI.map(i=>`<th title="${esc(i.title)}">${esc(KL.unit==="all"?shortU(i.unit)+": ":"")}${esc(i.title.length>28?i.title.slice(0,26)+"…":i.title)}</th>`).join("")}<th>${esc(lv)} average</th>`;
  const body=stu.map((s,x)=>lv==="all"?`<tr data-k="${key(s)}"><td>${x+1}</td><td>${esc(s.name||"")}</td><td>${esc(s.roll||"")}</td>${lvls.map(l=>cellH(A[s.id][l])).join("")}<td><b>${overall(s)==null?"–":Math.round(overall(s))+"%"}</b></td></tr>`
   :`<tr data-k="${key(s)}"><td>${x+1}</td><td>${esc(s.name||"")}</td><td>${esc(s.roll||"")}</td>${LI.map(i=>icell(s,i)).join("")}<td><b>${A[s.id][lv].avg==null?"–":Math.round(A[s.id][lv].avg)+"%"}</b></td></tr>`).join("");
  const notDone=lv==="all"?"":(()=>{const L2=stu.filter(s=>A[s.id][lv].status!=="done");return L2.length?`<details class="v28-nd"><summary>${L2.length} student${L2.length===1?"":"s"} not finished with ${esc(lv)}</summary><p class="small">${L2.map(s=>esc(s.name||s.roll||"")).join(", ")}</p></details>`:`<p class="small">Every student has finished ${esc(lv)}.</p>`})();
  // CSV
  TM.csv.klevels={name:`tamil_k_levels_${KL.unit==="all"?"all_units":shortU(KL.unit).replace(/\s+/g,"_")}_${KL.basis}.csv`,
   head:["S.No","Name","Roll no","Department","Year","Accepted",...lvls.flatMap(l=>[`${l} done`,`${l} of`,`${l} score %`]),"K average %"],
   rows:stu.map((s,x)=>[x+1,s.name,s.roll,s.dept,tmYr(s.year),s.approved?"yes":"no",...lvls.flatMap(l=>{const a=A[s.id][l];return [a.d,a.n,a.avg==null?"":a.avg.toFixed(1)]}),overall(s)==null?"":overall(s).toFixed(1)])};
  const IT=items.filter(i=>i.kind!=="read");
  TM.csv.kitems={name:`tamil_k_level_items_${KL.basis}.csv`,head:["S.No","Name","Roll no","Unit","Level","Item","Type","Status","Score %","Attempts"],
   rows:stu.flatMap((s,x)=>IT.map(i=>{const c=C.cell(s.id,i);return [x+1,s.name,s.roll,i.unit,i.level,i.title,i.kind==="quiz"?"Quiz/test":"Writing task",c.done?(c.wait?"submitted, not reviewed":"done"):c.started?"started":"not started",c.score==null?"":c.score.toFixed(1),c.tries||""]}))};
  return filt+kpi+`<div class="chartgrid v28-charts">
   ${ch1?`<div class="card"><h3>Average score at each K level</h3><p class="muted small">Quizzes: ${KL.basis==="best"?"best":"first"} attempt. Writing tasks: your score out of 10 × 10 (only reviewed tasks).</p>${ch1}</div>`:""}
   <div class="card"><h3>Where the students are</h3><p class="muted small">Students who finished every item at each step, are part-way, or have not started.</p>${ch2}</div>
   ${ch3?`<div class="card"><h3>Score bands at each K level</h3><p class="muted small">Number of students in each band.</p>${ch3}</div>`:""}
   <div class="card"><h3>Units × K levels</h3><p class="muted small">Average score and how many finished.</p>${grid}<div class="v28-key"><span class="v28-h b0">0–39</span><span class="v28-h b1">40–59</span><span class="v28-h b2">60–79</span><span class="v28-h b3">80–100</span><span class="v28-h done">✓ done, no score yet</span></div></div></div>
  <div class="card stack"><div class="row" style="flex-wrap:wrap;gap:8px"><h3 style="margin:0">Students at each level</h3><span style="flex:1"></span><button type="button" class="soft" data-act="tcsv" data-k="klevels">Download CSV (levels)</button><button type="button" class="outline" data-act="tcsv" data-k="kitems">Download CSV (every item)</button></div>
   ${lvSeg}<input id="v28q" class="v28q" type="search" placeholder="Search name or roll no" value="${esc(KL.q)}" aria-label="Search students">${notDone}
   <div class="tm-scroll"><table id="v28dt" class="v28-dt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>
   <p class="muted small">✓ done (writing waiting for your review) · 2/3 part-way · · not started · — nothing at this level in the chosen unit.</p></div>`}
 CHG.v28f=el=>{KL[el.dataset.k]=el.value;render()};
 ACT.v28lv=el=>{KL.lv=el.dataset.v;render()};
 const _after28=()=>{if(KL.q)v28Filter()};
 const _r2=render;render=async function(...a){const x=await _r2.apply(this,a);if(S.page==="app"&&S.tab==="tamil")_after28();return x};
}

/* ---------- v29: a time limit for every test (auto-submit), students' level hidden unless the researcher shows it ----------
   Server side: database/schema_v29.sql (already applied). The clock runs from the attempt's start on the server,
   so closing or reloading the page does not give extra time; when it reaches 0:00 the test submits itself. */
{
 /* 1. the editor (My library): time limit for quizzes and reading tests */
 const _newED29=newED;
 newED=function(...a){_newED29(...a);if(ED?.data)ED.data.time_limit="";return ED};
 const _loadED29=loadED;
 loadED=async function(id){await _loadED29(id);try{const r=await db.from("activities").select("time_limit").eq("id",id).maybeSingle();if(ED?.data)ED.data.time_limit=r.data?.time_limit??""}catch(e){if(ED?.data)ED.data.time_limit=""}};
 const _edPage29=editorPage;
 editorPage=function(...a){const h=_edPage29(...a),d=ED?.data;if(!d||!["quiz","reading"].includes(d.kind))return h;
  const f=`<label>Time limit in minutes<input data-ed="time_limit" type="number" inputmode="numeric" min="1" max="300" step="1" value="${esc(d.time_limit??"")}" placeholder="No time limit"><small class="muted">The test submits itself when the time is up. Leave empty for no limit.</small></label>`;
  return h.replace('<label>Order in the list<input data-ed="sort"',f+'<label>Order in the list<input data-ed="sort"')};

 /* 2. the level test (CEFR): time limit beside the title */
 const _cfAdmin29=cfAdmin;
 cfAdmin=async function(...a){const h=await _cfAdmin29(...a);if(!h.includes('data-form="cfformset"'))return h;
  let T={};try{const r=await db.from("activities").select("id,time_limit").eq("purpose","tamil_cefr");(r.data||[]).forEach(x=>T[x.id]=x.time_limit)}catch(e){}
  return h.replace(/(<form data-form="cfformset" data-id="([^"]+)"[\s\S]*?)(<label>Instructions for students)/,(m,pre,id,lab)=>pre+`<label>Time limit in minutes<input name="time_limit" type="number" inputmode="numeric" min="1" max="300" value="${T[id]??""}" placeholder="No time limit"><small class="muted">The test submits itself when the time is up. Leave empty for no limit.</small></label>`+lab)};
 const _cfSet29=FORM.cfformset;
 FORM.cfformset=async function(f,d){const v=String(d.get("time_limit")??"").trim(),m=v===""?null:Math.round(+v);
  if(d.has("time_limit")){if(m!=null&&!(m>=1&&m<=300))return toast("The time limit must be between 1 and 300 minutes, or empty.");
   const r=await db.rpc("activity_set_time",{p_id:f.dataset.id,p_minutes:m});if(r.error)return toast(r.error.message)}
  return _cfSet29.call(this,f,d)};

 /* 3. the timer while a student takes a test */
 let TICK=null;
 const left=s=>Math.max(0,Math.ceil((s.deadline-Date.now())/1000));
 const mmss=t=>`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`;
 function armTimer(s){const a=s.act;
  if(s.deadline||s.preview||s.tview||!a?.time_limit||!a.started_at||!a.server_now)return;
  s.deadline=Date.now()+(Date.parse(a.started_at)+a.time_limit*60000*(+a.time_factor||1)-Date.parse(a.server_now))}
 function tick(){const s=RUN.st;
  if(!s||s.phase!=="q"||!s.deadline){clearInterval(TICK);TICK=null;return}
  const t=left(s),el=$("v29Tv");
  if(el){el.textContent=mmss(t);const box=$("v29T");box?.classList.toggle("warn",t<=60);box?.classList.toggle("last",t<=10)}
  if(t<=0)autoSubmit()}
 async function autoSubmit(){const s=RUN.st;if(!s||s.phase!=="q"||s.autoBusy)return;s.autoBusy=true;clearInterval(TICK);TICK=null;
  try{speechSynthesis.cancel()}catch{}
  const a=s.act,n=a.questions.length;let payload=null;
  if(!s.learn){payload=[];for(let i=0;i<n;i++){const v=s.ans[i];payload.push(v==null||(Array.isArray(v)&&v.some(x=>x==null))?null:v)}}
  const r=await db.rpc("finish_activity",{p_attempt:s.attempt,p_answers:payload});
  if(r.error){s.autoBusy=false;toast("Time is up. Saving your answers… ("+r.error.message+")");setTimeout(autoSubmit,4000);return}
  lsDel(RUN.key());s.phase="result";s.res=r.data;s.timedOut=true;
  if(a.purpose==="tamil_cefr"){try{await cfLoad()}catch(e){}}
  render();window.scrollTo(0,0);setTimeout(()=>toast("Time is up. Your test was submitted automatically."),300)}
 const _quiz29=RUN.quiz;
 RUN.quiz=function(...x){const s=RUN.st,h=_quiz29.apply(RUN,x),a=s?.act;
  if(!a?.time_limit)return h;
  if(s.preview||s.tview)return `<div class="v29-tl">${ti("clock",16)} Time limit: <b>${a.time_limit} minute${a.time_limit===1?"":"s"}</b>. Students see a countdown; the test submits itself at 0:00.</div>`+h;
  armTimer(s);if(!s.deadline)return h;
  const t=left(s);if(!TICK)TICK=setInterval(tick,1000);if(t<=0)setTimeout(autoSubmit,200);
  return `<div class="v29-timer ${t<=60?"warn":""}" id="v29T" role="timer" aria-live="off"><span class="v29-ic">${ti("clock",18)}</span><b id="v29Tv">${mmss(t)}</b><small>left · ${a.time_limit} min test${+a.time_factor>1?` + extra time (${Math.round((a.time_factor-1)*100)}%)`:""} · it submits itself at 0:00</small></div>`+h};
 // the result page says when the clock submitted the test
 const _res29=RUN.result;
 RUN.result=function(...x){const h=_res29.apply(RUN,x);return RUN.st?.timedOut?`<div class="notice v29-done">${ti("clock",16)} Time was up, so your test was submitted automatically with the answers you had given.</div>`+h:h};

 /* 4. the student's level: hidden unless the researcher shows it */
 const _locks29=TAB.tamil;
 TAB.tamil=async(...a)=>{let h=await _locks29(...a);const r=R()||{};if(r.ts!=="klock")return h;
  let show=false;try{const q=await db.from("tamil_cefr_settings").select("show_level").eq("id",1).maybeSingle();show=!!q.data?.show_level}catch(e){}
  const can=realRole()==="researcher";
  const tog=`<button type="button" class="v28-tog ${show?"on":""}" data-act="v29lvl" data-v="${show?0:1}" ${can?"":"disabled"} aria-pressed="${show}"><span class="v28-sw" aria-hidden="true"><i></i></span><span><b>Show students their English level</b><small>${show?"On: students see their CEFR level after the level test and on their home page.":"Off: students never see their level. You always see it in Level test (CEFR)."}</small></span></button>`;
  return h.replace('<div class="v28-togs">','<div class="v28-togs">'+tog)};
 ACT.v29lvl=async el=>{const on=el.dataset.v==="1";const r=await db.from("tamil_cefr_settings").update({show_level:on,updated_at:new Date().toISOString()}).eq("id",1).select("show_level");
  if(r.error)return toast(r.error.message);if(!r.data?.length)return toast("Could not save. Only the researcher can change this.");
  toast(on?"Students can now see their level.":"Students' level is hidden.");render()};
}

/* ---------- v30: accessibility for visually impaired students, show password, refresh button, notification panel fix ----------
   Server side: database/schema_v30.sql (already applied): student_access (extra time granted by the researcher). */
{
 /* 1. notification panel: on laptops the side menu (blur + overflow hidden) clipped the panel, so it opened unseen.
       Move it to the page body when it opens; Esc closes it and returns focus to the bell. */
 const _nbOpen30=nbOpen;
 nbOpen=function(...a){const p=$("bellPanel");
  if(p&&!p.parentElement.classList.contains("bellportal")){const w=document.createElement("div");w.className="bellwrap bellportal";document.body.appendChild(w);w.appendChild(p)}
  _nbOpen30.apply(this,a);const q=$("bellPanel");if(q){q.setAttribute("role","dialog");q.setAttribute("aria-label","Notifications");q.tabIndex=-1;setTimeout(()=>q.focus({preventScroll:true}),30)}};
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&typeof NB!=="undefined"&&NB.open){nbClose();$("bellBtn")?.focus()}});

 /* 2. show password: an eye button on every password box */
 const EYE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
 const EYEX='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.3 4.2M6.1 6.1C3.5 7.9 2 12 2 12s3.5 7 10 7a9.6 9.6 0 0 0 4.9-1.3"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
 function pwEnhance(root=document){root.querySelectorAll('input[type="password"]:not([data-pwx])').forEach(inp=>{inp.dataset.pwx="1";
  const w=document.createElement("span");w.className="pwx";inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
  const b=document.createElement("button");b.type="button";b.className="pwx-btn";b.dataset.act="pwx";b.setAttribute("aria-label","Show password");b.setAttribute("aria-pressed","false");b.title="Show password";b.innerHTML=EYE;w.appendChild(b)})}
 ACT.pwx=el=>{const inp=el.parentElement.querySelector("input");if(!inp)return;const show=inp.type==="password";inp.type=show?"text":"password";
  el.setAttribute("aria-pressed",String(show));el.setAttribute("aria-label",show?"Hide password":"Show password");el.title=show?"Hide password":"Show password";el.innerHTML=show?EYEX:EYE;inp.focus()};

 /* 3. accessibility settings (kept on this device) */
 const AK="llc_a11y";let A={tts:false,rate:1,size:0,hc:false,rm:false};
 try{A={...A,...JSON.parse(localStorage.getItem(AK)||"{}")}}catch(e){}
 const saveA=()=>{try{localStorage.setItem(AK,JSON.stringify(A))}catch(e){}applyA()};
 function applyA(){const h=document.documentElement.classList;h.toggle("a11y-lg",A.size===1);h.toggle("a11y-xl",A.size===2);h.toggle("a11y-hc",!!A.hc);h.toggle("a11y-rm",!!A.rm)}
 applyA();
 // skip link, live regions, toast announced to screen readers
 const sk=document.createElement("div");sk.className="a11y-skip";
 sk.innerHTML=`<a href="#app" class="a11y-sl" data-act="a11yskip">Skip to main content</a><button type="button" class="a11y-sl" data-act="a11y">Accessibility options (Alt + A)</button>`;
 document.body.prepend(sk);
 const live=document.createElement("div");live.id="a11yLive";live.className="sr-only";live.setAttribute("aria-live","polite");document.body.appendChild(live);
 const liveA=document.createElement("div");liveA.id="a11yLiveA";liveA.className="sr-only";liveA.setAttribute("aria-live","assertive");document.body.appendChild(liveA);
 const say=(m,urgent)=>{const el=urgent?liveA:live;el.textContent="";setTimeout(()=>{el.textContent=m},60)};
 const tEl=$("toast");if(tEl){tEl.setAttribute("role","status");tEl.setAttribute("aria-live","polite")}
 ACT.a11yskip=()=>{const h=document.querySelector("#app h1")||$("app");h.setAttribute("tabindex","-1");h.focus()};

 /* read aloud (the phone's or computer's own voice: free, works offline in most browsers) */
 const TTS=!!window.speechSynthesis;let VOICE=null;
 const pickVoice=()=>{if(!TTS)return;const v=speechSynthesis.getVoices();VOICE=v.find(x=>/en[-_]IN/i.test(x.lang))||v.find(x=>/en[-_]GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null};
 if(TTS){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
 function speak(text,{queue=false}={}){if(!TTS||!text)return;if(!queue)speechSynthesis.cancel();
  const parts=String(text).replace(/\s+/g," ").match(/[^.!?;:]{1,220}[.!?;:]?|\S{1,220}/g)||[];
  parts.forEach(p=>{const u=new SpeechSynthesisUtterance(p.trim());if(VOICE)u.voice=VOICE;u.lang=VOICE?.lang||"en-IN";u.rate=A.rate||1;speechSynthesis.speak(u)})}
 const stopSpeak=()=>{try{speechSynthesis.cancel()}catch(e){}};
 function pageText(){const m=$("app");if(!m)return "";const c=m.cloneNode(true);
  c.querySelectorAll(".tsd,.tsd-back,.tsd-open,.v30-bar,.palette,svg,script,style,[aria-hidden=true],.pwx-btn,.v30-mic").forEach(x=>x.remove());
  return c.innerText.replace(/\n{2,}/g,". ").replace(/\n/g,". ")}
 function qText(){const c=document.querySelector(".qcard");if(!c)return "";const k=c.cloneNode(true);
  k.querySelectorAll(".palette,.actions,.bar,svg,[aria-hidden=true],.v30-mic").forEach(x=>x.remove());
  k.querySelectorAll('[data-act="pick"]').forEach((b,i)=>{b.prepend(`Option ${String.fromCharCode(65+i)}: `);b.querySelectorAll(".l,.letter,.opt-l,b:first-child").forEach(x=>{if(/^[A-H]$/.test(x.textContent.trim()))x.remove()})});
  const p=document.querySelector(".passage-body");
  return (p?"There is a reading passage. Press T to hear it. ":"")+k.innerText.replace(/\n+/g,". ")}

 /* the accessibility panel */
 function a11yPanel(){let d=$("a11yDlg");if(!d){d=document.createElement("dialog");d.id="a11yDlg";d.className="a11y-dlg";d.setAttribute("aria-labelledby","a11yT");document.body.appendChild(d);
   d.addEventListener("close",()=>{(V30.opener||$("app"))?.focus?.()})}
  const tam=user&&realRole()==="tamil"&&!tview(),sr=!!(window.SpeechRecognition||window.webkitSpeechRecognition);
  const opt=(k,v,l)=>`<button type="button" class="a11y-opt ${A[k]===v?"on":""}" data-act="a11yset" data-k="${k}" data-v="${v}" aria-pressed="${A[k]===v}">${l}</button>`;
  const tog=(k,t,s)=>`<button type="button" class="v28-tog ${A[k]?"on":""}" data-act="a11ytog" data-k="${k}" aria-pressed="${!!A[k]}"><span class="v28-sw" aria-hidden="true"><i></i></span><span><b>${t}</b><small>${s}</small></span></button>`;
  d.innerHTML=`<div class="a11y-in"><div class="row"><h2 id="a11yT" style="margin:0">Accessibility</h2><span style="flex:1"></span><button type="button" class="outline" data-act="a11yclose">Close</button></div>
   <p class="muted small">These settings stay on this phone or computer. Screen readers (TalkBack, VoiceOver, NVDA) work with every page.</p>
   <div class="v28-togs">${TTS?tog("tts","Read questions aloud","Each test question and its options are read out when they appear. Press R to hear it again."):""}
    ${tog("hc","High contrast","Black text on white, thick outlines.")}${tog("rm","Less movement","Stops animations.")}</div>
   ${TTS?`<div class="a11y-grp" role="group" aria-label="Reading speed"><b>Reading speed</b>${opt("rate",.8,"Slow")}${opt("rate",1,"Normal")}${opt("rate",1.25,"Fast")}</div>`:""}
   <div class="a11y-grp" role="group" aria-label="Text size"><b>Text size</b>${opt("size",0,"Normal")}${opt("size",1,"Large")}${opt("size",2,"Extra large")}</div>
   ${TTS?`<div class="actions"><button type="button" class="primary" data-act="a11yread">Read this page aloud</button><button type="button" class="outline" data-act="a11ystop">Stop reading</button></div>`:""}
   <details class="a11y-keys"><summary>Keyboard shortcuts</summary><ul class="small">
    <li><b>Alt + A</b>: open this panel · <b>Alt + R</b>: refresh the Tamil portal · <b>Alt + P</b>: read the page aloud · <b>Esc</b>: stop reading</li>
    <li>In a test: <b>1 2 3 4</b> or <b>A B C D</b> choose an option · <b>N</b> or <b>→</b> next · <b>P</b> or <b>←</b> previous · <b>R</b> read the question again · <b>T</b> read the passage · <b>Q</b> time left</li>
    <li>Writing: press the <b>microphone</b> button beside a writing box and speak; press it again to stop.${sr?"":" (Your browser does not support speaking to type. Use Google Chrome.)"}</li></ul></details>
   ${tam?`<form data-form="a11yreq" class="card stack a11y-req"><b>Do you need support?</b><p class="muted small">Tell your teacher (for example: "I am visually impaired", "I use a screen reader", "I need extra time"). Your teacher can give you extra time in tests.</p>
    <label class="sr-only" for="a11yNeed">What support do you need?</label><textarea id="a11yNeed" name="needs" rows="2" maxlength="400" placeholder="I am visually impaired and use a screen reader."></textarea>
    <div class="actions"><button class="primary">Send to my teacher</button></div><p class="small" id="a11yMine"></p></form>`:""}</div>`;
  V30.opener=document.activeElement;if(!d.open)d.showModal();
  if(tam)db.from("student_access").select("extra_time,needs,requested_at").eq("user_id",user.id).maybeSingle().then(r=>{const x=r.data,el=$("a11yMine");if(!x||!el)return;
   el.textContent=(x.requested_at?"Your request was sent. ":"")+(+x.extra_time>1?`You have ${Math.round((x.extra_time-1)*100)}% extra time in timed tests.`:"")})}
 const V30={opener:null,lastQ:null,lastFb:null,ann:{},kb:false,lastNav:""};
 Object.assign(ACT,{
  a11y(){a11yPanel()},
  a11yclose(){$("a11yDlg")?.close()},
  a11ytog(el){const k=el.dataset.k;A[k]=!A[k];saveA();if(k==="tts"&&!A.tts)stopSpeak();if(k==="tts"&&A.tts)speak("Questions will be read aloud.");a11yPanel()},
  a11yset(el){const k=el.dataset.k;A[k]=+el.dataset.v;saveA();if(k==="rate")speak("This is the reading speed.");a11yPanel()},
  a11yread(){$("a11yDlg")?.close();speak(pageText())},
  a11ystop(){stopSpeak()}});
 FORM.a11yreq=async(f,d)=>{const r=await db.rpc("access_request",{p_needs:String(d.get("needs")||"").trim()});if(r.error)return toast(r.error.message);
  f.reset();toast("Sent. Your teacher will see your request.");a11yPanel()};

 /* registration: "I am visually impaired" */
 const _tac30=tamilAuthCard;
 tamilAuthCard=function(...a){const h=_tac30.apply(this,a);if(S.tm!=="register")return h;
  return h.replace('<button class="primary">Create my account',`<label class="a11y-regchk"><input type="checkbox" name="vi" value="1"> I am visually impaired or need reading support (your teacher will be told, so you can get help and extra time)</label><button class="primary">Create my account`)};
 const _treg30=FORM.tregister;
 FORM.tregister=async function(f,d,...x){const vi=d.get("vi")==="1";const r=await _treg30.call(this,f,d,...x);
  if(vi&&user){try{await db.rpc("access_request",{p_needs:"Visually impaired / needs reading support (said at registration)"});A.tts=true;saveA()}catch(e){}}return r};

 /* 4. refresh button and accessibility button on every Tamil portal page */
 const bar=()=>`<div class="v30-bar"><button type="button" class="v30-b" data-act="v30refresh" title="Get the latest updates (Alt + R)">${ti("refresh",16)}<span>Refresh</span></button><button type="button" class="v30-b" data-act="a11y" title="Accessibility (Alt + A)">${ti("access",16)}<span>Accessibility</span></button>${TTS?`<button type="button" class="v30-b" data-act="a11yread" title="Read this page aloud (Alt + P)">${ti("speaker",16)}<span>Read aloud</span></button>`:""}</div>`;
 TI.refresh='<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>';
 TI.access='<circle cx="12" cy="4" r="2"/><path d="M4 8l8 2 8-2"/><path d="M12 10v5l-3 6M12 15l3 6"/>';
 TI.speaker='<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>';
 TI.mic='<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>';
 const _side30=tmSideWrap;
 tmSideWrap=function(h,...x){const r=R()||{};const out=_side30.call(this,h,...x);if(r.view==="run")return out;
  return out.includes('<div class="tmx-main">')?out.replace('<div class="tmx-main">','<div class="tmx-main">'+bar()):out.replace(/^(<div class="tmx[^"]*"[^>]*>)/,"$1"+bar())};
 const _adm30=TAB.tamil;
 TAB.tamil=async(...a)=>{const h=await _adm30(...a);return bar()+h};
 ACT.v30refresh=async el=>{if(el){el.disabled=true;el.classList.add("spin")}
  try{const t=await fetch("index.html?_="+Date.now(),{cache:"no-store"}).then(r=>r.text()),nv=(t.match(/app\.js\?v=(\d+)/)||[])[1],
    cv=((document.querySelector('script[src*="app.js"]')?.getAttribute("src")||"").match(/v=(\d+)/)||[])[1];
   if(nv&&cv&&nv!==cv){toast("Getting the newest version of the site…");setTimeout(()=>location.reload(),500);return}}catch(e){}
  try{if(typeof CF!=="undefined")CF.rep=null}catch(e){}
  try{if(user)nbPull()}catch(e){}
  try{await render();toast("Updated just now.")}finally{const b=document.querySelector('[data-act="v30refresh"]');if(b){b.disabled=false;b.classList.remove("spin")}}};

 /* 5. speaking to type: a microphone button beside writing boxes (Chrome, Edge, Android) */
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let REC=null,RECbox=null;
 function micEnhance(root=document){if(!SR||!user||!["tamil","student"].includes(realRole())||tview())return;root.querySelectorAll("#app textarea:not([data-mic]):not([readonly]):not([disabled])").forEach(t=>{t.dataset.mic="1";
  const b=document.createElement("button");b.type="button";b.className="v30-mic";b.dataset.act="v30mic";b.setAttribute("aria-label","Speak to type in this box");b.setAttribute("aria-pressed","false");b.innerHTML=`${ti("mic",18)}<span>Speak to type</span>`;
  t.insertAdjacentElement("afterend",b)})}
 const stopRec=()=>{try{REC?.stop()}catch(e){}};
 ACT.v30mic=el=>{const box=el.previousElementSibling;if(!box||box.tagName!=="TEXTAREA")return;
  if(REC&&RECbox===box){stopRec();return}stopRec();stopSpeak();
  const r=new SR();r.lang="en-IN";r.continuous=true;r.interimResults=false;REC=r;RECbox=box;
  el.classList.add("on");el.setAttribute("aria-pressed","true");el.querySelector("span").textContent="Listening… tap to stop";say("Listening. Speak now.",true);
  r.onresult=e=>{let txt="";for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)txt+=e.results[i][0].transcript;
   if(!txt)return;txt=txt.trim().replace(/\bfull stop\b/gi,".").replace(/\bcomma\b/gi,",").replace(/\bquestion mark\b/gi,"?").replace(/\bnew line\b/gi,"\n").replace(/\s+([.,?])/g,"$1");
   const v=box.value;box.value=v+(v&&!/[\s\n]$/.test(v)?" ":"")+txt.charAt(0).toUpperCase()+txt.slice(1);box.dispatchEvent(new Event("input",{bubbles:true}))};
  r.onerror=e=>{toast(e.error==="not-allowed"?"Allow the microphone for this site to speak to type.":"Could not hear you. Try again.")};
  r.onend=()=>{if(REC===r){REC=null;RECbox=null}el.classList.remove("on");el.setAttribute("aria-pressed","false");const s=el.querySelector("span");if(s)s.textContent="Speak to type";say("Stopped listening.")};
  try{r.start()}catch(e){toast("Could not start the microphone.")}};

 /* 6. after every page draw: move focus for keyboard users, read questions, announce answers and time */
 document.addEventListener("keydown",()=>{V30.kb=true},true);document.addEventListener("pointerdown",()=>{V30.kb=false},true);
 function afterDraw(){pwEnhance();micEnhance();
  const nav=S.page+"|"+S.tab+"|"+JSON.stringify(S.r||{});
  if(nav!==V30.lastNav){V30.lastNav=nav;stopRec();const h=document.querySelector("#app h1");
   if(h){if(V30.kb){h.setAttribute("tabindex","-1");h.focus({preventScroll:true})}say(h.textContent.trim())}}
  const s=RUN.st;
  if(s&&s.phase==="q"&&document.querySelector(".qcard")){const key=s.attempt+"|"+s.i;
   if(key!==V30.lastQ){V30.lastQ=key;V30.lastFb=null;if(A.tts)setTimeout(()=>speak(qText()),150)}
   const fb=document.querySelector(".qcard .fb"),fk=fb?key:null;
   if(fk&&fk!==V30.lastFb){V30.lastFb=fk;const t=fb.innerText.replace(/\n+/g,". ");say(t,true);if(A.tts)speak(t)}}
  else V30.lastQ=null}
 const _render30=render;
 render=async function(...a){const x=await _render30.apply(this,a);try{afterDraw()}catch(e){}return x};
 new MutationObserver(()=>{clearTimeout(V30.mo);V30.mo=setTimeout(()=>{pwEnhance();micEnhance()},80)}).observe(document.body,{childList:true,subtree:true});
 setInterval(()=>{const s=RUN.st;if(!s||s.phase!=="q"||!s.deadline)return;const t=Math.ceil((s.deadline-Date.now())/1000);
  [[300,"5 minutes left"],[60,"1 minute left"],[10,"10 seconds left"]].forEach(([n,m])=>{const k=s.attempt+n;if(t<=n&&t>n-3&&!V30.ann[k]){V30.ann[k]=1;say(m,true);if(A.tts)speak(m,{queue:true})}})},1000);

 /* keyboard shortcuts */
 document.addEventListener("keydown",e=>{
  const tag=(e.target.tagName||"").toLowerCase(),typing=["input","textarea","select"].includes(tag)||e.target.isContentEditable;
  if(e.altKey&&!e.ctrlKey&&!e.metaKey){const k=e.key.toLowerCase();
   if(k==="a"){e.preventDefault();return a11yPanel()}
   if(k==="p"){e.preventDefault();return speak(pageText())}
   if(k==="r"&&(S.tab||"").startsWith("t")){e.preventDefault();return ACT.v30refresh(document.querySelector('[data-act="v30refresh"]'))}}
  if(e.key==="Escape"&&TTS&&speechSynthesis.speaking){stopSpeak();return}
  if(typing||e.altKey||e.ctrlKey||e.metaKey||$("a11yDlg")?.open)return;
  const s=RUN.st;if(!s||s.phase!=="q"||!document.querySelector(".qcard"))return;
  const k=e.key.toLowerCase(),opts=[...document.querySelectorAll('.qcard [data-act="pick"]')];
  let idx=-1;if(/^[1-9]$/.test(k))idx=+k-1;else if(/^[a-h]$/.test(k)&&!["n","p","r","t","q"].includes(k))idx=k.charCodeAt(0)-97;
  if(idx>=0&&opts[idx]&&!opts[idx].disabled){e.preventDefault();opts[idx].click();say(`Option ${String.fromCharCode(65+idx)} chosen`);return}
  if(k==="n"||e.key==="ArrowRight"){const b=document.querySelector('.qcard [data-act="qnext"],.qcard [data-act="qfinish"]');if(b&&b.dataset.act==="qnext"){e.preventDefault();b.click()}return}
  if(k==="p"||e.key==="ArrowLeft"){const b=document.querySelector('.qcard [data-act="qprev"]');if(b&&!b.disabled){e.preventDefault();b.click()}return}
  if(k==="r"){e.preventDefault();speak(qText());return}
  if(k==="t"){const p=document.querySelector(".passage-body");if(p){e.preventDefault();speak(p.innerText)}return}
  if(k==="q"&&s.deadline){e.preventDefault();const t=Math.max(0,Math.ceil((s.deadline-Date.now())/1000));const m=`${Math.floor(t/60)} minutes ${t%60} seconds left`;say(m,true);speak(m)}});

 /* 7. researcher: support requests and extra time (Tamil portal → Students) */
 const _stu30=tmStudents;
 tmStudents=async function(){const [h,card]=await Promise.all([_stu30(),v30Support().catch(e=>"")]);return card+h};
 async function v30Support(){const [ac,pr]=await Promise.all([db.from("student_access").select("*"),db.from("profiles").select("id,full_name,email,role").in("role",["tamil","student"]).order("full_name")]);
  if(ac.error)return "";const P={};(pr.data||[]).forEach(p=>P[p.id]=p);const rows=(ac.data||[]).filter(x=>P[x.user_id]).sort((a,b)=>(b.requested_at||"").localeCompare(a.requested_at||""));
  const can=realRole()==="researcher",F=[[1,"No extra time"],[1.25,"+25%"],[1.5,"+50%"],[2,"Double time"]];
  const sel=(u,v)=>`<select data-chg="v30xt" data-u="${u}" aria-label="Extra time" ${can?"":"disabled"}>${F.map(([f,l])=>`<option value="${f}" ${Math.abs(+v-f)<.01?"selected":""}>${l}</option>`).join("")}</select>`;
  const others=(pr.data||[]).filter(p=>p.role==="tamil"&&!rows.some(r=>r.user_id===p.id));
  return `<div class="card stack v30-sup"><div><div class="eyebrow">ACCESSIBILITY SUPPORT</div><h3 style="margin:2px 0">${rows.filter(r=>r.requested_at).length} request${rows.filter(r=>r.requested_at).length===1?"":"s"} · ${rows.filter(r=>+r.extra_time>1).length} with extra time</h3></div>
   <p class="muted small">Students who are visually impaired can tell you at registration or from the Accessibility button. Extra time stretches every timed test for that student (the server checks it).</p>
   ${rows.length?`<div class="tm-scroll"><table><thead><tr><th>Name</th><th>What they said</th><th>Asked on</th><th>Extra time in tests</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(P[r.user_id].full_name||P[r.user_id].email)}</td><td>${esc(r.needs||"-")}</td><td>${r.requested_at?fmtDT(r.requested_at):"-"}</td><td>${sel(r.user_id,r.extra_time)}</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">No requests yet.</div>`}
   ${can&&others.length?`<form data-form="v30xtadd" class="row" style="flex-wrap:wrap;gap:8px"><label class="sr-only" for="v30u">Student</label><select id="v30u" name="u" required><option value="">Give extra time to another student…</option>${others.map(p=>`<option value="${p.id}">${esc(p.full_name||p.email)}</option>`).join("")}</select>
    <select name="f" aria-label="Extra time">${F.slice(1).map(([f,l])=>`<option value="${f}">${l}</option>`).join("")}</select><button class="soft">Give extra time</button></form>`:""}</div>`}
 CHG.v30xt=async el=>{const r=await db.rpc("access_set",{p_user:el.dataset.u,p_factor:+el.value,p_needs:null});if(r.error)return toast(r.error.message);toast("Extra time saved.")};
 FORM.v30xtadd=async(f,d)=>{const r=await db.rpc("access_set",{p_user:d.get("u"),p_factor:+d.get("f"),p_needs:null});if(r.error)return toast(r.error.message);toast("Extra time saved.");render()};

 setTimeout(()=>{pwEnhance();micEnhance()},0);
}

(async function init(){
 if(!db){$("app").innerHTML='<div class="notice">Could not load the Supabase library. Check your internet connection.</div>';return}
 try{await loadUser()}catch(e){console.error(e)}
 db.auth.onAuthStateChange(async(ev)=>{if(ev==="SIGNED_OUT"){user=null;profile=null;sp=null;buildNav()}});
 if(user){S={page:"app",tab:homeTab()};const sv=lgSaved();if(sv&&!sv.guest&&role()==="student")S={page:"app",tab:"live",r:{view:"play",id:sv.id}}}
 else{if(lgSaved()?.guest)S={page:"play"}}
 if(RECOVERY)S={page:"newpass"};
 else if(AUTH_ERR){history.replaceState(null,"",location.pathname);setTimeout(()=>toast(/expired|invalid/i.test(AUTH_ERR)?"That link has expired. Please ask for a new password reset link.":AUTH_ERR),300)}
 BOOTED=true;render();
})();

/* Social links (footer + contact page) */
function socialLinks(){
 const li=`<a class="social li" href="${CONTACT.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>LinkedIn</a>`;
 const wa=CONTACT.whatsapp?`<a class="social wa" href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7 1.8 2.8 4.4 3.9c1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.5-.3z"/></svg>WhatsApp</a>`:"";
 return li+wa}
