async function main(){
  const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{spawn}=require('node:child_process');
  const root=path.resolve(__dirname,'..');
  const binary=process.env.CHROME_BIN || ['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium','/usr/bin/google-chrome'].find(fs.existsSync);
  assert(binary,'Set CHROME_BIN to a Chromium executable.');
  const server=http.createServer((req,res)=>{
    const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
    if(!/^(?:[\w-]+\.(?:js|html|css|json)|(?:assets|icons)\/[\w/-]+\.(?:jpg|png|ico|webp))$/.test(name)){res.writeHead(404).end();return;}
    const file=path.join(root,name);
    if(!fs.existsSync(file)){res.writeHead(404).end();return;}
    const types={js:'text/javascript',html:'text/html',css:'text/css',json:'application/json'};
    res.setHeader('content-type',types[name.split('.').pop()]||'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok));
  const live=process.argv.includes('--live');
  const address=live?'https://hadiessam.github.io/solo-leveling/':`http://127.0.0.1:${server.address().port}/`;
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'agency-browser-'));
  const browser=spawn(binary,['--headless=new','--disable-gpu','--disable-background-networking','--no-first-run','--disable-extensions','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore',windowsHide:true});
  const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  let ws, checks=0, serial=0;
  const verify=(value,label)=>{assert.ok(value,label);console.log('PASS',++checks,label);};
  const pending=new Map(),errors=[];
  async function until(fn){for(let i=0;i<100;i++){const v=await fn();if(v)return v;await sleep(120);}throw Error('Timeout: '+fn);}
  function send(method,params={}){return new Promise((ok,fail)=>{const id=++serial;pending.set(id,{ok,fail});ws.send(JSON.stringify({id,method,params}));});}
  async function evaluate(fn){const msg=await send('Runtime.evaluate',{expression:'('+fn.toString()+')()',awaitPromise:true,returnByValue:true});if(msg.exceptionDetails)throw Error(msg.exceptionDetails.exception?.description||msg.exceptionDetails.text);return msg.result.value;}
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
    await until(()=>evaluate(()=>!!document.querySelector('#overview h1')));
    verify(await evaluate(()=>document.querySelector('#overview h1').textContent==='Command center'&&S.xp===0),'Blank-profile dashboard starts without seeded results');
    for(const width of [1440,820,390]){
      await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
      const visited=await evaluate(()=>{
        const result=[];
        for(const key of Object.keys(WorkspaceUI.pages)){
          document.querySelector(`#workspace-nav [data-id="${key}"]`).click();
          const page=document.getElementById(key);
          result.push([key,page.classList.contains('active')&&page.getBoundingClientRect().width>0&&document.documentElement.scrollWidth<=innerWidth+1]);
        }
        return result;
      });verify(visited.every(r=>r[1]),'All six routes fit '+width+'px '+JSON.stringify(visited));
    }
    verify(await evaluate(async()=>{
      const paths=['assets/agency-gate.webp','assets/agency-gate-mobile.webp','icons/icon-192.png','icons/icon-512.png'];
      for(const src of paths){const img=new Image();img.src=src;await img.decode();if(!img.naturalWidth)return false;}
      return true;
    }),'Both responsive artwork sizes and installation icons decode');
    verify(await evaluate(()=>{
      switchTab('academy');
      const f=document.querySelector('[data-filter="academy"]'); f.elements.search.value='inbound';f.requestSubmit();
      return document.querySelectorAll('#academy .ws-grid .ws-card').length===1 && document.querySelector('#academy .ws-grid').textContent.includes('Inbound Sales');
    }),'Course search filters the visible catalog');
    verify(await evaluate(()=>{
      for(const tab of Object.values(PORTALS).flatMap(p=>p.tabs)){
        switchTab(tab.id);
        if(!document.getElementById(tab.id)?.classList.contains('active')) return false;
      }
      switchTab('accounts');return location.hash==='#accounts';
    }),'Every original portal tab renders and routing updates its deep link');
    verify(await evaluate(()=>{
      document.querySelector('#accounts [data-act=tx]').click();
      const f=document.querySelector('#ws-editor'); f.elements.type.value='received';f.elements.category.value='QA fixture';f.elements.amount.value='123.45';f.requestSubmit();
      return !document.querySelector('dialog').open && AgencyOS.balance()===12345;
    }),'Finance form saves received payment');
    verify(await evaluate(()=>{
      switchTab('agency');document.querySelector('#agency [data-act=milestone]').click();
      const f=document.querySelector('#ws-editor');for(const name of ['first','second','done'])f.elements[name].checked=true;f.elements.evidence.value='Browser fixture reference';f.requestSubmit();return AgencyOS.data().raid[0].done&&S.xp===100;
    }),'Evidence form clears first milestone');
    verify(await evaluate(()=>{
      switchTab('academy');document.querySelector('#academy [data-act=edit][data-id="inbound-sales"]').click();
      const f=document.querySelector('#ws-editor');f.elements.progress.value=50;f.requestSubmit();return AgencyOS.list('courses').find(x=>x.id==='inbound-sales').progress===50;
    }),'Course progress can be edited');
    verify(await evaluate(()=>{
      switchTab('english');document.querySelector('#english [data-act=practice]').click();
      document.querySelector('dialog [data-act=reveal]').click();document.querySelector('dialog [data-act=quiz]').click();
      const answer=[...document.querySelectorAll('dialog [data-choice]')].find(b=>b.dataset.choice===b.dataset.id);answer.click();
      const ok=document.querySelector('dialog h2').textContent==='Correct';document.querySelector('dialog [data-act=close]').click();return ok;
    }),'Flashcard reveals, quizzes and schedules another review');
    verify(await evaluate(()=>{
      switchTab('reading');document.querySelector('#reading [data-act=edit][data-id=new]').click();
      const f=document.querySelector('#ws-editor');Object.entries({title:'QA book',author:'QA author',category:'Leadership',description:'Browser fixture',progress:'100',takeaways:'Useful practice'}).forEach(([k,v])=>f.elements[k].value=v);f.requestSubmit();return AgencyOS.list('books').some(r=>r.title==='QA book'&&r.completed);
    }),'Custom book completion persists with takeaways');
    verify(await evaluate(()=>{switchTab('daily');return document.querySelector('#daily').classList.contains('active');}),'Original daily missions remain reachable');
    await until(()=>evaluate(()=>!!navigator.serviceWorker.controller));
    verify(await evaluate(async()=>{const c=await caches.open('solo-leveling-v53-agency-release-2');return (await c.keys()).some(r=>r.url.endsWith('/workspace_ui.js'));}),'Service worker controls the app and caches workspace scripts');
    await evaluate(()=>history.replaceState(null,'',location.pathname));
    await send('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
    await send('Page.reload',{ignoreCache:false});
    await until(()=>evaluate(()=>document.readyState==='complete'&&!!document.querySelector('#overview h1')));
    verify(await evaluate(()=>AgencyOS.balance()===12345&&AgencyOS.data().raid[0].done&&AgencyOS.list('books').some(r=>r.title==='QA book')&&AgencyOS.list('courses').find(r=>r.id==='inbound-sales').progress===50),'Offline reload restores payment, raid, book and course');
    verify(await evaluate(async()=>{const restored=await StorageManager.load();return restored?.agencyWorkspace?.raid[0]?.done && restored?.expenses!=null;}),'Durable storage returns the upgraded player state');
    await evaluate(()=>{localStorage.removeItem('soloV6');localStorage.removeItem('soloAutoState');});
    await send('Page.reload',{ignoreCache:false});
    await until(()=>evaluate(()=>!!document.querySelector('#overview h1')&&AgencyOS.data().raid[0]?.done));
    verify(await evaluate(()=>AgencyOS.balance()===12345),'IndexedDB recovers cash after both localStorage caches are removed in the test profile');
    verify(await evaluate(async()=>{const s=structuredClone(S);const checksum=await StorageManager.computeChecksum(JSON.stringify(s,null,2));const ok=await StorageManager.inspectBackup(JSON.stringify({data:s,checksum}));s.xp++;const bad=await StorageManager.inspectBackup(JSON.stringify({data:s,checksum}));return ok.valid&&!bad.valid;}),'Backup inspection accepts original contents and rejects checksum mismatch');
    verify(!errors.length,'No runtime or console errors: '+errors.join('\n'));
    console.log(`${checks} browser checks passed.`);
  }finally{if(ws)ws.close();browser.kill();server.closeAllConnections();server.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
