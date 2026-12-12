(function(){
  'use strict';
  const collections = ['courses','books','words'];
  const today = () => SystemClock.dayKey();
  const uid = () => typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), b=>b.toString(16).padStart(2,'0')).join('');
  function initialize(state) {
    if (state.agencyWorkspace === undefined) {
      state.agencyWorkspace = {version:1, raid:{}, rewards:{}, courses:{}, books:{}, words:{}, transactions:{}, budgets:{}, goals:{}, categories:[]};
    }
    if (state.agencyWorkspace?.version !== 1) throw new Error('This save needs a different workspace version. Keep the original backup.');
    const workspace=state.agencyWorkspace;
    for(const key of ['raid','rewards','courses','books','words','transactions','budgets','goals']) {
      if(workspace[key]===undefined) workspace[key]={};
      if(!workspace[key] || typeof workspace[key]!=='object' || Array.isArray(workspace[key])) throw new Error('Invalid workspace collection: '+key);
    }
    if(workspace.categories===undefined) workspace.categories=[];
    if(!Array.isArray(workspace.categories)) throw new Error('Invalid workspace categories.');
    return workspace;
  }
  const data = () => initialize(S);
  function writable() {
    if (typeof storageProblem !== 'undefined' && storageProblem) throw new Error(storageProblem);
  }
  function validDate(value) {
    return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().startsWith(value);
  }
  function addDays(date, count) {
    return new Date(Date.parse(date) + count * 86400000).toISOString().slice(0,10);
  }
  function requireValue(condition, text) { if (!condition) throw new Error(text); }
  function safeKey(key) { return typeof key === 'string' && /^[\w-]{1,90}$/.test(key) && !(key in Object.prototype); }
  function money(value, signed=false) {
    requireValue(/^-?\d+(?:\.\d{1,2})?$/.test(String(value)), 'Enter an amount with up to two decimal places.');
    const cents = Math.round(Number(value)*100);
    requireValue(Number.isSafeInteger(cents) && Math.abs(cents)<=1e13 && (signed || cents>=0), 'Amount outside the supported range.');
    return cents;
  }
  function reward(key, amount, skill, title) {
    if (Object.hasOwn(data().rewards,key)) return;
    const result = XpEngine.grantXP({amount,stat:skill,source:'workspace',sourceId:'agency:'+key,reason:title,applyMultiplier:false});
    if (result.granted || result.reason==='already_granted') {
      data().rewards[key] = title;
      const badge='agency:'+key;
      if ((key.startsWith('raid-') || key.startsWith('books-')) && !S.badges.includes(badge)) S.badges.push(badge);
      if(result.granted) log('MILESTONE CLEARED', esc(title)+' · +'+amount+' XP');
    }
  }
  function milestone(index, input) {
    writable();
    const step = AgencyCatalog.milestones[index];
    requireValue(step && Number.isInteger(index) && (!index || data().raid[index-1]?.done), 'Complete the preceding milestone first.');
    requireValue(!data().raid[index]?.done,'This milestone is already complete.');
    const evidence = String(input.evidence||'').trim();
    if (input.done) requireValue(input.first && input.second && evidence.length>=8, 'Confirm both deliverables and enter a specific evidence reference.');
    const receipt = Object.hasOwn(data().transactions, input.receipt) ? data().transactions[input.receipt] : null;
    if(index===8 && input.done) requireValue(receipt?.type==='received' && receipt.amount>0 && receipt.date<=today(), 'Select the received payment from the finance ledger.');
    data().raid[index] = {first:!!input.first, second:!!input.second, evidence, done:!!input.done, date:input.done?today():''};
    if(index===8 && receipt) data().raid[index].receiptId=receipt.id;
    if (input.done) {
      const stat = index===3 ? 'money' : [2,4,5,10,11,12].includes(index) ? 'skills' : 'career';
      reward('raid-'+index,100,stat,step[0]);
    }
    save();
  }
  function list(kind) {
    requireValue(collections.includes(kind),'Unknown collection.');
    const custom = data()[kind];
    const seeds = AgencyCatalog[kind];
    const legacyBooks = kind==='books' ? allBooks() : [];
    const rows = seeds.map(row=>({...row,...custom[row.id]})).concat(Object.values(custom).filter(row=>row.custom));
    return rows.map(row=>{
      const legacy = !row.custom && legacyBooks.find(b=>b.t===row.title && b.a===row.author);
      if(legacy) return {...row,legacyKey:legacy.key,progress:S.books?.[legacy.key]?100:Math.min(row.progress||0,99),completed:S.books?.[legacy.key]||''};
      if (kind==='courses' && row.id==='ads-search') {
        const done = !!S.courses?.c1;
        return {...row,progress:done?100:Math.min(row.progress||0,99),completed:done?row.completed||'':''};
      }
      return row;
    });
  }
  function put(kind, id, fields) {
    writable();
    requireValue(collections.includes(kind) && safeKey(id),'Invalid record.');
    const old = list(kind).find(row=>row.id===id);
    const row = {...old,...fields,id,custom:old?.custom ?? !old};
    requireValue(String(row.title||'').trim() && String(row.category||'').trim(),'A title and category are required.');
    if (row.url) requireValue(/^https?:\/\//i.test(row.url) && !!new URL(row.url).hostname,'Use a valid publisher or provider URL.');
    if (kind!=='words') {
      row.progress = Number(row.progress||0);
      requireValue(Number.isInteger(row.progress) && row.progress>=0 && row.progress<=100,'Progress must be 0–100%.');
      row.completed = row.progress===100 ? fields.completed || (validDate(old?.completed)?old.completed:today()) : '';
      if(row.completed) requireValue(validDate(row.completed) && row.completed<=today(),'Completion date must be today or earlier.');
      if(old?.legacyKey) {
        if(Boolean(S.books?.[old.legacyKey]) !== (row.progress===100)) toggleBook(old.legacyKey,{saveAndRender:false});
        if(row.progress===100) S.books[old.legacyKey]=row.completed;
      }
      if (!row.custom && row.id==='ads-search' && kind==='courses') {
        if(Boolean(S.courses.c1) !== (row.progress===100)){
          requireValue(courseOpen(COURSES.find(course=>course.id==='c1')),'Unlock the certification in the Course Tree first.');
          toggleCourse('c1',{saveAndRender:false});
        }
      }
    } else {
      for (const key of ['definition','arabic','example','part','difficulty']) requireValue(String(row[key]||'').trim(),'Complete all vocabulary fields.');
    }
    data()[kind][id]=row;
    if(row.progress===100 && !row.legacyKey && !(kind==='courses' && id==='ads-search')) reward(kind+'-'+id,kind==='books'?35:50,'selfdev',row.title);
    save();
  }
  function remove(kind,id) {
    writable();
    requireValue(collections.includes(kind) && data()[kind][id]?.custom,'Only custom entries can be removed.');
    delete data()[kind][id]; save();
  }
  function review(id,correct,date=today()) {
    writable();
    const word=list('words').find(item=>item.id===id);
    requireValue(word && validDate(date),'Invalid card or date.');
    requireValue(!word.due || word.due<=date,'Already reviewed for this interval.');
    const streak=correct?(word.streak||0)+1:0;
    const interval=correct?[1,3,7,14,30][Math.min(streak-1,4)]:1;
    data().words[id]={...word,streak,due:addDays(date,interval),attempts:(word.attempts||0)+1,correct:(word.correct||0)+Number(correct),difficult:!correct};
    if(streak>=3 && getVocabStatus(word.title)!=='mastered') setVocabStatus(word.title,'mastered');
    save();
  }
  function expenseAmount(entry) {
    if (Number(entry.amount)===0.01 && /^i didn't spend anything today(?: that's it)?$/i.test(String(entry.note).trim())) return 0;
    return Number(entry.amount);
  }
  function ledger(state=S) {
    const rows=Object.values(initialize(state).transactions);
    for(const [date,bucket] of Object.entries(state.expenses||{})) {
      const entries=Array.isArray(bucket)?bucket:(bucket?.total!=null?[{amount:bucket.total,note:'Historical daily total'}]:[]);
      entries.forEach((entry,index)=>{
        const value=expenseAmount(entry);
        if(Number.isFinite(value)) rows.push({id:entry.workspaceId||'legacy-'+date+'-'+index,type:'expense',date,amount:Math.round(value*100),category:entry.category||'other',note:entry.note||'', legacy:true,index,aggregate:!Array.isArray(bucket)});
      });
    }
    return rows;
  }
  function totals(rows) {
    const sum={expected:0,invoiced:0,received:0,expense:0};
    for(const r of rows) if(Object.hasOwn(sum,r.type)) sum[r.type]+=r.amount;
    return {...sum, net:sum.received-sum.expense};
  }
  function balance(asOf=today()) {
    const opening=data().opening;
    const rows=ledger().filter(r=>validDate(r.date) && r.date<=asOf && (!opening || r.date>=opening.date));
    return opening && opening.date>asOf?null:(opening?.amount||0)+totals(rows).net;
  }
  function transaction(id,input,previous,expenseLogXP=0) {
    writable();
    requireValue(safeKey(id),'Invalid transaction ID.');
    const existing=ledger().find(r=>r.id===id);
    requireValue(JSON.stringify(existing)===previous,'This transaction changed. Reopen the form.');
    requireValue(!existing?.aggregate,'Historical daily totals are read-only.');
    const types=['expected','invoiced','received','expense'];
    requireValue(types.includes(input.type) && validDate(input.date),'Choose a transaction type and a valid date.');
    requireValue(['expected','invoiced'].includes(input.type) || input.date<=today(),'Actual cash movements need a date through today.');
    const amount=money(input.amount,input.type==='expense');
    const category=String(input.category||'other').trim()||'other';
    const note=String(input.note||'').trim();
    requireValue(!(category in Object.prototype),'Choose a different category name.');
    if(input.type==='expense') requireValue(!S.expenses?.[input.date] || Array.isArray(S.expenses[input.date]),'This date contains a historical summary. Preserve it and use the original ledger.');
    const priorFields=existing?.legacy?S.expenses[existing.date][existing.index]:{};
    if(existing) {
      (data().transactionHistory ||= []).push({at:new Date().toISOString(),action:'edited',before:{...existing}});
      erase(existing);
      if(existing.legacy && !priorFields.workspaceId) id=uid();
    }
    if(input.type==='expense') {
      S.expenses ||= {};
      (S.expenses[input.date] ||= []).push({...priorFields,workspaceId:id,amount:amount/100,category,note});
    } else data().transactions[id]={id,type:input.type,date:input.date,amount,category,note};
    if(!data().categories.includes(category)) data().categories.push(category);
    if(!existing && input.type==='expense' && expenseLogXP){
      addXP(expenseLogXP,'money',false,'expense');
      log(expenseLogXP===5?'ZERO SPEND':'MONEY', 'Logged <b>'+ (amount/100).toFixed(2) +' EGP</b> on '+ input.date +' ('+esc(note)+').');
    }
    save();
  }
  function erase(row) {
    if(row.legacy) {
      S.expenses[row.date].splice(row.index,1);
      if(!S.expenses[row.date].length) delete S.expenses[row.date];
    }
    else delete data().transactions[row.id];
  }
  function deleteTransaction(id,previous) {
    writable();
    const row=ledger().find(r=>r.id===id);
    requireValue(row && !row.aggregate && JSON.stringify(row)===previous,'Transaction changed or is read-only.');
    (data().transactionHistory ||= []).push({at:new Date().toISOString(),action:'deleted',before:{...row}});
    erase(row); save();
  }
  function plan(kind,input) {
    writable();
    if(kind==='budget') {
      requireValue(/^\d{4}-(0[1-9]|1[0-2])$/.test(input.month),'Choose a month.');
      data().budgets[input.month]=money(input.amount);
    } else if(kind==='opening') {
      requireValue(validDate(input.date) && input.date<=today(),'Choose a valid start date through today.');
      data().opening={date:input.date,amount:money(input.amount,true)};
    } else if(kind==='emergency') {
      const current=money(input.amount)/100,target=money(input.target)/100;
      S.emergencyFund={...S.emergencyFund,current,target,currency:'EGP'};
    } else if(kind==='goal') {
      requireValue(safeKey(input.id) && String(input.title||'').trim(),'Name the savings goal.');
      data().goals[input.id]={id:input.id,title:input.title,current:money(input.amount),target:money(input.target)};
    } else throw new Error('Unknown plan.');
    save();
  }
  window.AgencyOS={initialize,data,today,validDate,addDays,uid,milestone,list,put,remove,review,ledger,totals,balance,transaction,deleteTransaction,plan,expenseAmount};
})();
