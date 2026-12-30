from playwright.sync_api import sync_playwright
BOT='''async(cfg)=>{window.FAST=1;const log={wins:0,loses:0,scr:{},fights:0};const Z=ms=>new Promise(r=>setTimeout(r,ms));meta.tut2=true;meta.snd=false;meta.mus=false;
for(let g=0;g<cfg.n;g++){ACT.start();let idle=0,last='';
 for(let s=0;s<6000;s++){
  if(!run){const w=!!document.querySelector('.scr h2')?.textContent.match(/انكسر|سقط حامل/);log[w?'wins':'loses']++;break;}
  if(cfg.god){run.hp=run.max;}
  if(c){ if(busy){await Z(1);if(++idle>4000)return{stuck:'busy',log};continue;} idle=0;
    if(cfg.god){c.str=Math.max(c.str,14);}
    const p=c.hand.filter(x=>G.canPlay(c,x));if(p.length&&Math.random()<.95){const x=p[Math.floor(Math.random()*p.length)],a=G.alive(c);await tryPlay(x.u,a[Math.floor(Math.random()*a.length)].i);}else await ACT.end();continue;}
  const k=run.pend?.k||'map';log.scr[k]=(log.scr[k]||0)+1;
  if(Math.random()<.04&&k!=='map'&&!document.querySelector('.ov')){run=JSON.parse(localStorage.getItem('bs_run'));G.fixUid(run);resume();}
  const root=document.querySelector('.ov')||app;let b=[...root.querySelectorAll('[data-a]:not([disabled])')].filter(x=>!['deck','menu','relic','seal','help','home','retut','tskip','tnext'].includes(x.dataset.a)&&!x.closest('.sold'));
  if(!b.length)return{stuck:'nobtn '+k,html:app.innerText.slice(0,300),log};
  b[Math.floor(Math.random()*b.length)].click();
  if(++idle>800)return{stuck:'idle '+k,log};if(k==='map')idle=0;
  await Z(0);
 }}
return log;}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def pg(w=384,h=800):
        x=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,has_touch=True,is_mobile=True);g=x.new_page();g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)));g.goto('file:///home/claude/game/dist/index.html');return g
    g=pg();print('god',g.evaluate(BOT,{'n':12,'god':True}),g.er[:5]);print('normal',g.evaluate(BOT,{'n':25,'god':False}),g.er[:5])
    # لمس وسحب حقيقي
    g=pg();g.evaluate("()=>{meta.tut2=true;meta.in={blood:1,bone:1,shadow:1,seer:1,mage:1};ACT.start();run.act=1;run.floor=3;run.pend={k:'fight'};for(let i=0;i<80;i++){fight('fight');if(c.en.length===2&&c.hand.some(x=>x.id==='strike'))break}}");g.wait_for_timeout(400)
    S=lambda n:g.screenshot(path='/home/claude/vid/'+n+'.png')
    S('t1');q=g.evaluate("()=>{const u=c.hand.find(x=>x.id==='strike').u,r=document.querySelector(`.card[data-u=\"${u}\"]`).getBoundingClientRect(),f=document.querySelector('.foe[data-i=\"1\"]').getBoundingClientRect();return{x:r.left+18,y:r.top+80,fx:f.left+f.width/2,fy:f.top+250,hp:c.en.map(e=>e.hp),n:c.hand.length}}")
    g.mouse.move(q['x'],q['y']);g.mouse.down();g.mouse.move(q['x']+20,q['y']-60,steps=4);g.mouse.move(q['fx'],q['fy'],steps=6);S('t2');g.mouse.up();g.wait_for_timeout(180);S('t3');g.wait_for_timeout(700)
    print('drag',q['hp'],q['n'],g.evaluate("()=>[c.en.map(e=>e.hp),c.hand.length]"))
    u=g.evaluate("()=>c.hand.find(x=>x.id==='guard')?.u");
    if u:
        r=g.evaluate("u=>{const r=document.querySelector(`.card[data-u=\"${u}\"]`).getBoundingClientRect();return[r.left+15,r.top+60]}",u);g.touchscreen.tap(*r);g.wait_for_timeout(350);r=g.evaluate("u=>{const r=document.querySelector(`.card[data-u=\"${u}\"]`).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",u);g.touchscreen.tap(*r);g.wait_for_timeout(600);print('tap block',g.evaluate("()=>c.block"))
    g.tap('[data-a=end]');g.wait_for_timeout(3500);print('turn',g.evaluate("()=>[c.turn,run.hp,busy]"))
    g.reload();g.wait_for_timeout(300);S('t4');g.tap('[data-a=cont]');g.wait_for_timeout(300);print('resumed',g.evaluate("()=>[!!c,run.pend]"),'back',g.evaluate("()=>[onBack(),!!document.querySelector('.ov'),onBack(),!!document.querySelector('.ov')]"),g.er)
    for n,(w,h) in {'v1':(320,568),'v2':(360,640),'v3':(412,915),'v4':(800,1100)}.items():
        g=pg(w,h);g.evaluate("()=>{meta.tut2=true;meta.in={blood:1,bone:1,shadow:1,seer:1,mage:1};ACT.start();run.relics=['skull'];run.act=2;run.floor=3;run.pend={k:'fight'};for(let i=0;i<60;i++){fight('fight');if(c.en.length===2)break}c.last='shadow';c.en[0].poison=4;c.block=5;draw()}");g.wait_for_timeout(600);S(n)
        g.evaluate("()=>{c=null;run.pend={k:'reward',type:'boss',w:G.rewards(run,'boss')};reward()}");g.wait_for_timeout(200);S(n+'r');print(n,g.er)
    b.close()
