/* خلفيات ومؤثرات بصرية وجزيئات */
const FX=(()=>{
'use strict';
const stone=(x,y,w,h,r=0)=>`<path transform="rotate(${r} ${x+w/2} ${y})" d="M${x} ${y}v${-h}q${w/2} ${-w*.75} ${w} 0v${h}z"/>`;
const TREE='M-5 0C-3-28-1-52-5-80L-26-106-7-94-10-128 1-100 22-122 7-86C10-52 8-28 11 0Z M-4-58L-30-70-4-50Z M6-66L32-86 7-58Z';
const tree=(x,y,s,fl)=>`<path transform="translate(${x} ${y}) scale(${fl?-s:s} ${s})" d="${TREE}"/>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function scene(a){
 return'<i class="fog"></i><i class="fog f2"></i>';
 let far='',near='',ex='';
 const stars=`<g class="st">${rep(24,i=>`<circle cx="${(i*73+11)%400}" cy="${(i*47+9)%140}" r="${i%3?.7:1.2}"/>`)}</g>`;
 if(a===0){
  far=`<path d="M0 232Q90 204 190 226T400 212V300H0Z"/>`+stone(24,228,20,26,-6)+stone(66,222,16,20,4)+stone(118,226,22,30,-3)+stone(284,222,20,26,5)+stone(330,218,24,34,-4)+tree(374,222,.95)+tree(12,230,.8,1)+tree(236,222,.42);
  near=`<path d="M0 266Q200 248 400 266V300H0Z"/>`+stone(-8,274,30,40,-8)+stone(368,274,30,46,7)+rep(9,i=>i>1&&i<7?'':`<path d="M${40+i*40} 272v-26l3-7 3 7v26z"/>`);ex=stars;
 }else if(a===1){
  far=`<path d="M0 214q22-26 46-8 20-30 50-6 26-22 52 0 30-28 60-2 24-24 52-2 28-26 58 0 26-22 82 6V300H0Z" opacity=".55"/>`+tree(44,246,1.25)+tree(352,250,1.35,1)+tree(206,236,.55);
  ex=stars+`<path class="fs" stroke-width="2" stroke-linecap="round" d="M26 0q4 40 0 66M50 0q-4 22 0 38M88 0q3 14 0 24M346 0q4 30 0 54M372 0q-5 50 0 84M312 0q3 16 0 28"/><path class="f" opacity=".5" d="M0 244H400V300H0Z"/><path class="ns" stroke-width="1.6" opacity=".7" stroke-linecap="round" d="M28 256h62M150 251h94M282 262h72M92 275h52M222 281h82M14 288h40"/><ellipse class="m" opacity=".12" cx="200" cy="262" rx="70" ry="5"/>`;
  near=`<path d="M0 300V252Q40 244 72 264T128 300ZM400 300V250Q362 242 330 262T276 300Z"/>`+rep(14,i=>{const L=i<7,x=L?8+i*13:400-8-(i-7)*13,y=206+((i*37)%38),dx=(L?1:-1)*(3+i%4);return`<path class="ns" stroke-width="2.4" stroke-linecap="round" d="M${x} 300Q${x} ${y+30} ${x+dx} ${y}"/>${i%2?`<ellipse cx="${x+dx}" cy="${y+2}" rx="3" ry="9"/>`:''}`;});
 }else{
  const win=x=>`<path class="m" opacity=".17" d="M${x} 236V104Q${x+25} 52 ${x+50} 104V236Z"/><path class="ns" stroke-width="3" d="M${x+25} 70V236M${x} 150H${x+50}"/><path class="m" opacity=".045" d="M${x} 236L${x-70} 300H${x+20}L${x+50} 236Z"/>`;
  ex=win(58)+win(175)+win(292)+`<path class="fs" stroke-width="2.5" stroke-dasharray="3 4" d="M132 0v74M268 0v96M30 0v40M370 0v52"/>`;
  far=`<path d="M0 236H400V300H0ZM118 236V0H152V236ZM248 236V0H282V236Z" opacity=".8"/><path d="M110 60H160V72H110ZM240 60H290V72H240Z"/>`;
  near=`<path d="M0 262H400V300H0ZM-14 300V0H24V300ZM376 300V0H414V300ZM-14 40H34V56H-14ZM366 40H414V56H366Z"/><path class="fs" stroke-width="1.2" opacity=".7" d="M0 276H400M200 262V300M110 262L70 300M290 262L330 300M30 262L-30 300M370 262L430 300"/>`;
 }
 return`<svg class="scn" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${ex}<g class="f">${far}</g><g class="n">${near}</g></svg><i class="fog"></i><i class="fog f2"></i>`;
}
function grain(){try{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
 for(let i=0;i<2600;i++){x.fillStyle=`rgba(${r()<.55?'70,45,12':'255,250,232'},${r()*.1})`;x.fillRect(r()*160,r()*160,1+r()*2,1+r()*2);}
 for(let i=0;i<30;i++){x.strokeStyle=`rgba(70,45,15,${.03+r()*.06})`;x.beginPath();const a=r()*160,b=r()*160;x.moveTo(a,b);x.quadraticCurveTo(a+30,b+r()*20-10,a+50+r()*40,b+r()*16-8);x.stroke();}
 document.documentElement.style.setProperty('--grain',`url(${c.toDataURL()})`);}catch(e){}}
/* جزيئات */
let cv,cx,P=[],kind='fly',last=0;
const K={ash:{c:'225,220,205',n:26},spore:{c:'175,205,95',n:24},ember:{c:'245,150,60',n:26},fly:{c:'235,185,95',n:16},rain:{c:'185,208,228',n:80}};
function spawn(w,h,any){const k=kind,p={x:Math.random()*w,y:any?Math.random()*h:(k==='ash'?-5:h+5),r:.8+Math.random()*1.6,a:.15+Math.random()*.4,ph:Math.random()*6.28,
 vx:k==='ash'?-.25-Math.random()*.3:(Math.random()-.5)*.2,vy:k==='ash'?.25+Math.random()*.4:k==='ember'?-.5-Math.random()*.8:k==='spore'?-.12-Math.random()*.25:(Math.random()-.5)*.15};
 if(k==='fly'&&!any){p.y=Math.random()*h;}if(k==='rain'){p.y=any?Math.random()*h:-14;p.x=Math.random()*(w+80);p.vx=-1.5;p.vy=9+Math.random()*5;p.a=.12+Math.random()*.2;}return p;}
function loop(t){requestAnimationFrame(loop);if(document.hidden||!cv)return;const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
 const dt=Math.min(50,t-last)/16;last=t;cx.clearRect(0,0,w,h);const k=K[kind];while(P.length<k.n)P.push(spawn(w,h,true));
 for(let i=0;i<P.length;i++){const p=P[i];if(kind==='rain'){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y>h+14||p.x<-14){P[i]=spawn(w,h,false);continue;}cx.strokeStyle=`rgba(${k.c},${p.a})`;cx.lineWidth=1;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*1.9,p.y-p.vy*1.9);cx.stroke();continue;}p.ph+=.03*dt;p.x+=(p.vx+Math.sin(p.ph)*.25)*dt;p.y+=p.vy*dt;
  if(p.y<-8||p.y>h+8||p.x<-8||p.x>w+8)P[i]=spawn(w,h,false);
  const a=p.a*(kind==='ash'?1:.55+.45*Math.sin(p.ph*2.3));cx.fillStyle=`rgba(${k.c},${a})`;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill();
  if(kind!=='ash'){cx.fillStyle=`rgba(${k.c},${a*.18})`;cx.beginPath();cx.arc(p.x,p.y,p.r*3.4,0,6.3);cx.fill();}}}
let tX=0,tY=0,gX=0,gY=0,tOn=false;function tiltTick(){tX+=(gX-tX)*.12;tY+=(gY-tY)*.12;const s=document.documentElement.style;s.setProperty('--tx',tX.toFixed(3));s.setProperty('--ty',tY.toFixed(3));if(Math.abs(gX-tX)>.004||Math.abs(gY-tY)>.004)requestAnimationFrame(tiltTick);else tOn=false;}
function tilt(e){if(e.gamma==null)return;const on=!(typeof meta!=='undefined'&&meta.tilt===false);const cl=v=>Math.max(-1,Math.min(1,v));gX=on?cl(e.gamma/22):0;gY=on?cl((e.beta-40)/22):0;if(!tOn){tOn=true;requestAnimationFrame(tiltTick);}}
function init(){grain();try{window.addEventListener('deviceorientation',tilt);}catch(e){}if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;cv=document.createElement('canvas');cv.id='pt';app.append(cv);cx=cv.getContext('2d');requestAnimationFrame(loop);}
function mood(k){if(k!==kind){kind=k;P=[];}}
/* مؤثرات */
function at(el){const r=el.getBoundingClientRect(),a=app.getBoundingClientRect();return{x:r.left-a.left+r.width/2,y:r.top-a.top+r.height/2,w:r.width,h:r.height};}
function add(html,ms){app.insertAdjacentHTML('beforeend',html);const e=app.lastElementChild;setTimeout(()=>e.remove(),ms);return e;}
function slash(el,col,big){if(!el)return;const p=at(el),s=Math.min(p.w,p.h)*(big?1.15:.85),r=-38+Math.random()*76+(Math.random()<.5?0:180);
 add(`<svg class="vfx sl" style="left:${p.x}px;top:${p.y}px;width:${s}px;height:${s}px;transform:translate(-50%,-50%) rotate(${r}deg);color:${col}" viewBox="-50 -50 100 100"><path d="M-48 7Q0-16 48-7Q0 3-48 7Z" fill="currentColor"/></svg>`,340);
 if(big)add(`<svg class="vfx sl" style="left:${p.x}px;top:${p.y}px;width:${s}px;height:${s}px;transform:translate(-50%,-50%) rotate(${r+68}deg);color:${col}" viewBox="-50 -50 100 100"><path d="M-48 7Q0-16 48-7Q0 3-48 7Z" fill="currentColor"/></svg>`,340);}
function bubbles(el){if(!el)return;const p=at(el);for(let i=0;i<7;i++)add(`<i class="vfx bb" style="left:${p.x+(Math.random()-.5)*p.w*.6}px;top:${p.y+(Math.random()-.2)*p.h*.4}px;width:${5+Math.random()*9}px;animation-delay:${i*45}ms"></i>`,900);}
function shield(el){if(!el)return;const p=at(el);add(`<div class="vfx shf" style="left:${p.x}px;top:${p.y}px">${ART.icon.block}</div>`,460);}
const SEALC={blood:'#d8432f',bone:'#e6d9b8',shadow:'#9a86dc'};
function ring(el,seal){if(!el)return;const p=at(el);[0,130].forEach(d=>add(`<i class="vfx rg" style="left:${p.x}px;top:${p.y}px;border-color:${SEALC[seal]||'#c9964f'};animation-delay:${d}ms"></i>`,800));
 const a=$('.arena');if(a){const q=at(a);add(`<div class="vfx eg" style="left:${q.x}px;top:${q.y}px;color:${SEALC[seal]}">${ART.icon[seal]||''}</div>`,700);}}
function shake(){app.classList.remove('shk');app.offsetWidth;app.classList.add('shk');setTimeout(()=>app.classList.remove('shk'),320);}
function burst(el,seal){if(!el||window.FAST)return;const p=at(el),col=SEALC[seal]||'#c9964f',n=seal==='shadow'?7:11;for(let i=0;i<n;i++){const a=Math.random()*6.283,d=(seal==='shadow'?26:46)+Math.random()*(seal==='shadow'?34:58),s=seal==='blood'?4+Math.random()*7:seal==='bone'?5+Math.random()*8:22+Math.random()*26;
  add(`<i class="vfx bu bu-${seal}" style="left:${p.x+(Math.random()-.5)*p.w*.3}px;top:${p.y+(Math.random()-.5)*p.h*.25}px;width:${s}px;height:${seal==='bone'?s*.45:s}px;background:${col};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d+(seal==='blood'?26:0)}px;--rt:${Math.random()*540-270}deg;animation-delay:${i*12}ms"></i>`,760);}}
/* مؤثرات الاستدعاء. نرسم كل شكل مرة قبل الحركة، ثم نحرك طبقته فقط. */
const summon=(()=>{
  const red='#ff473e', ivory='#ffe9ba', violet='#be88ff', gold='#ffbb42', green='#a6f74d', blue='#66dfff';
  const ink='#180e22';
  // المسارات بإحداثيات محلية من 0 إلى 100. الطبقة الثانية للتفاصيل الداخلية.
  const art={
    bite:['M10 17Q29 26 41 32L31 82Q13 57 10 17 M90 17Q71 26 59 32L69 82Q87 57 90 17','M16 26L32 35 29 62Z M84 26L68 35 71 62Z'],
    blaze:['M49 5Q76 23 68 48Q81 44 83 31C105 72 77 95 50 95C16 96 5 63 23 34Q28 48 36 46Q31 25 49 5','M52 34Q45 59 63 63L69 54Q79 77 53 89Q29 83 34 61L43 70Z'],
    shield:['M50 5Q64 16 89 18L86 54Q83 77 50 95Q17 77 14 54L11 18Q36 16 50 5','M50 15L50 85Q24 69 23 52L20 25Q37 24 50 15 M60 28L78 26 75 51Q73 63 60 72Z'],
    fist:['M14 48L10 29 24 12 75 10 89 23 90 48 82 54 81 72 68 88 35 88 18 75 10 54Z','M13 44L12 28 23 17 29 18 29 45Z M33 44V15H47V47Z M51 47V15H65V43Z M69 43V16L84 25V41Z M16 51L57 50 63 61 43 69 23 66Z M68 48L80 46 77 67 63 79 42 81 41 74 64 67Z'],
    feather:['M18 90Q6 32 86 7Q87 28 72 44L56 50 70 49Q61 66 40 71L50 71Q39 81 23 85Z','M14 94Q42 40 79 14Q43 49 21 95Z'],
    drop:['M50 5C47 24 19 51 19 67A31 29 0 0 0 81 67C81 48 54 22 50 5','M33 54Q22 74 43 81Q30 70 40 53Z'],
    cut:['M3 91Q31 28 97 8Q45 33 3 91Z','M16 68Q46 28 91 11Q50 30 16 68Z'],
    raven:['M10 10Q38 17 52 41Q78 12 96 15L82 30 91 29 65 43 80 42 58 55 59 66 69 76 51 71 39 83 43 66 36 52 8 42 21 39 5 26 19 28Z','M46 48L53 46 55 56Z'],
    wing:['M4 45Q24 14 46 39L43 31 50 35 57 31 54 39Q76 14 96 45Q76 43 75 57Q60 48 50 73Q40 48 25 57Q24 43 4 45','M16 38Q33 23 45 42Q31 31 16 38 M55 42Q67 23 84 38Q69 31 55 42'],
    flag:['M18 96V9Q50 26 89 12L75 40 91 65Q58 78 24 62V96Z','M28 22Q49 35 77 24L68 38Q49 42 28 32Z M29 50Q50 62 74 53L78 59Q53 69 29 57Z'],
    arrow:['M4 41L21 41 30 47 68 47 62 37 98 50 62 63 68 53 30 53 21 59 4 59 14 50Z','M21 49H80V51H21Z'],
    shell:['M4 73Q6 20 50 20Q94 20 96 73Q49 95 4 73Z','M10 68Q12 40 30 34L25 62Z M31 63L36 32 50 25 64 32 69 63 50 75Z M74 62L70 34Q88 40 90 68Z'],
    barb:['M30 92Q35 48 62 6L69 92Z','M42 82L59 30 52 82Z'],
    eyes:['M4 30Q22 30 46 49Q43 81 14 64Z M96 30Q78 30 54 49Q57 81 86 64Z','M25 40Q15 65 34 63Q40 52 25 40 M75 40Q85 65 66 63Q60 52 75 40'],
    palm:['M27 85L9 52Q8 44 15 46L32 60 20 24Q20 17 28 20L41 46 35 12Q35 3 44 8L54 43 54 10Q58 4 63 11L66 45 75 21Q81 15 85 24L78 65 67 89Z','M35 65Q56 44 69 57Q48 54 35 65 M39 72Q62 69 68 61Q65 71 39 72'],
    chain:['M5 46Q5 30 21 30H38Q54 31 54 47V53Q54 69 38 69H21Q5 69 5 53Z M15 47V52Q15 59 22 59H37Q44 59 44 52V47Q44 40 37 40H22Q15 40 15 47 M32 46H96V54H32Z','M11 40Q15 32 37 35L22 36Z M50 47H90V49H50Z'],
    broken:['M20 65L12 45Q7 24 28 17L50 10Q72 4 79 25L82 36 73 32 68 43 64 29Q61 20 51 24L34 30Q25 33 28 43L33 60 24 55Z M21 75L32 67Q37 82 52 77L68 70Q80 67 75 51L90 47Q98 75 75 83L56 91Q32 99 21 75','M20 34Q22 24 56 17L31 26Z']
  };
  function paint(canvas,kind,color){
    canvas.width=canvas.height=192;
    const g=canvas.getContext('2d');
    g.scale(1.92,1.92);
    g.lineJoin=g.lineCap='round';
    if(kind==='web'||kind==='bolt'||kind==='sight'){
      const path=kind==='bolt'?'M2 50L21 39 19 55 48 34 39 61 70 41 67 53 98 50 M48 34L53 17 65 11':
        kind==='sight'?'M42 12A39 39 0 0 0 12 42 M58 12A39 39 0 0 1 88 42 M12 58A39 39 0 0 0 42 88 M88 58A39 39 0 0 1 58 88 M43 50a7 7 0 1 0 14 0a7 7 0 1 0-14 0':
        'M12 86Q21 48 12 17 M12 86Q39 60 36 6 M12 86Q60 61 66 11 M12 86Q76 75 92 33 M12 86Q74 98 95 69 M16 39Q27 45 35 32Q45 46 59 34Q64 55 81 51Q69 68 79 80 M15 63Q25 69 29 56Q38 65 46 55Q50 70 64 68Q60 77 59 87';
      g.strokeStyle=color;g.lineWidth=kind==='web'?2:5;g.shadowColor=color;g.shadowBlur=8;
      g.stroke(new Path2D(path));
      if(kind==='bolt'){g.strokeStyle='white';g.lineWidth=1.8;g.stroke(new Path2D(path));}
      return;
    }
    const [outline,inside]=art[kind],dark=color===ink;
    const shade=g.createLinearGradient(20,0,75,98);
    shade.addColorStop(0,dark?'#513865':'#fffdea');shade.addColorStop(.44,color);shade.addColorStop(1,ink);
    const shape=new Path2D(outline);
    g.lineWidth=3;g.strokeStyle=dark?violet:ink;g.stroke(shape);
    g.fillStyle=shade;g.fill(shape,'evenodd');
    g.fillStyle=['shield','shell','eyes','fist'].includes(kind)?'#392741':'#fff9dd';
    g.fill(new Path2D(inside));
  }
  const offset=(p,x,y)=>({x:p.x+x,y:p.y+y});
  const angle=(p,q)=>Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
  const distance=(p,q)=>Math.hypot(q.x-p.x,q.y-p.y);
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const SUMFX={
    hound:   ['wolf',   f=>{f.fly('face',f.s,f.t,92,red,.08,.55,-22);f.mark('bite',f.t,92,red,.5);}],
    imp:     ['e_blood',f=>{
      f.fly('blaze',f.s,f.t,65,gold,.06,.49);
      f.mark('glow',f.t,150,gold,.43);
      f.each((p,t)=>{for(let i=-1;i<=1;i++)f.mark('blaze',offset(p,i*29,12),i?49:78,i?red:gold,t+.025*i);},.43,.17);
      f.bridge('trail',gold,.43,.65,17);
    }],
    skel:    ['skel',   f=>{f.fly('face',f.s,f.guard,53,ivory,.05,.5);f.shield(.46);}],
    bgolem:  ['golem',  f=>{
      const high=f.above(f.t);
      f.fly('stone',f.s,high,26,ivory,.04,.29);
      f.fly('fist',high,f.t,110,'#cfb99a',.22,.56);
      f.mark('fist',f.t,100,'#cfb99a',.46,.79);f.quake(.46);f.shield(.67);
    }],
    sraven:  ['crow',   f=>{
      f.fly('raven',f.s,f.t,94,ink,.03,.59,72);
      f.scatter('feather',f.t,ink,.48,5);f.drops(f.t,.53);
    }],
    wraith:  ['ghost',  f=>{
      f.each((p,t)=>{
        f.fly('mist',f.s,p,128,violet,.04,t+.12,23);
        for(let i=-1;i<=1;i++)f.mark('mist',offset(p,33*i,17*i),137,violet,t-.08);
        f.fade(p.el,t);
      },.43,.15);
    }],
    fam:     ['c_atk',  f=>{
      f.fly('face',f.s,f.t,70,violet,.04,.46,-36);
      for(let i=-1;i<=1;i++)f.mark('cut',offset(f.t,18*i,7*i),93,violet,.49+i*.12,.88+i*.06,-15);
    }],
    storm:   ['e_bone', f=>{
      const high=f.above(f.t);
      f.line('trail',f.s,high,blue,.06,.31,5);f.line('bolt',high,f.t,blue,.25,.69,86);
      f.bridge('bolt',blue,.42,.8,85);f.each((p,t)=>f.mark('glow',p,103,blue,t),.41,.16);
      f.line('bolt',f.last,f.bar,blue,.59,.85,49);f.barLight(blue,.7);
    }],
    phoenix: ['e_bone', f=>{
      const high=f.above(f.t);
      f.fly('face',f.s,high,66,gold,.03,.37,65);
      for(let i=0;i<4;i++)f.fly('blaze',high,f.t,56-8*i,i%2?red:gold,.26+.04*i,.58+.04*i,-38);
      f.fly('raven',high,f.t,85,gold,.22,.58,-38);
      f.feathers(.34);f.barLight(gold,.7);
    }],
    bknight: ['knight', f=>{
      const a=offset(f.t,-f.dir*75,15),b=offset(f.t,f.dir*38,-7);
      f.fly('face',f.s,a,66,red,.03,.36);f.fly('face',a,b,105,red,.26,.7);
      f.mark('cut',f.t,150,red,.46,.93,34);f.quake(.47);
    }],
    bats:    ['bat',    f=>{
      for(let i=-1;i<=1;i++){
        const p=offset(f.t,21*i,10*i);
        f.fly('wing',f.s,p,57,ink,.05+.03*i,.5,50*i);
        f.fly('wing',p,f.bar,46,ink,.45,.86,-39*i);
      }
      f.line('trail',f.t,f.bar,red,.46,.86,4);f.barLight(red,.72);
    }],
    warlord: ['c_power',f=>{
      f.fly('flag',f.s,f.guard,98,red,.05,.84);
      f.mark('ring',f.s,232,red,.24);f.barLight(red,.54);
    }],
    totem:   ['blood',  f=>{
      const radius=2*Math.max(...f.targets.map(p=>distance(f.s,p)),60);
      f.mark('ring',f.s,radius,red,.07,.91);f.mark('ring',f.s,radius*.96,red,.18);
      f.each((p,t)=>f.mark('glow',p,108,red,t),.56,0);
    }],
    archer:  ['c_atk',  f=>{
      f.mark('sight',f.t,78,ivory,.02,.55);
      f.line('trail',f.s,f.t,ivory,.29,.6,3);
      f.fly('arrow',f.s,f.t,103,ivory,.26,.59,0,angle(f.s,f.t));
      f.scatter('stone',f.t,ivory,.52,5);
    }],
    turtle:  ['bone',   f=>{
      f.fly('shell',f.s,f.guard,110,ivory,.06,.55);
      f.mark('shell',f.guard,139,ivory,.4);
      for(let i=-1;i<=1;i++)f.mark('barb',offset(f.guard,i*33,-33+10*Math.abs(i)),42,ivory,.57,.97,i*40);
      f.barLight(ivory,.52);
    }],
    priest:  ['c_skill',f=>{
      const high=f.above(f.guard);
      f.fly('glow',f.s,high,67,ivory,.02,.33);
      f.line('beam',high,f.bar,ivory,.2,.72,78);f.barLight(gold,.44);f.shield(.64);
    }],
    spider:  ['spider', f=>{
      f.each((p,t)=>{
        f.line('trail',f.s,p,violet,.12,t+.08,3);
        f.fly('web',f.s,p,98,ivory,.08,t+.1);
        f.mark('web',p,127,green,t);f.drops(p,t+.07);
      },.48,.08);
    }],
    owl:     ['wisp',   f=>{
      f.mark('eyes',f.s,68,violet,.02,.48);
      f.fly('glow',f.s,f.energy,43,gold,.23,.74,-37);
      f.mark('ring',f.energy,72,gold,.62);
    }],
    djinn:   ['shaman', f=>{
      f.each((p,t)=>{
        f.fly('mist',f.s,p,147,violet,.02,t+.14,33);
        f.fly('palm',offset(p,0,-72),p,118,violet,t-.27,t+.04,0,-17);
        f.mark('palm',p,125,violet,t-.03,.9,-17);
        f.mark('ring',p,123,violet,t);
      },.51,.08);
    }],
    ally:    ['warden', f=>{
      const a=angle(f.s,f.t),n=Math.ceil(distance(f.s,f.t)/24);
      for(let i=0;i<n;i++){
        const p=offset(f.s,(f.t.x-f.s.x)*i/n,(f.t.y-f.s.y)*i/n);
        f.mark('chain',p,34,ivory,.05+.37*i/n,.67+.18*i/n,a);
      }
      f.mark('broken',f.t,85,ivory,.47,.93,-21);f.scatter('stone',f.t,gold,.51,5);
    }]
  };
  function stage(layer,source,targets,color,ms,reduced){
    const s=at(source),bar=at($('.me .hpb')),energy=at($('.me .enr'));
    const guard=offset(bar,0,-89),t=targets[0]||guard,last=targets[targets.length-1]||guard;
    const dir=t.x>s.x?1:-1, animations=[],timers=[];
    const cue=(a,fn)=>timers.push(setTimeout(()=>{if(layer.isConnected)fn();},a*ms));
    const plan=(el,frames,a=0,b=1)=>{
      animations.push(el.animate(frames,{duration:(b-a)*ms,delay:a*ms,fill:'both'}));
    };
    const place=(el,p,w,h=w)=>{
      el.style.left=(p.x-w/2)+'px';el.style.top=(p.y-h/2)+'px';
      el.style.width=w+'px';el.style.height=h+'px';layer.append(el);
      return el;
    };
    function sprite(kind,p,w,col,h=w){
      const el=document.createElement(art[kind]||['web','bolt','sight'].includes(kind)?'canvas':'i');
      el.className='sum-piece sum-'+kind;
      el.style.color=col;
      if(el.tagName==='CANVAS')paint(el,kind,col);
      if(kind==='face')el.style.backgroundImage='url("'+$('img',source).getAttribute('src')+'")';
      return place(el,p,w,h);
    }
    function mark(kind,p,w,col,a,b=.99,r=0){
      const el=sprite(kind,p,w,col);
      const ring=kind==='ring',k=ring ? .58:.32;
      const frame=(offset,scale,opacity)=>({offset,transform:'rotate('+r+'deg) scale('+scale+')',opacity});
      plan(el,[frame(0,ring ? .14:.48,0),frame(.13,ring ? .32:.94,1),
        frame(k,ring?1:1.08,1),frame(1,ring?1.22:1.02,0)],a,b);
    }
    // Sample flight paths once and let the compositor interpolate them.
    function fly(kind,p,q,w,col,a,b,bend=0,rotation=0){
      const el=sprite(kind,p,w,col),frames=[];
      for(let i=0;i<=10;i++){
        const u=i/10,arc=4*u*(1-u),x=(q.x-p.x)*u+bend*arc,y=(q.y-p.y)*u-Math.abs(bend)*.35*arc;
        frames.push({transform:'translate('+x+'px,'+y+'px) rotate('+rotation+'deg) scale('+(.45+.55*u+.37*arc)+')',
          opacity:i===0||i===10?0:1});
      }
      plan(el,frames,a,b);
    }
    function line(kind,p,q,col,a,b,h){
      const w=distance(p,q),el=sprite(kind,offset(p,w/2,0),w,col,h);
      el.style.transformOrigin='0 50%';
      const rot='rotate('+angle(p,q)+'deg) ';
      plan(el,[{transform:rot+'scaleX(.03)',opacity:0},{offset:.13,opacity:1},
        {offset:.44,transform:rot+'scaleX(1)',opacity:1},{transform:rot+'scaleX(1)',opacity:0}],a,b);
    }
    function scatter(kind,p,col,a,count){
      for(let i=0;i<count;i++){
        const f=i/(count-1)-.5;
        fly(kind,p,offset(p,f*139,47-Math.abs(f)*117),kind==='feather'?33:9,col,a,.98,12*f,i*59);
      }
    }
    const barLight=(col,a)=>{
      const el=sprite('bar',bar,bar.w,col,bar.h);
      plan(el,[{opacity:0},{offset:.24,opacity:1},{opacity:0}],a,.99);
    };
    const f={s,t,dir,guard,last,bar,energy,targets,fly,line,mark,scatter,barLight,color,cue,
      above:p=>({x:p.x,y:Math.max(65,p.y-185)}),
      each(callback,a,step){targets.forEach((p,i)=>{p.when=a+i*step;callback(p,p.when);});},
      bridge(kind,col,a,b,h){targets.slice(1).forEach((p,i)=>line(kind,targets[i],p,col,a+i*.1,b+i*.1,h));},
      fade(el,a){plan(el,[{opacity:1},{opacity:.26},{opacity:.32},{opacity:1}],a,1);},
      drops(p,a){for(let i=-1;i<=1;i++)fly('drop',offset(p,i*24,-16),offset(p,i*28,42),26,green,a+i*.03,.98);},
      shield(a){mark('shield',guard,94,ivory,a);barLight(ivory,a);},
      quake(a){plan($('.fight'),[0,-5,4,-3,2,0].map(x=>({transform:'translate('+x+'px,'+x*.44+'px)'})),a,.92);},
      feathers(a){for(let i=-1;i<=1;i++)fly('feather',offset(guard,i*42,-57),offset(bar,i*41,0),44,gold,a+i*.04,.9,15,i*30);},
      flash(p,col,w){
        const el=sprite('glow',p,w,col);
        plan(el,[{opacity:0},{opacity:.66},{opacity:0}]);
      },
      announce(id){
        const name=document.createElement('b');
        name.className='sum-name';name.textContent=G.SUM[id].name;
        place(name,{x:clamp(s.x,78,layer.clientWidth-78),y:bar.y-24},150,26);
        const pulse=sprite('aura',s,s.w+6,color);
        plan(pulse,[{opacity:0},{opacity:1},{opacity:.8},{opacity:0}]);
        plan(name,[{opacity:0},{offset:.09,opacity:1},{offset:.83,opacity:1},{opacity:0}]);
        if(reduced)return;
        const frames=[1,1.36,1.19,1].map(scale=>({transform:'scale('+scale+')'}));
        plan(source,frames);plan(pulse,frames);
      },
      value(p,html,col,a,benefit=false){
        const el=document.createElement('b');
        el.className='sum-value'+(benefit?' sum-benefit':'');el.style.color=col;el.innerHTML=html;
        place(el,{x:clamp(p.x,47,layer.clientWidth-47),y:Math.max(30,p.y)},benefit?57:92,benefit?26:39);
        const frames=[{opacity:0},{offset:.015,opacity:1},{offset:.68,opacity:1},{opacity:0}];
        if(!reduced){
          frames[0].transform='scale(.84)';frames[1].transform='scale(1.08)';
          frames[3].transform=benefit?'scale(1)':'translateY(-16px) scale(1)';
        }
        plan(el,frames,a,1);
      },
      sound(key,a){cue(a,()=>sfx(key));},
      clear(){timers.forEach(clearTimeout);animations.forEach(x=>x.cancel());layer.remove();}
    };
    return f;
  }
  // Only advance the displayed bar. draw() reconciles it with combat once
  // the whole queue has finished, including any non-summon effects.
  function showDelta(root,delta){
    const bar=$('.hpb',root),label=$('b',bar);
    const [before,max]=label.textContent.split('/').map(Number);
    const hp=clamp(before+delta,0,max);
    label.textContent=hp+'/'+max;
    const po=$('.po',bar);
    if(po)po.style.transform='scaleX('+hp/max+')';
    else $('#thp').textContent=label.textContent;
    const poison=Number($('.st-poison',root)?.textContent)||0;
    $('.r',bar).style.transform='scaleX('+Math.max(0,hp-poison)/max+')';
  }

  // Use the same impact time for the projectile, number, bar and sound.
  function results(f,id,list,reduced){
    let struck=false;
    for(const p of f.targets){
      const values=list.filter(v=>v.i===p.i),hit=values.find(v=>v.t==='hit');
      const a=reduced ? .12:p.when;
      if(reduced)f.flash(p,f.color,107);
      const parts=values.filter(v=>v.t!=='hit').map(v=>I(v.s||'poison')+v.n);
      if(hit){
        if(hit.n)f.cue(a,()=>showDelta(p.el.parentElement,-hit.n));
        if(hit.n||hit.bl)f.value(offset(p,0,-39),hit.n||'صُدّت',hit.n?'#fff6dd':blue,a);
        if(!struck){f.sound(hit.n?(id==='bgolem'||id==='bknight'?'big':'hit'):'block',a);struck=true;}
      }
      if(parts.length)f.value(offset(p,0,hit?30:-39),parts.join(' '),values[0].t==='poison'?green:violet,a);
    }
    if(list.some(v=>v.t==='poison'))f.sound('poison',reduced ? .12:f.t.when);
    for(const v of list){
      if(v.i!==undefined)continue;
      const heal=v.t==='heal',block=v.t==='block';
      const a=reduced ? .12:heal?({priest:.44,bats:.72,phoenix:.70}[id]||.5):
        ({storm:.7,bgolem:.67,skel:.46,turtle:.52,priest:.64}[id]||.54);
      const p=offset(f.bar,(heal?-1:1)*f.bar.w*.35,2);
      if(heal)f.cue(a,()=>showDelta($('.me .mid'),v.n));
      f.value(p,heal?'+'+v.n:I(v.s||'block')+v.n,heal?'#b8fa8d':block?ivory:red,a,true);
      f.sound(block?'block':'up',a);
    }
    if(reduced&&(!f.targets.length||list.some(v=>v.i===undefined)))f.flash(id==='owl'?f.energy:f.bar,f.color,86);
  }

  return async function(id,list,packed){
    const spec=SUMFX[id];
    if(!spec)return false;
    if(window.FAST)return true;
    const source=$('.smn[data-v="'+id+'"]');
    if(!source||!source.animate)return false;
    const color={blood:red,bone:ivory,shadow:violet}[G.C[id]?.seal]||ivory;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ms=packed?250:reduced?350:560;
    const targets=[];
    for(const {i} of list){
      if(i===undefined||targets.some(p=>p.i===i))continue;
      const el=$('.foe[data-i="'+i+'"] .bd');
      if(!el)continue;
      const p=at(el);
      // Enemy art is bottom aligned in a tall slot.
      p.y+=Math.max(0,p.h-p.w*1.42)/2;
      p.when=({bgolem:.46,sraven:.53,bknight:.47,bats:.45,archer:.52,ally:.47}[id]||.5);
      targets.push({...p,el,i});
    }
    const layer=document.createElement('div');
    layer.className='sum-fx';layer.dataset.id=id;layer.style.color=color;layer.setAttribute('aria-hidden','true');
    app.append(layer);
    const f=stage(layer,source,targets,color,ms,reduced);
    try{
      f.announce(id);
      AU.voice(spec[0],packed ? .25:.44,packed?1.15:1);
      if(!reduced)spec[1](f);
      results(f,id,list,reduced);
      await wait(ms);
      return true;
    }finally{f.clear();}
  };
})();
/* v3.14: طلقة جَمْرة: وميض عند الفوهة وخط نار إلى الهدف */
const GUNPT=[0.93,0.112];
function tracer(plr,targets,twin){if(!plr||window.FAST)return;const im=plr.querySelector('.ma');if(!im)return;
 const fire=(dl)=>setTimeout(()=>{const a=app.getBoundingClientRect(),r=plr.getBoundingClientRect();if(!r.width)return;const k=Math.min(r.width/(im.naturalWidth||3),r.height/(im.naturalHeight||4)),w=(im.naturalWidth||3)*k,h=(im.naturalHeight||4)*k,ox=r.left-a.left+w*GUNPT[0],oy=r.bottom-a.top-h+h*GUNPT[1];targets.filter(Boolean).forEach(t=>{const p=at(t),tx=p.x+(Math.random()*16-8),ty=p.y-p.h*.08+(Math.random()*16-8),L=Math.hypot(tx-ox,ty-oy),A=Math.atan2(ty-oy,tx-ox)*180/Math.PI;
   add(`<i class="vfx gtr" style="left:${ox}px;top:${oy}px;width:${L}px;transform:rotate(${A}deg)"></i>`,240);setTimeout(()=>add(`<i class="vfx ghit" style="left:${tx}px;top:${ty}px"></i>`,300),70);});},dl);
 fire(110);if(twin)fire(250);}
return{summon,scene,init,mood,slash,bubbles,shield,ring,shake,burst,tracer};
})();
