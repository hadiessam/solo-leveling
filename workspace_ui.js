(function(){
  'use strict';
  const os=AgencyOS;
  const pages={overview:'Command center',agency:'Agency raid',academy:'Learning center',english:'English studio',reading:'Bookshelf',accounts:'Finance'};
  const kinds={academy:'courses',english:'words',reading:'books'};
  const labels={courses:'course',words:'word',books:'book'};
  const collectionCategories={
    courses:['Advertising','Marketing','Sales','Business & entrepreneurship','Analytics & AI','AI','Automation'],
    books:['Digital marketing','Advertising','Agency management','Entrepreneurship','Sales and communication','Productivity','Leadership','Personal development','English learning'],
    words:['Advertising','Marketing','Business','Client communication','Sales','Finance','AI','Automation','Remote work','Communication']
  };
  const filters={};
  let dialogSubmit, lastTrigger;
  const h=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const el=id=>document.getElementById(id);
  const currency=cents=>new Intl.NumberFormat('en-EG',{style:'currency',currency:'EGP',maximumFractionDigits:2}).format(cents/100);
  const button=(label,action,id='',style='')=>`<button type="button" class="ws-btn ${style}" data-act="${action}" data-id="${h(id)}">${h(label)}</button>`;
  const jump=(label,id)=>button(label,'go',id);
  const progress=(value,max,label)=>`<progress aria-label="${h(label)}" value="${Number(value)||0}" max="${Number(max)||1}"></progress>`;
  const card=(title,content)=>`<section class="ws-card"><h2>${h(title)}</h2>${content}</section>`;
  const stat=(label,value,detail='')=>`<div class="ws-stat"><span>${h(label)}</span><strong>${h(value)}</strong><small>${h(detail)}</small></div>`;
  const field=(name,label,value='',type='text',attributes='')=>`<label>${h(label)}<input name="${name}" type="${type}" value="${h(value)}" ${attributes}></label>`;
  const area=(name,label,value='',required=false)=>`<label class="ws-wide">${h(label)}<textarea name="${name}" rows="3" ${required?'required':''}>${h(value)}</textarea></label>`;
  const choices=(name,label,options,value)=>`<label>${h(label)}<select name="${name}">${options.map(o=>`<option ${o===value?'selected':''}>${h(o)}</option>`).join('')}</select></label>`;
  const group=items=>`<div class="ws-actions">${items.join('')}</div>`;
  const due=w=>!w.due||w.due<=os.today();
  function navigation(id){
    const ws=Object.hasOwn(pages,id);
    document.body.classList.toggle('in-workspace',ws);
    el('workspace-nav').innerHTML=`<div class="ws-brand"><i aria-hidden="true">S</i><div>SOLO LEVELING<small>Life OS</small></div></div><nav aria-label="Main navigation">${Object.entries(pages).map(([key,label])=>`<button data-act="go" data-id="${key}" ${key===id?'aria-current="page"':''}>${h(label)}</button>`).join('')}<button data-act="go" data-id="daily" ${ws?'':'aria-current="page"'}>Missions & player HQ</button></nav><div class="ws-nav-foot">Cairo · Egypt<br><b>Level ${Number(S.level)||1}</b></div>`;
  }
  function hero(eyebrow,title,description,actions=''){
    return `<header class="ws-head"><small>${h(eyebrow)}</small><h1>${h(title)}</h1><p>${h(description)}</p>${actions}</header>`;
  }
  function dashboard(){
    const missions=TaskEngine.getDailyMissions(), pending=missions.filter(m=>!S.daily?.[m.id]);
    const date=os.today(), all=os.ledger(), month=os.totals(all.filter(r=>r.date.startsWith(date.slice(0,7))&&r.date<=date));
    const done=Object.values(os.data().raid).filter(r=>r.done).length;
    const chart=Array.from({length:7},(_,i)=>{
      const d=os.addDays(date,i-6),n=Number(S.dailyHistory?.[d]?.missionsCompleted)||0;
      return `<div><b>${n}</b><i style="height:${Math.min(68,3+n*9)}px"></i><small>${h(d.slice(5))}</small></div>`;
    }).join('');
    return hero('Player workspace  /  '+date,'Command center','Your priorities, agency launch and collected income in one place.')+
      `<section class="ws-raid-banner"><div><small>FINAL BOSS RAID</small><h2>Build and launch my advertising agency</h2><p>${done} of 15 milestones cleared · Egypt first, remote reach</p>${jump(done?'Continue raid':'Enter raid','agency')}</div></section>`+
      `<div class="ws-metrics">${stat('Today’s missions',`${missions.length-pending.length} / ${missions.length}`,'Cairo day')}${stat('Progression',`${Number(S.xp).toLocaleString()} XP`,'Level '+S.level)}${stat('Received this month',currency(month.received),'Target 30K–50K EGP')}</div>`+
      `<div class="ws-grid">${card('Daily priorities',pending.slice(0,4).map(m=>`<div class="ws-row"><div><strong>${h(m.name)}</strong><small>${h(m.category||'Mission')}</small></div><span>+${h(m.xp)} XP</span></div>`).join('')||'<p>All scheduled missions cleared.</p>')}${card('Mission activity',`<div class="ws-chart" aria-label="Completed missions over seven days">${chart}</div>${jump('Open daily missions','daily')}`)}
      ${card('Next agency milestone',`<h3>${h(AgencyCatalog.milestones[done]?.[0]||'Agency launched')}</h3><p>${h(AgencyCatalog.milestones[done]?.[2]||'Review your launch evidence and recurring revenue.')}</p>${jump('View roadmap','agency')}`)}
      ${card('Continue learning',`<p>${os.list('words').filter(due).length} professional English cards ready for review.</p>${group([jump('Practice English','english'),jump('Browse courses','academy')])}`)}</div>`+
      card('Recent achievements',Object.entries(os.data().rewards).slice(-4).reverse().map(([,title])=>'<div class="ws-row">'+h(title)+'</div>').join('')||'<p>Clear an agency milestone or complete a learning item to earn your first workspace achievement.</p>')+card('Player tools',group([jump('Weekly missions','weekly'),jump('Goals & planner','planner'),jump('Career projects','projects'),jump('Achievements & shadows','shadow'),jump('Player dashboard','dash'),button('Export backup','backup'),button('Restore backup','restore')]));
  }
  function raid(){
    const records=os.data().raid, done=Object.values(records).filter(r=>r.done).length;
    return hero('Career  /  Final boss','Build and launch my advertising agency','Operate online from Egypt. Validate your primary market here before expanding to Saudi Arabia, the GCC or international clients.')+
      `<div class="ws-metrics">${stat('Milestones',done+' / 15')}${stat('Boss health',(15-done)*100+' HP','100 HP per verified milestone')}${stat('Skills earned',new Set(Object.keys(records).filter(k=>records[k].done).map(k=>AgencyCatalog.milestones[k][1])).size,'100 XP per milestone')}</div>`+
      progress(done,15,'Agency launch progress')+`<div class="ws-stack">${AgencyCatalog.milestones.map(([title,skill,a,b],i)=>{
        const r=records[i]||{},open=i===0||records[i-1]?.done;
        return `<details class="ws-card" ${open&&!r.done?'open':''}><summary><small>${String(i+1).padStart(2,'0')} / ${h(skill)}</small><strong>${h(title)}</strong><span>${r.done?'Cleared':open?'Available':'Locked'}</span></summary><ol><li>${h(a)}</li><li>${h(b)}</li></ol>${r.evidence?`<p>Evidence · ${h(r.evidence)}</p>`:''}${r.done?`<small>Achieved ${h(r.date)}</small>`:open?button('Log deliverables','milestone',i):'<small>Requires the preceding milestone.</small>'}</details>`;
      }).join('')}</div>${card('Business records',group([jump('Record a real client payment','accounts'),jump('Open career missions','daily')]))}`;
  }
  function catalog(page){
    const kind=kinds[page], f=filters[page]||{}, all=os.list(kind);
    const rows=all.filter(r=>(!f.category||r.category===f.category)&&(!f.search||[r.title,r.provider,r.author,r.arabic].join(' ').toLowerCase().includes(f.search.toLowerCase()))&&(!f.status||f.status==='All'||(kind==='words'?(f.status==='Due'?due(r):f.status==='Difficult'?r.difficult:getVocabStatus(r.title)==='mastered'):status(r,kind)===f.status)));
    const reviewable=rows.find(due);
    const wordStats=kind==='words'?`<div class="ws-metrics">${stat('Due today',all.filter(due).length)}${stat('Mastered',all.filter(r=>getVocabStatus(r.title)==='mastered').length)}${stat('Correct answers',all.reduce((n,r)=>n+(r.correct||0),0)+' / '+all.reduce((n,r)=>n+(r.attempts||0),0))}</div>`:'';
    const tools=[button('Add '+labels[kind],'edit','new','primary')];
    if(kind==='words' && reviewable) tools.unshift(button('Start due review','practice',reviewable.id,'primary'));
    tools.push(jump(kind==='courses'?'Original certification tree':kind==='books'?'Reading history & original library':'Daily 15-word practice',{courses:'courses',books:'library',words:'vocab'}[kind]));
    return hero('Learning',pages[page],{courses:'Official free training and your personal learning record.',books:'Track reading goals, takeaways and completed books.',words:'Practice professional English from B1 to B2 using flashcards and scheduled reviews.'}[kind],group(tools))+wordStats+
      `<form class="ws-filters" data-filter="${page}">${field('search','Search',f.search,'search')}${choices('category','Category',['All categories',...new Set(all.map(r=>r.category))],f.category||'All categories')}${choices('status','Show',['All',...(kind==='words'?['Due','Difficult','Mastered']:kind==='books'?['To read','Reading','Completed']:['Available','Enrolled','Completed'])],f.status)}<button>Apply</button></form>`+
      `<div class="ws-grid">${rows.map(r=>card(r.title,`<small>${h(r.category)} · ${h(r.difficulty||r.author||'')}</small><p>${h(r.description||(kind==='words'?r.part+' · '+r.difficulty:''))}</p>`+
        (kind==='words'?`<p>${h(r.due?'Next review '+r.due:'Ready for first review')}</p>${button('Flashcard','practice',r.id)}`:
        `<p>${h(r.provider||r.author)} · ${h(r.access)}${r.duration?' · '+h(r.duration):''}</p>${r.certificate?`<p>${h(r.certificate)}</p>`:''}${progress(r.progress||0,100,'Completion')}<small>${h(status(r,kind))} · ${r.progress||0}% ${h(r.completed||'')}</small>${r.url&&/^https?:\/\//i.test(r.url)?`<a href="${h(r.url)}" target="_blank" rel="noopener noreferrer">Open ${kind==='courses'?'provider':'publisher'} ↗</a>`:''}`)+button('Edit '+labels[kind],'edit',r.id))).join('')||'<p>No matches. Change your filters or add an entry.</p>'}</div>`;
  }
  function status(r,kind){return r.progress===100?'Completed':r.progress||r.enrolled?(kind==='books'?'Reading':'Enrolled'):(kind==='books'?'To read':'Available');}
  function finance(){
    const date=os.today(), f=filters.accounts||{period:date.slice(0,7)}, all=os.ledger(), categories=[...new Set([...Object.keys(EXPENSE_CATEGORIES),...os.data().categories,...all.map(r=>r.category)])];
    const rows=all.filter(r=>(!f.period||r.date.startsWith(f.period))&&(!f.from||r.date>=f.from)&&(!f.to||r.date<=f.to)&&(!f.category||r.category===f.category)).sort((a,b)=>b.date.localeCompare(a.date));
    const t=os.totals(rows), runway=FinanceSystem.getRunwaySummary(), budget=os.data().budgets[f.period], cash=os.balance();
    const plan=os.data(), moneyStats=Object.entries({Received:t.received,Expenses:t.expense,Invoiced:t.invoiced,Expected:t.expected});
    return hero('Finance  /  EGP','Cash & runway','Track collections, commitments and spending in Egyptian pounds.',group([button('Record transaction','tx','new','primary'),button('Set opening balance','plan','opening')]))+
      `<div class="ws-metrics">${stat(plan.opening?'Current balance':'Recorded net cash flow',currency(cash),plan.opening?'Since opening '+plan.opening.date:'Opening balance not supplied')}${stat('Emergency savings',currency(runway.liquidSavings*100),'Target '+currency((S.emergencyFund?.target||0)*100))}${stat('Savings runway',runway.runwayMonths===null?'Uncalculated':runway.runwayMonths+' months','Estimated monthly burn '+currency(runway.estimatedMonthlyBurn*100))}</div>`+
      `<form class="ws-filters" data-filter="accounts">${field('period','Report period',f.period,'text','placeholder="YYYY-MM, YYYY or blank" pattern="([0-9]{4})(-(0[1-9]|1[0-2]))?"')}${field('from','From',f.from,'date')}${field('to','Through',f.to,'date')}${choices('category','Category',['All categories',...categories],f.category||'All categories')}<button>Apply report</button></form>`+
      `<div class="ws-grid">${card('Period totals',moneyStats.map(([k,v])=>`<div class="ws-line"><span>${k}</span><b>${currency(v)}</b></div>${progress(Math.max(0,v),Math.max(1,...moneyStats.map(x=>x[1])),k)}`).join(''))}${card('Budget & goals',`<p>${budget===undefined?'Select a month and set a spending budget.':'Monthly budget '+currency(budget)+' · '+currency(budget-os.totals(all.filter(r=>r.date.startsWith(f.period))).expense)+' remaining'}</p>`+group([button('Monthly budget','plan','budget'),button('Emergency fund','plan','emergency'),button('Add savings goal','plan','goal')])+Object.values(plan.goals).map(g=>`<div class="ws-row"><span>${h(g.title)}<small>${currency(g.current)} / ${currency(g.target)}</small></span>${button('Edit goal','goal',g.id)}</div>`).join(''))}</div>`+
      card('Transaction history',rows.length?`<div class="ws-table"><table><thead><tr><th>Date</th><th>Type / category</th><th>Reference</th><th>Amount</th><th>Action</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${h(r.date||'Undated')}</td><td>${h(r.type)}<small>${h(r.category)}</small></td><td>${h(r.note||'—')}</td><td>${currency(r.amount)}</td><td>${r.aggregate?'Historical total':button('Edit','tx',r.id)}</td></tr>`).join('')}</tbody></table></div>`:'<p>No transactions match this report. Record an actual transaction or change the period.</p>');
  }
  function render(page){
    const host=el(page);
    host.innerHTML=page==='overview'?dashboard():page==='agency'?raid():page==='accounts'?finance():catalog(page);
  }
  function notice(message){
    const box=el('workspace-notice'); box.textContent=message;
    clearTimeout(notice.timer); notice.timer=setTimeout(()=>box.textContent='',4500);
  }
  function dialog(title,contents,submit,submitLabel='Save',extra=''){
    const box=el('workspace-dialog');
    if(!box.open) lastTrigger=document.activeElement;
    dialogSubmit=submit;
    box.innerHTML=`<form id="ws-editor"><header><h2 id="workspace-dialog-title">${h(title)}</h2>${button('Close','close')}</header><div class="ws-fields">${contents}</div><p role="alert" id="ws-error"></p><footer>${extra}${submit?`<button class="primary">${h(submitLabel)}</button>`:''}</footer></form>`;
    if(!box.open)box.showModal();
  }
  function editor(page,id){
    const kind=kinds[page], r=os.list(kind).find(x=>x.id===id)||{}, creating=id==='new', custom=creating||r.custom;
    const key=creating?os.uid():id;
    let body=custom?field('title','Title',r.title,'text','required maxlength="140"')+field('category','Category',r.category,'text','required list="ws-taxonomy"')+`<datalist id="ws-taxonomy">${collectionCategories[kind].map(c=>`<option value="${h(c)}"></option>`).join('')}</datalist>`:'';
    if(kind==='words'){
      if(custom) body+=field('part','Part of speech',r.part,'text','required')+choices('difficulty','Level',['B1','B2'],r.difficulty)+field('arabic','Arabic translation',r.arabic,'text','required dir="auto"')+area('definition','English definition',r.definition,true)+area('example','Example sentence',r.example,true);
    } else {
      if(custom){
        body+=field(kind==='courses'?'provider':'author',kind==='courses'?'Provider':'Author',r.provider||r.author,'text','required')+field('url','Official or licensed URL',r.url,'url')+choices('access','Access',['Free','Paid','Free online','Unknown'],r.access)+area('description','Description',r.description,true);
        if(kind==='courses') body+=field('duration','Estimated duration',r.duration)+choices('difficulty','Difficulty',['Beginner','Intermediate','Advanced'],r.difficulty)+choices('certificate','Certificate',['Unknown','Free after assessment','Paid exam','No certificate'],r.certificate);
      }
      body+=choices('enrollment',kind==='books'?'Reading status':'Enrollment',['Not started',kind==='books'?'Reading':'Enrolled'],r.enrolled||r.progress?(kind==='books'?'Reading':'Enrolled'):'Not started')+field('progress','Progress (%)',r.progress||0,'number','min="0" max="100" step="1" required');
      body+=field('completed','Completion date (at 100%)',r.completed||'','date','max="'+os.today()+'"');
      if(kind==='books') body+=field('goal','Reading goal',r.goal)+area('takeaways','Key takeaways',r.takeaways);
    }
    body+=area('notes','Personal notes',r.notes);
    dialog((creating?'Add '+labels[kind]:r.title),body,v=>{os.put(kind,key,{...v,enrolled:v.enrollment!=='Not started' && !!v.enrollment});},'Save',r.custom?button('Delete entry','delete-entry',id,'danger'):'');
  }
  function practice(id,side='front'){
    const word=os.list('words').find(r=>r.id===id);
    if(!word)return;
    const other=os.list('words').filter(r=>r.id!==id && r.definition!==word.definition);
    let body=`<div class="ws-wide"><small>${h(word.difficulty)} · ${h(word.part)} · ${h(word.category)}</small><h3>${h(word.title)}</h3>${button('Pronounce','speak',id)}`;
    if(side==='back')body+=`<p>${h(word.definition)}</p><p lang="ar" dir="auto">${h(word.arabic)}</p><p>${h(word.example)}</p>`;
    body+=side==='front'?button('Reveal card','reveal',id):'';
    if(due(word)&&other.length && side!=='quiz')body+=button('Test recall','quiz',id);
    if(side==='quiz'){
      const options=[word,...other.sort(()=>0.5-Math.random()).slice(0,2)].sort(()=>0.5-Math.random());
      body+='<p>Which definition matches this term?</p>'+options.map(r=>`<button type="button" data-act="answer" data-id="${h(id)}" data-choice="${h(r.id)}">${h(r.definition)}</button>`).join('');
    }
    dialog('Vocabulary review',body+'</div>',null);
  }
  function txEditor(id){
    const row=os.ledger().find(r=>r.id===id), key=row?id:os.uid(), previous=JSON.stringify(row);
    const categories=[...new Set([...Object.keys(EXPENSE_CATEGORIES),...os.data().categories,...os.ledger().map(r=>r.category)])];
    dialog(row?'Edit transaction':'Record transaction',choices('type','Type',['expense','expected','invoiced','received'],row?.type)+field('date','Effective date',row?.date||os.today(),'date','required')+field('amount','Amount in EGP',row?row.amount/100:'','number','required step="0.01"')+field('category','Category (choose or enter a new one)',row?.category,'text','required list="ws-categories" maxlength="100"')+`<datalist id="ws-categories">${categories.map(c=>`<option value="${h(c)}"></option>`).join('')}</datalist>`+area('note','Client or transaction reference',row?.note)+'<p class="ws-wide">Use a negative expense for a refund. When an invoice is paid, edit its type and effective date to record the receipt once.</p>',v=>os.transaction(key,v,previous),'Save transaction',row?button('Delete transaction','delete-tx',id,'danger'):'');
    el('workspace-dialog').dataset.previous=previous||'';
  }
  function planEditor(kind,id){
    const data=os.data(),g=data.goals[id]||{},month=filters.accounts?.period||os.today().slice(0,7);
    const titles={budget:'Monthly spending budget',opening:'Opening balance at start of day',emergency:'Emergency savings',goal:'Savings goal'};
    const initial={budget:data.budgets[month]===undefined?'':data.budgets[month]/100,opening:data.opening?.amount==null?'':data.opening.amount/100,emergency:S.emergencyFund?.current,goal:g.current===undefined?'':g.current/100};
    let body=kind==='budget'?field('month','Budget month',month,'month','required'):kind==='opening'?field('date','Start date',data.opening?.date||os.today(),'date','required'):kind==='goal'?field('title','Goal name',g.title,'text','required'):'';
    body+=field('amount',kind==='budget'?'Monthly limit (EGP)':kind==='opening'?'Verified opening balance (EGP)':'Saved amount (EGP)',initial[kind],'number','step="0.01" required');
    if(kind==='emergency'||kind==='goal')body+=field('target','Target (EGP)',kind==='goal'?(g.target??0)/100:S.emergencyFund?.target,'number','step="0.01" min="0" required');
    if(kind==='opening')body+='<p>Enter the verified balance before transactions on this date. Earlier records remain in reports. Emergency savings are tracked separately.</p>';
    dialog(titles[kind],body,v=>os.plan(kind,{...v,id:id||os.uid()}));
  }
  function milestoneEditor(i){
    const step=AgencyCatalog.milestones[i],r=os.data().raid[i]||{};
    const check=(name,label)=>`<label class="ws-check"><input type="checkbox" name="${name}" ${r[name]?'checked':''}>${h(label)}</label>`;
    dialog(step[0],check('first',step[2])+check('second',step[3])+area('evidence','Evidence or deliverable reference',r.evidence)+check('done','I completed both deliverables. Clear this milestone and grant 100 XP.'),v=>os.milestone(i,v));
  }
  function close(){el('workspace-dialog').close();}
  document.addEventListener('click',e=>{
    const control=e.target.closest('[data-act]'); if(!control)return;
    const {act,id,choice}=control.dataset;
    try {
      if(act==='go'){switchTab(id); window.scrollTo(0,0); el(id)?.focus({preventScroll:true});}
      else if(act==='edit')editor(currentActiveTab,id);
      else if(act==='close')close();
      else if(act==='backup')DiagnosticsModal.exportFullBackup();
      else if(act==='restore')el('workspace-import').click();
      else if(act==='milestone')milestoneEditor(Number(id));
      else if(act==='tx')txEditor(id);
      else if(act==='goal'||act==='plan')planEditor(act==='goal'?'goal':id,act==='goal'?id:null);
      else if(act==='practice'||act==='reveal'||act==='quiz')practice(id,act==='quiz'?'quiz':act==='reveal'?'back':'front');
      else if(act==='answer'){
        const word=os.list('words').find(w=>w.id===id); os.review(id,choice===id);
        const updated=os.list('words').find(w=>w.id===id);
        dialog(choice===id?'Correct':'Review this word',`<div class="ws-wide"><h3>${h(word.title)}</h3><p>${h(word.definition)}</p><p lang="ar">${h(word.arabic)}</p><p>Next review · ${h(updated.due)}</p>${os.list('words').some(due)?button('Next due card','practice',os.list('words').find(due).id):''}</div>`,null); render('english');
      } else if(act==='speak'){
        if(!window.speechSynthesis){notice('Pronunciation is unavailable in this browser.');return;}
        const utterance=new SpeechSynthesisUtterance(os.list('words').find(r=>r.id===id).title);utterance.lang='en-GB';speechSynthesis.speak(utterance);
      } else if(act==='delete-entry'||act==='delete-tx'){
        if(!confirm('Delete this record?'))return;
        if(act==='delete-entry')os.remove(kinds[currentActiveTab],id); else os.deleteTransaction(id,el('workspace-dialog').dataset.previous);
        close();render(currentActiveTab);notice('Record deleted.');
      }
    }catch(error){if(el('workspace-dialog').open)el('ws-error').textContent=error.message;else notice(error.message);}
  });
  window.addEventListener('storage', event=>{
    if(event.key!==SAVE_KEY || !event.newValue) return;
    storageProblem='Another tab changed this save. Reload before editing.';
    el('workspace-notice').textContent=storageProblem;
    clearTimeout(notice.timer);
  });
  document.addEventListener('submit',e=>{
    const form=e.target;
    if(form.id!=='ws-editor'&&!form.dataset.filter)return;
    e.preventDefault();const values=Object.fromEntries(new FormData(form));
    if(form.dataset.filter){if(values.from && values.to && values.from>values.to){notice('Choose an end date on or after the start.');return;}if(values.category==='All categories')values.category='';filters[form.dataset.filter]=values;render(form.dataset.filter);return;}
    try{if(storageProblem)throw new Error(storageProblem);if(dialogSubmit){dialogSubmit(values);close();render(currentActiveTab);drawHUD();notice('Saved to your workspace.');}}
    catch(error){el('ws-error').textContent=error.message;}
  });
  el('workspace-dialog').addEventListener('close',()=>{if(lastTrigger?.isConnected)lastTrigger.focus();});
  window.WorkspaceUI={navigation,render,pages};
})();
