(function(){
  'use strict';
  const os=AgencyOS;
  const hosts={courses:'professionalCourses',vocab:'professionalWords',library:'professionalBooks'};
  const kinds={courses:'courses',vocab:'words',library:'books'};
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
  const button=(label,action,id='',style='')=>`<button type="button" class="btn ${style}" data-feature-action="${action}" data-id="${h(id)}">${h(label)}</button>`;

  const progress=(value,max,label)=>`<progress aria-label="${h(label)}" value="${Number(value)||0}" max="${Number(max)||1}"></progress>`;
  const card=(title,content)=>`<section class="panel"><div class="st"><h2>${h(title)}</h2></div>${content}</section>`;
  const stat=(label,value,detail='')=>`<div class="stat"><div class="h"><span class="n">${h(label)}</span><strong class="lv">${h(value)}</strong></div><div class="sb">${h(detail)}</div></div>`;
  const field=(name,label,value='',type='text',attributes='')=>`<label>${h(label)}<input name="${name}" type="${type}" value="${h(value)}" ${attributes}></label>`;
  const area=(name,label,value='',required=false)=>`<label class="feature-wide">${h(label)}<textarea name="${name}" rows="3" ${required?'required':''}>${h(value)}</textarea></label>`;
  const choices=(name,label,options,value)=>`<label>${h(label)}<select name="${name}">${options.map(o=>`<option ${o===value?'selected':''}>${h(o)}</option>`).join('')}</select></label>`;
  const group=items=>`<div class="feature-actions">${items.join('')}</div>`;
  const due=w=>!w.due||w.due<=os.today();
  const dueReviewCount=()=>os.list('words').filter(due).length;
  function raidProgress(){
    const done=AgencyCatalog.milestones.filter((_,i)=>os.data().raid[i]?.done).length;
    const total=AgencyCatalog.milestones.length;
    return {done,total,hp:(total-done)*100};
  }
  function drawRaid(){
    const records=os.data().raid, {done,total,hp}=raidProgress();
    el('agencyRaid').innerHTML=card('Build and launch my advertising agency',
      `<div class="hint">Build the agency from Egypt and document two deliverables per milestone.</div>
       <div class="grid">${stat('Milestones',done+' / '+total)}${stat('Boss HP',hp,'100 HP per milestone')}${stat('Reward','100 XP','Per cleared milestone')}</div>
       ${progress(done,total,'Agency launch progress')}
       <div class="feature-milestones">${AgencyCatalog.milestones.map(([title,skill,first,second],i)=>{
         const record=records[i]||{}, unlocked=i===0||records[i-1]?.done;
         return `<details ${unlocked&&!record.done?'open':''}><summary><strong>${i+1}. ${h(title)}</strong><span class="tag">${record.done?'Cleared':unlocked?'Available':'Locked'}</span></summary>
           <p class="hint">${h(skill)}</p><ol><li>${h(first)}</li><li>${h(second)}</li></ol>
           ${record.evidence?`<p>Evidence · ${h(record.evidence)}</p>`:''}
           ${record.done?`<p class="hint">Achieved ${h(record.date)}</p>`:unlocked?button('Log deliverables','milestone',i):'<p class="hint">Requires the preceding milestone.</p>'}
           ${i===8&&unlocked&&!record.done?'<button class="btn secondary" onclick="switchTab(\'expenses\')">Open Finance</button>':''}
           </details>`;
       }).join('')}</div>`);
  }
  function drawCatalog(page){
    const host=el(hosts[page]);
    if(!host) return;
    const kind=kinds[page], f=filters[page]||{}, all=os.list(kind);
    const entries=all.filter(r=>!r.legacyKey && !(kind==='courses' && r.id==='ads-search'));
    const rows=entries.filter(record=>matchesStudyFilter(page,record));
    const reviewable=kind==='words' && rows.find(due);
    const tools=[button('Add '+labels[kind],'edit','new')];
    if(kind==='words'&&reviewable) tools.unshift(button('Start due review','practice',reviewable.id));
    const nativeCategories=kind==='courses'?COURSES.filter(c=>c.id!=='c1').map(c=>c.provider||c.platform):
      kind==='books'?allBooks().filter(b=>!all.some(r=>r.legacyKey===b.key)).map(b=>b.cat):[];
    const categories=[...new Set([...all.map(r=>r.category),...nativeCategories].filter(Boolean))].sort();
    const wordStats=kind==='words'?'<div class="grid">'+stat('Due today',entries.filter(due).length)+stat('Mastered',entries.filter(r=>getVocabStatus(r.title)==='mastered').length)+stat('Correct answers',entries.reduce((n,r)=>n+(r.correct||0),0)+' / '+entries.reduce((n,r)=>n+(r.attempts||0),0))+'</div>':'';
    const controls=group(tools)+wordStats+`<form class="expense-form feature-filters" data-feature-filter="${page}">${field('search','Search',f.search,'search')}${choices('category','Category',['All categories',...categories],f.category||'All categories')}${choices('status','Show',['All',...(kind==='words'?['Due','Difficult','Mastered']:kind==='books'?['To read','Reading','Completed']:['Available','Enrolled','Completed'])],f.status)}<button class="btn">Apply</button></form>`;
    const list=`<div class="feature-catalog">${rows.map(r=>`<article class="course"><div class="cin"><h3 class="cn">${h(r.title)}</h3>
        <div class="cp">${h(r.category)} · ${h(r.difficulty||r.author||r.provider||'')}</div>
        <p class="cw">${h(r.description||(kind==='words'?r.part:''))}</p>${kind==='words'?
          `<p class="hint">${h(r.due?'Next review '+r.due:'Ready for first review')}</p>${button('Flashcard','practice',r.id)}`:
          `<p class="hint">${h(r.access)}${r.duration?' · '+h(r.duration):''} ${h(r.certificate||'')}</p>
           ${progress(r.progress||0,100,'Completion')}<p class="hint">${h(status(r,kind))} · ${r.progress||0}% ${h(r.completed||'')}</p>
           ${resourceLink(r,kind)}`}
         ${button('Edit '+labels[kind],'edit',r.id,'secondary')}</div></article>`).join('')}</div>`;
    if(kind==='words') host.innerHTML=card('Professional Vocabulary Review',controls+(rows.length?list:'<p class="hint">No matches.</p>'));
    else {
      el(page==='courses'?'courseFilters':'libraryFilters').innerHTML=controls;
      const native=el(page==='courses'?'courseList':'libList');
      host.innerHTML=rows.length?list:native.innerHTML.trim()?'':'<p class="hint">No matches.</p>';
    }
  }
  function matchesStudyFilter(page,record){
    const f=filters[page]||{};
    if(f.category&&record.category!==f.category) return false;
    if(f.search&&![record.title,record.provider,record.author,record.arabic].join(' ').toLowerCase().includes(f.search.trim().toLowerCase())) return false;
    if(!f.status||f.status==='All') return true;
    if(page!=='vocab') return status(record,kinds[page])===f.status;
    if(f.status==='Due') return due(record);
    if(f.status==='Difficult') return !!record.difficult;
    return getVocabStatus(record.title)==='mastered';
  }
  function resourceLink(record,kind){
    return record.url&&/^https?:\/\//i.test(record.url)?`<a class="xbtn" href="${h(record.url)}" target="_blank" rel="noopener noreferrer">${kind==='books'?'Open publisher':'Open provider'} ↗</a>`:'';
  }
  function nativeStudyControls(kind,record){
    if(!record) return '';
    return group([
      button(`Edit progress${record.progress?' · '+record.progress+'%':''}`,'edit',record.id,'secondary'),
      kind==='books'?resourceLink(record,kind):''
    ]);
  }
  function status(row,kind){
    if(row.progress===100) return 'Completed';
    if(row.progress||row.enrolled) return kind==='books'?'Reading':'Enrolled';
    return kind==='books'?'To read':'Available';
  }
  function drawDashboardSummary(){
    const host=el('bossProgress');
    if(!host) return;
    const {done,total}=raidProgress();
    const month=os.today().slice(0,7);
    const {received}=os.totals(os.ledger().filter(row=>row.date.startsWith(month)&&row.date<=os.today()));
    const next=AgencyCatalog.milestones[done]?.[0];
    host.innerHTML=`<div class="feature-actions">
      <button class="btn secondary" onclick="goTab('agency')">Agency Raid · ${done} / ${total}</button>
      <button class="btn secondary" onclick="switchTab('expenses')">Received this month · ${currency(received)}</button>
    </div>${next?`<p class="hint">Next agency milestone · ${h(next)}</p>`:''}`;
  }
  function notice(message){
    if(storageProblem) el('save-notice').textContent=message;
    else showSystemMessage('SYSTEM',esc(message));
  }
  function dialog(title,contents,submit,submitLabel='Save',extra=''){
    const box=el('feature-dialog');
    if(!box.open) lastTrigger=document.activeElement;
    dialogSubmit=submit;
    box.innerHTML=`<form id="feature-editor"><header><h2 id="feature-dialog-title">${h(title)}</h2>${button('Close','close')}</header><div class="feature-fields">${contents}</div><p role="alert" id="feature-error"></p><footer>${extra}${submit?`<button class="btn">${h(submitLabel)}</button>`:''}</footer></form>`;
    if(!box.open)box.showModal();
  }
  function editor(page,id){
    const kind=kinds[page], r=os.list(kind).find(x=>x.id===id)||{}, creating=id==='new', custom=creating||r.custom;
    const key=creating?os.uid():id;
    let body=custom?field('title','Title',r.title,'text','required maxlength="140"')+field('category','Category',r.category,'text','required list="feature-taxonomy"')+`<datalist id="feature-taxonomy">${collectionCategories[kind].map(c=>`<option value="${h(c)}"></option>`).join('')}</datalist>`:'';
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
    let body=`<div class="feature-wide"><small>${h(word.difficulty)} · ${h(word.part)} · ${h(word.category)}</small><h3>${h(word.title)}</h3>${button('Pronounce','speak',id)}`;
    if(side==='back')body+=`<p>${h(word.definition)}</p><p lang="ar" dir="auto">${h(word.arabic)}</p><p>${h(word.example)}</p>`;
    body+=side==='front'?button('Reveal card','reveal',id):'';
    if(due(word)&&other.length && side!=='quiz')body+=button('Test recall','quiz',id);
    if(side==='quiz'){
      const options=[word,...other.sort(()=>0.5-Math.random()).slice(0,2)].sort(()=>0.5-Math.random());
      body+='<p>Which definition matches this term?</p>'+options.map(r=>`<button class="btn secondary" type="button" data-feature-action="answer" data-id="${h(id)}" data-choice="${h(r.id)}">${h(r.definition)}</button>`).join('');
    }
    dialog('Vocabulary review',body+'</div>',null);
  }
  function txEditor(id){
    const row=os.ledger().find(r=>r.id===id), key=row?id:os.uid(), previous=JSON.stringify(row);
    const categories=[...new Set([...Object.keys(EXPENSE_CATEGORIES),...os.data().categories,...os.ledger().map(r=>r.category)])];
    dialog(row?'Edit transaction':'Record transaction',choices('type','Type',(row?.type==='expense'?['expense','expected','invoiced','received']:['expected','invoiced','received','expense']),row?.type)+field('date','Effective date',row?.date||os.today(),'date','required')+field('amount','Amount in EGP',row?row.amount/100:'','number','required step="0.01"')+field('category','Category (choose or enter a new one)',row?.category,'text','required list="feature-categories" maxlength="100"')+`<datalist id="feature-categories">${categories.map(c=>`<option value="${h(c)}"></option>`).join('')}</datalist>`+area('note','Client or transaction reference',row?.note)+'<p class="feature-wide">Use a negative expense for a refund. When an invoice is paid, edit its type and effective date to record the receipt once.</p>',v=>os.transaction(key,v,previous),'Save transaction',row?button('Delete transaction','delete-tx',id,'danger'):'');
    el('feature-dialog').dataset.previous=previous||'';
  }
  function planEditor(kind,id){
    const data=os.data(),g=data.goals[id]||{};
    const reportPeriod=filters.finance?.period;
    const month=/^\d{4}-\d{2}$/.test(reportPeriod)?reportPeriod:os.today().slice(0,7);
    const titles={budget:'Monthly spending budget',opening:'Opening balance at start of day',goal:'Savings goal'};
    const initial={budget:data.budgets[month]===undefined?'':data.budgets[month]/100,opening:data.opening?.amount==null?'':data.opening.amount/100,goal:g.current===undefined?'':g.current/100};
    let body=kind==='budget'?field('month','Budget month',month,'month','required'):kind==='opening'?field('date','Start date',data.opening?.date||os.today(),'date','required'):kind==='goal'?field('title','Goal name',g.title,'text','required'):'';
    body+=field('amount',kind==='budget'?'Monthly limit (EGP)':kind==='opening'?'Verified opening balance (EGP)':'Saved amount (EGP)',initial[kind],'number','step="0.01" required');
    if(kind==='goal')body+=field('target','Target (EGP)',(g.target??0)/100,'number','step="0.01" min="0" required');
    if(kind==='opening')body+='<p>Enter the verified balance before transactions on this date. Earlier records remain in reports. Emergency savings are tracked separately.</p>';
    dialog(titles[kind],body,v=>os.plan(kind,{...v,id:id||os.uid()}));
  }
  function milestoneEditor(i){
    const step=AgencyCatalog.milestones[i],r=os.data().raid[i]||{};
    const check=(name,label)=>`<label class="feature-check"><input type="checkbox" name="${name}" ${r[name]?'checked':''}>${h(label)}</label>`;
    const receipts=i===8?os.ledger().filter(row=>row.type==='received'&&row.amount>0&&row.date<=os.today()):[];
    const receiptField=i===8?`<label class="feature-wide">Received payment<select name="receipt"><option value="">Select a payment</option>${receipts.map(row=>`<option value="${h(row.id)}" ${r.receiptId===row.id?'selected':''}>${h(row.date)} · ${currency(row.amount)} · ${h(row.note||row.category)}</option>`).join('')}</select></label>`:'';
    dialog(step[0],check('first',step[2])+check('second',step[3])+area('evidence','Evidence or deliverable reference',r.evidence)+receiptField+check('done','I completed both deliverables. Clear this milestone and grant 100 XP.'),v=>os.milestone(i,v));
  }
  function drawFinance(){
    const host=el('expenseSearchLedger');
    if(!host) return;
    const data=os.data(), all=os.ledger(), f=filters.finance||{};
    const categories=[...new Set([...Object.keys(EXPENSE_CATEGORIES),...data.categories,...all.map(row=>row.category)])];
    const cash=os.balance();
    host.innerHTML=`
      <div class="grid">${stat(data.opening?'Current balance':'Recorded net cash flow',cash===null?'Pending':currency(cash),data.opening?'Since '+data.opening.date:'Across recorded receipts and expenses')}</div>
      ${group([button('Record transaction','tx','new'),button('Set opening balance','plan','opening','secondary'),button('Monthly budget','plan','budget','secondary'),button('Add savings goal','plan','goal','secondary')])}
      <form class="expense-form feature-filters" data-feature-filter="finance">
        ${field('search','Search transactions',f.search,'search','data-feature-search placeholder="قهوة, client, receipt…"')}
        ${field('period','Report period',f.period,'text','placeholder="YYYY-MM or YYYY" pattern="([0-9]{4})(-(0[1-9]|1[0-2]))?"')}
        ${field('from','From',f.from,'date')}${field('to','Through',f.to,'date')}
        ${choices('category','Category',['All categories',...categories],f.category||'All categories')}
        ${choices('type','Type',['All','expense','expected','invoiced','received'],f.type)}
        <button class="btn">Apply report</button>
      </form>
      <div id="finance-results"></div>
      ${Object.values(data.goals).map(goal=>`<div class="feature-line"><span>${h(goal.title)} · ${currency(goal.current)} / ${currency(goal.target)}</span>${button('Edit goal','goal',goal.id,'secondary')}</div>`).join('')}`;
    drawFinanceResults(all);
  }
  function drawFinanceResults(all=os.ledger()){
    const f=filters.finance||{}, query=(f.search||'').trim().toLowerCase();
    const rows=all.filter(row=>(!f.period||row.date.startsWith(f.period))&&(!f.from||row.date>=f.from)&&(!f.to||row.date<=f.to)&&(!f.category||row.category===f.category)&&(!f.type||f.type==='All'||row.type===f.type)&&(!query||[row.note,row.category,EXPENSE_CATEGORIES[row.category]?.label,row.date].join(' ').toLowerCase().includes(query))).sort((a,b)=>b.date.localeCompare(a.date));
    const t=os.totals(rows), budgetMonth=/^\d{4}-\d{2}$/.test(f.period)?f.period:os.today().slice(0,7);
    const budget=os.data().budgets[budgetMonth];
    const budgetText=budget===undefined?'':`<p class="hint">${budgetMonth} budget · ${currency(budget)} · ${currency(budget-os.totals(all.filter(row=>row.date.startsWith(budgetMonth))).expense)} remaining</p>`;
    el('finance-results').innerHTML=`
      <div class="grid">${stat('Received',currency(t.received))}${stat('Expenses',currency(t.expense))}${stat('Invoiced',currency(t.invoiced))}${stat('Expected',currency(t.expected))}</div>
      ${budgetText}
      <p class="hint">${rows.length} matching transactions</p>
      ${rows.length?`<div class="exp-table-scroll"><table class="exp-ledger-table"><thead><tr><th>Date</th><th>Type / category</th><th>Reference</th><th>Amount</th><th>Action</th></tr></thead><tbody>${rows.map(row=>`<tr><td>${h(row.date||'Undated')}</td><td>${h(row.type)} · ${h(EXPENSE_CATEGORIES[row.category]?.label||row.category)}</td><td>${h(row.note||'—')}</td><td>${currency(row.amount)}</td><td>${row.aggregate?'Historical total':button('Edit','tx',row.id,'secondary')}</td></tr>`).join('')}</tbody></table></div>`:'<p class="hint">No transactions match this report.</p>'}`;
  }
  function close(){el('feature-dialog').close();}
  document.addEventListener('click',event=>{
    const control=event.target.closest('[data-feature-action]');
    if(!control) return;
    const {featureAction:action,id,choice}=control.dataset;
    try {
      if(action==='edit') editor(currentActiveTab,id);
      else if(action==='close') close();
      else if(action==='milestone') milestoneEditor(Number(id));
      else if(action==='tx') txEditor(id);
      else if(action==='goal'||action==='plan') planEditor(action==='goal'?'goal':id,action==='goal'?id:null);
      else if(action==='practice'||action==='reveal'||action==='quiz') practice(id,action==='quiz'?'quiz':action==='reveal'?'back':'front');
      else if(action==='answer'){
        const word=os.list('words').find(w=>w.id===id);
        os.review(id,choice===id);
        const updated=os.list('words').find(w=>w.id===id);
        const next=os.list('words').find(due);
        dialog(choice===id?'Correct':'Review this word',`<div class="feature-wide"><h3>${h(word.title)}</h3><p>${h(word.definition)}</p><p lang="ar">${h(word.arabic)}</p><p>Next review · ${h(updated.due)}</p>${next?button('Next due card','practice',next.id):''}</div>`,null);
        drawTab('vocab');
        drawHUD();
      }else if(action==='speak'){
        if(!window.speechSynthesis){notice('Pronunciation is unavailable in this browser.');return;}
        const utterance=new SpeechSynthesisUtterance(os.list('words').find(r=>r.id===id).title);
        utterance.lang='en-GB';
        speechSynthesis.speak(utterance);
      }else if(action==='delete-entry'||action==='delete-tx'){
        if(!confirm('Delete this record?')) return;
        if(action==='delete-entry') os.remove(kinds[currentActiveTab],id);
        else os.deleteTransaction(id,el('feature-dialog').dataset.previous);
        close();
        renderAll();
        notice('Record deleted.');
      }
    }catch(error){
      if(el('feature-dialog').open) el('feature-error').textContent=error.message;
      else notice(error.message);
    }
  });
  window.addEventListener('storage',event=>{
    if(event.key!==SAVE_KEY||!event.newValue) return;
    storageProblem='Another tab changed this save. Reload before editing.';
    if(el('feature-dialog').open) close();
    notice(storageProblem);
    document.querySelectorAll('.wrap > :not(#save-notice)').forEach(node=>{node.inert=true;});
  });
  document.addEventListener('input',event=>{
    if(!event.target.matches('[data-feature-search]')) return;
    filters.finance={...filters.finance,search:event.target.value};
    drawFinanceResults();
  });
  document.addEventListener('submit',event=>{
    const form=event.target, filter=form.dataset.featureFilter;
    if(form.id!=='feature-editor'&&!filter) return;
    event.preventDefault();
    const values=Object.fromEntries(new FormData(form));
    if(filter){
      if(values.from&&values.to&&values.from>values.to){notice('Choose an end date on or after the start.');return;}
      if(values.category==='All categories') values.category='';
      filters[filter]=values;
      if(filter==='finance') drawFinanceResults();
      else drawTab(filter);
      return;
    }
    try{
      if(storageProblem) throw new Error(storageProblem);
      if(dialogSubmit){
        dialogSubmit(values);
        close();
        renderAll();
        notice('Player save updated.');
      }
    }catch(error){el('feature-error').textContent=error.message;}
  });
  el('feature-dialog').addEventListener('close',()=>{
    if(lastTrigger?.isConnected) lastTrigger.focus();
    else {
      const active=el(currentActiveTab);
      if(active){
        active.tabIndex=-1;
        active.focus({preventScroll:true});
      }
    }
  });
  window.WorkspaceUI={drawRaid,drawCatalog,matchesStudyFilter,nativeStudyControls,drawDashboardSummary,drawFinance,dueReviewCount};
})();
