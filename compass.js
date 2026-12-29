/* =====================================================================
   COMPASS — Hadi's vision layer (30 Dec 2026)
   Additive only: own storage key, never touches soloV6 / solo_leveling_db,
   mission/habit/Boss IDs, or the XP economy.
   ===================================================================== */
(function(){
'use strict';
var KEY='soloCompassV1';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{};}catch(e){return{};}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}

/* ---------- Motivational quotes (Arabic + English pairs) ---------- */
var QUOTES=[
 ['تأخر الطريق لا يعني ضياع الوجهة','A delayed road does not mean a lost destination.'],
 ['ابدأ من مصر، فكر بعقلية عالمية، وابنِ شيئًا يتجاوز حدود المكان','Start from Egypt, think globally, and build something that outgrows its place.'],
 ['النظام لا يمنحك القوة، بل يجبرك على اكتشافها','The System does not give you strength. It forces you to discover it.'],
 ['كل يوم مهمة يومية؛ إما أن ترفع مستواك أو تظل في الرتبة E','Every day is a daily quest: raise your level, or stay E-rank.'],
 ['أنت لست ضعيفًا، أنت فقط لم تفتح نظامك الخاص بعد','You are not weak. You just have not unlocked your own system yet.'],
 ['استيقظ.. النظام ينتظر خطوتك التالية','Awaken. The System is waiting for your next move.'],
 ['أنت لا تبدأ من الصفر، أنت تبدأ من الخبرة','You are not starting from zero. You are starting from experience.'],
 ['مكانك ليس حدّك','Your location is not your limitation.'],
 ['السلسلة التي انكسرت تُبنى من جديد، يومًا واحدًا في كل مرة','A broken streak is rebuilt one day at a time.'],
 ['لا تنتظر الشغف لتبدأ؛ ابدأ، وسيأتي الشغف خلفك','Do not wait for passion to start. Start, and passion will follow.'],
 ['الدخل بالدولار يبدأ بعميل واحد يثق بك','Dollar income starts with one client who trusts you.'],
 ['كل مهارة تتعلمها اليوم هي سلاح في معركة الغد','Every skill you learn today is a weapon for tomorrow\u2019s battle.'],
 ['الشركة العالمية تبدأ من مكتب صغير وقرار كبير','A multinational company starts with a small desk and a big decision.'],
 ['المحتوى المجاني الذي يفيد الناس هو أقوى إعلان عنك','Free content that truly helps people is your strongest advertisement.'],
 ['من يتعلم الأتمتة اليوم يقود السوق غدًا','Whoever learns automation today leads the market tomorrow.'],
 ['ثلاث مهام في اليوم تكفي لتغيير حياتك في سنة','Three missions a day are enough to change your life in a year.'],
 ['الهاتف يسرق وقتك فقط إذا تركته بلا حدود','Your phone only steals your time if you leave it without limits.'],
 ['يوم ضائع لا يلغي ثلاثين يومًا من الانضباط','One lost day does not erase thirty days of discipline.']
];
var quoteIdx=null;
function dailyQuoteIndex(){var t=today(),h=0;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;return h%QUOTES.length;}
function renderQuote(){
  var el=document.getElementById('cmpQuote');if(!el)return;
  if(quoteIdx===null)quoteIdx=dailyQuoteIndex();
  var q=QUOTES[quoteIdx];
  el.innerHTML='<div class="cmp-kicker">[ SYSTEM MESSAGE ] Daily Transmission</div>'
    +'<div class="cmp-ar" dir="rtl" lang="ar">«'+esc(q[0])+'»</div>'
    +'<div class="cmp-en">'+esc(q[1])+'</div>'
    +'<div class="cmp-motto">NO EXCUSES. NO SHORTCUTS. JUST EXECUTION.<br><span class="ar" dir="rtl" lang="ar">لا أعذار. لا طرق مختصرة. فقط التنفيذ.</span></div>'
    +'<button type="button" class="cmp-btn" id="cmpQuoteNext">↻ Another transmission</button>';
  var qb=document.getElementById('cmpQuoteNext');if(qb)qb.onclick=function(){quoteIdx=(quoteIdx+1)%QUOTES.length;renderQuote();};
}

