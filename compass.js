/* =====================================================================
   COMPASS + REWARD ECONOMY — integrated into the existing site (v60)
   Vision, 3 core missions, Gold wallet, Reward Shop, vocab review.
   Distributed into native sections: Dashboard, Missions, Courses,
   Library, Skills, Roadmap, Boss Raids, Projects, Vocabulary.
   Own storage keys only (soloCompassV1 + soloEconomyV1).
   Never writes soloV6 / solo_leveling_db, mission/habit/Boss IDs,
   or the main XP economy. XP here is compass framing; Gold is real.
   ===================================================================== */
(function(){
'use strict';
var KEY='soloCompassV1', EKEY='soloEconomyV1';
function loadK(k){try{return JSON.parse(localStorage.getItem(k))||{};}catch(e){return{};}}
function saveK(k,s){try{localStorage.setItem(k,JSON.stringify(s));}catch(e){}}
function load(){return loadK(KEY);}
function save(s){saveK(KEY,s);}
function today(){var d=new Date();return fmt(d);}
function fmt(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function parseD(s){var p=String(s).split('-').map(Number);return new Date(p[0],(p[1]||1)-1,p[2]||1);}
function addDays(s,n){var d=parseD(s);d.setDate(d.getDate()+n);return fmt(d);}
function weekKeyOf(s){var d=parseD(s),day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return fmt(d);}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}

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

/* ---------- 3 core missions (XP framing + real Gold) ---------- */
var CORE=[
 {id:'revenue',name:'Revenue Mission',xp:100,gold:50,desc:'One action that can create money: apply, outreach, proposal, follow-up, or client work.'},
 {id:'skill',name:'Skill Mission',xp:50,gold:25,desc:'One focused block: course lesson, English routine, typing, or AI automation practice.'},
 {id:'asset',name:'Asset Mission',xp:50,gold:25,desc:'Build something that stays: content post/video, portfolio proof, system, or automation.'}
];
function coreState(){var s=load();s.days=s.days||{};s.days[today()]=s.days[today()]||{};return s;}
function coreDoneOn(s,date){var d=(s.days||{})[date]||{};return CORE.filter(function(m){return d[m.id];}).length;}
function coreDoneCount(s){return coreDoneOn(s,today());}
function restartInfo(s){
  var days=s.days||{},count=0,d=new Date();
  for(var i=0;i<3;i++){var k=fmt(d);var day=days[k]||{};
    if(CORE.some(function(m){return day[m.id];}))count++;else if(i>0)break;d.setDate(d.getDate()-1);}
  return count;
}

/* ---------- Gold economy (pure core, testable) ---------- */
var SHOP=[
 {id:'anime',icon:'🍥',name:'Anime Episode',price:40,cat:'daily',per:'day',max:2,desc:'One episode, guilt-free. Max 2/day.'},
 {id:'series',icon:'📺',name:'Series Episode',price:50,cat:'daily',per:'day',max:2,desc:'One episode after the missions. Max 2/day.'},
 {id:'movie',icon:'🎬',name:'Movie Night',price:100,cat:'daily',per:'day',max:1,desc:'One full movie. Max 1/day.'},
 {id:'game30',icon:'🎮',name:'Gaming 30 min',price:50,cat:'daily',per:'day',max:2,desc:'Half an hour of gaming.'},
 {id:'game60',icon:'🕹️',name:'Gaming 1 hour',price:90,cat:'daily',per:'day',max:1,desc:'One full hour of gaming.'},
 {id:'game120',icon:'👾',name:'Gaming 2 hours',price:160,cat:'weekly',per:'week',max:2,desc:'A proper gaming session. Max 2/week.'},
 {id:'coffee',icon:'☕',name:'Special Coffee',price:100,cat:'weekly',per:'week',max:2,desc:'Your favourite coffee, outside the routine. Max 2/week.'},
 {id:'cheat',icon:'🍔',name:'Cheat Meal',price:150,cat:'weekly',per:'week',max:1,desc:'One cheat meal. Once a week.'},
 {id:'cafe',icon:'🧋',name:'Café Outing',price:250,cat:'weekly',per:'week',max:1,desc:'Sit in a café, phone away. Once a week.'},
 {id:'restaurant',icon:'🍽️',name:'Restaurant Meal',price:400,cat:'weekly',per:'week',max:1,desc:'A real restaurant meal. Once a week.'},
 {id:'rest-eve',icon:'🌙',name:'Rest Evening',price:200,cat:'weekly',per:'week',max:2,desc:'An evening fully off, no missions guilt. Max 2/week.'},
 {id:'half-day',icon:'🌤️',name:'Half Leisure Day',price:300,cat:'weekly',per:'week',max:1,desc:'Half a day of pure leisure. Once a week.'},
 {id:'full-day',icon:'🏖️',name:'Full Leisure Day',price:600,cat:'monthly',per:'month',max:1,desc:'A whole day off. Once a month.'},
 {id:'token',icon:'🛡️',name:'Shadow Protection Token',price:350,cat:'special',per:'hold',max:1,desc:'Protects one streak day. Hold max 1.'},
 {id:'book',icon:'📖',name:'New Book',price:500,cat:'special',desc:'Buy yourself a book from the Library list.'},
 {id:'experience',icon:'🎟️',name:'Experience Day',price:1000,cat:'special',desc:'A trip, event or experience worth remembering.'},
 {id:'weekend',icon:'🧳',name:'Weekend Escape',price:1200,cat:'special',desc:'A weekend away to recharge properly.'},
 {id:'game',icon:'💿',name:'New Game',price:1500,cat:'special',desc:'That game you have been eyeing.'},
 {id:'upgrade',icon:'💻',name:'Upgrade Fund',price:2000,cat:'special',desc:'Put Gold toward gear: mic, camera, laptop, course.'}
];
var CAPS={day:150,week:500,month:1500};
var STREAK_BONUSES=[{days:3,gold:25},{days:7,gold:100},{days:14,gold:150},{days:21,gold:200},{days:30,gold:300}];
var SRS_INTERVALS=[1,3,7,14,30,60];

function econDefault(){return{gold:0,tx:[],claims:{},purchases:[],tokens:0,protectedDays:{},streakClaims:{},coursesDone:{},booksDone:{},vocab:{},vocabReviewsByDay:{}};}
function econ(){var e=loadK(EKEY),d=econDefault();for(var k in d)if(e[k]==null)e[k]=d[k];return e;}
function saveEcon(e){saveK(EKEY,e);}
function tx(e,amount,reason,date){e.tx.push({date:date||today(),amount:amount,reason:reason,balance:e.gold});}
/* Award once per claimKey — refresh/re-click can never double-pay. */
function awardGold(e,amount,reason,claimKey,date){
  if(claimKey&&e.claims[claimKey])return false;
  if(claimKey)e.claims[claimKey]=date||today();
  e.gold+=amount;tx(e,amount,reason,date);return true;
}
function reverseGold(e,amount,reason,claimKey,date){
  if(e.gold<amount)return false; /* already spent: cannot un-earn */
  if(claimKey)delete e.claims[claimKey];
  e.gold-=amount;tx(e,-amount,reason,date);return true;
}
function periodOf(per,date){return per==='day'?date:per==='week'?weekKeyOf(date):date.slice(0,7);}
function purchasesIn(e,itemId,per,date){
  var p=periodOf(per,date);
  return e.purchases.filter(function(x){return x.id===itemId&&periodOf(per,x.date)===p;}).length;
}
function spendIn(e,per,date){
  var p=periodOf(per,date);
  return e.purchases.filter(function(x){
    var it=SHOP.filter(function(i){return i.id===x.id;})[0];
    return it&&(it.cat==='daily'||it.cat==='weekly')&&periodOf(per,x.date)===p;
  }).reduce(function(a,x){return a+x.price;},0);
}
/* Central validation: every buy goes through here. */
function canBuy(e,item,date,coreDone){
  if(coreDone<3)return{ok:false,why:'🔒 Locked — clear all 3 core missions today to open the shop.'};
  if(e.gold<item.price)return{ok:false,why:'Need '+(item.price-e.gold)+' more Gold.'};
  if(item.id==='token'&&e.tokens>=1)return{ok:false,why:'You already hold a Shadow Protection Token (max 1).'};
  if(item.per&&item.per!=='hold'&&purchasesIn(e,item.id,item.per,date)>=item.max)
    return{ok:false,why:'Limit reached ('+item.max+'/'+item.per+').'};
  if(item.cat==='daily'||item.cat==='weekly'){
    if(spendIn(e,'day',date)+item.price>CAPS.day)return{ok:false,why:'Daily leisure cap '+CAPS.day+'G reached.'};
    if(spendIn(e,'week',date)+item.price>CAPS.week)return{ok:false,why:'Weekly leisure cap '+CAPS.week+'G reached.'};
    if(spendIn(e,'month',date)+item.price>CAPS.month)return{ok:false,why:'Monthly leisure cap '+CAPS.month+'G reached.'};
  }
  return{ok:true};
}
function applyBuy(e,item,date,coreDone){
  var v=canBuy(e,item,date,coreDone);if(!v.ok)return v;
  e.gold-=item.price;
  e.purchases.push({id:item.id,date:date,price:item.price});
  if(item.id==='token')e.tokens+=1;
  tx(e,-item.price,'Reward Shop: '+item.name,date);
  return{ok:true};
}
/* Streak = consecutive days with all 3 core missions (or a protected day). */
function dayComplete(days,protectedDays,date){
  var d=days[date]||{};
  return CORE.every(function(m){return d[m.id];})||!!protectedDays[date];
}
function streakInfo(days,protectedDays,date){
  var start=dayComplete(days,protectedDays,date)?date:addDays(date,-1);
  if(!dayComplete(days,protectedDays,start))return{streak:0,start:null};
  var n=0,cur=start;
  while(dayComplete(days,protectedDays,cur)){n++;cur=addDays(cur,-1);}
  return{streak:n,start:addDays(start,-(n-1))};
}
function checkStreakBonuses(e,s,date){
  var info=streakInfo(s.days||{},e.protectedDays,date),awarded=[];
  if(!info.start)return awarded;
  STREAK_BONUSES.forEach(function(b){
    var key=info.start+':'+b.days;
    if(info.streak>=b.days&&!e.streakClaims[key]){
      e.streakClaims[key]=date;e.gold+=b.gold;
      tx(e,b.gold,'Streak bonus: '+b.days+' days',date);awarded.push(b);
    }
  });
  return awarded;
}

/* ---------- Vocab review (SRS over the merged pool) ---------- */
function vocabPool(){return (typeof VOCAB!=='undefined')?VOCAB:[];}
function vKey(w){return 'v_'+String(w||'').replace(/[^A-Za-z0-9]/g,'_');}
function syncVocabSeen(e){
  if(typeof S==='undefined'||!S)return e;
  var pool={},first={};
  vocabPool().forEach(function(v){pool[vKey(v.w)]=v;});
  Object.keys(S.vocabularyHistory||{}).sort().forEach(function(d){
    ((S.vocabularyHistory[d]||{}).shown||[]).forEach(function(w){
      var k=vKey(w);if(!first[k])first[k]=d;});
  });
  var seen={};
  (S.seenVocabulary||[]).forEach(function(k){seen[k]=1;});
  Object.keys(first).forEach(function(k){seen[k]=1;});
  Object.keys(S.learnedVocabulary||{}).forEach(function(k){seen[k]=1;});
  Object.keys(S.masteredVocabulary||{}).forEach(function(k){seen[k]=1;});
  if(S.dailyVocabulary)(S.dailyVocabulary.words||[]).forEach(function(w){seen[vKey(w)]=1;});
  Object.keys(seen).forEach(function(k){
    if(!pool[k]||e.vocab[k])return;
    var fs=first[k]||today();
    e.vocab[k]={word:pool[k].w,firstSeen:fs,stage:0,reviews:0,nextDue:addDays(fs,SRS_INTERVALS[0])};
  });
  return e;
}
function vocabStatusOf(e,word){
  var k=vKey(word);
  if(typeof S!=='undefined'&&S){
    if(S.masteredVocabulary&&S.masteredVocabulary[k])return'Mastered';
    if(S.learnedVocabulary&&S.learnedVocabulary[k])return'Learning';
  }
  var r=e.vocab[k];
  if(r&&r.reviews>0)return'Reviewing';
  if(r)return'New';
  return'Unseen';
}
function vocabDue(e,date){
  return Object.keys(e.vocab).filter(function(k){
    var r=e.vocab[k];
    return r.nextDue<=date&&vocabStatusOf(e,r.word)!=='Mastered';
  }).sort(function(a,b){return e.vocab[a].nextDue<e.vocab[b].nextDue?-1:1;});
}
function reviewWord(e,word,date){
  var k=vKey(word),r=e.vocab[k];if(!r)return false;
  r.reviews+=1;r.stage=Math.min(r.stage+1,SRS_INTERVALS.length-1);
  r.nextDue=addDays(date,SRS_INTERVALS[r.stage]);
  e.vocabReviewsByDay[date]=(e.vocabReviewsByDay[date]||0)+1;
  return true;
}

/* ---------- Shared UI helpers ---------- */
function card(tag,title,body){return '<div class="cmp-card"><span class="cmp-tag">'+tag+'</span><b>'+title+'</b><span>'+body+'</span></div>';}
function table(head,rows,cls){
  return '<div style="overflow-x:auto"><table class="cmp-table '+(cls||'')+'"><thead><tr>'+head.map(function(h){return '<th>'+h+'</th>';}).join('')+'</tr></thead><tbody>'
    +rows.map(function(r){return '<tr>'+r.map(function(c,i){return '<td'+(/[\u0600-\u06FF]/.test(c)&&i>0?' dir="rtl" lang="ar"':'')+'>'+c+'</td>';}).join('')+'</tr>';}).join('')
    +'</tbody></table></div>';
}
function goBtn(tab,label){return '<button type="button" class="cmp-btn" onclick="switchTab(\''+tab+'\')">'+label+'</button>';}
function refreshAll(){
  renderQuote();renderCore();renderWallet();renderMissionRewards();
  renderShop();renderCoursesPanel();renderBooksPanel();renderVocabReview();
}

/* ---------- Dashboard: core missions ---------- */
function renderCore(){
  var el=document.getElementById('cmpCore');if(!el)return;
  var s=coreState(),d=s.days[today()],done=coreDoneCount(s),rs=restartInfo(s);
  var e=econ();checkStreakBonuses(e,s,today());saveEcon(e);
  var status,cls='';
  if(done===3)status='🟢 ON TRACK — All 3 core missions cleared. <b>Reward Shop is OPEN.</b> This is how a multinational agency is built: one cleared day at a time.';
  else if(done>0)status='🟡 MOVING — '+done+' / 3 core missions cleared. Finish the set to open the Reward Shop.';
  else{status='🔴 SYSTEM WAITING — No core mission cleared yet today. Clear ONE. Momentum beats motivation.';cls=' warn';}
  el.innerHTML='<h2>🧭 Compass — Today\u2019s 3 Core Missions</h2>'
    +'<div class="cmp-sub">Everything else is optional. These three move the real goal: <b style="color:#fff">a multinational advertising agency built from Egypt, paid in dollars.</b> '
    +'XP never spends; <b style="color:#ffd76a">Gold</b> buys your rewards. Miss a day? No debt — the streak restarts fresh tomorrow.</div>'
    +'<div class="cmp-status'+cls+'" style="margin-top:12px">⚔️ <b>3-DAY RESTART CHALLENGE:</b> Day '+Math.min(rs+(done>0?0:1),3)+' of 3 — clear at least one core mission today. '
    +'You once held 30 days. We rebuild it 3 days at a time. <span dir="rtl" lang="ar" class="cmp-ar-txt" style="display:inline">نرجع واحدة واحدة.</span></div>'
    +'<div class="cmp-core">'+CORE.map(function(m){
        return '<label class="cmp-mission'+(d[m.id]?' done':'')+'"><input type="checkbox" data-core="'+m.id+'" '+(d[m.id]?'checked':'')+'>'
          +'<span><b>'+m.name+' <span class="xp">+'+m.xp+' XP</span> <span class="gold">+'+m.gold+'G</span></b><span>'+m.desc+'</span></span></label>';
      }).join('')+'</div>'
    +'<div class="cmp-status'+cls+'">'+status+'</div>'
    +'<div class="cmp-sub" style="margin-top:10px">Phone rule: first hour after waking = no social. Series &amp; gaming are <b style="color:#fff">bought with Gold</b> after the core missions — never escape before them. Basic rest, sleep and food are never gated.</div>';
  el.querySelectorAll('[data-core]').forEach(function(cb){
    cb.onchange=function(){
      var st=coreState(),m=CORE.filter(function(x){return x.id===cb.dataset.core;})[0];
      var ev=econ(),claim='core:'+today()+':'+m.id;
      if(cb.checked){
        st.days[today()][m.id]=true;
        awardGold(ev,m.gold,m.name+' cleared',claim,today());
        checkStreakBonuses(ev,st,today());
      }else{
        if(!reverseGold(ev,m.gold,m.name+' unchecked',claim,today())){
          cb.checked=true;saveEcon(ev);
          alert('That Gold is already spent — the mission stays cleared. No borrowing, no negative balance.');
          return;
        }
        st.days[today()][m.id]=false;
      }
      save(st);saveEcon(ev);refreshAll();
    };
  });
}

/* ---------- Dashboard: wallet + shop preview + vocab progress ---------- */
function renderWallet(){
  var el=document.getElementById('cmpWallet');if(!el)return;
  var s=coreState(),done=coreDoneCount(s),e=syncVocabSeen(econ());saveEcon(e);
  var info=streakInfo(s.days||{},e.protectedDays,today());
  var due=vocabDue(e,today()).length;
  var mastered=(typeof S!=='undefined'&&S&&S.masteredVocabulary)?Object.keys(S.masteredVocabulary).length:0;
  var seen=Object.keys(e.vocab).length;
  var nextBonus=STREAK_BONUSES.filter(function(b){return info.streak<b.days;})[0];
  el.innerHTML='<h2>🪙 Gold Wallet &amp; Reward Shop</h2>'
    +'<div class="cmp-wallet">'
    +'<div class="cmp-stat"><span class="n">'+e.gold+'G</span><span class="l">Gold balance</span></div>'
    +'<div class="cmp-stat"><span class="n">'+info.streak+'d</span><span class="l">Core streak'+(nextBonus?' · next bonus '+nextBonus.gold+'G at '+nextBonus.days+'d':'')+'</span></div>'
    +'<div class="cmp-stat"><span class="n">'+(done===3?'🔓 OPEN':'🔒 '+done+'/3')+'</span><span class="l">Reward Shop today</span></div>'
    +'<div class="cmp-stat"><span class="n">'+e.tokens+'🛡️</span><span class="l">Shadow Protection Token</span></div>'
    +'<div class="cmp-stat"><span class="n">'+seen+' seen · '+mastered+' mastered</span><span class="l">Vocabulary · '+due+' due for review</span></div>'
    +'</div>'
    +'<div class="cmp-sub">Cheapest rewards: 🍥 Anime ep 40G · 📺 Series ep 50G · 🎮 Gaming 30m 50G. '
    +(done===3?'Shop is open — enjoy what you earned.':'Clear all 3 core missions to unlock buying.')+'</div>'
    +'<div class="cmp-actions">'+goBtn('shop','🛒 Open Reward Shop')+goBtn('vocab','🗣️ Vocabulary &amp; Review')+goBtn('compass','🧭 Compass')+'</div>';
}
function renderMissionRewards(){
  var el=document.getElementById('cmpMissionRewards');if(!el)return;
  var s=coreState(),done=coreDoneCount(s),e=econ();
  el.innerHTML='<h2>🪙 Today\u2019s Rewards</h2>'
    +'<div class="cmp-sub">Core missions pay <b style="color:#fff">Revenue 100 XP / 50G · Skill 50 XP / 25G · Asset 50 XP / 25G</b> '
    +'(max 200 XP / 100G per day, once each). Balance: <b style="color:#ffd76a">'+e.gold+'G</b>. '
    +(done===3?'<b style="color:#7dffb0">Reward Shop is OPEN.</b>':'Reward Shop unlocks at 3/3 core missions — currently '+done+'/3.')+'</div>'
    +'<div class="cmp-actions">'+goBtn('dash','🧭 Core Missions')+goBtn('shop','🛒 Reward Shop')+'</div>';
}

/* ---------- Reward Shop page ---------- */
function renderShop(){
  var el=document.getElementById('cmpShop');if(!el)return;
  var s=coreState(),done=coreDoneCount(s),e=econ(),date=today();
  var info=streakInfo(s.days||{},e.protectedDays,date);
  var cats=[['daily','🍿 Daily Rewards'],['weekly','🎁 Weekly Rewards'],['monthly','🏖️ Monthly'],['special','💎 Special & Savings Goals']];
  var h='<h2>🛒 Reward Shop — متجر المكافآت</h2>'
    +'<div class="cmp-sub">Earn Gold with the 3 core missions, spend it here. <b style="color:#fff">XP is never spendable. Gold is.</b> '
    +'The shop opens only when all 3 core missions are cleared today. Leisure caps: '+CAPS.day+'G/day · '+CAPS.week+'G/week · '+CAPS.month+'G/month '
    +'(monthly &amp; special goals exempt). No negative balance, no borrowing. Basic rest, sleep and food are never gated — ever.</div>'
    +'<div class="cmp-wallet">'
    +'<div class="cmp-stat"><span class="n">'+e.gold+'G</span><span class="l">Balance</span></div>'
    +'<div class="cmp-stat"><span class="n">'+(done===3?'🔓 OPEN':'🔒 LOCKED '+done+'/3')+'</span><span class="l">Shop state today</span></div>'
    +'<div class="cmp-stat"><span class="n">'+spendIn(e,'day',date)+'/'+CAPS.day+'G</span><span class="l">Leisure spent today</span></div>'
    +'<div class="cmp-stat"><span class="n">'+spendIn(e,'week',date)+'/'+CAPS.week+'G</span><span class="l">Leisure spent this week</span></div>'
    +'<div class="cmp-stat"><span class="n">'+info.streak+'d streak</span><span class="l">Bonuses: 3d 25G · 7d 100G · 14d 150G · 21d 200G · 30d 300G</span></div>'
    +'</div>';
  if(e.tokens>0){
    h+='<div class="cmp-status">🛡️ You hold a <b>Shadow Protection Token</b>. '
      +(done===3?'Today is already complete — save it for a hard day.'
        :'Use it to protect today\u2019s streak if life gets in the way.')
      +' <button type="button" class="cmp-btn" id="cmpUseToken">Use token for today</button></div>';
  }
  cats.forEach(function(c){
    h+='<h3>'+c[1]+'</h3><div class="cmp-grid">';
    SHOP.filter(function(i){return i.cat===c[0];}).forEach(function(item){
      var v=canBuy(e,item,date,done);
      var used=item.per&&item.per!=='hold'?purchasesIn(e,item.id,item.per,date):0;
      h+='<div class="cmp-card cmp-shop-item'+(v.ok?'':' locked')+'">'
        +'<span class="cmp-tag">'+item.price+'G'+(item.per&&item.per!=='hold'?' · '+used+'/'+item.max+' this '+item.per:'')+'</span>'
        +'<b>'+item.icon+' '+item.name+'</b><span>'+item.desc+'</span>'
        +(v.ok?'<button type="button" class="cmp-btn cmp-buy" data-buy="'+item.id+'">Buy for '+item.price+'G</button>'
              :'<div class="cmp-why">'+esc(v.why)+'</div>')
        +'</div>';
    });
    h+='</div>';
  });
  var hist=e.tx.slice(-15).reverse();
  h+='<h3>🧾 Transaction History</h3><div class="cmp-sub">Immutable ledger — every Gold earned and spent, newest first.</div>';
  h+=hist.length?table(['Date','Change','Reason','Balance'],hist.map(function(t){
      return[t.date,(t.amount>0?'+':'')+t.amount+'G',esc(t.reason),t.balance+'G'];}))
    :'<div class="cmp-sub">No transactions yet. Clear a core mission to earn your first Gold.</div>';
  el.innerHTML=h;
  el.querySelectorAll('[data-buy]').forEach(function(btn){
    btn.onclick=function(){
      var item=SHOP.filter(function(i){return i.id===btn.dataset.buy;})[0];
      if(!confirm('Buy "'+item.name+'" for '+item.price+'G?'))return;
      var ev=econ(),r=applyBuy(ev,item,today(),coreDoneCount(coreState()));
      saveEcon(ev);
      if(!r.ok)alert(r.why);
      refreshAll();
    };
  });
  var ut=document.getElementById('cmpUseToken');
  if(ut)ut.onclick=function(){
    var ev=econ();
    if(ev.tokens<1)return;
    ev.tokens-=1;ev.protectedDays[today()]=true;
    tx(ev,0,'Shadow Protection Token used',today());
    checkStreakBonuses(ev,coreState(),today());
    saveEcon(ev);refreshAll();
  };
}

/* ---------- Weekly metric ---------- */
function weekKey(){return weekKeyOf(today());}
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

/* ---------- Distributed panels (native sections) ---------- */
var COURSES=[
 ['bassem','Bassem School Course','Bassem School','In progress now','Comprehensive base (older content). Finish it, then move to the track below.','Now'],
 ['skillshop','Google Ads Certification','Google Skillshop','Free certificate','Core paid-search credential; keep Search current, add Display/Video.','Week 1'],
 ['hubspot-dm','Digital Marketing','HubSpot Academy','Free certificate','Full-funnel foundation + a recognised badge for LinkedIn/CV.','Week 2'],
 ['n8n','n8n Academy (Levels 1–2)','n8n','Free certificate','AI Automation core. Build the 5 projects below while learning.','Weeks 2–4'],
 ['hubspot-sales','Inbound Sales','HubSpot Academy','Free certificate','Discovery calls, qualification, closing — agency client acquisition.','Week 4'],
 ['blueprint','Meta Blueprint','Meta','Free courses / paid exam optional','Deepen your strongest weapon: Meta lead generation.','Week 5'],
 ['hubspot-social','Social Media Marketing','HubSpot Academy','Free certificate','Content system for personal brand + client work.','Week 6'],
 ['zapier','Zapier Academy','Zapier','Free certificate','Automation breadth beyond n8n; client-friendly integrations.','Week 7'],
 ['canva','Canva Essentials','Canva Design School','Free certificate','Faster, cleaner creatives and carousels.','Week 8'],
 ['hubspot-content','Content Marketing','HubSpot Academy','Free certificate','Free-value content engine for YouTube/LinkedIn authority.','Week 9'],
 ['ms-ai','AI Fundamentals','Microsoft Learn','Free learning path','AI concepts + Azure AI basics; future-proofing.','Week 10'],
 ['yt-academy','YouTube Creator Academy','YouTube','Free courses','Channel growth, retention, monetisation rules — profit-from-YouTube plan.','Week 11']
];
function renderCoursesPanel(){
  var el=document.getElementById('cmpCourses');if(!el)return;
  var e=econ();
  el.innerHTML='<h2>🎓 Free Certificate Track — Agency Path</h2>'
    +'<div class="cmp-sub">All free, one at a time, in order. Every course must produce one visible asset (project, post, or offer). '
    +'<b style="color:#ffd76a">Completing a course claims +50G</b> in the Reward Shop economy — once per course.</div>'
    +table(['Course','Provider','Certificate','Why it matters','When',''],COURSES.map(function(c){
      var done=e.coursesDone[c[0]];
      return[c[1],c[2],c[3],c[4],c[5],
        done?'<span class="cmp-done">✅ Done '+done+' · +50G claimed</span>'
            :'<button type="button" class="cmp-btn" data-course="'+c[0]+'">Mark complete +50G</button>'];
    }))
    +'<h3>🤖 AI Automation Track — 5 n8n Projects</h3><div class="cmp-grid">'
    +card('Project 1','Lead Management','Instant Form lead → sheet/CRM → WhatsApp/email alert to sales. Your IRA experience, automated.')
    +card('Project 2','Auto Reporting','Daily/weekly campaign report pulled and formatted automatically for clients.')
    +card('Project 3','Content Pipeline','Idea → script draft → scheduled post, human-approved at the end.')
    +card('Project 4','Client Onboarding','Form → folder, brief doc, kickoff message, task list — zero manual copying.')
    +card('Project 5','Lead Qualification','Score and route leads by answers; hot leads first, junk filtered out.')
    +'</div>';
  el.querySelectorAll('[data-course]').forEach(function(btn){
    btn.onclick=function(){
      var ev=econ(),id=btn.dataset.course;
      if(ev.coursesDone[id])return;
      ev.coursesDone[id]=today();
      var c=COURSES.filter(function(x){return x[0]===id;})[0];
      awardGold(ev,50,'Course completed: '+c[1],'course:'+id,today());
      saveEcon(ev);refreshAll();
    };
  });
}
var BOOKS=[
 ['e-myth','The E-Myth Revisited','Michael E. Gerber','Build systems, not a job you own. Agency foundation.'],
 ['built-to-sell','Built to Sell','John Warrillow','Make the business valuable and sellable from day one.'],
 ['1-page','The 1-Page Marketing Plan','Allan Dib','One clear plan: target, message, media, follow-up.'],
 ['show-your-work','Show Your Work!','Austin Kleon','Personal brand through sharing process, free value daily.'],
 ['storybrand','Building a StoryBrand','Donald Miller','Client messaging that converts; use on every offer.'],
 ['this-is-marketing','This Is Marketing','Seth Godin','Marketing as service to a specific audience.'],
 ['atomic-habits','Atomic Habits','James Clear','The streak system: tiny gains, environment design.'],
 ['deep-work','Deep Work','Cal Newport','Focus in a phone-distracted world.'],
 ['essentialism','Essentialism','Greg McKeown','Less but better — kill the noise, keep the 3 missions.'],
 ['psych-money','The Psychology of Money','Morgan Housel','Money behaviour, patience, compounding.'],
 ['profit-first','Profit First','Mike Michalowicz','Profit as a habit, not a leftover. Agency finance.']
];
function renderBooksPanel(){
  var el=document.getElementById('cmpBooks');if(!el)return;
  var e=econ();
  el.innerHTML='<h2>📚 Agency Books — 20 Pages a Day</h2>'
    +'<div class="cmp-sub">Rule: <b style="color:#fff">20 pages/day + 1 action</b> written from what you read. Reading without action is entertainment. '
    +'<b style="color:#ffd76a">Finishing a book claims +30G</b> — once per book. Buying one from the shop costs 500G.</div>'
    +table(['Book','Author','Why',''],BOOKS.map(function(b){
      var done=e.booksDone[b[0]];
      return[b[1],b[2],b[3],
        done?'<span class="cmp-done">✅ Read '+done+' · +30G claimed</span>'
            :'<button type="button" class="cmp-btn" data-book="'+b[0]+'">Finished +30G</button>'];
    }));
  el.querySelectorAll('[data-book]').forEach(function(btn){
    btn.onclick=function(){
      var ev=econ(),id=btn.dataset.book;
      if(ev.booksDone[id])return;
      ev.booksDone[id]=today();
      var b=BOOKS.filter(function(x){return x[0]===id;})[0];
      awardGold(ev,30,'Book finished: '+b[1],'book:'+id,today());
      saveEcon(ev);refreshAll();
    };
  });
}
function skillsHTML(){
  return '<h2>⚙️ Skills Rebuild — واحدة واحدة</h2><div class="cmp-grid">'
    +card('Reading','20 pages + 1 action','Same time daily, phone in another room. Log the action, not just the pages. Books live in the Library.')
    +card('English → B2','50 min/day','15 listening · 15 speaking (record yourself) · 10 vocabulary (5 new words + review) · 10 writing. Interview-ready English is a revenue skill.')
    +card('Typing','10 min/day','TypingClub → Monkeytype → Keybr. Milestones: 40 → 50 → 60 WPM. You started this before — restart where you stopped.')
    +card('AI Automation','1 project / 2 weeks','n8n Academy + the 5 projects in Courses. Passion + market demand + agency engine.')
    +'</div><div class="cmp-actions">'+goBtn('vocab','🗣️ Vocabulary')+goBtn('courses','🎓 Courses')+goBtn('library','📚 Library')+'</div>';
}
function roadmapHTML(){
  return '<h2>🗺️ The 5 Stages — Egypt to Multinational</h2><div class="cmp-grid">'
    +card('Days 1–30','1 · Cash Flow','Job or first client. Daily Revenue Mission. Finish Bassem School course. Restart streak: 3 days → 7 → 30.')
    +card('Days 31–60','2 · Expansion','Second income stream live. Freelance pipeline weekly. First AI automation project shipped.')
    +card('Days 61–90','3 · Authority','Consistent free content (YouTube + LinkedIn), audience growing, inbound leads starting.')
    +card('Months 4–6','4 · Infrastructure','Agency systems: offers, onboarding, reporting, automation. First contractor when workload justifies it.')
    +card('Months 7–12+','5 · International','GCC/international clients, dollar retainers, agency brand beyond Egypt. Multinational begins.')
    +'</div><h3>💵 Income Streams Ladder</h3><div class="cmp-sub">1) Salary → 2) Freelance projects → 3) Monthly retainers → 4) AI automation services → '
    +'5) YouTube revenue (brand channel) → 6) Faceless channels → 7) Agency profit. Climb one rung at a time; never skip cash flow.</div>';
}
function raidsHTML(){
  return '<h2>🏆 The Real Raids</h2>'
    +'<div class="cmp-status">🏆 <b>MAIN RAID:</b> Build an advertising agency in Egypt that becomes <b>multinational</b> — dollar income, multiple income streams, '
    +'a strong personal brand giving real free value on YouTube &amp; LinkedIn (profit from YouTube revenue only), powered by AI automation. The old EGP 30–50k target was too small and it is gone.</div>'
    +'<div class="cmp-grid">'
    +card('Raid 1','Main Job','Land the performance-marketing role (EGP 20k+ step, not the destination). Stability funds the raids below.')
    +card('Raid 2','Freelance Clients','Egypt/GCC clients, retainers, dollar-priced offers. First client → first dollar → recurring revenue.')
    +card('Raid 3','Personal Brand','Free educational YouTube + LinkedIn. Real benefit, no payment expected from the audience. Revenue from YouTube itself.')
    +card('Raid 4','AI Automation','Your passion and the future. n8n systems for leads, reporting, content, onboarding, qualification — sellable skill + agency engine.')
    +card('Raid 5','Faceless Channels','AI-produced YouTube channels as future income streams (plan in Projects).')
    +'</div>';
}
function channelsHTML(){
  return '<h2>📺 Faceless YouTube Channels — Future Income</h2>'
    +'<div class="cmp-sub">AI-produced, easy formats, built after cash flow is stable — not before. Quality bar stays high: script, voice, visuals, sound.</div>'
    +'<div class="cmp-grid">'
    +card('Channel A','Business & Marketing Intelligence','Case studies, ad breakdowns, growth lessons. Feeds your authority too.')
    +card('Channel B','AI Tools & Automation','Tool demos, workflow builds, "automate this" tutorials.')
    +card('Channel C','Psychology & Human Behavior','Short, story-driven explainers with strong hooks.')
    +'</div><h3>Production pipeline</h3><div class="cmp-sub">Idea bank → script (AI draft + your edit) → voice → visuals/motion → edit → thumbnail + title test → publish → review retention after 48h → double down on winners.</div>'
    +'<h3>Monetisation thresholds</h3><div class="cmp-sub">YouTube Partner Program: 1,000 subscribers + 4,000 valid public watch hours (12 months), or 10M Shorts views (90 days). '
    +'⚠️ Anti-repetitive-AI warning: mass-produced, repetitive AI content risks rejection/removal under YouTube\u2019s reused/repetitious content policy. Every video needs original value: your analysis, structure, and commentary — AI assists, it does not replace the creator.</div>';
}

/* ---------- Vocabulary review panel (below today's new words) ---------- */
function renderVocabReview(){
  var el=document.getElementById('cmpVocabReview');if(!el)return;
  var e=syncVocabSeen(econ());saveEcon(e);
  var date=today(),due=vocabDue(e,date);
  var pool={};vocabPool().forEach(function(v){pool[vKey(v.w)]=v;});
  var todays=(typeof todaysVocab==='function')?todaysVocab():[];
  var discovered=todays.length>0&&todays.every(function(w){
    var st=vocabStatusOf(e,w.w);return st==='Learning'||st==='Mastered';});
  var reviewsToday=e.vocabReviewsByDay[date]||0;
  var h='<h2>🔁 Review Collection — كلمات ظهرت قبل كده</h2>'
    +'<div class="cmp-sub">Words you have already seen <b style="color:#fff">never return as new</b> — they live here for spaced review '
    +'(1 → 3 → 7 → 14 → 30 → 60 days). Statuses: New · Learning · Reviewing · Mastered. '
    +'Discover all 5 new words: <b style="color:#ffd76a">+10G</b>. Clear today\u2019s due reviews: <b style="color:#ffd76a">+10G</b>.</div>'
    +'<div class="cmp-actions">'
    +'<button type="button" class="cmp-btn" id="cmpClaimDiscover" '+(discovered&&!e.claims['vocab-discover:'+date]?'':'disabled')+'>'
    +(e.claims['vocab-discover:'+date]?'✅ Discover bonus claimed':discovered?'Claim +10G — 5 new words discovered':'Discover bonus: mark today\u2019s 5 words Learning/Mastered')+'</button>'
    +'<button type="button" class="cmp-btn" id="cmpClaimReview" '+(due.length===0&&reviewsToday>0&&!e.claims['vocab-review:'+date]?'':'disabled')+'>'
    +(e.claims['vocab-review:'+date]?'✅ Review bonus claimed':'Claim +10G — due reviews cleared ('+reviewsToday+' done, '+due.length+' due)')+'</button>'
    +'</div>';
  h+='<h3>⏰ Due for review today ('+due.length+')</h3>';
  if(!due.length)h+='<div class="cmp-sub">Nothing due. The System is satisfied — for now.</div>';
  h+=due.map(function(k){
    var v=pool[k],r=e.vocab[k];if(!v)return'';
    return '<div class="cmp-review-row"><div><b>'+esc(v.w)+'</b> '
      +'<span dir="rtl" lang="ar" class="cmp-ar-txt" style="display:inline">'+esc(v.ar||'')+'</span>'
      +'<div class="cmp-sub">'+esc(v.def)+'<br><i>“'+esc(v.ex)+'”</i></div>'
      +'<div class="cmp-why">Status: '+vocabStatusOf(e,v.w)+' · seen '+r.firstSeen+' · reviews '+r.reviews+' · next interval '+SRS_INTERVALS[Math.min(r.stage+1,SRS_INTERVALS.length-1)]+'d</div></div>'
      +'<button type="button" class="cmp-btn" data-review="'+esc(v.w)+'">Reviewed ✓</button></div>';
  }).join('');
  var all=Object.keys(e.vocab).sort(function(a,b){
    return e.vocab[a].nextDue<e.vocab[b].nextDue?-1:1;});
  h+='<h3>📚 All seen words ('+all.length+' / '+vocabPool().length+' in pool)</h3>'
    +'<div class="cmp-sub">Your full review collection, soonest due first. Unseen words stay hidden until their day comes.</div>';
  h+=all.length?table(['Word','المعنى','Status','Next review'],all.map(function(k){
      var v=pool[k],r=e.vocab[k];
      return[esc(r.word),esc(v?v.ar:''),vocabStatusOf(e,r.word),r.nextDue];
    }),'cmp-vocab')
    :'<div class="cmp-sub">No seen words yet — today\u2019s 5 are your first.</div>';
  el.innerHTML=h;
  el.querySelectorAll('[data-review]').forEach(function(btn){
    btn.onclick=function(){
      var ev=syncVocabSeen(econ());
      reviewWord(ev,btn.dataset.review,today());
      saveEcon(ev);refreshAll();
      if(typeof drawVocab==='function')drawVocab();
    };
  });
  var cd=document.getElementById('cmpClaimDiscover');
  if(cd)cd.onclick=function(){var ev=econ();
    if(awardGold(ev,10,'Vocabulary: 5 new words discovered','vocab-discover:'+today(),today()))saveEcon(ev);
    refreshAll();};
  var cr=document.getElementById('cmpClaimReview');
  if(cr)cr.onclick=function(){var ev=econ();
    if(awardGold(ev,10,'Vocabulary: due reviews cleared','vocab-review:'+today(),today()))saveEcon(ev);
    refreshAll();};
}

/* ---------- Compass page: vision hub linking native sections ---------- */
function compassHTML(){
  return '<div class="cmp-panel"><h2>🧭 THE COMPASS — البوصلة</h2>'
    +'<div class="cmp-sub">This page answers one question every day: <b style="color:#fff">am I on track, or am I drifting?</b> '
    +'Everything lives in its native section now — the Compass just points.</div>'
    +'<div class="cmp-status" style="margin-top:12px">🏆 <b>MAIN RAID:</b> Build an advertising agency in Egypt that becomes <b>multinational</b> — dollar income, multiple income streams, '
    +'a strong personal brand giving real free value on YouTube &amp; LinkedIn (profit from YouTube revenue only), powered by AI automation.</div>'
    +'<div id="cmpWeek"></div>'
    +'<h3>🗺️ Where everything lives</h3><div class="cmp-grid">'
    +card('Daily','3 Core Missions + Gold Wallet','Dashboard — clear Revenue / Skill / Asset, earn Gold, open the shop.')
    +card('Rewards','Reward Shop','Command portal — anime, series, gaming and bigger goals, bought with Gold only after 3/3.')
    +card('Learning','Free Certificate Track','Courses — Bassem School first, then Skillshop, HubSpot, n8n and more. +50G per course.')
    +card('Reading','Agency Books','Library — 20 pages + 1 action daily. +30G per finished book.')
    +card('English','Vocabulary 5/day + Review','Knowledge — 5 new words daily from the merged pool; seen words review below, never repeat as new.')
    +card('Skills','Reading · English · Typing · AI','Skills — the rebuild plan, one skill at a time.')
    +card('Path','5 Stages + Income Ladder','Roadmap — cash flow first, multinational last.')
    +card('Goals','The Real Raids','Boss Raids — job, freelance, brand, automation, faceless channels.')
    +'</div><div class="cmp-actions">'
    +goBtn('dash','⚡ Dashboard')+goBtn('shop','🛒 Reward Shop')+goBtn('courses','🎓 Courses')
    +goBtn('vocab','🗣️ Vocabulary')+goBtn('library','📚 Library')+goBtn('roadmap','🗺️ Roadmap')
    +'</div></div>';
}

/* ---------- Init: distribute panels into native sections ---------- */
function panel(id,parentId,beforeFirst){
  var parent=document.getElementById(parentId);if(!parent||document.getElementById(id))return null;
  var el=document.createElement('div');el.className='cmp-panel';el.id=id;
  if(beforeFirst&&parent.firstChild)parent.insertBefore(el,parent.firstChild);
  else parent.appendChild(el);
  return el;
}
function init(){
  var hero=document.querySelector('.hero-gate');
  if(hero&&!document.getElementById('cmpQuote')){
    var q=document.createElement('div');q.className='cmp-quote';q.id='cmpQuote';
    hero.parentNode.insertBefore(q,hero.nextSibling);
  }
  panel('cmpCore','dash',true);
  var dash=document.getElementById('dash');
  if(dash&&!document.getElementById('cmpWallet')){
    var w=document.createElement('div');w.className='cmp-panel';w.id='cmpWallet';
    var core=document.getElementById('cmpCore');
    if(core&&core.nextSibling)dash.insertBefore(w,core.nextSibling);else dash.appendChild(w);
  }
  panel('cmpMissionRewards','daily',true);
  panel('cmpCourses','courses',true);
  panel('cmpBooks','library',true);
  var skills=panel('cmpSkills','skills',true);if(skills)skills.innerHTML=skillsHTML();
  var road=panel('cmpRoadmap','roadmap',true);if(road)road.innerHTML=roadmapHTML();
  var boss=panel('cmpRaids','boss',true);if(boss)boss.innerHTML=raidsHTML();
  var proj=panel('cmpChannels','projects',false);if(proj)proj.innerHTML=channelsHTML();
  /* Vocab review directly below today's new words panel */
  var vocabPage=document.getElementById('vocab');
  if(vocabPage&&!document.getElementById('cmpVocabReview')){
    var rv=document.createElement('div');rv.className='cmp-panel';rv.id='cmpVocabReview';
    var first=vocabPage.querySelector('.panel');
    if(first&&first.nextSibling)vocabPage.insertBefore(rv,first.nextSibling);
    else vocabPage.appendChild(rv);
  }
  if(!document.getElementById('compass')){
    var page=document.createElement('div');page.className='page';page.id='compass';
    page.innerHTML=compassHTML();
    var anchor=document.getElementById('lifestatus');
    if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(page,anchor);
    else document.body.appendChild(page);
  }
  if(typeof PORTALS!=='undefined'){
    if(PORTALS.dash&&!PORTALS.dash.tabs.some(function(t){return t.id==='shop';}))
      PORTALS.dash.tabs.push({id:'shop',label:'🛒 Reward Shop'});
    if(PORTALS.knowledge)PORTALS.knowledge.tabs.forEach(function(t){
      if(t.id==='vocab')t.label='Vocabulary (5/day + Review)';});
    if(!PORTALS.compass){
      PORTALS.compass={id:'compass',name:'Compass',icon:'🧭',bg:'assets/bg/bg-dashboard.jpg',
        tabs:[{id:'compass',label:'🧭 Compass'},{id:'dash',label:'Dashboard'},
              {id:'shop',label:'🛒 Reward Shop'},{id:'courses',label:'🎓 Courses'},
              {id:'vocab',label:'🗣️ Vocabulary'}]};
      var dock=document.querySelector('.portal-dock');
      if(dock){
        var btn=document.createElement('button');
        btn.type='button';btn.className='portal-btn';btn.dataset.portal='compass';
        btn.innerHTML='<span class="p-icon">🧭</span><span class="p-name">COMPASS</span><span class="p-desc">Vision, Gold &amp; Rewards</span>';
        btn.onclick=function(){switchPortal('compass','compass');};
        dock.insertBefore(btn,dock.firstChild);
      }
    }
  }
  /* Keep distributed panels fresh on every navigation */
  if(typeof switchTab==='function'&&!window.__cmpWrapped){
    window.__cmpWrapped=true;
    var orig=switchTab;
    window.switchTab=function(id,rec){orig(id,rec);refreshAll();renderWeek();};
    window.goTab=window.switchTab;
  }
  if(typeof drawVocab==='function'&&!window.__cmpVocabWrapped){
    window.__cmpVocabWrapped=true;
    var origVocab=drawVocab;
    window.drawVocab=function(){origVocab();renderVocabReview();};
  }
  refreshAll();renderWeek();
  if(location.hash==='#compass'&&typeof switchTab==='function')switchTab('compass',false);
  if(location.hash==='#shop'&&typeof switchTab==='function')switchTab('shop',false);
}
var api={quotes:QUOTES,core:CORE,shop:SHOP,caps:CAPS,srs:SRS_INTERVALS,
  renderCore:renderCore,renderQuote:renderQuote,renderShop:renderShop,
  renderWallet:renderWallet,renderVocabReview:renderVocabReview,
  economy:{canBuy:canBuy,applyBuy:applyBuy,awardGold:awardGold,reverseGold:reverseGold,
    spendIn:spendIn,purchasesIn:purchasesIn,streakInfo:streakInfo,
    checkStreakBonuses:checkStreakBonuses,reviewWord:reviewWord,vocabDue:vocabDue,
    vocabStatusOf:vocabStatusOf,defaultState:econDefault,weekKeyOf:weekKeyOf,addDays:addDays}};
if(typeof window!=='undefined')window.Compass=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof document!=='undefined'){
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
}
})();
