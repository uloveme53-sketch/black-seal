const G=require('./src/engine.js');if(process.env.V)eval(process.env.V);if(process.env.IMP)G.setImp(+process.env.IMP);
// لاعب آلي متوسط: يقيّم كل بطاقة بخطوة واحدة للأمام
function incoming(run,c){return G.alive(c).reduce((s,e)=>s+(e.mv.a?G.foeHit(run,c,e)*(e.mv.t||1):0),0);}
function score(run,c){ if(c.over==='win')return 1e6+run.hp*10; if(c.over==='lose')return-1e6;
  const inc=incoming(run,c),take=Math.max(0,inc-c.block);let s=-take*1.6+Math.min(c.block,inc)*.1+run.hp*1.6;
  if(take>=run.hp)s-=500;
  G.alive(c).forEach(e=>{s-=e.hp+15;s+=Math.min(e.hp,e.poison*(e.poison+1)/2)*.7+e.vuln*2.5+e.weak*2-e.block*.5;});
  s+=c.str*7+c.thorns*4+Object.entries(c.pw).reduce((a,[k,v])=>a+({fort:10,glow:9,eye:9,watch:12,glowb:2,eyeb:2,watch1:3,ivory:20,black:22,rage:6,carn:10,vamp:8,spk:10,ctr:12,earm:10,tox:10,rotb:8}[k]||v*4),0)+c.energy*2.5+c.hand.length*1.2;if(run.hero==='gun'){s+=[3.5,c.pw.eye?4:0,2,3.5][c.ammo||0]+(c.pw.watch&&c.ammo>=(c.pw.watch1?1:2)?4:0);}s+=(c.sum||[]).reduce((n,x)=>n+x.t*({hound:6,imp:9,skel:4,bgolem:9,sraven:5,wraith:9,fam:4,storm:9,phoenix:7,ally:7,bknight:9,bats:5,warlord:7,totem:6,archer:5,turtle:7,priest:7,spider:6,owl:3,djinn:14}[x.id]||0),0);return s;}
const cl=o=>JSON.parse(JSON.stringify(o));
function fight(run,type){const c=G.startCombat(run,type);
  while(!c.over&&c.turn<60){
    for(;;){let best=null,bs=score(run,c)-c.energy*2.5-0;
      for(const h of c.hand){if(!G.canPlay(c,h))continue;const d=G.def(h);
        for(const t of d.target==='one'?G.alive(c).map(e=>e.i):[0]){const r2=cl(run),c2=cl(c);c2.ev=[];G.play(r2,c2,h.u,t);const s=score(r2,c2)-c2.energy*0;if(s>bs+.01){bs=s;best=[h.u,t];}}}
      if(!best)break;G.play(run,c,...best);c.ev=[];if(c.over)break;}
    if(c.over)break;G.endTurn(run,c);c.en.forEach((e,i)=>G.enemyAct(run,c,i));G.endRound(run,c);c.ev=[];
  }
  if(!c.over)c.over='lose';return c;}
const val={common:1,uncommon:2,rare:3};
function go(seed,lvl){const run=G.newRun(seed,lvl,process.argv[4],+process.argv[5]||3,+process.env.PL||0,[],process.env.SK?process.env.SK.split(','):undefined);let turns=0,fights=0;
  for(;;){const o=G.options(run);
    const pref=n=>({fight:3,event:3,shop:run.gold>90?4:1,rest:run.hp<run.max*.6?6:2,elite:run.hp>run.max*.7?5:0,chest:6,boss:1})[n.type];
    const n=o.sort((a,b)=>pref(b)-pref(a))[0];run.floor=n.f;run.lane=n.x;
    if(['fight','elite','boss'].includes(n.type)){const c=fight(run,n.type);turns+=c.turn;fights++;const fin=()=>{const cn={};let t=0;run.deck.forEach(d=>{const z=G.C[d.id].seal;if(z){cn[z]=(cn[z]||0)+1;t++;}});global.TS=(global.TS||0)+Math.max(...Object.values(cn))/t;global.TN=(global.TN||0)+1;};if(c.over==='lose'){fin();return{win:0,act:run.act,f:n.f,at:c.en.map(e=>e.id).join('+'),turns,fights};}
      if(n.type==='boss'&&run.act>=run.last){fin();return{win:1,act:3,hp:run.hp,turns,fights,deck:run.deck.length};}
      const w=G.rewards(run,n.type);if(w.relics[0])G.gainRelic(run,w.relics[0]);
      const cn={};run.deck.forEach(d=>{const z=G.C[d.id].seal;if(z)cn[z]=(cn[z]||0)+1;});const top=Object.keys(cn).sort((a,b)=>cn[b]-cn[a])[0];const sc=x=>val[G.C[x.id].rar]*10+(G.C[x.id].seal===top?3:0);if(w.imp)global.IH=(global.IH||0)+(w.imp.i>=0?1:0),global.IA=(global.IA||0)+1;global.RW=(global.RW||0)+(n.type==='fight'?1:0);
      const k=w.cards.sort((a,b)=>sc(b)-sc(a))[0];if(run.deck.length<22)run.deck.push(G.mk(k.id,k.up));
      if(n.type==='boss')G.nextAct(run);}
    else if(n.type==='rest'){if(run.hp<run.max*.65)G.heal(run,Math.ceil(run.max*.3));else{const u=run.deck.filter(G.canUp);if(u.length)u[u.length-1].up=true;}}
    else if(n.type==='chest')G.gainRelic(run,G.relicChoices(run,1)[0]);
    else if(n.type==='shop'){const s=G.shopStock(run);s.relics.forEach(r=>{if(run.gold>=r.price){run.gold-=r.price;G.gainRelic(run,r.id);}});if(run.gold>=s.remove){run.gold-=s.remove;run.removes++;const i=run.deck.findIndex(c=>c.id==='strike');if(i>=0)run.deck.splice(i,1);}}
    else {G.pickEvent(run);const u=run.deck.filter(G.canUp);if(u.length)u[0].up=true;}
  }}
const N=+process.argv[2]||150,lv=+process.argv[3]||0,res=[];for(let i=0;i<N;i++)res.push(go(1000+i*7919,lv));
const w=res.filter(r=>r.win);console.log('win%',(100*w.length/N).toFixed(1),'reached act2',res.filter(r=>r.act>=1).length/N,'act3',res.filter(r=>r.act>=2).length/N,'turns/fight',(res.reduce((a,r)=>a+r.turns,0)/res.reduce((a,r)=>a+r.fights,0)).toFixed(1));
const d={};res.filter(r=>!r.win).forEach(r=>d[r.act+':'+r.at]=(d[r.act+':'+r.at]||0)+1);console.log(Object.entries(d).sort((a,b)=>b[1]-a[1]).slice(0,12).join(' | '));

if(process.env.IMP)console.log('top-seal share',(global.TS/global.TN).toFixed(3),'imprint fired',global.IA||0,'replaced',global.IH||0,'of',global.RW,'normal rewards');