/* ---------- 3 core missions + on-track indicator + 3-day restart ---------- */
var CORE=[
 {id:'revenue',name:'Revenue Mission',xp:100,desc:'One action that can create money: apply, outreach, proposal, follow-up, or client work.'},
 {id:'skill',name:'Skill Mission',xp:50,desc:'One focused block: course lesson, English routine, typing, or AI automation practice.'},
 {id:'asset',name:'Asset Mission',xp:50,desc:'Build something that stays: content post/video, portfolio proof, system, or automation.'}
];
function coreState(){var s=load();s.days=s.days||{};s.days[today()]=s.days[today()]||{};return s;}
function coreDoneCount(s){var d=(s.days||{})[today()]||{};return CORE.filter(function(m){return d[m.id];}).length;}
function restartInfo(s){
  var days=s.days||{},count=0,d=new Date();
  for(var i=0;i<3;i++){var k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    var day=days[k]||{};if(CORE.some(function(m){return day[m.id];}))count++;else if(i>0)break;d.setDate(d.getDate()-1);}
  return count;
}
function renderCore(){
  var el=document.getElementById('cmpCore');if(!el)return;
  var s=coreState(),d=s.days[today()],done=coreDoneCount(s),rs=restartInfo(s);
  var status,cls='';
  if(done===3)status='🟢 ON TRACK — All 3 core missions cleared. This is how a multinational agency is built: one cleared day at a time.';
  else if(done>0)status='🟡 MOVING — '+done+' / 3 core missions cleared. Finish the set and today counts as a win.';
  else{status='🔴 SYSTEM WAITING — No core mission cleared yet today. Clear ONE. Momentum beats motivation.';cls=' warn';}
  el.innerHTML='<h2>🧭 Compass — Today\u2019s 3 Core Missions</h2>'
    +'<div class="cmp-sub">Everything else is optional. These three move the real goal: <b style="color:#fff">a multinational advertising agency built from Egypt, paid in dollars.</b> '
    +'Miss a day? No debt, no punishment spiral — the streak restarts fresh tomorrow.</div>'
    +'<div class="cmp-status'+cls+'" style="margin-top:12px">⚔️ <b>3-DAY RESTART CHALLENGE:</b> Day '+Math.min(rs+ (done>0?0:1),3)+' of 3 — clear at least one core mission today. '
    +'You once held 30 days. We rebuild it 3 days at a time. <span dir="rtl" lang="ar" class="cmp-ar-txt" style="display:inline">نرجع واحدة واحدة.</span></div>'
    +'<div class="cmp-core">'+CORE.map(function(m){
        return '<label class="cmp-mission'+(d[m.id]?' done':'')+'"><input type="checkbox" data-core="'+m.id+'" '+(d[m.id]?'checked':'')+'>'
          +'<span><b>'+m.name+' <span class="xp">+'+m.xp+' XP</span></b><span>'+m.desc+'</span></span></label>';
      }).join('')+'</div>'
    +'<div class="cmp-status'+cls+'">'+status+'</div>'
    +'<div class="cmp-sub" style="margin-top:10px">Phone rule: first hour after waking = no social. Series = reward after the core missions, never escape before them.</div>';
  el.querySelectorAll('[data-core]').forEach(function(cb){
    cb.onchange=function(){var st=coreState();st.days[today()][cb.dataset.core]=cb.checked;save(st);renderCore();renderWeek();};
  });
}

