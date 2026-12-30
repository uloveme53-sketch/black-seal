/* محرك الصوت: موسيقى مولّدة على مقامات (حجاز، صبا، نهاوند، كرد) ومؤثرات */
const AU=(()=>{
'use strict';
let ac=null,out,mbus,sbus,rev,nb,timer=null,mode=null,act=0,want={m:'home',a:0},step=0,nextT=0,fade=0;
const VOL=.8;
const SC={hijaz:[0,100,400,500,700,800,1000],saba:[0,150,300,400,700,800,1000],naha:[0,200,300,500,700,800,1100],kurd:[0,100,300,500,700,800,1000]};
const KEY=[{s:'hijaz',f:146.83},{s:'saba',f:138.59},{s:'naha',f:130.81}];
const MODES={none:{bpm:60},
 home:{bpm:56,pad:1,ney:1,nd:.5,oud:.45,od:.22,key:{s:'kurd',f:146.83}},
 map:{bpm:66,pad:.9,oud:.7,od:.42,ney:.5,nd:.25,dr:'D.....k.',dv:.3},
 fight:{bpm:94,pad:.5,oud:.9,od:.62,bass:.8,dr:'DT.TD.T.',dv:.75},
 elite:{bpm:104,pad:.5,oud:.95,od:.7,bass:.9,dr:'DT.DD.Tk',dv:.85,ney:.6,nd:.3},
 boss:{bpm:116,pad:.7,oud:1,od:.78,bass:1,dr:'DkTkDDTk',dv:.95,ney:.8,nd:.4,low:1}};
function rng(s){return()=>{s=(s+0x6D2B79F5)|0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function init(ctx){ac=ctx;const sr=ac.sampleRate;
 out=ac.createDynamicsCompressor();out.threshold.value=-16;out.knee.value=10;out.ratio.value=4;out.attack.value=.005;out.release.value=.2;out.connect(ac.destination);
 const n=sr*2.4|0,ib=ac.createBuffer(2,n,sr);for(let ch=0;ch<2;ch++){const d=ib.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6);}
 rev=ac.createConvolver();rev.buffer=ib;const rg=ac.createGain();rg.gain.value=.5;rev.connect(rg).connect(out);
 mbus=ac.createGain();mbus.gain.value=0;mbus.connect(out);const ms=ac.createGain();ms.gain.value=.38;mbus.connect(ms).connect(rev);
 sbus=ac.createGain();sbus.gain.value=1.25;sbus.connect(out);const ss=ac.createGain();ss.gain.value=.15;sbus.connect(ss).connect(rev);
 nb=ac.createBuffer(1,sr,sr);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;}
const T=()=>ac.currentTime;
function tone(f,d,type,v,f2,at=0,dst=sbus){const t=T()+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02,d/4));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(dst);o.start(t);o.stop(t+d+.05);}
function nz(t,d,v,fr,q,fr2,dst,type='bandpass'){const s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();s.buffer=nb;s.loop=true;f.type=type;f.frequency.setValueAtTime(fr,t);if(fr2)f.frequency.exponentialRampToValueAtTime(fr2,t+d);f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(g).connect(dst);s.start(t,Math.random()*.5);s.stop(t+d+.02);}
/* آلات */
function oud(f,t,v,dst=mbus){const o=ac.createOscillator(),o2=ac.createOscillator(),g2=ac.createGain(),fl=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*2.004;g2.gain.value=.4;fl.type='lowpass';fl.Q.value=2.2;fl.frequency.setValueAtTime(Math.min(7000,f*10),t);fl.frequency.exponentialRampToValueAtTime(f*1.5,t+.45);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+1.15);o.connect(fl);o2.connect(g2).connect(fl);fl.connect(g).connect(dst);o.start(t);o2.start(t);o.stop(t+1.2);o2.stop(t+1.2);}
function ney(f,t,d,v,dst=mbus){const o=ac.createOscillator(),o3=ac.createOscillator(),g3=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain();o.type='sine';o3.type='triangle';o.frequency.setValueAtTime(f*.982,t);o.frequency.linearRampToValueAtTime(f,t+.13);o3.frequency.value=f*2;g3.gain.value=.16;l.frequency.value=5.1;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.011,t+d*.7);l.connect(lg).connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.15);g.gain.setValueAtTime(v,t+d*.75);g.gain.linearRampToValueAtTime(.0001,t+d+.3);o.connect(g);o3.connect(g3).connect(g);g.connect(dst);[o,o3,l].forEach(x=>{x.start(t);x.stop(t+d+.35);});nz(t,d*.8,v*.35,f*2,3,null,dst);}
function pad(f,t,d,v){const fl=ac.createBiquadFilter(),g=ac.createGain();fl.type='lowpass';fl.frequency.value=460;fl.Q.value=.6;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.4);g.gain.linearRampToValueAtTime(.0001,t+d);fl.connect(g).connect(mbus);[-8,8].forEach(c=>{const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=c;o.connect(fl);o.start(t);o.stop(t+d+.05);});}
function dum(t,v){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(135,t);o.frequency.exponentialRampToValueAtTime(46,t+.17);g.gain.setValueAtTime(.55*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.34);o.connect(g).connect(mbus);o.start(t);o.stop(t+.36);nz(t,.03,.3*v,900,.8,null,mbus);}
function tek(t,v){nz(t,.07,.34*v,2900,1.3,null,mbus);const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=610;g.gain.setValueAtTime(.12*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.05);o.connect(g).connect(mbus);o.start(t);o.stop(t+.06);}
function bass(f,t,v){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.5);o.connect(g).connect(mbus);o.start(t);o.stop(t+.52);}
/* لحن */
function fq(k,deg,oct=0){const s=SC[k.s],n=((deg%7)+7)%7;return k.f*Math.pow(2,Math.floor(deg/7)+oct+s[n]/1200);}
function phrase(seed,dens){const r=rng(seed);let d=[0,2,4,4,7][r()*5|0];const o=[];
 for(let b=0;b<4;b++)for(let s=0;s<8;){if(r()<dens||(s===0&&b%2===0)){let len=r()<.3?1:r()<.6?2:r()<.8?3:4;if(s+len>8)len=8-s;d+=(r()<.5?-1:1)*(r()<.75?1:2);d=Math.max(-2,Math.min(9,d));if(b===3&&s+len>=6){d=r()<.6?0:4;len=8-s;}o.push({t:b*8+s,d,len});s+=len;}else s++;}
 return o;}
