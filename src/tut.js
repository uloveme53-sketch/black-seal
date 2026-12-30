/* شرح تفاعلي داخل أول قتال */
const TUT=(()=>{
'use strict';
let on=false,i=0,pend=false,A=null,tm=null;
function pickA(){if(A&&c.hand.some(x=>x.u===A))return A;const ok=c.hand.filter(x=>G.canPlay(c,x)),by={};ok.forEach(x=>{const s=G.def(x).seal;(by[s]=by[s]||[]).push(x);});
 const pr=Object.values(by).filter(a=>a.length>1).sort((a,b)=>(G.def(b[0]).seal==='blood')-(G.def(a[0]).seal==='blood'))[0];
 A=(pr?pr.sort((a,b)=>G.def(a).cost-G.def(b).cost)[0]:ok[0])?.u;return A;}
const S=[
 {q:()=>$('.foe:not(.dead) .intent'),t:'هذه نيّة العدو: ما سيفعله بعد دورك. السيف هجوم والرقم مقدار ضرره، والدرع أو السهم يعنيان أنه يتحصّن أو يتقوّى.',w:'tap'},
 {q:()=>$('.enr'),t:'هذه طاقتك. تعود ثلاثًا كل دور، وكل بطاقة تأخذ منها بقدر الرقم على ختمها الشمعي.',w:'tap'},
 {q:()=>$(`.hand .card[data-u="${pickA()}"]`),t:'اسحب هذه البطاقة إلى الأعلى وأفلتها في الساحة. أو المسها مرة لتكبر ثم مرة ثانية لتلعبها.',w:'play'},
 {q:()=>$('.stamp'),t:'انطبع ختم بطاقتك هنا. إذا لعبت بعدها بطاقة بالختم نفسه خرج «صدى»: تأثير إضافي بلا تكلفة.',w:'tap'},
 {q:()=>$('.hand .card.ec'),t:'الإطار النحاسي يعني أن هذه البطاقة ستُخرج صدى. العبها.',w:'play',skip:()=>!$('.hand .card.ec')},
 {q:()=>$('.me .mid'),t:'هذه صحتك، وتحتها درعك. الدرع يمتص ضربة العدو ثم يزول في دورك التالي، فوازن بين الهجوم والدفاع.',w:'tap'},
 {q:()=>$('[data-a=end]'),t:'العب ما تريد مما بقي، ثم أنهِ الدور ليتحرك العدو.',w:'end'},
 {q:()=>$('.hand'),t:'دور جديد: خمس بطاقات جديدة وطاقة كاملة. أكمل القتال وحدك، وتجد الشرح كله في القائمة.',w:'tap'}];
function hide(){$('.tut')?.remove();clearInterval(tm);tm=null;}
function place(){const t=$('.tut');if(!t||!c)return;const el=S[i].q(),sp=$('.spot',t),b=$('.bub',t),a=app.getBoundingClientRect();
 if(!el){sp.style.cssText='left:50%;top:42%;width:0;height:0;opacity:0';b.style.top='38%';b.style.bottom='auto';return;}
 const r=el.getBoundingClientRect(),p=6;sp.style.cssText=`left:${r.left-a.left-p}px;top:${r.top-a.top-p}px;width:${r.width+p*2}px;height:${r.height+p*2}px`;
 if(r.top+r.height/2<a.height*.5){b.style.top=(r.bottom-a.top+18)+'px';b.style.bottom='auto';}else{b.style.bottom=(a.bottom-r.top+18)+'px';b.style.top='auto';}}
function show(){hide();$('.toast')?.remove();const s=S[i],tap=s.w==='tap';
 app.insertAdjacentHTML('beforeend',`<div class="tut"><i class="spot"></i>${tap?'<button class="tcatch" data-a="tnext" data-q="1" aria-label="التالي"></button>':''}<div class="bub" role="dialog"><p>${s.t}</p><div class="trow"><button class="tsk" data-a="tskip">تخطَّ الشرح</button><span class="tn">${i+1} من ${S.length}</span>${tap?'<button class="btn" data-a="tnext">التالي</button>':'<span class="tw">جرّب الآن</span>'}</div></div></div>`);
 place();tm=setInterval(place,220);}
function done(){on=false;pend=false;hide();if(!meta.tut2){meta.tut2=true;saveMeta();}}
function next(){i++;while(S[i]&&S[i].skip&&S[i].skip())i++;if(i>=S.length)return done();show();}
ACT.tnext=()=>{if(on&&S[i].w==='tap')next();};
ACT.tskip=done;
ACT.retut=()=>{meta.tut2=false;saveMeta();toast('سيبدأ الشرح التفاعلي في قتالك القادم.',3600);closeOv();};
return{start(){if(window.FAST)return;on=true;i=0;pend=false;A=null;setTimeout(()=>{if(on&&c)show();},700);},
 clear(){if(on&&i>=3&&!meta.tut2){meta.tut2=true;saveMeta();}on=false;pend=false;hide();},
 hook(e){if(!on)return;if(e==='end'){hide();i=S.length-1;pend=true;return;}if(e==='turn'){if(pend){pend=false;show();}return;}if(e==='play'&&!pend&&S[i].w==='play')setTimeout(()=>{if(on)next();},350);},
 get on(){return on;}};
})();
