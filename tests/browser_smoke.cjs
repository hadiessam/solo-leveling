async function main(){
  const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{spawn}=require('node:child_process');
  const root=process.env.SOLO_LEVELING_SITE_DIR || path.resolve(__dirname,'..');
  const binary=process.env.CHROME_BIN || ['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium','/usr/bin/google-chrome'].find(fs.existsSync);
  assert(binary,'Set CHROME_BIN to a Chromium executable.');
  const server=http.createServer((req,res)=>{
    const pathname=new URL(req.url,'http://localhost').pathname;
    if(!pathname.startsWith('/solo-leveling/')){res.writeHead(404).end();return;}
    const name=pathname.slice('/solo-leveling/'.length)||'index.html';
    if(!/^(?:[\w-]+\.(?:js|html|css|json)|(?:assets|icons)\/[\w/-]+\.(?:jpg|png|ico|webp))$/.test(name)){res.writeHead(404).end();return;}
    const file=path.join(root,name);
    if(!fs.existsSync(file)){res.writeHead(404).end();return;}
    const types={js:'text/javascript',html:'text/html',css:'text/css',json:'application/json'};
    res.setHeader('content-type',types[name.split('.').pop()]||'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok));
  const live=process.argv.includes('--live');
  const address=live?'https://hadiessam.github.io/solo-leveling/':`http://127.0.0.1:${server.address().port}/solo-leveling/`;
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'agency-browser-'));
  const browser=spawn(binary,['--headless=new','--disable-gpu','--disable-background-networking','--no-first-run','--disable-extensions','--disable-dev-shm-usage','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore',windowsHide:true});
  const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  let ws, checks=0, serial=0;
  const verify=(value,label)=>{assert.ok(value,label);console.log('PASS',++checks,label);};
  const pending=new Map(),errors=[];
  async function until(fn){for(let i=0;i<100;i++){const v=await fn();if(v)return v;await sleep(120);}throw Error('Timeout: '+fn);}
  function send(method,params={}){return new Promise((ok,fail)=>{const id=++serial;pending.set(id,{ok,fail});ws.send(JSON.stringify({id,method,params}));});}
  async function evaluate(fn){const msg=await send('Runtime.evaluate',{expression:'('+fn.toString()+')()',awaitPromise:true,returnByValue:true});if(msg.exceptionDetails)throw Error(msg.exceptionDetails.exception?.description||msg.exceptionDetails.text);return msg.result.value;}
  async function reloadAndWait(){
    await evaluate(()=>{window.previousDocument=true;});
    await send('Page.reload',{ignoreCache:false});
    await until(async()=>{
      try { return await evaluate(()=>!window.previousDocument&&document.readyState==='complete'&&!!document.querySelector('#dash.active #dashList button')); }
      catch(error) { if(/context|target navigated/i.test(error.message)) return false; throw error; }
    });
  }
  try{
    const activePort=path.join(profile,'DevToolsActivePort');
    await until(()=>fs.existsSync(activePort));
    const port=fs.readFileSync(activePort,'utf8').split('\n')[0];
    const targets=await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
    await new Promise((ok,fail)=>{ws.onopen=ok;ws.onerror=fail;});
    ws.onmessage=({data})=>{
      const m=JSON.parse(data);
      if(m.id){const p=pending.get(m.id);pending.delete(m.id);if(m.error)p.fail(Error(m.error.message));else p.ok(m.result);}
      if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
      if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errors.push(m.params.args.map(a=>a.value||a.description).join(' '));
    };
    await send('Runtime.enable');await send('Page.enable');await send('Network.enable');
    if(!live) await send('Network.setBlockedURLs',{urls:['https://*']});
    await send('Page.navigate',{url:address});
    await until(()=>evaluate(()=>!!document.querySelector('#dashList .lo-mission-card, #dashList button')));
    verify(await evaluate(()=>document.querySelector('.system-hud-panel').getBoundingClientRect().height>0&&
      document.querySelector('#dash').classList.contains('active')&&S.xp===0&&
      document.querySelectorAll('.portal-dock').length===1&&document.querySelectorAll('.subnav-container').length===1&&
      !document.querySelector('#workspace-nav, .workspace-page, .in-workspace')),'Fresh profile opens the original Dashboard, HUD and portal dock');
    for(const width of [1440,820,390,320]){
      await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
      const visited=await evaluate(()=>{
        const result=[];
        for(const {id:portal,tabs} of Object.values(PORTALS)){
          document.querySelector(`.portal-btn[data-portal="${portal}"]`).click();
          for(const {id} of tabs){
            document.querySelector(`#subnavContainer [data-page="${id}"]`).click();
            const page=document.getElementById(id);
            const fits=page.classList.contains('active')&&page.getBoundingClientRect().width>0&&document.documentElement.scrollWidth<=innerWidth+1;
            const overflow=fits?[]:[...page.querySelectorAll('*')].filter(el=>el.getBoundingClientRect().right>innerWidth+1&&!el.closest('.exp-table-scroll')).slice(0,6).map(el=>[el.id||el.className,Math.round(el.getBoundingClientRect().right)]);
            result.push([id,fits,overflow]);
          }
        }
        return result.filter(([,passed])=>!passed);
      });
      verify(!visited.length,'All original routes fit '+width+'px '+JSON.stringify(visited));
    }
    verify(await evaluate(async()=>{
      const paths=['assets/agency-gate.webp','assets/agency-gate-mobile.webp','icons/icon-192.png','icons/icon-512.png'];
      for(const src of paths){const img=new Image();img.src=src;await img.decode();if(!img.naturalWidth)return false;}
      return true;
    }),'Both responsive artwork sizes and installation icons decode');
    verify(await evaluate(()=>{
      const aliases={overview:'dash',agency:'boss',academy:'courses',english:'vocab',reading:'library',accounts:'expenses'};
      return Object.entries(aliases).every(([old,id])=>{
        history.replaceState(null,'','#'+old);
        openCurrentRoute();
        return document.getElementById(id).classList.contains('active')&&location.hash==='#'+id;
      });
    }),'Previously shared workspace URLs resolve through the original navigation');
    verify(await evaluate(async()=>{
      switchTab('dash'); switchTab('courses'); switchTab('daily'); history.back();
      for(let i=0;i<40&&!document.querySelector('#courses.active');i++) await new Promise(resolve=>setTimeout(resolve,25));
      return location.hash==='#courses'&&!!document.querySelector('#courses.active');
    }),'Browser Back restores the selected original section');
    verify(await evaluate(()=>{
      switchTab('courses');
      const f=document.querySelector('[data-feature-filter="courses"]'); f.elements.search.value='inbound';f.requestSubmit();
      const match=document.querySelectorAll('#professionalCourses .feature-catalog .course').length===1 && document.querySelector('#professionalCourses .feature-catalog').textContent.includes('Inbound Sales');
      const reset=document.querySelector('[data-feature-filter="courses"]');reset.elements.search.value='';reset.requestSubmit();
      return match;
    }),'Course search filters the visible catalog');
    verify(await evaluate(()=>{
      for(const tab of Object.values(PORTALS).flatMap(p=>p.tabs)){
        switchTab(tab.id);
        if(!document.getElementById(tab.id)?.classList.contains('active')) return false;
      }
      switchTab('expenses');return location.hash==='#expenses';
    }),'Every original portal tab renders and routing updates its deep link');
    verify(await evaluate(()=>{
      document.querySelector('#expenses [data-feature-action=tx]').click();
      const f=document.querySelector('#feature-editor'); f.elements.type.value='received';f.elements.category.value='QA fixture';f.elements.amount.value='123.45';f.requestSubmit();
      return !document.querySelector('dialog').open && AgencyOS.balance()===12345;
    }),'Finance form saves received payment');
    verify(await evaluate(()=>{
      switchTab('boss');document.querySelector('#agencyRaid [data-feature-action=milestone]').click();
      const f=document.querySelector('#feature-editor');for(const name of ['first','second','done'])f.elements[name].checked=true;f.elements.evidence.value='Browser fixture reference';f.requestSubmit();return AgencyOS.data().raid[0].done&&S.xp===100;
    }),'Evidence form clears first milestone');
    verify(await evaluate(()=>{
      switchTab('courses');document.querySelector('#professionalCourses [data-feature-action=edit][data-id="inbound-sales"]').click();
      const f=document.querySelector('#feature-editor');f.elements.progress.value=50;f.requestSubmit();return AgencyOS.list('courses').find(x=>x.id==='inbound-sales').progress===50;
    }),'Course progress can be edited');
    verify(await evaluate(()=>{
      switchTab('vocab');document.querySelector('#professionalWords [data-feature-action=practice]').click();
      document.querySelector('dialog [data-feature-action=reveal]').click();document.querySelector('dialog [data-feature-action=quiz]').click();
      const answer=[...document.querySelectorAll('dialog [data-choice]')].find(b=>b.dataset.choice===b.dataset.id);answer.click();
      const ok=document.querySelector('dialog h2').textContent==='Correct';document.querySelector('dialog [data-feature-action=close]').click();return ok;
    }),'Flashcard reveals, quizzes and schedules another review');
    verify(await evaluate(()=>{
      switchTab('library');document.querySelector('#libraryFilters [data-feature-action=edit][data-id=new]').click();
      const f=document.querySelector('#feature-editor');Object.entries({title:'QA book',author:'QA author',category:'Leadership',description:'Browser fixture',progress:'100',takeaways:'Useful practice'}).forEach(([k,v])=>f.elements[k].value=v);f.requestSubmit();return AgencyOS.list('books').some(r=>r.title==='QA book'&&r.completed);
    }),'Custom book completion persists with takeaways');
    verify(await evaluate(()=>{
      switchTab('courses');
      const matches=[...document.querySelectorAll('#courses .cn')].filter(n=>n.textContent==='Google Ads Search Certification');
      matches[0].closest('.course').querySelector('[data-id="ads-search"]').click();
      const entry=document.querySelector('#feature-editor');
      entry.elements.progress.value='100';entry.requestSubmit();
      return matches.length===1&&S.courses.c1&&AgencyOS.list('courses').find(c=>c.id==='ads-search').progress===100;
    }),'Google certification uses the original course row and completion state');
    verify(await evaluate(()=>{
      switchTab('library');
      const matches=[...document.querySelectorAll('#library .bookCard .t, #professionalBooks .cn')].filter(n=>n.textContent.trim()==='Deep Work');
      matches[0].closest('.bookCard').querySelector('[data-id="deep-work"]').click();
      const entry=document.querySelector('#feature-editor');
      entry.elements.progress.value='100';entry.elements.takeaways.value='QA takeaway';entry.requestSubmit();
      const record=AgencyOS.list('books').find(b=>b.id==='deep-work');
      return matches.length===1&&record.takeaways==='QA takeaway'&&!!S.books[record.legacyKey];
    }),'A legacy book has one card and one completion with its takeaways');
    verify(await evaluate(()=>{
      switchTab('expenses');
      document.querySelector('#expenseAmount').value='4.50';
      document.querySelector('#expenseNote').value='قهوة fixture';
      document.querySelector('#expenseAmount').closest('.expense-form').querySelector('button').click();
      const search=document.querySelector('[data-feature-search]');
      search.value='قهوة';search.dispatchEvent(new Event('input',{bubbles:true}));
      const row=document.querySelector('#finance-results tbody tr');
      const calendar=document.querySelector('#expenseCalendar');
      const shared=row?.textContent.includes('قهوة fixture')&&calendar.textContent.includes('قهوة fixture')&&AgencyOS.balance()===11895;
      search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));
      return shared;
    }),'The original expense form, calendar and bilingual ledger share one transaction');
    verify(await evaluate(()=>{
      switchTab('daily');
      const mission=TaskEngine.getDailyMissions()[0], before=S.xp;
      const button=document.querySelector(`#dailyList [onclick*="'${mission.id}'"]`);
      button.click();
      const completed=!!S.daily[mission.id]&&S.xp>before;
      switchTab('dash');
      return completed&&document.querySelector('#todayTag').textContent.startsWith('1 /');
    }),'Completing a daily mission updates original XP and Dashboard progress');
    verify(await evaluate(()=>{
      switchTab('weekly');
      const action=document.querySelector('#weeklyList [onclick*="toggleWeeklyMission"], #weeklyList [onclick*="toggleMission"]');
      const before=S.xp;
      action.click();
      return S.xp>before&&Object.values(S.weekly).some(Boolean);
    }),'Original weekly mission completion updates XP');
    verify(await evaluate(()=>{
      switchTab('habits');
      const first=document.querySelector('#habitList [onclick*="toggleHabitRoutine"], #habitTrackerContainer [onclick*="toggleHabit"]');
      const before=HabitEngine.getTodayCount();
      first.click();
      return HabitEngine.getTodayCount()===before+1;
    }),'Checking a habit updates original habit progress');
    verify(await evaluate(()=>{
      switchTab('skills');
      const skill=document.querySelector('#skillsMatrixContainer').textContent.length>0;
      switchTab('insight');
      return skill&&document.querySelector('#badgeGrid').textContent.includes('Position the agency');
    }),'Agency XP and achievements are visible in the original progression sections');
    verify(await evaluate(()=>{
      document.querySelector('#muteBtn').click();
      DiagnosticsModal.open();
      const visible=document.getElementById('system-diagnostics-modal')?.style.display==='flex';
      DiagnosticsModal.close();
      return !!visible&&localStorage.getItem('soloMute')==='1'&&!!document.getElementById('log');
    }),'Original sound setting, notifications and diagnostics are available');
    await until(()=>evaluate(()=>!!navigator.serviceWorker.controller));
    verify(await evaluate(async()=>{const c=await caches.open('solo-leveling-v53-player-system');return (await c.keys()).some(r=>r.url.endsWith('/workspace_ui.js'));}),'Service worker controls the app and caches the integrated feature scripts');
    await evaluate(()=>history.replaceState(null,'',location.pathname));
    await send('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
    await reloadAndWait();
    verify(await evaluate(()=>AgencyOS.balance()===11895&&AgencyOS.data().raid[0].done&&AgencyOS.list('books').some(r=>r.title==='QA book')&&AgencyOS.list('courses').find(r=>r.id==='inbound-sales').progress===50&&Object.values(S.daily).some(Boolean)&&Object.values(S.weekly).some(Boolean)&&HabitEngine.getTodayCount()===1&&localStorage.getItem('soloMute')==='1'),'Offline reload restores original progress, sound preference and merged feature records');
    verify(await evaluate(async()=>{const restored=await StorageManager.load();return restored?.agencyWorkspace?.raid[0]?.done && restored?.expenses!=null;}),'Durable storage returns the upgraded player state');
    await evaluate(()=>{localStorage.removeItem('soloV6');localStorage.removeItem('soloAutoState');});
    await reloadAndWait();
    verify(await evaluate(()=>AgencyOS.balance()===11895&&AgencyOS.data().raid[0]?.done),'IndexedDB recovers the merged save after both localStorage caches are removed in the test profile');
    await evaluate(()=>localStorage.setItem('soloV6','{ malformed fixture'));
    await reloadAndWait();
    verify(await evaluate(()=>AgencyOS.balance()===11895&&Object.keys(localStorage).some(key=>key.startsWith('sl_before_recovering_corrupt_save_')&&localStorage.getItem(key)==='{ malformed fixture')),'Malformed primary falls back to IndexedDB and preserves the exact original value');
    verify(await evaluate(async()=>{const s=structuredClone(S);const checksum=await StorageManager.computeChecksum(JSON.stringify(s,null,2));const ok=await StorageManager.inspectBackup(JSON.stringify({data:s,checksum}));s.xp++;const bad=await StorageManager.inspectBackup(JSON.stringify({data:s,checksum}));return ok.valid&&!bad.valid;}),'Backup inspection accepts original contents and rejects checksum mismatch');
    await evaluate(async()=>{
      const legacy=structuredClone(S);
      delete legacy.agencyWorkspace;
      legacy.xp=4321;
      legacy.level=11;
      legacy.preferences={language:'ar'};
      await StorageManager.save(legacy);
    });
    await reloadAndWait();
    verify(await evaluate(()=>{
      const copy=JSON.parse(localStorage.getItem('sl_before_agency_v1'));
      return copy?.xp===4321&&copy.level===11&&copy.courses.c1&&Object.keys(copy.books).length>0&&copy.expenses[dayKey()][0].note==='قهوة fixture'&&S.xp===4321&&S.level===11&&S.preferences.language==='ar'&&S.courses.c1&&Object.values(S.daily).some(Boolean)&&HabitEngine.getTodayCount()===1&&S.agencyWorkspace.version===1;
    }),'A pre-expansion profile upgrades in place with XP, levels, original learning, habits and expenses intact');
    verify(!errors.length,'No runtime or console errors: '+errors.join('\n'));
    console.log(`${checks} browser checks passed.`);
  }finally{if(ws)ws.close();browser.kill();server.closeAllConnections();server.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