const cache={};const ph=(k,seed,dens)=>cache[k+seed]||(cache[k+seed]=phrase(seed,dens));
function sched(){const M=MODES[mode],sd=60/M.bpm/2,t=nextT,n=step,bar=n>>3,s=n&7,k=M.key||KEY[act];
 if(M.pad&&s===0){[[0,4],[0,4],[3,7],[0,4],[0,4],[-1,4],[3,7],[0,4]][bar%8].forEach(d=>pad(fq(k,d,-1),t,sd*8+.7,.05*M.pad));pad(fq(k,0,-2),t,sd*8+.7,.07*M.pad);}
 if(M.dr){const ch=M.dr[s];if(ch==='D')dum(t,M.dv);else if(ch==='T')tek(t,M.dv*.8);else if(ch==='k')tek(t,M.dv*.35);if(M.bass&&ch==='D')bass(fq(k,bar%4===2?3:0,-2),t,.2*M.bass);}
 if(M.low&&s%2===1)bass(fq(k,0,-2),t,.08);
 const G=bar>>2,seed=(mode.length*131+act*17+(G>>2)*7+[0,0,1,0][G%4])*1000;
 if(M.oud)ph('o',seed+1,M.od).forEach(x=>{if(x.t===n%32){oud(fq(k,x.d),t,.15*M.oud);if(x.len>=3&&M.bpm>80)oud(fq(k,x.d),t+sd*1.5,.065*M.oud);}});
 if(M.ney)ph('n',seed+2,M.nd).forEach(x=>{if(x.t===n%32&&x.len>=2)ney(fq(k,x.d,1),t,sd*x.len*1.1,.05*M.ney);});
 step++;nextT+=sd;}
const vol=()=>meta.mus?VOL:0;
function sw(now){mode=want.m;act=want.a;step=0;nextT=now+.1;fade=0;mbus.gain.cancelScheduledValues(now);mbus.gain.setTargetAtTime(vol(),now,.25);}
function tick(){if(!ac||ac.state!=='running'||!meta.mus)return;const now=T();
 if(want.m!==mode||want.a!==act){if(mode===null||mode==='none')sw(now);else if(!fade){fade=now+.5;mbus.gain.setTargetAtTime(0,now,.12);return;}else if(now<fade)return;else sw(now);}
 if(mode==='none')return;if(nextT<now)nextT=now+.05;while(nextT<now+.4)sched();}