/* ---------- Weekly metric ---------- */
function weekKey(){var d=new Date(),day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function renderWeek(){
  var el=document.getElementById('cmpWeek');if(!el)return;
  var s=load();s.weeks=s.weeks||{};var n=s.weeks[weekKey()]||0;
  el.innerHTML='<h3>📊 The Weekly Metric</h3><div class="cmp-sub"><b style="color:#fff">How many real business opportunities did I create this week?</b> '
    +'Applications, outreach, proposals, discovery calls, content that brings leads — count only real opportunities created, not hours spent.</div>'
    +'<div class="cmp-week"><button type="button" class="cmp-btn" id="cmpWeekMinus">−</button><div class="num">'+n+'</div>'
    +'<button type="button" class="cmp-btn" id="cmpWeekPlus">+1 opportunity</button></div>';
  var wp=document.getElementById('cmpWeekPlus');if(wp)wp.onclick=function(){var st=load();st.weeks=st.weeks||{};st.weeks[weekKey()]=(st.weeks[weekKey()]||0)+1;save(st);renderWeek();};
  var wm=document.getElementById('cmpWeekMinus');if(wm)wm.onclick=function(){var st=load();st.weeks=st.weeks||{};st.weeks[weekKey()]=Math.max(0,(st.weeks[weekKey()]||0)-1);save(st);renderWeek();};
}

/* ---------- Compass page content ---------- */
function card(tag,title,body){return '<div class="cmp-card"><span class="cmp-tag">'+tag+'</span><b>'+title+'</b><span>'+body+'</span></div>';}
function table(head,rows,cls){
  return '<div style="overflow-x:auto"><table class="cmp-table '+(cls||'')+'"><thead><tr>'+head.map(function(h){return '<th>'+h+'</th>';}).join('')+'</tr></thead><tbody>'
    +rows.map(function(r){return '<tr>'+r.map(function(c,i){return '<td'+(/[\u0600-\u06FF]/.test(c)&&i>0?' dir="rtl" lang="ar"':'')+'>'+c+'</td>';}).join('')+'</tr>';}).join('')
    +'</tbody></table></div>';
}
function compassHTML(){
  var h='';
  h+='<div class="cmp-panel"><h2>🧭 THE COMPASS — البوصلة</h2>'
    +'<div class="cmp-sub">This page answers one question every day: <b style="color:#fff">am I on track, or am I drifting?</b> '
    +'The old EGP 30–50k target was too small and it is gone. The real goal is bigger.</div>'
    +'<div class="cmp-status" style="margin-top:12px">🏆 <b>MAIN RAID:</b> Build an advertising agency in Egypt that becomes <b>multinational</b> — dollar income, multiple income streams, '
    +'a strong personal brand giving real free value on YouTube &amp; LinkedIn (profit from YouTube revenue only), powered by AI automation.</div>'
    +'<div class="cmp-grid">'
    +card('Raid 1','Main Job','Land the performance-marketing role (EGP 20k+ step, not the destination). Stability funds the raids below.')
    +card('Raid 2','Freelance Clients','Egypt/GCC clients, retainers, dollar-priced offers. First client → first dollar → recurring revenue.')
    +card('Raid 3','Personal Brand','Free educational YouTube + LinkedIn. Real benefit, no payment expected from the audience. Revenue from YouTube itself.')
    +card('Raid 4','AI Automation','Your passion and the future. n8n systems for leads, reporting, content, onboarding, qualification — sellable skill + agency engine.')
    +card('Raid 5','Faceless Channels','AI-produced YouTube channels as future income streams (plan below).')
    +'</div><div id="cmpWeek"></div></div>';

  h+='<div class="cmp-panel"><h2>🗺️ The 5 Stages</h2><div class="cmp-grid">'
    +card('Days 1–30','1 · Cash Flow','Job or first client. Daily Revenue Mission. Finish Bassem School course. Restart streak: 3 days → 7 → 30.')
    +card('Days 31–60','2 · Expansion','Second income stream live. Freelance pipeline weekly. First AI automation project shipped.')
    +card('Days 61–90','3 · Authority','Consistent free content (YouTube + LinkedIn), audience growing, inbound leads starting.')
    +card('Months 4–6','4 · Infrastructure','Agency systems: offers, onboarding, reporting, automation. First contractor when workload justifies it.')
    +card('Months 7–12+','5 · International','GCC/international clients, dollar retainers, agency brand beyond Egypt. Multinational begins.')
    +'</div><h3>💵 Income Streams Ladder</h3><div class="cmp-sub">1) Salary → 2) Freelance projects → 3) Monthly retainers → 4) AI automation services → '
    +'5) YouTube revenue (brand channel) → 6) Faceless channels → 7) Agency profit. Climb one rung at a time; never skip cash flow.</div></div>';

  var courses=[
   ['Bassem School Course','Bassem School','In progress now','Comprehensive base (older content). Finish it, then move to the track below.','Now'],
   ['Google Ads Certification','Google Skillshop','Free certificate','Core paid-search credential; you already hold Search cert — keep current, add Display/Video.','Week 1'],
   ['Digital Marketing','HubSpot Academy','Free certificate','Full-funnel foundation + a recognised badge for LinkedIn/CV.','Week 2'],
   ['n8n Academy (Levels 1–2)','n8n','Free certificate','AI Automation core. Build the 5 projects below while learning.','Weeks 2–4'],
   ['Inbound Sales','HubSpot Academy','Free certificate','Discovery calls, qualification, closing — agency client acquisition.','Week 4'],
   ['Meta Blueprint','Meta','Free courses / paid exam optional','Deepen your strongest weapon: Meta lead generation.','Week 5'],
   ['Social Media Marketing','HubSpot Academy','Free certificate','Content system for personal brand + client work.','Week 6'],
   ['Zapier Academy','Zapier','Free certificate','Automation breadth beyond n8n; client-friendly integrations.','Week 7'],
   ['Canva Essentials','Canva Design School','Free certificate','Faster, cleaner creatives and carousels.','Week 8'],
   ['Content Marketing','HubSpot Academy','Free certificate','Free-value content engine for YouTube/LinkedIn authority.','Week 9'],
   ['AI Fundamentals','Microsoft Learn','Free learning path','AI concepts + Azure AI basics; future-proofing.','Week 10'],
   ['YouTube Creator Academy','YouTube','Free courses','Channel growth, retention, monetisation rules — profit-from-YouTube plan.','Week 11']
  ];
  h+='<div class="cmp-panel"><h2>🎓 Free Courses — Strong Certificates</h2>'
    +'<div class="cmp-sub">All free. One at a time, in order. Certificate alone is not the goal — every course must produce one visible asset (project, post, or offer).</div>'
    +table(['Course','Provider','Certificate','Why it matters','When'],courses)
    +'<h3>🤖 AI Automation Track — 5 n8n Projects</h3><div class="cmp-grid">'
    +card('Project 1','Lead Management','Instant Form lead → sheet/CRM → WhatsApp/email alert to sales. Your IRA experience, automated.')
    +card('Project 2','Auto Reporting','Daily/weekly campaign report pulled and formatted automatically for clients.')
    +card('Project 3','Content Pipeline','Idea → script draft → scheduled post, human-approved at the end.')
    +card('Project 4','Client Onboarding','Form → folder, brief doc, kickoff message, task list — zero manual copying.')
    +card('Project 5','Lead Qualification','Score and route leads by answers; hot leads first, junk filtered out.')
    +'</div></div>';

  var books=[
   ['The E-Myth Revisited','Michael E. Gerber','Build systems, not a job you own. Agency foundation.'],
   ['Built to Sell','John Warrillow','Make the business valuable and sellable from day one.'],
   ['The 1-Page Marketing Plan','Allan Dib','One clear plan: target, message, media, follow-up.'],
   ['Show Your Work!','Austin Kleon','Personal brand through sharing process, free value daily.'],
   ['Building a StoryBrand','Donald Miller','Client messaging that converts; use on every offer.'],
   ['This Is Marketing','Seth Godin','Marketing as service to a specific audience.'],
   ['Atomic Habits','James Clear','The streak system: tiny gains, environment design.'],
   ['Deep Work','Cal Newport','Focus in a phone-distracted world.'],
   ['Essentialism','Greg McKeown','Less but better — kill the noise, keep the 3 missions.'],
   ['The Psychology of Money','Morgan Housel','Money behaviour, patience, compounding.'],
   ['Profit First','Mike Michalowicz','Profit as a habit, not a leftover. Agency finance.']
  ];
  h+='<div class="cmp-panel"><h2>📚 Books — 20 Pages a Day</h2>'
    +'<div class="cmp-sub">Rule: <b style="color:#fff">20 pages/day + 1 action</b> written from what you read. Reading without action is entertainment.</div>'
    +table(['Book','Author','Why'],books)+'</div>';

  var vocab=[
   ['Campaign','حملة إعلانية','We launched a new lead generation campaign.'],
   ['Lead generation','توليد العملاء المحتملين','Our specialty is lead generation for education brands.'],
   ['Conversion rate','معدل التحويل','The landing page conversion rate is 12%.'],
   ['CPL (cost per lead)','تكلفة العميل المحتمل','We reduced CPL from TL 130 to TL 51.'],
   ['ROAS','العائد على الإنفاق الإعلاني','The campaign achieved a ROAS of 4.5.'],
   ['Retargeting','إعادة الاستهداف','Retargeting brings back people who visited the page.'],
   ['Ad fatigue','إرهاق الإعلان','CTR dropped because of ad fatigue.'],
   ['Scaling','التوسع / رفع الميزانية','We scale winners gradually, 20% at a time.'],
   ['Prospect','عميل محتمل مستهدف','I built a list of 50 qualified prospects.'],
   ['Discovery call','مكالمة استكشافية','Let\u2019s book a 20-minute discovery call.'],
   ['Pain point','نقطة الألم / المشكلة','Their main pain point is low-quality leads.'],
   ['Proposal','عرض فني ومالي','I will send the proposal by tomorrow.'],
   ['Scope of work','نطاق العمل','The scope of work covers two campaigns monthly.'],
   ['Deliverables','المخرجات المتفق عليها','Deliverables include weekly reports and creatives.'],
   ['Retainer','عقد شهري ثابت','We work on a monthly retainer.'],
   ['Onboarding','تهيئة العميل الجديد','Onboarding takes two business days.'],
   ['Negotiation','التفاوض','Price negotiation starts after value is clear.'],
   ['Churn','فقدان العملاء','Good reporting reduces client churn.'],
   ['Retention','الاحتفاظ بالعملاء','Retention is cheaper than acquisition.'],
   ['Revenue','الإيرادات','Revenue grew 30% this quarter.'],
   ['Profit margin','هامش الربح','Our profit margin target is 40%.'],
   ['Cash flow','التدفق النقدي','Cash flow first, expansion second.'],
   ['Recurring revenue','إيرادات متكررة','Retainers create recurring revenue.'],
   ['Forecast','توقع / تنبؤ','The forecast shows 500 leads next month.'],
   ['Outsourcing','الاستعانة بمصادر خارجية','We outsource design when workload grows.']
  ];
  h+='<div class="cmp-panel"><h2>🗣️ Work Vocabulary — كلمات الشغل</h2>'
    +'<div class="cmp-sub">Agency/client/money English. 5 words a day, say each example out loud.</div>'
    +table(['Word','المعنى','Example'],vocab,'cmp-vocab')
    +'<h3>💬 Client Sentences</h3><div class="cmp-grid">'
    +card('Open','Discovery','"Tell me about your current marketing. What is working, and what is not?"')
    +card('Diagnose','Pain','"Where do most of your leads come from today, and how many become customers?"')
    +card('Offer','Proposal','"Based on what you shared, here is exactly what I recommend, and why."')
    +card('Price','Value first','"The investment is X per month, and it includes A, B, and C."')
    +card('Close','Next step','"If this makes sense, the next step is a short agreement and we start Monday."')
    +card('Follow-up','No pressure','"Just checking in — did you get a chance to review the proposal?"')
    +'</div></div>';

  h+='<div class="cmp-panel"><h2>⚙️ Skills Rebuild — واحدة واحدة</h2><div class="cmp-grid">'
    +card('Reading','20 pages + 1 action','Same time daily, phone in another room. Log the action, not just the pages.')
    +card('English → B2','50 min/day','15 listening · 15 speaking (record yourself) · 10 vocabulary · 10 writing. Interview-ready English is a revenue skill.')
    +card('Typing','10 min/day','TypingClub → Monkeytype → Keybr. Milestones: 40 → 50 → 60 WPM. You started this before — restart where you stopped.')
    +card('AI Automation','1 project / 2 weeks','n8n Academy + the 5 projects above. Passion + market demand + agency engine.')
    +'</div></div>';

  h+='<div class="cmp-panel"><h2>📺 Faceless YouTube Channels — Future Income</h2>'
    +'<div class="cmp-sub">AI-produced, easy formats, built after cash flow is stable — not before. Quality bar stays high: script, voice, visuals, sound.</div>'
    +'<div class="cmp-grid">'
    +card('Channel A','Business & Marketing Intelligence','Case studies, ad breakdowns, growth lessons. Feeds your authority too.')
    +card('Channel B','AI Tools & Automation','Tool demos, workflow builds, "automate this" tutorials.')
    +card('Channel C','Psychology & Human Behavior','Short, story-driven explainers with strong hooks.')
    +'</div><h3>Production pipeline</h3><div class="cmp-sub">Idea bank → script (AI draft + your edit) → voice → visuals/motion → edit → thumbnail + title test → publish → review retention after 48h → double down on winners.</div>'
    +'<h3>Monetisation thresholds</h3><div class="cmp-sub">YouTube Partner Program: 1,000 subscribers + 4,000 valid public watch hours (12 months), or 10M Shorts views (90 days). '
    +'⚠️ Anti-repetitive-AI warning: mass-produced, repetitive AI content risks rejection/removal under YouTube\u2019s reused/repetitious content policy. Every video needs original value: your analysis, structure, and commentary — AI assists, it does not replace the creator.</div></div>';
  return h;
}

/* ---------- Init: quote banner, dash core panel, compass page + portal ---------- */
function init(){
  var hero=document.querySelector('.hero-gate');
  if(hero&&!document.getElementById('cmpQuote')){
    var q=document.createElement('div');q.className='cmp-quote';q.id='cmpQuote';
    hero.parentNode.insertBefore(q,hero.nextSibling);renderQuote();
  }
  var dash=document.getElementById('dash');
  if(dash&&!document.getElementById('cmpCore')){
    var core=document.createElement('div');core.className='cmp-panel';core.id='cmpCore';
    dash.insertBefore(core,dash.firstChild);renderCore();
  }
  if(!document.getElementById('compass')){
    var page=document.createElement('div');page.className='page';page.id='compass';
    page.innerHTML=compassHTML();
    var anchor=document.getElementById('lifestatus');
    if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(page,anchor);
    else document.body.appendChild(page);
    renderWeek();
  }
  if(typeof PORTALS!=='undefined'&&!PORTALS.compass){
    PORTALS.compass={id:'compass',name:'Compass',icon:'🧭',bg:'assets/bg/bg-dashboard.jpg',
      tabs:[{id:'compass',label:'🧭 Compass'},{id:'dash',label:'Dashboard'}]};
    var dock=document.querySelector('.portal-dock');
    if(dock){
      var btn=document.createElement('button');
      btn.type='button';btn.className='portal-btn';btn.dataset.portal='compass';
      btn.innerHTML='<span class="p-icon">🧭</span><span class="p-name">COMPASS</span><span class="p-desc">Vision, Courses &amp; Restart</span>';
      btn.onclick=function(){switchPortal('compass','compass');};
      dock.insertBefore(btn,dock.firstChild);
    }
  }
  if(location.hash==='#compass'&&typeof switchTab==='function')switchTab('compass',false);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.Compass={quotes:QUOTES,core:CORE,renderCore:renderCore,renderQuote:renderQuote};
})();
