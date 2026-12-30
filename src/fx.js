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
return{scene,init,mood,slash,bubbles,shield,ring,shake,burst};
})();