function boot(){if(!ac){try{init(new(window.AudioContext||window.webkitAudioContext)());}catch(e){return null;}}if(ac.state==='suspended'&&!document.hidden)ac.resume();return ac;}
const SF={
 card:()=>nz(T(),.09,.55,3200,.8,1100,sbus),
 draw:()=>nz(T(),.06,.1,4200,.8,2000,sbus),
 hit:()=>{nz(T(),.11,.5,5200,.7,1300,sbus);nz(T()+.03,.14,.5,800,.7,200,sbus);tone(150,.18,'triangle',.32,50);},
 big:()=>{nz(T(),.14,.6,4200,.6,900,sbus);nz(T()+.04,.34,.8,500,.5,100,sbus);tone(92,.45,'triangle',.5,30);},
 block:()=>{tone(523,.14,'square',.09,494);tone(784,.2,'triangle',.15,740);nz(T(),.07,.5,3600,3,null,sbus);},
 poison:()=>[0,.06,.13].forEach((a,i)=>tone(260+i*90,.1,'sine',.1,420+i*120,a)),
 echo:s=>{nz(T(),.12,.5,260,1,90,sbus);if(s==='bone'){tone(330,.28,'triangle',.22,300);tone(660,.14,'sine',.1);nz(T(),.05,.4,1300,5,null,sbus);}else if(s==='shadow'){nz(T(),.55,.3,700,2,2600,sbus);tone(587,.7,'sine',.09,554);tone(880,.6,'sine',.04,831,.1);}else{tone(98,1,'sine',.3);tone(196,.8,'triangle',.16);tone(294,.6,'sine',.06,0,.04);}},
 hurt:()=>{tone(110,.3,'sawtooth',.22,45);nz(T(),.2,.8,400,.6,120,sbus);},
 up:()=>{tone(392,.25,'triangle',.14);tone(587,.35,'triangle',.14,0,.1);},
 coin:()=>{tone(1250,.09,'square',.07);tone(1680,.18,'square',.07,0,.07);},
 tap:()=>tone(330,.05,'triangle',.14),
 die:()=>{tone(180,.5,'sawtooth',.1,38);nz(T(),.45,.35,700,.6,90,sbus);},
 turn:()=>tone(120,.2,'sine',.16,70),
 win:()=>{const k=KEY[act]||KEY[0];[0,2,4,7].forEach((d,i)=>oud(fq(k,d),T()+i*.16,.2,sbus));[0,4,7].forEach(d=>oud(fq(k,d,-1),T()+.75,.15,sbus));},
 lose:()=>{const k=KEY[act]||KEY[0];[4,3,1,0].forEach((d,i)=>ney(fq(k,d),T()+i*.55,.6,.11,sbus));tone(73,2.4,'sine',.2,55,.4);}};
/* موسيقى مسجّلة: ثلاثة مقاطع تتبادل بتلاشٍ */
const MUS=(()=>{const TR={},MV=.5;let want=null,cur=null,iv=null,blocked=false;
 const trackOf=(m,a)=>m==='boss'?(a===3?'seal':'boss'):(m==='fight'||m==='elite')?(a===3?'heart':'fight'):m==='none'?null:'map';
 function el(k){if(!TR[k]){const a=new Audio('snd/mus_'+k+'.mp3');a.loop=true;a.preload='auto';a.volume=0;TR[k]=a;}return TR[k];}
 function step(){const tgt=meta.mus&&!document.hidden?want:null;let busy=false;if(tgt)el(tgt);
  for(const k in TR){const a=TR[k],goal=k===tgt?MV:0;if(a.volume<goal){a.volume=Math.min(goal,a.volume+.04);busy=true;}else if(a.volume>goal){a.volume=Math.max(0,a.volume-.05);busy=true;}
   if(a.volume===0&&k!==tgt&&!a.paused)a.pause();}
  if(tgt&&!blocked){const a=TR[tgt];if(a.paused){if(cur!==tgt&&tgt!=='map')try{a.currentTime=0;}catch(e){}const p=a.play();if(p&&p.catch)p.catch(()=>{blocked=true;});}cur=tgt;}
  if(!busy||blocked){clearInterval(iv);iv=null;}}
 function kick(){if(!iv)iv=setInterval(step,60);}
 function hush(){for(const k in TR){TR[k].pause();TR[k].volume=0;}}
 return{set(m,a){want=trackOf(m,a);kick();},kick,hush,unblock(){blocked=false;kick();}};})();
/* أصوات الوحوش المسجّلة */
const VO={};
function vo(n){if(!VO[n]){const a=new Audio('snd/sfx_'+n+'.mp3');a.preload='auto';a.preservesPitch=false;a.webkitPreservesPitch=false;VO[n]=a;}return VO[n];}
function voice(n,v=1,r=1){if(!meta.snd||document.hidden||window.FAST)return;try{const a=vo(n);a.pause();a.currentTime=0;a.volume=Math.min(1,v);a.playbackRate=r;const p=a.play();if(p&&p.catch)p.catch(()=>{});}catch(e){}}
document.addEventListener('pointerdown',()=>{if(meta.snd||meta.mus)boot();MUS.unblock();},{capture:true});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume();if(document.hidden)MUS.hush();else MUS.kick();});
window.onHide=()=>{MUS.hush();for(const k in VO)VO[k].pause();if(ac)ac.suspend();};window.onShow=()=>{if(ac)ac.resume();MUS.kick();};
return{boot,set(m,a=0){act=a;MUS.set(m,a);},refresh(){MUS.kick();},voice,pre(l){if(!window.FAST)l.forEach(vo);},
 sfx(k,a){if(meta.snd&&!document.hidden&&boot()&&SF[k])SF[k](a);},keys:Object.keys(SF),
 _t:{init,sched,go(m,a){mode=m;act=a;step=0;nextT=.05;mbus.gain.value=VOL;},next:()=>nextT,all:SF,ctx:c=>{ac=c;}}};
})();
const sfx=(k,a)=>AU.sfx(k,a);
function vib(n){if(meta.vib&&navigator.vibrate)try{navigator.vibrate(n);}catch(e){}}
