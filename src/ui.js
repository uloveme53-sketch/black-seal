'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'),wait=ms=>new Promise(r=>setTimeout(r,ms*(window.FAST?0.02:1)));
const I=(k)=>`<span class="ico">${ART.icon[k]}</span>`;
/* ---------- حفظ ---------- */
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d;}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}},del(k){try{localStorage.removeItem(k);}catch(e){}}};
const meta=Object.assign({vo:true,tilt:true,wins:0,runs:0,maxLv:0,lv:0,snd:true,mus:true,vib:true,seen:[],tut:false,best:''},store.get('bs_meta',{}));
const saveMeta=()=>store.set('bs_meta',meta);
let run=null,c=null,busy=false,sel=null,fly=null;
const save=()=>store.set('bs_run',run);
function see(id){if(!meta.seen.includes(id)){meta.seen.push(id);saveMeta();}}
/* ---------- نص البطاقة ---------- */
const TYPE={atk:'هجوم',skill:'مهارة',power:'قدرة دائمة',junk:'عبء'};
function fxText(list,d,ctx){
  const all=d.target==='all'?' للكل':'';
  const dm=n=>{if(!ctx||!c)return`<b>${n}</b>`;let v=G.atkVal(c,n);if(ctx.e)v=G.onEnemy(ctx.e,v);return`<b class="${v>n?'up':v<n?'dn':''}">${v}</b>`;};
  return list.map(([o,a,b])=>({dmg:()=>`ضرر ${dm(a)}${b?` × <b>${b}</b>`:''}${all}`,block:()=>`درع <b>${a}</b>`,poison:()=>`سمّ <b>${a}</b>${all}`,weak:()=>`وهن <b>${a}</b>${all}`,vuln:()=>`هشاشة <b>${a}</b>${all}`,str:()=>`قوة <b>${a}</b>`,thorns:()=>`شوك <b>${a}</b>`,draw:()=>`اسحب <b>${a}</b>`,energy:()=>`طاقة <b>+${a}</b>`,heal:()=>`استعد <b>${a}</b> صحة`,hurt:()=>`اخسر <b>${a}</b> صحة`,exe:()=>`ضرر ${dm(a)}</div><div>ضعفه على عدو تحت نصف صحته`,dmgs:()=>`ضرر ${dm(ctx&&c?a+c.str*(b-1):a)}</div><div>القوة تُحسب <b>${b}</b> مرات`,bhand:()=>`درع <b>${a}</b> لكل بطاقة في يدك`,dblk:()=>'ضاعف درعك',cdmg:()=>`ضرر <b>${a}</b></div><div>+<b>${b}</b> لكل هجوم لعبته هذا الدور`,cblk:()=>`درع <b>${a}</b></div><div>+<b>${b}</b> لكل مهارة لعبتها هذا الدور`,xdmg:()=>`ضرر <b>${a}</b></div><div>+<b>${b}</b> لكل حالة على العدو`,amb:()=>`أول بطاقة في دورك:</div><div>طاقة <b>+1</b> واسحب <b>${a}</b>`,sblk:()=>`درع <b>${a}</b></div><div>+<b>${b}</b> لكل مخلوق معك`,sdmg:()=>`ضرر <b>${a}</b></div><div>+<b>${b}</b> لكل مخلوق معك`,cmd:()=>`كل مخلوقاتك تعمل الآن</div><div>دون أن تخسر من أدوارها`,sum:()=>`استدعِ <b>${G.SUM[a].name}</b> لمدة <b>${b}</b> أدوار</div><div>${G.SUM[a].desc} آخر كل دور`,siph:()=>`استعد صحة بقدر سمّ العدو</div><div>بحد أقصى <b>${a}</b>`,thdmg:()=>`ضرر للكل يساوي شوكك × <b>${a}</b>`,slam:()=>ctx&&c?`ضرر يساوي درعك (${dm(c.block)})`:'ضرر يساوي درعك',burst:()=>`ضرر يساوي سمّ العدو × <b>${a}</b>`,cata:()=>`سمّ العدو × <b>${a}</b>`,
   ammo:()=>`طلقة <b>+${a}</b>`,fill:()=>'املأ ذخيرتك إلى <b>3</b>',dmg0:()=>`ضرر ${dm(a)}</div><div>بلا ذخيرة: ${dm(b)}`,dmgo:()=>`ضرر ${dm(a)}</div><div>آخر طلقة: ${dm(b)}`,blk0:()=>`بلا ذخيرة: درع <b>${a}</b>`,blkhi:()=>`درع <b>${a}</b></div><div>بطلقتين أو أكثر: <b>${b}</b>`,weako:()=>`آخر طلقة: وهن <b>${a}</b>${all}`,cleanse:()=>`أزل عنك وهن <b>${a}</b>`,sand:()=>`أنفق ${(list.find(x=>x[0]==='sand')||[])[3]?'ذخيرتك إلا طلقة':'كل ذخيرتك'}</div><div>درع <b>${a}</b> و<b>+${b}</b> لكل طلقة`,
   pw:()=>({fort:`أول مرة تفرغ ذخيرتك كل دور: درع <b>${b}</b>`,glow:`أول هجوم يُفرغ ذخيرتك كل دور: ضرر <b>+${b}</b> لكل ضربة`,glowb:`ومعه درع <b>${b}</b>`,eye:`إن بدأ دورك بطلقة واحدة: هشاشة <b>${b}</b> للكل`,eyeb:`ومعها درع <b>${b}</b>`,watch:`نهاية دورك ومعك طلقتان أو أكثر: درع <b>${b}</b>`,watch1:'الحراسة الليلية تكفيها طلقة واحدة',blood:`صدى الدم أقوى بـ <b>${b}</b>`,shadow:`صدى الظل أقوى بـ <b>${b}</b>`,ossuary:`درع <b>${b}</b> نهاية كل دور`,spirit:`ضرر مخلوقاتك أقوى بـ <b>${b}</b>`,lking:`بداية كل دور: قوة <b>+${b}</b>`,lthr:`بداية كل دور: درع <b>${b}</b>`,lecl:`بداية كل دور: طاقة <b>+${b}</b> واسحب <b>${b}</b>`,rage:`كلما خسرت صحة من بطاقتك: قوة <b>+${b}</b>`,carn:`كلما سقط عدو: طاقة <b>+${b}</b> واسحب <b>${b}</b>`,vamp:`كل صدى دم يعيد لك <b>${b}</b> صحة`,spk:`كل درع من بطاقة: ضرر <b>${b}</b> لعدو عشوائي`,ctr:`نهاية دورك بدرع 10 أو أكثر: ضرر <b>${b}</b> للكل`,earm:`كل صدى يعطيك درع <b>${b}</b>`,tox:`أول سمّ تضعه كل دور: اسحب <b>${b}</b>`,rotb:'إن سقط عدو مسموم انتقل سمّه لكل الأعداء',ivory:'درعك لا يزول بين الأدوار',night:`سمّ <b>${b}</b> للكل كل دور`,black:'كل بطاقة بعد الأولى لها صدى'})[a]})[o]()).map(t=>`<div>${t}</div>`).join('');
}
const KW={poison:1,weak:1,vuln:1,str:1,block:1,thorns:1};
function cardHTML(ci,o={}){
  const d=G.def(ci),j=d.type==='junk';
  let t=j?'<div>لا تُلعب</div>':fxText(d.fx,d,o.ctx);
  if(d.need0)t='<div class="amt">بلا ذخيرة فقط</div>'+t;
  if(d.echo)t+=`<div class="ek">صدى: ${fxText(d.echo,d,o.ctx).replace(/<\/?div>/g,'')}</div>`;
  if(d.exhaust)t+='<div>تحترق بعد لعبها</div>';
  return`<div class="card ${d.seal||'junk'} ${d.rar} t-${d.type} ${ci.up?'upg':''} ${o.cls||''}" ${o.at||''}><div class="cf"><div class="pic"><img src="img/card_${ci.id}.webp" alt="" draggable="false"></div><div class="nm ${d.name.length>9?'lg':''}">${d.name}</div><div class="tx">${t}</div><div class="ty">${d.seal?ART.icon[d.seal]:''}${TYPE[d.type]}</div></div>${j?'':`<div class="wax">${WAX}<b>${d.cost}</b></div>`}${d.ammo?`<div class="amc" aria-label="تأخذ ${d.ammo===1?'طلقة':'طلقتين'}">${'<i></i>'.repeat(d.ammo)}</div>`:''}<i class="gem"></i></div>`;
}
const WAX=`<svg viewBox="-24 -25 48 48">${ART.P.seal('currentColor','#fff3dc55')}</svg>`;
/* ---------- إطار ---------- */
const ACT={};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=ACT[b.dataset.a];if(f){if(!b.dataset.q)sfx('tap');f(b.dataset.v,b,e);}});
function screen(html,cls=''){sel=null;fly=null;TUT.clear();$$('#app>:not(#pt)').forEach(e=>e.remove());app.insertAdjacentHTML('beforeend',`<div class="scr ${cls}">${html}</div>`);document.body.className=run?'act'+run.act:'';}
function topBar(){return`<div class="top"><img class="av" src="img/hero_${run.hero||'blood'}.webp" alt=""><span class="hp">${I('heal')} <bdi id="thp">${run.hp}/${run.max}</bdi></span><span class="gd">${I('shop')} ${run.gold}</span><span class="sp">${G.ACTS[run.act].name}</span><button data-a="deck" aria-label="مجموعتي">${ART.icon.deck}<i>${run.deck.length}</i></button><button data-a="menu" aria-label="القائمة">${ART.icon.menu}</button></div><div class="rel">${run.relics.map(r=>`<button data-a="relic" data-v="${r}" aria-label="${G.R[r].name}">${ART.relic(r)}</button>`).join('')}</div>`;}
function hint(k,t){meta.hints=meta.hints||{};if(meta.hints[k]||window.FAST)return;const sc=$('.scr');setTimeout(()=>{if(sc.isConnected&&!TUT.on){meta.hints[k]=1;saveMeta();toast(t,5600);}},600);}
let tt;function toast(t,ms=2600){$('.toast')?.remove();app.insertAdjacentHTML('beforeend',`<div class="toast" role="status">${t}</div>`);clearTimeout(tt);tt=setTimeout(()=>$('.toast')?.remove(),ms);}
function overlay(html,id=''){closeOv();app.insertAdjacentHTML('beforeend',`<div class="ov" id="${id}">${html}</div>`);}
function closeOv(){$('.ov')?.remove();}
ACT.close=closeOv;
ACT.relic=v=>toast(`<b>${G.R[v].name}</b><br>${G.R[v].desc}`);
ACT.deck=()=>overlay(`<h2>مجموعتي</h2><div class="scroll"><div class="grid">${sorted(run.deck).map(x=>cardHTML(x)).join('')}</div></div><button class="btn" data-a="close">رجوع</button>`);
const sorted=a=>[...a].sort((x,y)=>(G.C[x.id].seal||'z').localeCompare(G.C[y.id].seal||'z')||x.id.localeCompare(y.id));
ACT.pile=v=>overlay(`<h2>${v==='draw'?'بطاقات السحب':'البطاقات الملعوبة'}</h2><div class="scroll"><div class="grid">${sorted(c[v]).map(x=>cardHTML(x)).join('')||'<p>لا توجد بطاقات هنا.</p>'}</div></div><button class="btn" data-a="close">رجوع</button>`);
/* ---------- التحديث من GitHub ---------- */
const VER='3.17',REPO='uloveme53-sketch/black-seal';
const vnum=v=>String(v||'').replace(/^v/,'').split('.').map(Number);
const newer=(a,b)=>{const x=vnum(a),y=vnum(b);for(let i=0;i<3;i++){if((x[i]||0)!==(y[i]||0))return(x[i]||0)>(y[i]||0);}return false;};
let upd=null;
const NEWS={'3.17':['شاشة الخسارة: شريط يريك أين سقطت من الجولة كلها وأبعد نقطة وصلتها، وكم بقي لخصمك من صحة.','زر «أعد بالبطل نفسه» يبدأ جولة جديدة فورًا بنفس البطل ونفس الإعدادات.','أبرز لحظات الجولة في شاشة النهاية: أقوى ضربة وبأي بطاقة، أكثر بطاقة لعبتها، وأقسى ضربة أخذتها.'],
'3.16.1':['رقم نقاط المهارة على زر «المهارات» صار يتغيّر مع البطل الذي تختاره.'],
'3.16':['خريطة مهارات لكل بطل: ثلاثة فروع في كل فرع أربع مهارات، وأنت تختار أين تصرف نقاطك. المهارة الرابعة في كل فرع أقوى وتكلف نقطتين.','كل مستوى يكسبه البطل يعطيك نقطة مهارة. مستوياتك السابقة تحوّلت إلى نقاط جاهزة، فافتح «المهارات» من شاشة اختيار البطل ووزّعها.','تغيّر توزيعك متى شئت بين الجولات بلا تكلفة. المواهب الثابتة القديمة صارت مهارات داخل الخريطة.'],
'3.15.1':['شاشة نهاية الجولة تجدّدت: ملخّص بالأرقام (الفصل، الطابق، الأعداء، البطاقات)، وبطاقة الوصية تظهر بصورتها، وشريط الخبرة صار في مكانه الصحيح.','تظهر لك علامة إن وصلت ببطلك أبعد من كل مرة سابقة.'],
'3.15':['بصمة الغنيمة: في كل ثاني قتال عادي، أول صدى تُخرجه يضمن لك بطاقة من ختمه في مكافأة ذلك القتال. تظهر لك رسالة حين تُسجَّل البصمة.','وصية المهزوم: إن سقطت بعد الفصل الأول ترك بطلك بطاقة تظهر للبطل التالي بعد أول قتال له.','العرّافة العجوز في المتجر صار عندها خدمتان: تغيير مسار تطوير بطاقة، ونقل التطوير من بطاقة إلى أخرى.','حين تمسك بطاقة ترى على شريط العدو كم ستنقص صحته وهل تقتله، وترى كم ستخسر أنت هذا الدور إن لعبتها.'],
'3.14.1':['الزعماء الستة صاروا يتكلمون بأصواتهم: ملك العظام، الحفّار، أم المستنقع، الهيدرا، حامل الختم، والملكة. لكل زعيم نبرة تخصّه.','جَمْرة صار لها صوت: مقدمة قصتها وردودها على كل الزعماء.'],
'3.14':['بطلة سادسة: جَمْرة، حارسة السور. تحمل مسدّسين ومعها 3 طلقات، وإذا بدأ دورك وذخيرتك 0 تمتلئ من جديد.','20 بطاقة جديدة خاصة بها برسوماتها، منها بطاقة أسطورية تظهر لها بعد الزعماء.','جَمْرة تطلق من مكانها بخط نار يصل العدو، ولها قصتها وحواراتها مع الزعماء ونهايتها.','إذا أمسكت بطاقة تُفرغ ذخيرتك يظهر تنبيه بعدد بطاقات الطلقات التي ستنحبس هذا الدور.'],
'3.13.3':['رسومات النهاية الخمس تبدّلت برسومات جديدة بنفس أسلوب شاشة اختيار البطل: كل بطل عند الفجر والختم الأسود مكسور قدامه.'],
'3.13.2':['نهاية خاصة لكل بطل: لما تكسر الختم تطلع لك صورة بطلك نفسه عند الفجر، بدل صورة واحدة للجميع.','خمس رسومات جديدة: السيّاف، عبايد، ناسج السم، العرّافة، والساحر.','نص النهاية في شاشة الفوز صار من قصة بطلك.'],
'3.13.1':['إصلاح: زر «الرئيسية» كان ينزل تحت الشاشة بعد الفوز لما يطول النص ومعه ترقيات المستوى. الحين الأزرار ثابتة تحت والمحتوى يتمرّر.','نفس الإصلاح لشاشة الخسارة.','صورة النهاية بعد كسر الختم تبدّلت.'],
'3.13':['واجهة القتال بشكل جديد وأهدأ: نفس ترتيبك المعتاد، لكن بأشرطة رفيعة وعناصر أقل والساحة أوسع.','معاينة الخسارة: الجزء اللي بتخسره من صحتك هذا الدور يطلع مخططًا وينبض داخل شريط صحتك، ومعه الرقم. العب درعًا وشوفه ينقص.','البطاقات بإطار عصري بلون ختمها في كل اللعبة: أحمر للدم، عاجي للعظم، بنفسجي للظل. الأسطورية والنادرة بحلقة ذهبية.','زر «أنهِ الدور» بلون بطلك، ودوائر مخلوقاتك بلون ختم كل واحد.','ختم الصدى وقطرة الطاقة باقيين على شكلهم القديم.'],
'3.12':['وحوش الاستدعاء صار لكل واحد هجومه الخاص: كلب الدم يعضّ، عفريت النار يرمي كرة لهب، عنصر العاصفة يصعق بسلسلة برق، والرامي يصوّب ثم يرمي.','الوحوش الداعمة لها حركاتها: ترس الهيكل، قوقعة السلحفاة، راية أمير الحرب، ونقطة طاقة البومة.','اسم الوحش يطلع فوق دائرته لحظة ما يتحرك، ورقم الضرر يطلع وقت الإصابة.','دور الاستدعاءات صار أسرع لما يكون معك وحوش كثيرة.'],
'3.11.1':['الضربات عليك صارت أوضح: رقم الخسارة أكبر، والوميض الأحمر أقوى.','بعد دور الأعداء يطلع لك سطر «خسرت كذا صحة هذا الدور»، عشان ما تنزل صحتك وأنت ما تدري.','تنبيه لما تنزل صحتك تحت الثلث.'],
'3.11':['القائمة الرئيسية بشكل جديد: حامل الختم في قاعته، عنوان كبير، وزر الجولة واضح وتحته البطاقات وطريقة اللعب والإعدادات.','الإعدادات صارت مفاتيح تشغيل مقسّمة إلى الصوت واللعب والمعلومات، وأزرار الجولة ثابتة تحت.','كل القوائم بأسلوب واحد: البطاقات، طريقة اللعب، المواهب، الإحصائيات، سجل التحديثات، وسجل القصة.','الأزرار والنوافذ والتنبيهات توحّدت مع أسلوب شاشة اختيار البطل.'],
'3.10.2':['مشاهد جديدة بنفس الأسلوب للأبطال الخمسة في شاشة الاختيار: السيّاف، ناسج السم، والعرّافة صار لهم مشاهد كاملة مثل عبايد والساحر.','صور الأبطال الصغيرة صارت من نفس المشاهد، وصورة عبايد داخل القتال تحدّثت لشكله الجديد.'],
'3.10.1':['إصلاح السحب في شاشة اختيار البطل: كان يشتغل لاتجاه واحد ومن فوق صورة البطل فقط. الحين يشتغل يمين ويسار ومن أي مكان في الشاشة، حتى فوق الأزرار وصف الأبطال.','السحب صار يلقط أسرع: يبدّل البطل وإصبعك يتحرك، بدون ما تنتظر ترفعه.'],
'3.10':['تحسينات شاشة اختيار البطل: شريحتان منفصلتان للختم والدور، وتوهج بلون البطل خلف اسمه.','صف الأبطال صار مثل مجموعة بطاقات متقاربة، والمختار أكبر وتحته خط ضوء.','زر التأكيد بتدرج وتوهج، وأسفل الشاشة يأخذ ألوان مشهد البطل.','غبار وشرر يتحرك فوق المشهد بلون كل بطل.','لوحة اللعنة والتحديات: اسم كل تحدٍّ فوق وصفه، وتوهج على المستوى المختار.'],
'3.9.1':['إصلاح: زر «أنهِ الجولة» كان ينزل تحت الشاشة في الإعدادات وما يبان. الحين قائمة الإعدادات تتمرّر والأزرار ثابتة تحت.'],
'3.9':['شاشة اختيار البطل بتصميم جديد كليًا: كل بطل مرسوم داخل مشهده الخاص، وألوان الشاشة وزر التأكيد تتبدّل مع كل بطل.','واجهة عصرية نظيفة: اسم كبير، أشرطة رفيعة للصحة والهجوم والدفاع، وقدرة البطل في لوح واحد.','اللعنة والتحديات صارت في لوحة تفتح من تحت: اختر مستوى اللعنة بلمسة، وشغّل التحديات بمفاتيح.','اسحب يمين ويسار أو المس صور الأبطال لتبدّل بينهم.'],
'3.8.1':['بطل جديد مكان حارس العظام: عبايد، بثوبه ودرعه وجنبيّته الفضية على حزامه.','رسوم جديدة له: واقف، يهجم بالجنبية، صورته، ومشهد بدايته ونهايته. قدراته وبطاقاته وقصته مثل ما هي.'],
'3.8':['شاشة اختيار البطل الجديدة: البطل واقف بكامل هيئته، واسحب يمين ويسار أو المس الأسهم والصور لتبدّل بينهم بحركة دخول ووميض بلون كل بطل.','زر «تأكيد» تحت البطل يبدأ الجولة.','الصعوبة صارت بزرّي − و + بدل القائمة الضيقة، مع وصف كل مستوى لعنة.','جديد، التحدي: ثلاثة تحديات اختيارية (جسد هش، جيب فارغ، مجموعة ملعونة). كل تحدٍّ تشغّله يزيد خبرة الجولة 20%.'],
'3.7':['بطاقات أسطورية: كل ما أسقطت زعيم فصل تختار بطاقة أسطورية واحدة من ثلاث، بدل البطاقة النادرة.','12 بطاقة أسطورية برسومها وإطار ذهبي متوهّج: أربع لكل ختم، مثل نَفَس التنين، عرش العظام، وكسوف.','الاختيار يميل لختم بطلك وللختم الأكثر في مجموعتك، وما تتكرر عليك بطاقة أخذتها.','الأسطورية ما تطلع في المتجر ولا في المكافآت العادية. تقدر تبيعها عند العرّافة بـ 60 ذهب.'],
'3.6.2':['ملك الجيف رجع بدون قاعدة خاصة: كان يأخذ درعًا من كل مهارة، وهذا يظلم حارس العظم والعرّافة في أول زعيم. صحته نزلت من 118 إلى 112.','رقيب الحجر وشبح الشمع في الفصل الرابع صاروا أخف (من 3.6.1).'],
'3.6.1':['موازنة الفصل الرابع من جولتك الأخيرة: رقيب الحجر وشبح الشمع كانوا يقتلون في 3 أدوار من صحة كاملة. خففت ضربتهم وقللت الهشاشة اللي يحطونها عليك.'],
'3.6':['12 بطاقة تآزر: بطاقات تغيّر طريقة لعبك بدل أرقام فقط. مثل: «كلما خسرت صحة من بطاقتك زادت قوتك»، «أول سمّ كل دور يسحب لك بطاقة»، «كل صدى يعطيك درعًا».','بطاقات تكبر بما لعبته في الدور: ضربات متلاحقة، ذخيرة، استغلال، وكمين.','زعماء بقواعد خاصة: 6 زعماء صار لكل واحد قاعدة تغيّر طريقة قتاله. المس «قاعدة خاصة» تحت الزعيم لتقرأها.','ملك الجيف يأخذ درعًا من مهاراتك، سيدة المستنقع تتعافى إن لم تضربها، الأفعى والحاصد يهيجان عند نصف الصحة، حامل الختم يتدرّع من الصدى، والملكة تردّ على هجماتك.'],
'3.5':['وحوش حيّة: كل وحش يتمايل ويتحرك وهو واقف، وكل فترة يتحفّز نحوك. والذي ينوي الهجوم يتوهّج بالأحمر ويتنفس أسرع.','مؤثر لكل ختم: بطاقات الدم ترشّ قطرات، العظم يتطاير شظايا، والظل يخرج دخانًا.','البطاقات النادرة: يظهر اسمها ووميض ذهبي حين تلعبها.','انتقال ناعم بين الشاشات.','المكافآت تميل لبطلك: بطاقاته الخاصة وختمه وما يشبه مجموعتك تظهر أكثر.'],
'3.4':['موازنة على لعبك الفعلي، من 9 جولات سجّلتها الإحصائيات.','الطيف النائح: كان يقتل من الدور الثاني في القلعة. خفّ ضرره، وصار يضعفك أقل (وهن 1 وهشاشة 1 بدل 2 و2).','ملك الجيف والأيل الأسود: أخفّ قليلًا.','14 بطاقة لم تكن تُؤخذ أبدًا صارت أقوى: ضباب، شوكة مسمومة، فصد، نطحة، زحف، خطّاف، تهشيم، كابوس، تحصّن، انقضاض، عفن، ترس مسنّن، تصالب، والختم الأسود (صار بطاقتين بدل ثلاث).'],
'3.3':['تطوير بفرعين: حين تطوّر بطاقة تختار بين نسختين، واحدة علامتها + والثانية علامتها ◆. غالبًا واحدة أقوى أرقامًا والثانية أرخص أو تسحب بطاقة.','خلفيات بعمق: الخلفية والوحوش والضباب تتحرك بسرعات مختلفة حين تميل الجوال. تقدر تطفئها من الإعدادات.','مطر في المستنقع، وضباب يتحرك في كل الفصول.','أصوات للأبطال: كل بطل يردّ على الزعماء بصوته، والعرّافة بصوت نسائي.'],
'3.2':['واجهة جديدة: إطارات ذهبية معدنية للبطاقات، وشريط اسم غامق بحروف ذهبية.','خريطة مرسومة: المحطات صارت مربعات ذهبية فوق لوحة الفصل، بمسار متصل واضح.','أزرار وقوائم موحّدة الشكل في كل الشاشات.'],
'3.1.1':['تغيير الخط: خط العناوين وأسماء البطاقات صار خطًا واضحًا مستقيمًا بدل خط الرقعة.'],
'3.1':['القصة صار لها صوت: راوٍ عربي يقرأ مقدمة كل بطل.','الختم الأسود يتكلم بصوته في حوار القتال الأخير.','تقدر تطفئ صوت الراوي من الإعدادات. ولتسمع مقدمة بطل لعبت به من قبل، افتح «سجل القصة» واضغط «أعد المقدمة».'],
'3.0':['التقدّم الدائم: كل بطل يكسب خبرة من كل جولة حتى لو خسرت، ويرتفع مستواه حتى 10.','كل مستوى يفتح موهبة دائمة لذلك البطل: صحة أكثر، ذهب بداية، بطاقات تبدأ مطوّرة، موهبة خاصة بالبطل عند المستوى 5، تميمة بداية، وبطاقة رابعة في المكافآت.','زر «المواهب» في شاشة اختيار البطل يريك ما فتحته وما بقي.','الساحر: لا حدّ لعدد مخلوقاته بعد الآن.','أصوات جديدة: لكل نوع بطاقة صوته (هجوم، مهارة، قدرة، استدعاء)، ولكل ختم صوت صدى خاص.'],
'2.7':['خمس نهايات: لكل بطل نهايته المرسومة بعد كسر الختم الأسود، تحكي ما صار بالشيء الذي نزل من أجله.','النهاية تتغيّر باختياراتك في الجولة: حرّرت السجين أم لا، ضمّدت الجريح أم أخذت زاده، أصغيت للختم أم سددت أذنيك.','سجل القصة: في الإعدادات، يجمع كل ما اكتشفته من مقدمات وحوارات ونهايات، ويريك ما بقي.'],
'2.6':['شخصيات الطريق صارت تتكلم: البائع بلا وجه يعرف كل بطل ويقول له شيئًا مختلفًا، والعرّافة العجوز كذلك.','3 لقاءات قصة جديدة على الطريق، باختيارات لها أثر يبقى معك حتى آخر الجولة.','سجين الختم: إن حرّرته قاتل معك في كل معارك الزعماء.','همس تحت الأرض: الختم يعرض عليك قوة... بثمن. واختيارك يغيّر ما يقوله لك في النهاية.','جريح على الطريق: بطل آخر نزل قبلك. تساعده أم تأخذ زاده؟','تصحيح: كلمة غريبة كانت تظهر أعلى بعض الأحداث الجديدة.'],
'2.5':['10 مخلوقات استدعاء جديدة لكل الأبطال، فصار المجموع 19 مخلوقًا.','الدم: فارس الدم، سرب خفافيش، أمير الحرب، طوطم الدم.','العظم: رامي العظام، سلحفاة الضريح، كاهن العظام.','الظل: عنكبوت الظل، بومة الليل، مارد الظل.','أنواع جديدة من المخلوقات: من يزيد قوتك، من يعطيك طاقة للدور القادم، ومن يستهدف أضعف عدو.'],
'2.4.1':['تحسين داخلي صغير لبداية الجولة. لا تغيير في اللعب.'],
'2.4':['القصة بدأت: لكل بطل مقدمة مرسومة تحكي لماذا نزل إلى الختم، تظهر أول مرة تلعب به.','حوار قبل كل زعيم: الزعيم يتكلم وبطلك يردّ، والرد يختلف من بطل لآخر. 7 زعماء × 5 أبطال.','المس الصندوق لتكمل الحوار، أو «تخطَّ» لتتجاوزه. الحوار الكامل يظهر أول مرة فقط لكل بطل مع كل زعيم.','ابحث عن الحقيقة: من هو حامل الختم؟ الجواب يتغيّر حسب من تلعب به.'],
'2.3':['بطل خامس: الساحر. يعتمد على المخلوقات، وعصاه تبقيها معه دورًا إضافيًا.','8 بطاقات خاصة به، منها 3 مخلوقات جديدة: تابع صغير، عنصر العاصفة، عنقاء العظام.','بطاقات تقوى بعدد مخلوقاتك: درع أثيري وصاعقة. و«أمر الساحر» يجعل كل مخلوقاتك تعمل فورًا.','تصحيح: سطر مجموع الهجوم في شرح نية العدو صار بلون واضح يُقرأ.'],
'2.2':['مجموعة السحر والاستدعاءات: 10 بطاقات جديدة تجدها في المكافآت وعند البائع.','الاستدعاء: مخلوق يقف معك عدة أدوار ويعمل وحده آخر كل دور (يضرب، يسمّم، أو يحميك). تراه بجانب صحتك مع عدد أدواره الباقية، والمسه ليشرح نفسه.','6 مخلوقات: كلب الدم، عفريت النار، هيكل حارس، غولم العظام، غراب الظل، شبح الضباب. يقف معك 3 مخلوقات كحد أقصى.','4 بطاقات سحر: نيزك، تجبير سحري، رمح العظم، لعنة سوداء.'],
'2.1':['إحصائياتي: في الإعدادات، تسجّل كل جولة (البطل، أين سقطت ومن أسقطك، بطاقاتك) وفيها زر ينسخها لتعديل الموازنة على لعبك.','معاينة الضرر: اسحب البطاقة فوق العدو أو اخترها باللمس، فيظهر فوقه كم ستنقص صحته أو أنه سيسقط.','نية العدو: المس الوحش فيشرح ما سيفعله، ومجموع ما ستخسره هذا الدور بعد درعك.','موسيقى خاصة للفصل الرابع وأخرى للزعيم الأخير.','سقوط الزعماء صار بحركة خاصة، ومشهد قصير عند كسر الختم.'],
'2.0':['العرّافة العجوز: تجدها عند البائع، تشتري بطاقاتك بالذهب (حتى 3 بطاقات في كل زيارة). العادية 12، غير الشائعة 20، النادرة 35، والمطوّرة +8.','شاشة «الجديد»: تظهر لك مرة بعد كل تحديث وتشرح ما تغيّر، وتجدها دائمًا في الإعدادات.','وصف التحديث يظهر تحت زر التنزيل قبل أن تنزّله.'],
'1.9':['بطلة رابعة: العرّافة، تلعب على الصدى وأول صدى في كل دور يعطيها درعًا.','6 بطاقات خاصة بها و4 أحداث جديدة في الطريق.'],
'1.8':['فصل رابع «قلب الختم» ونهاية حقيقية، ينفتح بعد أول فوز.','8 وحوش ونخب جدد، 12 بطاقة عامة و7 تمائم.']};
const esc=t=>String(t).replace(/[<>&]/g,'');
function news(all){overlay(`<h2>${all?'سجل التحديثات':'الجديد في النسخة '+VER}</h2><div class="scroll nw">${Object.keys(NEWS).slice(0,all?9:1).map(v=>`${all?`<h3>النسخة ${v}</h3>`:''}<ul>${NEWS[v].map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}</div><button class="btn red" data-a="newsok">تمام</button>`,'news');}
ACT.news=()=>news(true);ACT.smn=v=>{const s=(c.sum||[]).find(x=>x.id===v);toast(`<b>${G.SUM[v].name}</b><br>${G.SUM[v].desc} آخر كل دور${s?`<br>باقي له ${s.t} ${s.t>2?'أدوار':s.t===2?'دوران':'دور'}`:''}`,3600);};ACT.newsok=()=>{closeOv();if($('.scr.home'))home();};
const sellP=x=>({common:12,uncommon:20,rare:35,legend:60}[G.C[x.id].rar]||0)+(x.up?8:0);
ACT.sell=()=>{const s=run.pend.stock;if((s.sells||0)>=3)return;if(!s.cg&&!window.FAST){s.cg=1;save();dialog([{w:'npc:crone',t:STORY.crone[run.hero||'blood']}]).then(()=>{if(run&&run.pend&&run.pend.k==='shop')ACT.sell();});return;}if(run.deck.length<=5){toast('مجموعتك صغيرة، لن تشتري منك الآن');return;}pickCard('بِع بطاقة للعرّافة',run.deck.filter(x=>sellP(x)>(x.up?8:0)),x=>{const p=sellP(x);delCard(x);run.gold+=p;s.sells=(s.sells||0)+1;sfx('coin');save();shop();toast(`بعتها بـ ${p} ذهبًا`);},true);};
const kOk=x=>G.C[x.id].rar!=='legend';
ACT.kpath=()=>{const s=run.pend.stock;if(s.kn)return;if(run.gold<25){toast('ذهبك لا يكفي');return;}pickCard('غيّر مسار التطوير',run.deck.filter(x=>x.up&&G.C[x.id].up&&G.C[x.id].up2),x=>{if(!pay(25))return;x.up=x.up===2?true:2;s.kn=1;save();shop();toast(`صارت: ${G.def(x).name}`);},true);pk.sw=true;};
ACT.kmove=()=>{const s=run.pend.stock;if(s.kn)return;if(run.gold<50){toast('ذهبك لا يكفي');return;}pickCard('خذ التطوير من بطاقة',run.deck.filter(x=>x.up&&kOk(x)),a=>{const L=run.deck.filter(x=>G.canUp(x)&&kOk(x)&&x.u!==a.u);if(!L.length){toast('لا توجد بطاقة تستقبل التطوير');return;}pickCard('أعطِ التطوير لبطاقة',L,(b,br)=>{if(!pay(50))return;a.up=false;b.up=br===2?2:true;s.kn=1;save();shop();toast(`انتقل التطوير من ${G.C[a.id].name} إلى ${G.def(b).name}`);},true);pk.up=true;},true);};
/* v2.1: سجل الجولات والإحصائيات */
const cs=(id,k)=>{meta.cs=meta.cs||{};const a=meta.cs[id]=meta.cs[id]||[0,0];a[k]++;};
function logRun(res){try{meta.log=meta.log||[];meta.log.push({d:Date.now(),v:VER,h:run.hero||'blood',lv:run.level,ch:(run.ch||[]).slice(),n:(run.last??2)+1,r:res,a:run.act+1,f:run.floor+1,by:c?c.en.filter(e=>e.hp>0).map(e=>e.id):[],typ:run.pend&&run.pend.k,hp:run.hp,mx:run.max,k:run.kills,g:run.gold,t:c?c.turn:0,deck:run.deck.map(x=>x.id+(x.up?'+':'')),rel:run.relics.slice()});if(meta.log.length>40)meta.log.splice(0,meta.log.length-40);saveMeta();}catch(e){}}
function statsText(){const L=meta.log||[];const o=['الختم الأسود '+VER+' | جولات مسجلة: '+L.length+' | فوز كلي: '+meta.wins+' من '+meta.runs];
  L.forEach(x=>o.push([new Date(x.d).toISOString().slice(0,10),x.v,x.h,'L'+x.lv+((x.ch||[]).length?'+ch:'+x.ch.join('/'):''),x.n+'acts',x.r,'act'+x.a+'/f'+x.f,x.typ||'',x.r==='L'?'by:'+x.by.join('+'):'','hp'+x.hp+'/'+x.mx,'kills'+x.k,'gold'+x.g,'turn'+x.t,'deck:'+x.deck.join(','),'rel:'+x.rel.join(',')].join(' | ')));
  o.push('CARDS offered/taken: '+Object.keys(meta.cs||{}).map(k=>k+' '+meta.cs[k][0]+'/'+meta.cs[k][1]).join(', '));return o.join('\n');}
function copyText(t){try{if(window.Native&&Native.copy){Native.copy(t);return true;}}catch(e){}
  try{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();if(ok)return true;}catch(e){}
  try{navigator.clipboard.writeText(t);return true;}catch(e){}return false;}
ACT.copystats=()=>toast(copyText(statsText())?'نُسخت الإحصائيات. الصقها في المحادثة.':'تعذّر النسخ على هذا الجهاز.',3200);
ACT.stats=()=>{const L=meta.log||[],H=G.HERO;const hero=Object.keys(H).map(h=>{const a=L.filter(x=>x.h===h);return a.length?`<li class="stat-hero"><img src="img/th_${h}.webp" alt=""><span><b>${H[h].name}</b> ${a.length} جولة، ${a.filter(x=>x.r==='W').length} فوز، أبعد فصل ${Math.max(...a.map(x=>x.a))}</span></li>`:'';}).join('');
  const by={};L.filter(x=>x.r==='L').forEach(x=>x.by.forEach(e=>by[e]=(by[e]||0)+1));const kill=Object.keys(by).sort((a,b)=>by[b]-by[a]).slice(0,5).map(e=>`<li>${G.E[e]?G.E[e].name:e}: ${by[e]} مرة</li>`).join('');
  const C=Object.keys(meta.cs||{}).filter(k=>G.C[k]&&meta.cs[k][0]>=3).map(k=>[k,meta.cs[k][1]/meta.cs[k][0],meta.cs[k]]).sort((a,b)=>b[1]-a[1]);const row=x=>`<li>${G.C[x[0]].name}: أخذتها ${x[2][1]} من ${x[2][0]}</li>`;
  overlay(`<h2>إحصائياتي</h2><div class="scroll nw"><div class="stat-pair"><span>الجولات <b>${meta.runs}</b></span><span>مرات الفوز <b>${meta.wins}</b></span></div>${L.length?`<h3>الأبطال</h3><ul>${hero}</ul>${kill?`<h3>أكثر من أسقطك</h3><ul>${kill}</ul>`:''}${C.length?`<h3>أكثر بطاقات تأخذها</h3><ul>${C.slice(0,5).map(row).join('')}</ul><h3>بطاقات تتركها</h3><ul>${C.slice(-5).reverse().map(row).join('')}</ul>`:'<p>اختيارات البطاقات تظهر بعد أن تُعرض عليك البطاقة 3 مرات.</p>'}`:'<p>لا توجد جولات مسجلة بعد. التسجيل يبدأ من النسخة 2.1، العب جولة وارجع.</p>'}</div><button class="btn" data-a="copystats">انسخ الإحصائيات</button><button class="btn alt" data-a="close">رجوع</button>`,'stats');};
/* v2.1: معاينة الضرر قبل اللعب */
let pvK='';function clearPv(){pvK='';$$('.foe').forEach(f=>{delete f.dataset.pv;f.classList.remove('pvk');});}
function simPlay(u,ti){try{const r2=JSON.parse(JSON.stringify(run)),c2=JSON.parse(JSON.stringify(c));c2.ev=[];if(G.play(r2,c2,u,ti)===false)return null;return c2.en.map((e,i)=>({d:c.en[i].hp-e.hp,dead:e.hp<=0&&c.en[i].hp>0,p:e.poison-c.en[i].poison}));}catch(e){return null;}}
function showPv(u,ti){if(!c||busy)return;const ci=c.hand.find(x=>x.u===u);if(!ci||!G.canPlay(c,ci))return clearPv();const d=G.def(ci);if(d.target==='self')return clearPv();
  const k=u+':'+(ti==null?'*':ti)+':'+c.energy+':'+c.hand.length;if(k===pvK)return;clearPv();pvK=k;
  const put=(i,x)=>{if(!x||(x.d<=0&&x.p<=0&&!x.dead))return;const f=$(`.foe[data-i="${i}"]`);if(!f)return;f.dataset.pv=x.dead?'يسقط':(x.d>0?'\u200E−'+x.d+'\u200E':'')+(x.p>0?(x.d>0?'  ':'')+'سم +'+x.p:'');f.classList.toggle('pvk',x.dead);};
  if(d.target==='all'){const r=simPlay(u,G.alive(c)[0]?.i);if(r)G.alive(c).forEach(e=>put(e.i,r[e.i]));}
  else G.alive(c).filter(e=>ti==null||e.i===ti).forEach(e=>{const r=simPlay(u,e.i);if(r)put(e.i,r[e.i]);});}
/* v2.1: مشهد كسر الختم */
let finRes=null;ACT.finok=()=>{if(finRes){const f=finRes;finRes=null;f();}};
function finale(){if(window.FAST)return Promise.resolve();return new Promise(res=>{finRes=res;AU.set('map',0);sfx('win');
  screen(`<div class="fin"><img src="img/end_broken.webp" alt=""><div class="ff"></div><div class="ft"><p>صرخ الختم صرخة أخيرة، ثم تشقّق من وسطه.</p><p>سال الشمع الأسود كالمطر، وخرج من تحته نور لم تره هذه الأرض منذ ألف عام.</p><p>انكسر الختم الأسود.</p></div><button class="btn red" data-a="finok">أكمل</button></div>`,'finscr');if(meta.vib&&navigator.vibrate)try{navigator.vibrate([120,80,300])}catch(e){}});}
/* v3.0: التقدّم الدائم */
const XPN=n=>120*n,PMAX=10;
function lvlOf(t){t=t|0;let lv=1;while(lv<PMAX&&t>=XPN(lv)){t-=XPN(lv);lv++;}return{lv,cur:lv>=PMAX?0:t,need:lv>=PMAX?0:XPN(lv)};}
const TAL={blood:'قوة 1 في بداية كل قتال',bone:'شوك 2 في بداية كل قتال',shadow:'كل عدو يبدأ بسمّ 2 إضافي',seer:'صدى الدم والظل أقوى بـ 1',mage:'تابع صغير يقف معك دورين في بداية كل قتال',gun:'درع 4 في بداية كل قتال'};
const perkTxt=(h,n)=>({2:'صحتك القصوى +4',3:'تبدأ بـ 25 ذهبًا إضافيًا',4:'طعنة واحدة تبدأ مطوّرة',5:TAL[h],6:'صحتك القصوى +4',7:'صدّ واحد يبدأ مطوّرًا',8:'تبدأ بتميمة عشوائية',9:'تبدأ بـ 25 ذهبًا إضافيًا',10:'بطاقة رابعة للاختيار في كل مكافأة'})[n];
let lastXP=null;
function gainXP(res){try{const h=run.hero||'blood';meta.xp=meta.xp||{};const b=meta.xp[h]|0,fl=run.act*8+Math.max(0,run.floor+1);const g=Math.round((fl*6+run.kills*3+(res==='W'?150:0)+run.level*15)*(1+.2*(run.ch||[]).length));meta.xp[h]=b+g;lastXP={h,g,b:lvlOf(b),a:lvlOf(b+g)};saveMeta();}catch(e){lastXP=null;}}
function xpHTML(){const x=lastXP;if(!x)return'';const a=x.a,ups=[];for(let n=x.b.lv+1;n<=a.lv;n++)ups.push(`<p class="lvu">المستوى ${n}: نقطة مهارة جديدة</p>`);
  return`<div class="xpb"><b>${G.HERO[x.h].name} · مستوى ${a.lv}</b><div class="hpb"><i class="r" style="transform:scaleX(${a.need?a.cur/a.need:1});background:var(--copper)"></i><b>${a.need?a.cur+'/'+a.need:'أقصى مستوى'}</b></div><span>+${x.g} خبرة</span></div>${ups.join('')}`;}
const skPts=h=>Math.max(0,lvlOf((meta.xp||{})[h]).lv-1),skGet=h=>{meta.sk=meta.sk||{};return meta.sk[h]=G.skValid(h,meta.sk[h]||[],skPts(h));},skLeft=h=>skPts(h)-G.skSpent(skGet(h));
let skSel=null;
ACT.talents=()=>{skSel=null;skMap();};
function skMap(){
  const h=meta.hero||'blood',L=lvlOf((meta.xp||{})[h]),T=G.SKT[h],mine=skGet(h),left=skPts(h)-G.skSpent(mine);
  const st=id=>mine.includes(id)?'s-on':(+id[1]===1||mine.includes(id[0]+(+id[1]-1)))?(left>=G.skCost(id)?'s-av':'s-no'):'s-lk';
  const col=k=>`<div class="skc"><h3>${T[k].name}</h3>${T[k].sk.map((s,n)=>{const id=k+(n+1);return`<button class="skn ${st(id)} ${skSel===id?'sel':''}" data-a="sknode" data-v="${id}"><i>${n+1}</i><span>${s.n}${n===3?'<br><small>نقطتان</small>':''}</span></button>`;}).join('<u></u>')}</div>`;
  const S=skSel&&G.skDef(h,skSel),ss=skSel?st(skSel):'',top=skSel&&mine.includes(skSel)&&!mine.includes(skSel[0]+(+skSel[1]+1));
  overlay(`<h2>مهارات ${G.HERO[h].name}</h2>
    <div class="tal-summary"><img src="img/th_${h}.webp" alt=""><div>مستوى ${L.lv} · ${L.need?`<bdi>${L.cur}/${L.need}</bdi> خبرة`:'أقصى مستوى'}<div class="xp-rail"><i style="width:${L.need?100*L.cur/L.need:100}%"></i></div></div></div>
    <p class="skp">${skPts(h)?`نقاط المهارة: <b>${left}</b> باقية من ${skPts(h)}`:'تكسب أول نقطة مهارة عند المستوى 2'}</p>
    <div class="scroll nw"><div class="skg">${col('a')}${col('b')}${col('c')}</div></div>
    <div class="skd">${S?`<b>${S.n}</b><span>${S.d}</span>${ss==='s-on'?(top?'<button class="btn alt" data-a="skdrop">انسَ هذه المهارة</button>':'<em>لتنساها انسَ أولًا المهارة التي بعدها</em>'):ss==='s-av'?`<button class="btn red" data-a="sktake">${G.skCost(skSel)===2?'تعلّم بنقطتين':'تعلّم بنقطة'}</button>`:ss==='s-no'?`<em>${G.skCost(skSel)===2?'تحتاج نقطتين. ':'لا نقاط باقية. '}ارفع مستوى البطل أو انسَ مهارة أخرى</em>`:'<em>تعلّم أولًا المهارة التي قبلها في هذا الفرع</em>'}`:'<span>اضغط مهارة لتقرأها. تتعلّمها بالترتيب داخل كل فرع، وتغيّر اختيارك متى شئت بين الجولات.</span>'}</div>
    <div class="row"><button class="btn" data-a="new">رجوع</button>${mine.length?'<button class="btn alt" data-a="skreset">امسح التوزيع</button>':''}</div>`,'tal');
  $('#tal').style.setProperty('--accent',HCOL[h]);$('#tal').style.setProperty('--action',HBTN[h]);
}
ACT.sknode=v=>{skSel=v;sfx('tap');skMap();};
ACT.sktake=()=>{const h=meta.hero||'blood';if(!skSel||skLeft(h)<G.skCost(skSel))return;meta.sk[h]=G.skValid(h,skGet(h).concat([skSel]),skPts(h));saveMeta();sfx('up');skMap();};
ACT.skdrop=()=>{const h=meta.hero||'blood';meta.sk[h]=skGet(h).filter(x=>x!==skSel);saveMeta();sfx('tap');skMap();};
ACT.skreset=()=>{const h=meta.hero||'blood';meta.sk[h]=[];skSel=null;saveMeta();sfx('tap');skMap();};
async function checkUpd(manual){
  try{const r=await fetch(`https://raw.githubusercontent.com/${REPO}/main/version.json?t=${Date.now()}`,{cache:'no-store'});if(!r.ok)throw 0;
    const j=await r.json();
    upd=newer(j.version,VER)?{v:String(j.version),notes:esc(j.notes||''),url:`https://github.com/${REPO}/raw/main/${j.apk||'BlackSeal.apk'}`}:null;
    if(manual)toast(upd?`النسخة ${upd.v} متاحة للتنزيل`:'أنت على آخر نسخة');
    if($('#set'))ACT.set();else if($('.scr.home')&&!$('.ov')&&upd)home();
  }catch(e){if(manual)toast('تعذّر الاتصال. تأكد من الإنترنت وحاول مرة ثانية.',3600);}
}
ACT.upd=()=>checkUpd(true);
ACT.getupd=()=>{if(!upd)return;
  if(window.Native&&Native.update){overlay(`<div class="scr cen" style="position:relative;flex:1"><h2>تنزيل التحديث ${upd.v}</h2><div class="hpb" style="width:82%;height:24px"><i class="r" id="ub" style="transform:scaleX(0)"></i><b id="ut">0%</b></div><p id="um">يجري التنزيل، لا تغلق اللعبة.</p></div><button class="btn alt" data-a="close">إخفاء</button>`,'updov');try{Native.update(upd.url);}catch(e){onUpd(-1);}}
  else location.href=upd.url;};
window.onUpd=p=>{
  if(p<0){if($('#updov'))closeOv();toast(p===-2?'لم يكتمل التثبيت. حاول مرة ثانية.':'تعذّر التنزيل داخل اللعبة، سيُفتح المتصفح.',4200);if(p===-1&&upd)setTimeout(()=>{location.href=upd.url;},1000);return;}
  const b=$('#ub');if(!b)return;b.style.transform=`scaleX(${p/100})`;$('#ut').textContent=p+'%';if(p>=100)$('#um').textContent='اكتمل التنزيل. وافق على التثبيت في النافذة التي ستظهر.';};
/* ---------- الرئيسية ---------- */
const menuIcon=paths=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const menuIcons={
  codex:menuIcon('<rect x="8" y="5" width="12" height="16" rx="2"/><path d="M5 18 2.5 5a2 2 0 0 1 1.7-2.3L14 1.4M11.5 10h5M11.5 14H15"/>'),
  help:menuIcon('<path d="M12 6Q8 3 2 4.5v14Q8 17 12 20q4-3 10-1.5v-14Q16 3 12 6v14"/>'),
  set:menuIcon('<path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>')
};
function home(){
  run=null;c=null;const s=store.get('bs_run',null);
  AU.set('home');FX.mood('fly');
  const update=upd?`<aside class="release"><button class="btn alt" data-a="getupd">نزّل التحديث <bdi>${upd.v}</bdi></button>${upd.notes?`<p class="un">${upd.notes}</p>`:''}</aside>`:'';
  const resumeButton=s?`<button class="btn red" data-a="cont">أكمل الجولة</button>`:'';
  screen(`<div class="title-art" aria-hidden="true"><img src="img/mon_bearer.webp" alt="" draggable="false"></div>
    <h1>الختم الأسود</h1>
    ${update}${resumeButton}
    <button class="btn ${s?'alt':'red'}" data-a="new">جولة جديدة</button>
    <nav class="home-links">
      <button class="btn alt" data-a="codex">${menuIcons.codex}البطاقات</button>
      <button class="btn alt" data-a="help">${menuIcons.help}طريقة اللعب</button>
      <button class="btn alt" data-a="set">${menuIcons.set}الإعدادات</button>
    </nav>`,'home');
  if(meta.ver!==VER){const first=!meta.ver&&!meta.runs&&!meta.tut2;meta.ver=VER;saveMeta();if(!first)news();}
}
ACT.home=home;
ACT.cont=()=>{run=store.get('bs_run',null);if(!run)return home();G.fixUid(run);resume();};
const HCOL={blood:'#ff7566',bone:'#f2b98a',shadow:'#b79bff',seer:'#5fe0b5',mage:'#74c2ff',gun:'#ff9a4d'},HBTN={blood:'#c22a20',bone:'#c46a35',shadow:'#7445d6',seer:'#12936c',mage:'#1f7dff',gun:'#c95f16'},HPT={blood:[255,120,70,-1],bone:[240,200,140,1],shadow:[190,150,255,-1],seer:[120,235,180,-1],mage:[130,200,255,-1],gun:[255,150,60,-1]},HSEAL={blood:'blood',bone:'bone',shadow:'shadow',seer:'shadow',mage:'bone',gun:'blood'};
const HTAG={blood:'ختم الدم · هجوم',bone:'ختم العظم · دفاع',shadow:'ختم الظل · سموم',seer:'ختم الظل · صدى',mage:'ختم العظم · استدعاء',gun:'ختم الدم · ذخيرة'},HST={blood:[85,60],bone:[50,90],shadow:[80,35],seer:[60,65],mage:[70,45],gun:[80,55]};
const HK=()=>Object.keys(G.HERO),curH=()=>G.HERO[meta.hero]?meta.hero:'blood',curLv=()=>Math.min(meta.lv|0,meta.maxLv|0),curCh=()=>(meta.ch||[]).filter(k=>G.CHAL[k]);
const hInfo=k=>{const h=G.HERO[k],L=lvlOf((meta.xp||{})[k]);return{n:h.name,lv:L.lv,hp:h.hp,pn:h.relic?G.R[h.relic].name:'بلا تميمة',d:h.relic?G.R[h.relic].desc:h.desc};};
const lvTxt=i=>i?`صحة الأعداء <b>+${i*8}%</b> وضررهم <b>+${i*6}%</b>`:'الصعوبة الأساسية، بلا زيادة.';
const hStats=(k,z)=>{const I=hInfo(k),S=HST[k];return[['الصحة',I.hp,Math.min(100,I.hp/80*100)],['الهجوم',S[0],S[0]],['الدفاع',S[1],S[1]]].map(r=>`<div class="hsr"><span>${r[0]} <b>${r[1]}</b></span><i><u style="width:${z?0:r[2]}%" data-w="${r[2]}"></u></i></div>`).join('');};
const hTags=k=>{const t=HTAG[k].split(' · ');return`<span class="htg">${t[0]}</span><span class="htg r">${t[1]}</span>`;};
function hParts(o){const cv=$('.hpt',o);if(!cv||window.FAST)return;const x=cv.getContext('2d');let P=[],t0=0;const rs=()=>{cv.width=cv.clientWidth;cv.height=cv.clientHeight;};rs();
  const mk=(any)=>({x:Math.random()*cv.width,y:any?Math.random()*cv.height:-1,r:.7+Math.random()*1.9,a:.25+Math.random()*.6,s:.25+Math.random()*.7,w:Math.random()*6.3});for(let i=0;i<34;i++)P.push(mk(1));
  (function f(t){if(!cv.isConnected)return;requestAnimationFrame(f);if(t-t0<33)return;t0=t;const c=HPT[curH()],d=c[3];x.clearRect(0,0,cv.width,cv.height);P.forEach((p,i)=>{p.w+=.03;p.y+=d<0?-p.s:p.s*.35;p.x+=d<0?Math.sin(p.w)*.35:-.5-p.s*.6;if(p.y<-4||p.y>cv.height+4||p.x<-4){P[i]=mk(0);P[i].y=d<0?cv.height+2:Math.random()*cv.height;if(d>0)P[i].x=cv.width+2;}x.beginPath();x.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${p.a*(.6+.4*Math.sin(p.w*2))})`;x.arc(p.x,p.y,p.r,0,6.3);x.fill();});})(0);}
const hPills=()=>{const C=curCh();return`<button class="hpl" data-a="hopt"><span>اللعنة</span><b>${curLv()}</b><em>⌃</em></button><button class="hpl" data-a="hopt"><span>التحديات</span><b>${C.length} من 3</b><em>⌃</em></button>`;};
function hSheet(){const i=curLv(),m=meta.maxLv|0,C=curCh();return`<div class="hgrab"></div><div class="hsh"><h2>اللعنة والتحديات</h2><button class="hx" data-a="hoptx" aria-label="إغلاق">✕</button></div><h3>مستوى اللعنة</h3><div class="hseg">${[0,1,2,3,4,5].map(n=>`<button data-a="lvs" data-v="${n}" class="${n===i?'on':''}" ${n>m?'disabled':''}>${n>m?'<small>🔒</small>':''}${n}</button>`).join('')}</div><p class="hnote">${lvTxt(i)}${m<5?' كل فوز يفتح مستوى أصعب.':''}</p><div class="hsh"><h3>تحديات اختيارية</h3><span class="hcnt">${C.length} من 3${C.length?` · خبرة +${C.length*20}%`:''}</span></div>${Object.keys(G.CHAL).map(k=>`<button class="hch ${C.includes(k)?'on':''}" data-a="chal" data-v="${k}" role="switch" aria-checked="${C.includes(k)}"><span><b>${G.CHAL[k].name}</b>${G.CHAL[k].desc}</span><i></i></button>`).join('')}<button class="hgo" data-a="hoptx">تطبيق</button>`;}
ACT.new=()=>{
  const s=store.get('bs_run',null),k=curH(),I=hInfo(k);
  overlay(`<i class="hamb"></i><div class="hsc"><img class="cur" src="img/sc_${k}.webp" alt="" draggable="false"></div><i class="hfd"></i><canvas class="hpt"></canvas><i class="hsl"></i>
<div class="htop"><button class="hib" data-a="close" aria-label="رجوع">→</button><b>اختيار البطل</b><button class="hib tal" data-a="talents">المهارات${skLeft(meta.hero||'blood')>0?` <b class="skb">${skLeft(meta.hero||'blood')}</b>`:''}</button></div>
<div class="hinf"><h2 class="hnm ${I.n.length>7?'lg':''}">${I.n}</h2><div class="htgs">${hTags(k)}</div><div class="hss">${hStats(k)}</div><div class="hps"><b>${I.pn}</b><span>${I.d}</span></div></div>
<div class="hbot"><div class="hros">${HK().map(x=>`<button class="hrc ${x===k?'sel':''}" data-a="hero" data-v="${x}" style="--c:${HCOL[x]}"><img src="img/th_${x}.webp" alt=""><span>${G.HERO[x].name}</span></button>`).join('')}</div><div class="hpls">${hPills()}</div>${s?'<p class="hwarn">تأكيدك يمسح الجولة المحفوظة.</p>':''}<button class="hgo" data-a="start">تأكيد</button></div>
<div class="hdim" data-a="hoptx"></div><div class="hsheet">${hSheet()}</div>`,'hsel');
  const o=$('#hsel');o.style.setProperty('--hc',HCOL[k]);o.style.setProperty('--hb',HBTN[k]);$('.hamb',o).style.backgroundImage=`url(img/sc_${k}.webp)`;hParts(o);
  let sw=null,swT=0;const ok=e=>!e.target.closest('.hsheet,.hdim')&&!o.classList.contains('opt');
  const mv=(x,y,e)=>{if(!sw)return;const dx=x-sw.x,dy=y-sw.y;if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.2){sw=null;swT=Date.now();if(e&&e.cancelable)e.preventDefault();ACT.hnav(dx>0?1:-1);}};
  o.addEventListener('touchstart',e=>{const t=e.touches[0];sw=e.touches.length===1&&ok(e)?{x:t.clientX,y:t.clientY}:null;},{passive:true});
  o.addEventListener('touchmove',e=>{const t=e.touches[0];mv(t.clientX,t.clientY,e);},{passive:false});
  o.addEventListener('touchend',e=>{const t=e.changedTouches[0];mv(t.clientX,t.clientY);sw=null;});o.addEventListener('touchcancel',()=>{sw=null;});
  o.addEventListener('mousedown',e=>{if(ok(e))sw={x:e.clientX,y:e.clientY};});o.addEventListener('mousemove',e=>{if(e.buttons)mv(e.clientX,e.clientY);});o.addEventListener('mouseup',()=>{sw=null;});
  o.addEventListener('click',e=>{if(Date.now()-swT<350){e.stopPropagation();e.preventDefault();}},true);
};
function hShow(k,dir){{const tb=$('#hsel .hib.tal');if(tb){const n=skLeft(k||meta.hero||'blood');tb.innerHTML='المهارات'+(n>0?` <b class="skb">${n}</b>`:'');}}
  const o=$('#hsel');if(!o){meta.hero=k;saveMeta();return;}
  const old=curH();meta.hero=k;saveMeta();if(old===k)return;const I=hInfo(k),sc=$('.hsc',o);
  o.style.setProperty('--hc',HCOL[k]);o.style.setProperty('--hb',HBTN[k]);$('.hamb',o).style.backgroundImage=`url(img/sc_${k}.webp)`;
  $$('.hrc',o).forEach(b=>b.classList.toggle('sel',b.dataset.v===k));
  $('.hnm',o).textContent=I.n;$('.hnm',o).classList.toggle('lg',I.n.length>7);$('.htgs',o).innerHTML=hTags(k);$('.hps',o).innerHTML=`<b>${I.pn}</b><span>${I.d}</span>`;
  if(window.FAST){sc.innerHTML=`<img class="cur" src="img/sc_${k}.webp" alt="">`;$('.hss',o).innerHTML=hStats(k);return;}
  $$('img',sc).forEach(im=>{if(im.classList.contains('cur')){im.className='out';im.style.setProperty('--d',dir);setTimeout(()=>im.remove(),420);}else im.remove();});
  sc.insertAdjacentHTML('beforeend',`<img class="cur in" style="--d:${dir}" src="img/sc_${k}.webp" alt="" draggable="false">`);
  $('.hss',o).innerHTML=hStats(k,1);requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.hss u',o).forEach(u=>u.style.width=u.dataset.w+'%')));
  ['.hsl','.hinf'].forEach(c=>{const e=$(c,o);e.classList.remove('go');void e.offsetWidth;e.classList.add('go');});
  AU.voice('c_power',.45);if(meta.vib!==false&&navigator.vibrate)try{navigator.vibrate(12)}catch(e){}
}
ACT.hero=v=>{const K=HK(),a=K.indexOf(curH()),b=K.indexOf(v);hShow(v,b>=a?1:-1);};
ACT.hnav=v=>{const K=HK(),n=K.length;hShow(K[(K.indexOf(curH())+(+v)+n)%n],+v);};
const hRef=()=>{const o=$('#hsel');if(!o)return;$('.hsheet',o).innerHTML=hSheet();$('.hpls',o).innerHTML=hPills();};
ACT.hopt=()=>$('#hsel')?.classList.add('opt');ACT.hoptx=()=>$('#hsel')?.classList.remove('opt');
ACT.lvs=v=>{meta.lv=Math.max(0,Math.min(meta.maxLv|0,+v));saveMeta();hRef();};
ACT.lv=v=>{meta.lv=+v;saveMeta();};
ACT.chal=v=>{const C=curCh(),i=C.indexOf(v);if(i<0)C.push(v);else C.splice(i,1);meta.ch=C;saveMeta();hRef();};
ACT.start=()=>{if(meta.vib!==false&&navigator.vibrate)try{navigator.vibrate(18)}catch(e){}run=G.newRun((Math.random()*2**31)|0,Math.min(meta.lv,meta.maxLv),meta.hero||'blood',meta.wins>0?4:3,lvlOf((meta.xp||{})[meta.hero||'blood']).lv,window.FAST?[]:curCh(),skGet(meta.hero||'blood'));run.pend=null;meta.runs++;saveMeta();run.deck.forEach(x=>see(x.id));save();if(window.FAST||(meta.in||{})[run.hero||'blood'])map();else heroIntro().then(map);};
ACT.codex=()=>{
  const ids=['strike','guard','whisper','crack',...G.POOL];
  const seen=ids.filter(i=>meta.seen.includes(i)).length;
  const groups=['blood','bone','shadow'].map(s=>{
    const cards=ids.filter(i=>G.C[i].seal===s);
    return `<h3>ختم ${G.SEAL[s]}</h3><div class="grid">${cards.map(i=>cardHTML({id:i},{cls:meta.seen.includes(i)?'':'lk'})).join('')}</div>`;
  }).join('');
  overlay(`<h2>البطاقات</h2><p class="count">اكتشفت ${seen} من ${ids.length}</p>
    <div class="scroll">${groups}</div><button class="btn" data-a="close">رجوع</button>`,'codex');
};
ACT.help=()=>overlay(`<h2>طريقة اللعب</h2><div class="scroll hp"><h3>الدور</h3><p>تسحب 5 بطاقات ومعك 3 طاقات. اسحب البطاقة للأعلى لتلعبها، أو المسها مرة لتكبر ثم مرة ثانية. مع أكثر من عدو أفلتها فوق من تريده.</p><h3>شكل البطاقة</h3><div class="pick" style="--cw:88px;padding:8px 0 4px">${cardHTML({id:'butcher'})}${cardHTML({id:'wall'})}${cardHTML({id:'night'})}</div><p>الهجوم حادّ الزوايا، والمهارة مستديرة الأعلى، والقدرة الدائمة مقوّسة وتبقى طوال القتال. الرقم على الختم الشمعي هو التكلفة، ولون النافذة هو الختم، والجوهرة في الأسفل تدل على الندرة.</p><h3>الصدى</h3><p>العب بطاقتين متتاليتين بالختم نفسه فيخرج صدى إضافي بلا تكلفة. البطاقة التي ستُخرج صدى يحيط بها إطار نحاسي.</p><p>${I('blood')} الدم: ضرر 3</p><p>${I('bone')} العظم: درع 3</p><p>${I('shadow')} الظل: سمّ 2</p><h3>نيّة العدو</h3><p>فوق كل عدو ما سيفعله في دوره. المس النيّة لتقرأها بالكلمات.</p><p>${I('atk')} هجوم بقيمته &nbsp; ${I('block')} تحصّن &nbsp; ${I('str')} تقوية &nbsp; ${I('weak')} ${I('vuln')} إضعافك &nbsp; ${I('wound')} جروح في بطاقاتك</p><h3>الحالات</h3><p>${I('block')} درع: يمتص الضرر ويزول مع بداية دورك.</p><p>${I('poison')} سمّ: يخصم صحة كل دور ثم ينقص 1، ويتجاوز الدرع.</p><p>${I('weak')} وهن: الهجوم أقل بمقدار 25%.</p><p>${I('vuln')} هشاشة: الضرر المستلم أكثر بمقدار 50%.</p><p>${I('str')} قوة: تزيد ضرر كل ضربة.</p><p>${I('thorns')} شوك: يؤذي من يضربك.</p><h3>الطريق</h3><p>${I('fight')} قتال &nbsp; ${I('elite')} نخبة أخطر وجائزتها تميمة &nbsp; ${I('event')} حدث فيه اختيار &nbsp; ${I('shop')} متجر &nbsp; ${I('rest')} راحة أو تطوير بطاقة &nbsp; ${I('chest')} تميمة مجانية &nbsp; ${I('boss')} زعيم الفصل</p><h3>نصائح</h3><p>مجموعة صغيرة مركّزة على ختم أو ختمين تُخرج صدى أكثر من مجموعة كبيرة مشتتة. احرق الطعنات والصدّات الأولى حين تجد أفضل منها.</p></div><div class="row"><button class="btn" data-a="close">فهمت</button><button class="btn alt" data-a="retut">أعد الشرح التفاعلي</button></div>`,'help');
const setRow=(k,t)=>`<button class="pref" data-a="tog" data-v="${k}" role="switch" aria-checked="${!!meta[k]}">${t}<i aria-hidden="true"></i></button>`;
ACT.set=()=>{
  const offset=$('#set .setl')?.scrollTop||0;
  const actions=run?`<div class="row">
      <button class="btn" data-a="home">احفظ واخرج</button>
      <button class="btn alt" data-a="quit">أنهِ الجولة</button>
    </div><div class="row"><button class="btn alt" data-a="help">طريقة اللعب</button><button class="btn alt" data-a="close">رجوع</button></div>`
    :'<button class="btn" data-a="close">رجوع</button>';
  overlay(`<h2>الإعدادات</h2>
    <div class="scroll setl">
      <h3>الصوت</h3>
      <div class="pref-group">
        ${setRow('snd','المؤثرات الصوتية')}${setRow('mus','الموسيقى')}${setRow('vo','أصوات القصة والحوار')}
      </div>
      <h3>اللعب</h3>
      <div class="pref-group">${setRow('vib','الاهتزاز')}${setRow('tilt','حركة الخلفية مع إمالة الجوال')}</div>
      <h3>معلومات</h3>
      <div class="pref-group">
        <button class="pref" data-a="upd">تحقق من التحديث <small>النسخة <bdi>${VER}</bdi></small></button>
        ${upd?`<button class="pref" data-a="getupd">نزّل التحديث <bdi>${upd.v}</bdi></button>`:''}
        <button class="pref more" data-a="story">سجل القصة</button>
        <button class="pref more" data-a="stats">إحصائياتي</button>
        <button class="pref more" data-a="news">سجل التحديثات</button>
      </div>
      <p class="totals">عدد مرات الفوز: <b>${meta.wins}</b>، عدد الجولات: <b>${meta.runs}</b></p>
    </div>${actions}`,'set');
  $('#set .setl').scrollTop=offset;
};
ACT.menu=()=>ACT.set();
ACT.tog=v=>{meta[v]=!meta[v];saveMeta();AU.boot();AU.refresh();ACT.set();};
ACT.quit=(v,b)=>{if(b.dataset.s){store.del('bs_run');home();}else{b.dataset.s=1;b.textContent='المس مرة ثانية لمسح الجولة نهائيًا';b.classList.add('red');b.classList.remove('alt');}};
/* ---------- الخريطة ---------- */
const NT={fight:'قتال',elite:'نخبة',boss:'زعيم',event:'حدث',shop:'متجر',rest:'راحة',chest:'صندوق'};
function map(){
  c=null;run.pend=null;save();AU.set('map',run.act);FX.mood(['ash','rain','ember','ember'][run.act]);const W=100,op=G.options(run),X=n=>n.type==='boss'?50:14+n.x*24+((n.f*7+n.x*5)%5-2)*1.2,Y=f=>f===7?9:95-f*11.6;
  let ln='',nd='';
  run.map.forEach((row,f)=>row.forEach(n=>{const done=run.path?.includes(f+':'+n.x);
    n.next.forEach(x=>{const m=run.map[f+1].find(k=>k.x===x)||run.map[f+1][0];const lit=done&&run.path.includes((f+1)+':'+m.x);ln+=`<line x1="${X(n)}%" y1="${Y(f)}%" x2="${X(m)}%" y2="${Y(f+1)}%" stroke="${lit?'var(--copper)':'var(--line)'}" stroke-width="${lit?3:2}" stroke-dasharray="${lit?'none':'2 7'}" stroke-linecap="round"/>`;});
    const can=op.includes(n);nd+=`<button class="nd ${n.type} ${can?'can':''} ${done?'done':''}" style="left:${X(n)}%;top:${Y(f)}%" ${can?`data-a="go" data-v="${n.x}"`:'disabled'} aria-label="${NT[n.type]}">${ART.icon[n.type]}</button>`;}));
  screen(`${topBar()}<div class="map"><div class="in" dir="ltr"><div class="scene ms">${FX.scene(run.act)}</div><svg class="ln">${ln}</svg>${nd}</div></div><div class="leg">${Object.keys(NT).map(k=>`<span>${I(k)} ${NT[k]}</span>`).join('')}</div>`);
  const m=$('.map');m.scrollTop=run.floor<3?9999:0;hint('map','المس إحدى المحطات المضيئة لتختار طريقك. طريق النخبة أخطر وجائزته تميمة.');
}
ACT.go=v=>{
  const n=G.options(run).find(k=>k.x==v);if(!n)return;
  run.path=(run.floor<0?[]:run.path||[]);run.floor=n.f;run.lane=n.x;run.path.push(n.f+':'+n.x);
  const p=run.pend={k:n.type};
  if(p.k==='shop')p.stock=G.shopStock(run);
  if(p.k==='event')p.ev=G.pickEvent(run);
  if(p.k==='chest')p.relic=G.relicChoices(run,1)[0]||null;
  save();resume();
};
function resume(){const p=run.pend;if(!p)return map();AU.set('map',run.act);FX.mood(['ash','rain','ember','ember'][run.act]);
  if(['fight','elite','boss'].includes(p.k))return fight(p.k);
  ({shop,event:event_,rest,chest,reward,act:actEnd})[p.k]();}
/* ---------- القتال ---------- */
function fight(type){
  busy=false;c=G.startCombat(run,type);c.ev=[];AU.set(type,run.act);FX.mood(['ash','rain','ember','ember'][run.act]);
  screen(`${topBar()}<div class="arena"><div class="scene">${FX.scene(run.act)}</div><div class="plr ${run.hero==='gun'?'nf':''}"><img class="mi" src="img/hs_${run.hero||'blood'}.webp" alt=""><img class="ma" src="img/ha_${run.hero||'blood'}.webp" alt=""></div>${c.en.map(e=>`<div class="foe ${IDLE[e.id]||''}" data-i="${e.i}" style="animation-delay:${e.i*160}ms"></div>`).join('')}</div><div class="me"></div><div class="hand" dir="ltr"></div><div class="foot"><button class="pile" data-a="pile" data-v="draw" aria-label="بطاقات السحب"></button><button class="btn" data-a="end" data-q="1">أنهِ الدور</button><button class="pile" data-a="pile" data-v="disc" aria-label="البطاقات الملعوبة"></button></div>`,'fight');
  c.en.forEach(e=>{$(`.foe[data-i="${e.i}"]`).innerHTML=`<div class="intent"></div><div class="moon"></div><div class="bd"><img class="mi" src="img/mon_${e.id}.webp" alt="" draggable="false"><img class="ma" src="img/atk_${e.id}.webp" alt="" draggable="false"></div><div class="nm">${G.E[e.id].name}</div><div class="hpb"><i class="po"></i><i class="r"></i><b></b></div><div class="sts"></div>`;});
  $('.hand').innerHTML='';draw();
  AU.pre([...c.en.map(e=>e.id),...c.en.map(e=>'death_'+DTH[e.id][0])]);if(type!=='fight')setTimeout(()=>{if(c)AU.voice(c.en[0].id,.85,.9);},650);
  if(type!=='fight')banner(type==='boss'?G.E[c.en[0].id].name:'عدو من النخبة');if(type==='boss'){bossTalk();c.en.forEach(e=>{if(G.E[e.id].mech)$(`.foe[data-i="${e.i}"]`).insertAdjacentHTML('beforeend',`<button class="mech" data-a="intent" data-v="${e.i}" data-q="1">قاعدة خاصة</button>`);});}
  if(!meta.tut2&&type==='fight')TUT.start();
  else if(run.hero==='gun'&&!meta.tg&&!window.FAST){meta.tg=1;saveMeta();setTimeout(()=>{if(c)toast('<b>الذخيرة</b><br>معك 3 طلقات تحت شريط صحتك. البطاقة التي عليها طلقات برتقالية تأخذ من ذخيرتك، وإذا بدأ دورك وهي 0 تمتلئ من جديد. «آخر طلقة» تعني البطاقة التي تُفرغ ذخيرتك.',9000);},1300);}
}
const IDLE={wisp:'i-fl',sentinel:'i-fl',seal:'i-fl',shaman:'i-sw',bat:'i-fl',reaper:'i-fl',hydra:'i-sw',queen:'i-sw',ghost:'i-fl',bearer:'i-fl',tree:'i-sw',mother:'i-sw',witch:'i-sw',monk:'i-sw'};
const DTH={butcher:['big',1.15],shaman:['spirit',.95],golem:['big',.9],wisp:['spirit',1.25],husk:['undead',.85],sentinel:['big',1],warden:['big',.8],seal:['big',.7],ghoul:['beast',.9],bat:['beast',1.35],toad:['beast',.8],bogman:['big',1.1],jester:['spirit',1.2],reaper:['spirit',.8],hydra:['beast',.7],queen:['spirit',.85],crow:['beast',1.25],wolf:['beast',1],spider:['beast',1.15],stag:['beast',.82],garg:['beast',.9],skel:['undead',1],knight:['undead',.9],king:['big',1.05],ghost:['spirit',1],monk:['spirit',.9],witch:['spirit',1.15],digger:['big',1.2],tree:['big',.95],mother:['spirit',.8],hangman:['big',1.1],bearer:['big',.85]};
function banner(t){app.insertAdjacentHTML('beforeend',`<div class="ban">${t}</div>`);const b=$$('.ban').pop();setTimeout(()=>b.remove(),1000);}
const SN={poison:['سمّ','يخصم صحة كل دور ثم ينقص 1'],weak:['وهن','الهجوم أقل بمقدار 25%'],vuln:['هشاشة','الضرر المستلم أكثر بمقدار 50%'],str:['قوة','تزيد ضرر كل ضربة'],block:['درع','يمتص الضرر حتى الدور القادم'],thorns:['شوك','يؤذي من يضربك']};
ACT.st=v=>toast(SN[v]?`<b>${SN[v][0]}</b><br>${SN[v][1]}`:`<b>قدرة دائمة</b><br>${fxText([['pw',v,c.pw[v]]],{}).replace(/<\/?div>/g,'')}`);
const sts=o=>['block','poison','str','weak','vuln','thorns'].filter(k=>o[k]).map(k=>`<button class="st-${k}" data-a="st" data-v="${k}" data-q="1">${I(k)}${o[k]}</button>`).join('');
function intent(e){const m=e.mv,o=[];
  if(m.a)o.push(`<span class="a">${I('atk')}${G.foeHit(run,c,e)}${m.t?'×'+m.t:''}</span>`);if(m.b)o.push(`<span class="b">${I('block')}${m.b}</span>`);if(m.s)o.push(`<span class="s">${I('str')}${m.s}</span>`);if(m.w)o.push(`<span class="d">${I('weak')}${m.w}</span>`);if(m.v)o.push(`<span class="d">${I('vuln')}${m.v}</span>`);if(m.j)o.push(`<span class="d">${I('wound')}${m.j}</span>`);if(m.h)o.push(`<span class="h">${I('heal')}${m.h}</span>`);return o.join('');}
ACT.intent=v=>{const e=c.en[v],m=e.mv,o=[];if(m.a)o.push(`يهجم بضرر ${G.foeHit(run,c,e)}${m.t?` × ${m.t}`:''}`);if(m.b)o.push(`يأخذ درع ${m.b}`);if(m.s)o.push(`يزيد قوته ${m.s}`);if(m.h)o.push(`يستعيد ${m.h} صحة`);if(m.w)o.push(`يصيبك بوهن ${m.w}`);if(m.v)o.push(`يصيبك بهشاشة ${m.v}`);if(m.j)o.push(`يضيف ${m.j===1?'جرحًا':'جرحين'} لبطاقاتك`);const tot=G.alive(c).reduce((n,x)=>n+(x.mv&&x.mv.a?G.foeHit(run,c,x)*(x.mv.t||1):0),0);toast(`<b>${G.E[e.id].name}</b><br>${o.join('، ')}${G.E[e.id].mech?`<br><span class="tsum">قاعدته: ${G.MECH[G.E[e.id].mech]}</span>`:''}<br><span class="tsum">${tot?`مجموع هجوم الأعداء هذا الدور ${tot}، ودرعك ${c.block}: تخسر ${Math.max(0,tot-c.block)} صحة إن لم تزد درعك`:'لا أحد يهجم عليك هذا الدور'}</span>`,5200);};
function draw(){
  if(!c||!$('.fight'))return;clearPv();
  // Keep the old targets and even expiring circles until their last impact.
  if(!window.FAST&&c.ev.some(v=>v.t==='sumact')&&$('.me .smn')){hand();return;}
  $('#thp').textContent=`${run.hp}/${run.max}`;
  const SIM=(()=>{if(sel===null||busy||c.over)return null;const ci=c.hand.find(x=>x.u===sel);if(!ci||!G.canPlay(c,ci))return null;const d=G.def(ci),al=G.alive(c),o={foe:{},me:null};
    const go=ti=>{try{const r2=JSON.parse(JSON.stringify(run)),c2=JSON.parse(JSON.stringify(c));c2.ev=[];return G.play(r2,c2,sel,ti)?{r2,c2}:null;}catch(e){return null;}};
    if(d.target==='one'){al.forEach(e=>{const s=go(e.i);if(!s)return;const x=s.c2.en[e.i];if(x.hp<e.hp)o.foe[e.i]={hp:Math.max(0,x.hp),dead:x.hp<=0,s:al.length>1?s:null};if(al.length===1)o.me=s;});}
    else{const s=go(al[0]?al[0].i:0);if(s){al.forEach(e=>{const x=s.c2.en[e.i];if(x.hp<e.hp)o.foe[e.i]={hp:Math.max(0,x.hp),dead:x.hp<=0};});o.me=s;}}
    return o;})();
  const lossOf=(r,k)=>k.over?0:Math.min(r.hp,Math.max(0,G.alive(k).reduce((n,x)=>n+(x.mv&&x.mv.a?G.foeHit(r,k,x)*(x.mv.t||1):0),0)-k.block));
  const tg=sel!==null&&G.def(c.hand.find(x=>x.u===sel)||{id:'wound'}).target!=='self';
  c.en.forEach(e=>{const el=$(`.foe[data-i="${e.i}"]`);el.classList.toggle('dead',e.hp<=0);el.classList.toggle('thr',e.hp>0&&!!(e.mv&&e.mv.a));el.classList.toggle('tgt',tg&&e.hp>0);
    $('.intent',el).innerHTML=intent(e);
    $('.po',el).style.transform=`scaleX(${e.hp/e.max})`;$('.r',el).style.transform=`scaleX(${Math.max(0,e.hp-e.poison)/e.max})`;{const pv=SIM&&e.hp>0?SIM.foe[e.i]:null,hb=$('.hpb',el);let ep=$('.epv',hb);if(pv){if(!ep){ep=document.createElement('s');ep.className='epv';hb.appendChild(ep);}ep.style.right=pv.hp/e.max*100+'%';ep.style.width=(e.hp-pv.hp)/e.max*100+'%';el.classList.toggle('pvk',!!(pv.dead&&pv.s));$('.hpb b',el).innerHTML=`${e.hp}/${e.max} <em class="epl">${pv.dead?'تُقتل'+(pv.s?`، تخسر ${lossOf(pv.s.r2,pv.s.c2)+Math.max(0,run.hp-pv.s.r2.hp)}`:''):'−'+(e.hp-pv.hp)}</em>`;}else{el.classList.remove('pvk');if(ep)ep.remove();$('.hpb b',el).textContent=`${e.hp}/${e.max}`;}}$('.sts',el).innerHTML=sts(e);});
  const L=c.last,lk=c.locked;
  {const F=$('.scr.fight');if(F&&!F.dataset.hc){const h=run.hero||'blood';F.dataset.hc=h;F.style.setProperty('--hc',HCOL[h]);F.style.setProperty('--hb',HBTN[h]);}}
  const PV=(()=>{const L=lossOf(run,c);if(c.over)return'';
    if(SIM&&SIM.me){const r2=SIM.me.r2,L2=lossOf(r2,SIM.me.c2),S=Math.max(0,run.hp-r2.hp),T=L2+S;if(T!==L)return(T?`<s class="pv" style="right:${(run.hp-T)/run.max*100}%;width:${T/run.max*100}%"></s>`:'')+`<em class="pvl ${T<L?'good':'bad'}">${T?`−${T} هذا الدور`:'لن تخسر صحة'} <small>بدل −${L}</small></em>`;}
    return !L?'':`<s class="pv" style="right:${(run.hp-L)/run.max*100}%;width:${L/run.max*100}%"></s><em class="pvl">−${L} هذا الدور</em>`;})();
  $('.me').innerHTML=`<button class="stamp ${L?'on '+L:''}" data-a="seal" data-q="1" aria-label="آخر ختم"><div class="w">${WAX}</div>${L?`<div class="g">${ART.icon[L]}</div>`:''}<em>${lk?`${G.SEAL[lk]} مقفل`:L?'صدى '+G.echoVal(run,c,L):'لا ختم'}</em></button><div class="mid"><div class="hpb ${/pvl (good|bad)/.test(PV)?'pvt':''}"><i class="r" style="transform:scaleX(${run.hp/run.max})"></i><b>${run.hp}/${run.max}</b>${PV}</div><div class="sts">${run.hero==='gun'?`<button class="amo" data-a="ammo" data-q="1" aria-label="الذخيرة ${c.ammo} من 3">${[0,1,2].map(n=>`<i class="${n<c.ammo?'on':''}"></i>`).join('')}</button>`:''}${(c.sum||[]).map(s=>`<button class="smn s-${G.C[s.id]?G.C[s.id].seal:'bone'}" data-a="smn" data-v="${s.id}" data-q="1"><img src="img/${G.C[s.id]?'card_'+s.id:'npc_prisoner'}.webp" alt=""><b>${s.t}</b></button>`).join('')}${sts(c)}${Object.keys(c.pw).map(k=>`<button class="st-power" data-a="st" data-v="${k}" data-q="1">${I('power')}${c.pw[k]>1?c.pw[k]:''}</button>`).join('')}</div></div><div class="enr ${c.energy?'':'no'}" aria-label="الطاقة ${c.energy} من ${c.maxE}">${ART.icon.fire}<b>${c.energy}</b></div>`;
  const p=$$('.pile');p[0].innerHTML=I('deck')+c.draw.length;p[1].innerHTML='<span class="ico fx">'+ART.icon.deck+'</span>'+c.disc.length;
  hand();
}
ACT.ammo=()=>toast(`<b>الذخيرة ${c.ammo} من 3</b><br>البطاقة التي عليها طلقات برتقالية تأخذ من ذخيرتك بعددها. إذا بدأ دورك وهي 0 تمتلئ إلى 3، وإن بقي فيها شيء بقي كما هو.<br>«آخر طلقة» تعني البطاقة التي تُفرغ ذخيرتك.`,7500);
ACT.seal=()=>toast(c.locked?`حامل الختم أقفل ختم ${G.SEAL[c.locked]} هذا الدور، فلا صدى له.`:c.last?`آخر ختم: ${G.SEAL[c.last]}. العب بطاقة بنفس الختم ليخرج الصدى.`:'العب بطاقتين متتاليتين بنفس الختم ليخرج الصدى.');
const hs=()=>{const h=$('.hand'),W=h.clientWidth,w=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cw')),n=c.hand.length;return{h,W,w,n,H:w*1.5};};
function hand(){
  const {h,W,w,n}=hs(),keep=new Set(c.hand.map(x=>x.u+''));
  $$('.card',h).forEach(el=>{if(!keep.has(el.dataset.u)&&!el.classList.contains('gone')){el.classList.add('gone');el.classList.remove('drag');if(fly){const b=h.getBoundingClientRect();el.style.zIndex=90;el.style.transform=`translate(${fly.x-b.left-w/2}px,${fly.y-b.bottom+w*.22}px) scale(.3) rotate(${fly.r||0}deg)`;}setTimeout(()=>el.remove(),300);}});
  const gap=Math.min(w+6,(W-w-40)/Math.max(1,n-1)),x0=(W-(gap*(n-1)+w))/2,al=G.alive(c),one=al.length===1?al[0]:null;
  let AFT=null;if(run.hero==='gun'&&sel!==null){const S=c.hand.find(x=>x.u===sel);if(S&&G.canPlay(c,S)){const D=G.def(S),sd=D.fx.find(f=>f[0]==='sand'),gain=D.fx.reduce((n,f)=>n+(f[0]==='fill'?3:f[0]==='ammo'?f[1]:0),0);if(sd)AFT=Math.min(c.ammo,sd[3]||0);else if(D.ammo&&!gain)AFT=c.ammo-D.ammo;}}
  c.hand.forEach((ci,i)=>{
    const d=G.def(ci),html=cardHTML(ci,{ctx:{e:d.target!=='self'?one:null}});let el=$(`.card[data-u="${ci.u}"]:not(.gone)`,h);
    if(!el){h.insertAdjacentHTML('beforeend',html);el=h.lastElementChild;el.dataset.u=ci.u;el.style.transform=`translate(${W}px,60px) rotate(20deg)`;el.offsetWidth;sfx('draw');}
    else{const t=document.createElement('div');t.innerHTML=html;if(el.dataset.h!==html){el.innerHTML=t.firstChild.innerHTML;}}
    el.dataset.h=html;
    const s=sel===ci.u,ok=G.canPlay(c,ci);
    el.className=`card ${d.seal||'junk'} ${d.rar} t-${d.type} ${ci.up?'upg':''} ${ok?'':'no'} ${ok&&G.willEcho(run,c,d)?'ec':''} ${!s&&ok&&AFT!==null&&(d.ammo||0)>AFT?'lk':''}`;
    const k=n>1?(i/(n-1)-.5):0,x=x0+i*gap;
    if(s){const S=1.65,cx=Math.max(w*S/2+8,Math.min(W-w*S/2-8,x+w/2))-w/2;el.style.transform=`translate(${cx}px,-14px) scale(${S})`;el.style.zIndex=50;}
    else{el.style.transform=`translate(${x}px,${-6+Math.abs(k)*Math.abs(k)*26}px) rotate(${k*(n>4?9:5)}deg)`;el.style.zIndex=i+1;}
  });
  {$('.lkn')?.remove();const n=$$('.hand .card.lk').length;if(n)h.insertAdjacentHTML('beforeend',`<div class="lkn">لو لعبتها ${n===1?'تنحبس بطاقة طلقات':n===2?'تنحبس بطاقتا طلقات':'تنحبس '+n+' بطاقات طلقات'} هذا الدور</div>`);}
  kw();
}
function kw(){$('.kw')?.remove();if(sel===null||!c||(dr&&dr.mv)||TUT.on)return;const ci=c.hand.find(x=>x.u===sel);if(!ci)return;const d=G.def(ci),ks=new Set();
  [...d.fx,...(d.echo||[])].forEach(([o])=>{if(KW[o])ks.add(o);});
  let h=[...ks].slice(0,3).map(k=>`<div>${I(k)} <b>${SN[k][0]}</b>: ${SN[k][1]}</div>`).join('');
  if(d.exhaust)h+='<div><b>تحترق</b>: تخرج من هذا القتال بعد لعبها</div>';
  if(d.type==='power')h+='<div><b>قدرة دائمة</b>: يبقى أثرها حتى نهاية القتال</div>';
  if(d.seal)h+=`<div>${I(d.seal)} <b>ختم ${G.SEAL[d.seal]}</b>: ${c.locked===d.seal?'مقفل هذا الدور':G.willEcho(run,c,d)?'سيخرج صداه الآن':'صداه '+({blood:'ضرر',bone:'درع',shadow:'سمّ'})[d.seal]+' '+G.echoVal(run,c,d.seal)}</div>`;
  if(d.cost<0)h='<div>بطاقة عبء: تزحم يدك ولا تُلعب</div>';
  app.insertAdjacentHTML('beforeend',`<div class="kw">${h}</div>`);}
/* سحب ولمس */
let dr=null;
app.addEventListener('pointerdown',e=>{
  if(!c||busy||$('.ov'))return;const el=e.target.closest('.hand .card');
  if(!el){const f=e.target.closest('.foe');if(f){const i=+f.dataset.i;if(sel!==null&&c.en[i].hp>0)tryPlay(sel,i);else if(e.target.closest('.intent')||e.target.closest('.bd'))ACT.intent(i);}else if(sel!==null&&!e.target.closest('button')){sel=null;draw();}return;}
  const r=app.getBoundingClientRect();dr={u:+el.dataset.u,el,x:e.clientX,y:e.clientY,ox:r.left,mv:false,id:e.pointerId};
});
app.addEventListener('pointermove',e=>{
  if(!dr||e.pointerId!==dr.id)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;
  if(!dr.mv){if(Math.hypot(dx,dy)<9)return;dr.mv=true;sel=dr.u;draw();dr.el.classList.add('drag');}
  const {w,H,h}=hs(),b=h.getBoundingClientRect();
  dr.el.style.transform=`translate(${e.clientX-b.left-w/2}px,${e.clientY-b.bottom+H*.55}px) scale(1.15)`;
  const ci=c.hand.find(x=>x.u===dr.u);if(ci&&G.def(ci).target==='one'){const t=near(e.clientX);$$('.foe').forEach(f=>f.classList.toggle('tgt',t&&+f.dataset.i===t.i));if(t)showPv(dr.u,t.i);}else if(ci)showPv(dr.u,null);
});
function near(x){let b=null,bd=1e9;G.alive(c).forEach(e=>{const r=$(`.foe[data-i="${e.i}"]`).getBoundingClientRect(),d=Math.abs(r.left+r.width/2-x);if(d<bd){bd=d;b=e;}});return b;}
function up(e){
  if(!dr||e.pointerId!==dr.id)return;const D=dr;dr=null;D.el.classList.remove('drag');
  if(!c||busy){sel=null;return;}
  if(D.mv){const top=$('.hand').getBoundingClientRect().top;sel=null;if(e.type==='pointerup'&&e.clientY<top+10)tryPlay(D.u,near(e.clientX)?.i);else draw();return;}
  if(sel===D.u){const d=G.def(c.hand.find(x=>x.u===D.u));if(d.target==='one'&&G.alive(c).length>1)toast('المس العدو الذي تريده');else tryPlay(D.u,G.alive(c)[0]?.i);}
  else{sel=D.u;sfx('card');draw();showPv(D.u,null);}
}
app.addEventListener('pointerup',up);app.addEventListener('pointercancel',up);
async function tryPlay(u,i){
  const ci=c.hand.find(x=>x.u===u);sel=null;if(!ci||busy){draw();return;}
  const d=G.def(ci);
  if(d.cost<0){toast('هذه البطاقة لا تُلعب');draw();return;}
  const IMP0=run.imp;
  if(!G.canPlay(c,ci)){toast(d.need0&&c.ammo>0?'تُلعب فقط والذخيرة 0':(d.ammo||0)>(c.ammo||0)?'ذخيرتك لا تكفي لهذه البطاقة':'طاقتك لا تكفي');draw();return;}
  busy=true;AU.voice('c_'+(d.fx&&d.fx.some(f=>f[0]==='sum')?'sum':d.type==='atk'?'atk':d.type==='power'?'power':'skill'),.5);const C0=c,wE=G.willEcho(run,c,d),T=d.target==='one'?$(`.foe[data-i="${i}"] .bd`):d.target==='all'?$('.arena'):$('.me .mid');if(T){const q=T.getBoundingClientRect();fly={x:q.left+q.width/2,y:q.top+q.height/2};}if(T&&d.seal&&d.type!=='power'&&d.target!=='self')setTimeout(()=>{if(c)FX.burst(T,d.seal);},150);if(d.rar==='rare'&&!window.FAST){banner(d.name);app.classList.remove('rflash');app.offsetWidth;app.classList.add('rflash');setTimeout(()=>app.classList.remove('rflash'),700);}
  G.play(run,c,u,i);if(!IMP0&&run.imp&&!window.FAST)setTimeout(()=>toast(`<b>بصمة الغنيمة: ${G.SEAL[run.imp]}</b><br>مكافأة هذا القتال فيها بطاقة من هذا الختم.`,3000),500);sfx('card');if(d.type==='atk'){const P=$('.plr');if(run.hero==='gun'&&d.ammo){anim(P,'shot',560);FX.tracer(P,d.target==='all'?C0.en.filter(e=>e.hp>0||e.i===i).map(e=>$(`.foe[data-i="${e.i}"] .bd`)):[$(`.foe[data-i="${i}"] .bd`)],d.fx.some(f=>f[0]==='dmg'&&f[2]>1));}else anim(P,'atk',520);}draw();fly=null;$('.stamp')?.classList.add('thud');
  await events();if(c!==C0)return;busy=false;if(!(await ended())){draw();TUT.hook('play',wE);}
}
function pop(el,t,col,cls=''){if(!el)return;const r=el.getBoundingClientRect(),a=app.getBoundingClientRect();const f=document.createElement('div');f.className='fl '+cls;f.style.cssText=`left:${r.left-a.left+r.width/2+(cls==='sumh'?0:Math.random()*34-17)}px;top:${r.top-a.top+r.height*.42}px;color:${col}`;f.innerHTML=t;app.append(f);setTimeout(()=>f.remove(),cls==='sumh'?2400:950);}
function anim(el,k,ms){if(!el)return;el.classList.remove(k);el.offsetWidth;el.classList.add(k);setTimeout(()=>el.classList.remove(k),ms);}
// Collect only this summon’s effects. Death, relics, passive block and
// card echoes still run through their normal event handlers.
function summonEffects(queue,index){
  const id=queue[index].id, effects=[];
  const shield=['skel','bgolem','storm','turtle','priest'].includes(id);
  for(let i=index+1;i<queue.length;i++){
    const v=queue[i];
    if(v.t==='sumact'||v.t==='echo')break;
    if(v.t==='hit'&&v.kind==='sum'
      ||v.t==='block'&&shield&&!effects.some(x=>x.t==='block')
      ||v.t==='heal'&&['phoenix','bats','priest'].includes(id)&&!effects.some(x=>x.t==='heal')
      ||v.t==='st'&&['weak','vuln'].includes(v.s)&&['wraith','djinn','totem'].includes(id)
      ||v.t==='poison'&&(id==='sraven'||id==='spider')
      ||v.t==='pst'&&v.s==='str'&&id==='warlord'){
      effects.push(v);
    }
  }
  return effects;
}
// Keep the attack wind-up, but share a short pause budget between the
// follow-up numbers on crowded turns. A command card is not an end turn.
const crowdedTurns=new WeakMap();
async function events(){
  const L=c.ev,combat=c;c.ev=[];
  const count=L.filter(v=>v.t==='sumact').length;
  const packed=count>4||(!window.FAST&&count&&$$('.me .smn').length>4);
  if(!window.FAST&&packed&&$('.fight.ft'))crowdedTurns.set(combat,combat.turn);
  const crowded=!window.FAST&&crowdedTurns.get(combat)===combat.turn;
  const gap=120/Math.max(1,L.length-1);
  const shown=count?new Set():null;
  for(let index=0;index<L.length;index++){
    const v=L[index];
    if(shown?.has(v))continue;
    const F=v.i!==undefined?$(`.foe[data-i="${v.i}"] .bd`):null,FF=F?.parentElement,me=$('.me');let w=70;
    switch(v.t){
      case'hit':if(v.n){pop(F,v.n,v.kind==='poison'?'#b9dc5f':v.kind==='echo'?'#f0b062':'#fff3dc');sfx(v.kind==='poison'?'poison':v.n>=18?'big':'hit');anim(FF,'hit',280);v.kind==='poison'?FX.bubbles(F):FX.slash(F,v.kind==='echo'?'#f0b062':v.kind==='thorns'?'#cbbf93':'#fff3dc',v.n>=18);if(v.n>=18){vib(25);FX.shake();}}else if(v.bl){pop(F,'صُدّت','#9ccfe0');sfx('block');}else w=0;w=w&&150;break;
      case'sum':sfx('up');w=260;break;
      case'sumact':{
        const effects=summonEffects(L,index);
        if(window.FAST||await FX.summon(v.id,effects,packed)){
          if(c!==combat)return;
          for(const effect of effects)shown.add(effect);
          w=0;
        }else{
          const b=$(`.smn[data-v="${v.id}"]`);
          if(b)anim(b,'pop',300);
          w=160;
        }
        break;
      }
      case'die':{if(count)FF?.classList.add('dead');sfx('die');const id=c.en[v.i].id;AU.voice('death_'+DTH[id][0],.9,DTH[id][1]);w=240;if(G.E[id].boss&&!window.FAST){const fe=$(`.foe[data-i="${v.i}"]`);if(fe){fe.classList.add('bossd');$('.arena')?.classList.add('bquake');setTimeout(()=>sfx('die'),600);setTimeout(()=>{sfx('die');AU.voice('death_big',1,.6);},1300);if(meta.vib&&navigator.vibrate)try{navigator.vibrate([90,60,90,60,400])}catch(e){}w=2500;}}break;}
      case'poison':pop(F,`${I('poison')}${v.n}`,'#b9dc5f');sfx('poison');FX.bubbles(F);w=130;break;
      case'st':pop(F,`${I(v.s)}${v.n}`,v.s==='str'?'#ee7b63':'#cdb2ea');w=130;break;
      case'eblock':pop(F,`${I('block')}${v.n}`,'#9ccfe0');sfx('block');FX.shield(F);w=130;break;
      case'eheal':if(v.n)pop(F,`+${v.n}`,'#9bd08a');break;
      case'phit':if(v.n){pop(me,`-${v.n}`,'#ff6a50','ph');sfx('hurt');vib(40);anim(app,'hurt',450);anim($('.plr'),'hit',420);FX.slash(me,'#ff6a50',v.n>=14);FX.shake();}else if(v.bl){pop(me,'صُدّت','#9ccfe0');sfx('block');}w=190;break;
      case'block':pop(me,`${I('block')}${v.n}`,'#9ccfe0');sfx('block');FX.shield($('.me .mid'));w=110;break;
      case'heal':pop(me,`+${v.n}`,'#9bd08a');break;
      case'pst':pop(me,`${I(ART.icon[v.s]&&SN[v.s]?v.s:'power')}${v.n}`,v.bad?'#cdb2ea':'#f0b062');sfx(v.bad?'poison':'up');w=130;break;
      case'echo':pop($('.stamp'),'صدى',0,'echo');sfx('echo',v.seal);AU.voice('e_'+v.seal,.6);FX.ring($('.stamp'),v.seal);vib(15);w=170;break;
      case'wound':toast(v.n===1?'دخل جرح إلى بطاقاتك':'دخل جرحان إلى بطاقاتك');break;
      case'act':{const e=c.en[v.i],at=!!e.mv.a;anim(FF,at?'atk':'cast',at?620:520);AU.voice(e.id,at?.9:.5,at?.95+Math.random()*.1:1.3);w=at?300:280;break;}
      case'energy':sfx('up');w=40;break;
      default:w=0;
    }
    if(crowded&&v.t!=='act'&&w<1000)w=Math.min(w,gap);
    if(w)await wait(w);
  }
  if(count&&!window.FAST&&c===combat)draw();
}
async function ended(){
  if(!c||!c.over)return false;busy=true;draw();
  const C0=c;await wait(750);if(c!==C0)return true;
  AU.set('none');if(c.over==='lose'){lose();return true;}
  const type=run.pend.k;sfx('win');
  if(type==='boss'&&run.act>=(run.last??2)){if((run.last??2)>=3){await finale();await heroEnding();}win();return true;}
  c=null;{const w=G.rewards(run,type),W=meta.will;if(type==='fight'&&W&&W.h!==(run.hero||'blood')&&G.C[W.id]&&!G.C[W.id].hero&&!w.cards.some(x=>x.id===W.id)){let k=w.cards.length-1;if(w.imp&&w.imp.i===k)k--;if(k>=0){w.cards[k]={id:W.id,up:false};w.will={i:k,h:W.h};meta.will=null;saveMeta();}}run.pend={k:'reward',type,w};}save();reward();return true;
}
ACT.end=async()=>{
  if(!c||busy||c.over)return;busy=true;sel=null;sfx('tap');const C0=c;TUT.hook('end');
  const pr=$$('.pile')[1]?.getBoundingClientRect();if(pr)fly={x:pr.left+pr.width/2,y:pr.top+pr.height/2,r:-40};$('.fight')?.classList.add('ft');
  G.endTurn(run,c);draw();fly=null;await events();await wait(240);
  const H0=run.hp;
  for(const e of c.en){if(c!==C0)return;if(e.hp<=0)continue;G.enemyAct(run,c,e.i);const p=events();draw();await p;await wait(230);if(c!==C0)return;if(c.over)break;}
  if(c.over){await ended();return;}
  G.endRound(run,c);$('.fight')?.classList.remove('ft');sfx('turn');const p=events();draw();await p;if(c!==C0)return;busy=false;if(run.hp<H0&&!c.over&&!window.FAST){const L=H0-run.hp;pop($('.me'),`خسرت ${L} صحة هذا الدور`,'#ffb3a6','sumh');if(run.hp<=run.max*.3)toast(`<b>صحتك منخفضة: ${run.hp} من ${run.max}</b><br>الأعداء ضربوك ${L} في هذا الدور. العب بطاقات درع قبل ما تنهي دورك.`,3200);}if(!(await ended())){draw();TUT.hook('turn');}
};
/* ---------- بعد القتال ---------- */
function reward(){
  const p=run.pend,w=p.w;w.cards.forEach(x=>see(x.id));if(!w.cnt&&!p.cd){w.cnt=1;w.cards.forEach(x=>cs(x.id,0));saveMeta();}AU.set('map',run.act);hint('rw','يمكنك تجاوز البطاقة. مجموعة صغيرة على ختم أو ختمين تُخرج صدى أكثر.');
  const boss=p.type==='boss';
  screen(`${topBar()}<div class="scroll" style="display:flex"><div class="cen" style="display:flex;flex-direction:column;margin:auto;width:100%"><h2>${boss?'سقط الزعيم':'انتصرت'}</h2><p>${w.gold} ذهبًا${w.healed?` و${w.healed} صحة`:''}</p>${w.relics.length&&!p.r?`${boss?'<p>اختر تميمة واحدة</p>':''}${w.relics.map(r=>relIt(r,'takeR')).join('')}`:''}${!p.cd?`<p>${boss?'<b class="lgt">اختر بطاقة أسطورية واحدة</b>':'أضف بطاقة إلى مجموعتك'}</p><div class="pick">${w.cards.map((x,i)=>`<div class="rwc">${cardHTML(x,{at:`data-a="takeC" data-v="${i}" role="button" tabindex="0"`})}${w.will&&w.will.i===i?`<div class="rwt wl">وصية ${G.HERO[w.will.h]?G.HERO[w.will.h].name:''}</div>`:w.imp&&w.imp.i===i?`<div class="rwt">بصمتك: ${G.SEAL[w.imp.seal]}</div>`:'<div class="rwt"></div>'}</div>`).join('')}</div>`:''}<button class="btn ${p.cd?'red':'alt'}" data-a="rwdone">${p.cd&&(p.r||!w.relics.length)?'أكمل الطريق':'تجاوز وأكمل'}</button></div></div>`);
}
const relIt=(r,a,ex='')=>`<button class="it" data-a="${a}" data-v="${r}"><div class="im">${ART.relic(r)}</div><div style="flex:1"><b>${G.R[r].name}</b><span>${G.R[r].desc}</span></div>${ex}</button>`;
ACT.takeR=v=>{G.gainRelic(run,v);run.pend.r=1;sfx('up');save();next1();};
ACT.takeC=v=>{const x=run.pend.w.cards[v];cs(x.id,1);saveMeta();run.deck.push(G.mk(x.id,x.up));run.pend.cd=1;sfx('up');save();next1();};
function next1(){const p=run.pend;if(p.cd&&(p.r||!p.w.relics.length))ACT.rwdone();else reward();}
ACT.rwdone=()=>{if(run.pend.type==='boss'){run.pend={k:'act'};save();actEnd();}else map();};
function actEnd(){screen(`<div class="sm" style="color:var(--copper)">${ART.icon.boss}</div><h2>${G.ACTS[run.act+1].name}</h2><p>${['خلف المقابر ينزل الطريق إلى ماء أسود لا يتحرك.','فوق المستنقع قلعة، وفي أعلاها من يحمل الختم.','سقط حامله، لكن الختم لم ينكسر. انشقّت الأرض تحته وظهر درج ينزل إلى قلبه.'][run.act]}</p><p>تستعيد معظم صحتك المفقودة.</p><button class="btn red" data-a="nact">تقدّم</button>`,'cen');}
ACT.nact=()=>{G.nextAct(run);run.path=[];map();};
function endStats(r,res,foes){const h=r.hero||'blood',tot=((r.last??2)+1)*G.FLOORS,sc=Math.min(tot,r.act*G.FLOORS+Math.max(0,r.floor+1));meta.best=meta.best||{};const old=meta.best[h]|0,rec=sc>old&&old>0;if(sc>old){meta.best[h]=sc;saveMeta();}
  const it=(v,l)=>`<div><b>${v}</b><span>${l}</span></div>`,S=r.st;
  let bar='';if(res==='L'){const pc=n=>Math.max(0,Math.min(100,n/tot*100)),acts=(r.last??2)+1;
    const fh=foes?foes.filter(x=>x.hp>0).reduce((n,x)=>n+x.hp,0):0,fm=foes?foes.reduce((n,x)=>n+x.max,0):0;
    bar=`<div class="sob"><div class="sor"><i style="width:${pc(sc)}%"></i>${Array.from({length:acts},(_,k)=>`<s style="right:${pc((k+1)*G.FLOORS)}%"></s>`).join('')}${old>0&&old!==sc?`<u class="bst" style="right:${pc(old)}%"></u>`:''}<u class="you" style="right:${pc(sc)}%"></u></div><div class="sol"><span>سقطت في الطابق <b>${sc}</b> من ${tot}</span>${old>0&&old!==sc?`<span class="bl">أبعد ما وصلت: ${old}</span>`:''}</div>${fm?`<p class="sof">${fh/fm<=.35?'كنت قريبًا: ':''}بقي لخصمك <b>${fh}</b> من ${fm} صحة</p>`:''}</div>`;}
  let hi='';if(S){const top=Object.keys(S.pl).sort((a,b)=>S.pl[b]-S.pl[a])[0];const L=[];if(S.big&&G.C[S.bc])L.push(it(S.big,'أقوى ضربة: '+G.C[S.bc].name));if(top&&G.C[top])L.push(it('×'+S.pl[top],'أكثر بطاقة: '+G.C[top].name));if(S.hit)L.push(it(S.hit,'أقسى ضربة أخذتها'));if(L.length)hi=`<div class="endst hi">${L.join('')}</div>`;}
  return`${bar}<div class="endst">${it(r.act+1+' من '+((r.last??2)+1),'الفصل')}${it(res==='W'?'الأخير':r.floor+1+' من '+G.FLOORS,'الطابق')}${it(r.kills,'أعداء هزمتهم')}${it(r.deck.length,'بطاقاتك')}</div>${hi}${rec&&res!=='W'?`<p class="endrec">أبعد مسافة وصلها ${G.HERO[h].name} حتى الآن</p>`:''}`;}
ACT.again=()=>{sfx('tap');ACT.start();};
function lose(){logRun('L');gainXP('L');sfx('lose');const e=c.en.find(x=>x.hp>0)||c.en[0];const r=run;let WL='';if(r.act>=1&&r.lastGen&&G.C[r.lastGen]){meta.will={id:r.lastGen,h:r.hero||'blood'};saveMeta();WL=`<div class="wlb"><div class="wlc">${cardHTML({id:r.lastGen,up:false})}</div><div><b>وصية ${G.HERO[r.hero||'blood'].name}</b><span>ترك بطاقة «${G.C[r.lastGen].name}» لمن ينزل بعده. تظهر لك بعد أول قتال إن اخترت بطلًا غيره.</span></div></div>`;}store.del('bs_run');screen(`<div class="scroll endc"><div class="endi"><img class="limg" src="img/atk_${e.id}.webp" alt=""><h2>انطفأ نورك</h2><p>أسقطك ${G.E[e.id].name} في ${G.ACTS[r.act].name}.</p>${endStats(r,'L',c.en)}${WL}${xpHTML()}</div></div><button class="btn red" data-a="again">أعد بـ${G.HERO[r.hero||'blood'].name}</button><div class="row endrow"><button class="btn alt" data-a="new">اختر بطلًا</button><button class="btn alt" data-a="home">الرئيسية</button></div>`,'cen endscr');c=null;run=null;}
function win(){logRun('W');gainXP('W');meta.wins++;const l=run.level;if(l>=meta.maxLv&&meta.maxLv<5){meta.maxLv=l+1;meta.lv=meta.maxLv;}saveMeta();store.del('bs_run');screen(`<div class="scroll endc"><div class="endi"><div class="sm" style="color:var(--blood)">${WAX}</div>${(run.last??2)>=3?`<img class="wimg" src="img/${G.HERO[run.hero]&&STORY.end[run.hero]?'endh_'+run.hero:'end_dawn'}.webp" alt="">`:''}<h2>${(run.last??2)>=3?'انكسر الختم':'سقط حامل الختم'}</h2><p>${(run.last??2)>=3?'تحطّم الختم الأسود':'انتهت الجولة'}، وبقيت لك ${run.hp} صحة.</p>${endStats(run,'W')}${(run.last??2)>=3?`<p>${(STORY.end[run.hero]||['ذاب الشمع الأسود وسكت الصوت الذي كان يناديك. ما كان مختومًا تحرّر، وأنت أول من يخرج من القلب حيًّا.'])[0]}</p>`:(meta.wins===1?'<p>لكن الختم نفسه لم ينكسر. في جولتك القادمة ينفتح فصل رابع: قلب الختم.</p>':'')}${l<5?`<p>فُتح لك مستوى لعنة ${l+1}.</p>`:''}${xpHTML()}</div></div><button class="btn red" data-a="home">الرئيسية</button>`,'cen endscr');c=null;run=null;}
/* ---------- اختيار بطاقة ---------- */
let pk=null;
function pickCard(t,list,fn,back){pk={fn,list,s:null,back};overlay(`<h2>${t}</h2><div class="scroll"><div class="grid">${sorted(list).map(x=>cardHTML(x,{at:`data-a="pk" data-v="${x.u}"`})).join('')||'<p>لا توجد بطاقة مناسبة.</p>'}</div></div><div id="pv" style="display:flex;justify-content:center;gap:14px;align-items:center"></div><div class="row"><button class="btn red" data-a="pkok" disabled>${t}</button>${back?'<button class="btn alt" data-a="close">رجوع</button>':''}</div>`);}
ACT.pk=(v,b)=>{pk.s=+v;$$('.ov .card.sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');$('[data-a=pkok]').disabled=false;const x=pk.list.find(k=>k.u==v);if(pk.sw){$('#pv').innerHTML=cardHTML({id:x.id,up:x.up})+'<b>تصير</b>'+cardHTML({id:x.id,up:x.up===2?true:2});}if(pk.up){pk.br=1;$('#pv').innerHTML=cardHTML({id:x.id,up:true},{at:'data-a="upb" data-v="1"',cls:'sel'})+'<b>أو</b>'+cardHTML({id:x.id,up:2},{at:'data-a="upb" data-v="2"'});}};
ACT.upb=(v,b)=>{if(!pk)return;pk.br=+v;$$('#pv .card').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');};
ACT.pkok=()=>{const x=pk.list.find(k=>k.u===pk.s);if(!x)return;closeOv();sfx('up');const f=pk.fn,br=pk.br;pk=null;f(x,br);};
function upgradePick(done,back){pickCard('طوّر بطاقة',run.deck.filter(G.canUp),(x,br)=>{x.up=br===2?2:true;done();},back);pk.up=true;}
const delCard=x=>{run.deck=run.deck.filter(k=>k.u!==x.u);};
/* ---------- أماكن ---------- */
function rest(){hint('rest','استرح إن كانت صحتك منخفضة قبل الزعيم، وإلا فطوّر أكثر بطاقة تلعبها.');const h=Math.ceil(run.max*.3);screen(`${topBar()}<div class="scr cen" style="position:relative;flex:1"><div class="sm" style="color:#e9a13b">${ART.icon.rest}</div><h2>نار صغيرة</h2><button class="it" data-a="rheal"><div class="im" style="color:#e88a76">${ART.icon.heal}</div><div><b>استرح</b><span>تستعيد ${Math.min(h,run.max-run.hp)} صحة</span></div></button><button class="it" data-a="rup" ${run.deck.some(G.canUp)?'':'disabled'}><div class="im" style="color:var(--copper)">${ART.icon.str}</div><div><b>اشحذ بطاقة</b><span>تختار بطاقة وتطوّرها</span></div></button></div>`);}
ACT.rheal=()=>{G.heal(run,Math.ceil(run.max*.3));sfx('up');map();};
ACT.rup=()=>upgradePick(map,true);
function chest(){const r=run.pend.relic;if(!r){run.gold+=60;return map();}screen(`${topBar()}<div class="scr cen" style="position:relative;flex:1"><div class="sm" style="color:var(--copper)">${ART.icon.chest}</div><h2>صندوق قديم</h2>${relIt(r,'ctake')}<button class="btn alt" data-a="tomap">اتركه</button></div>`);}
ACT.ctake=v=>{G.gainRelic(run,v);sfx('up');map();};ACT.tomap=map;
function shop(){hint('shop','حرق بطاقة ضعيفة يقوّي مجموعتك بقدر شراء بطاقة قوية.');const s=run.pend.stock;s.cards.forEach(x=>see(x.c.id));if(!s.greet){s.greet=1;run.fl=run.fl||{};const n=run.fl.shopN=(run.fl.shopN||0)+1;save();setTimeout(()=>{if(run&&run.pend&&run.pend.k==='shop'&&!$('.ov'))dialog([{w:'npc:merchant',t:n===1?STORY.merchant[run.hero||'blood']:run.fl.cruel&&!run.fl.told?(run.fl.told=1,STORY.mcruel):STORY.mgen[(n-2)%STORY.mgen.length]}]);},500);}const pr=(p)=>`<div class="pr ${p>run.gold?'no':''}">${p} ذهب</div>`;const st=$('.scroll')?.scrollTop||0;
  screen(`${topBar()}<h2 style="text-align:center">بائع بلا وجه</h2><div class="scroll"><div class="pick" style="padding:14px 0 18px">${s.cards.map((x,i)=>`<div class="${x.sold?'sold':''}">${cardHTML(x.c,{at:`data-a="buyC" data-v="${i}"`})}${pr(x.price)}</div>`).join('')}</div><div style="display:flex;flex-direction:column;gap:9px">${s.relics.map(x=>`<div class="${x.sold?'sold':''}">${relIt(x.id,'buyR',pr(x.price))}</div>`).join('')}<button class="it" data-a="buyX" ${s.rm||run.gold<s.remove?'disabled':''}><div class="im" style="color:#e88a76">${ART.icon.fire}</div><div style="flex:1"><b>احرق بطاقة</b><span>تختار بطاقة وتحذفها من مجموعتك</span></div>${pr(s.remove)}</button><button class="it" data-a="sell" ${(s.sells||0)>=3?'disabled':''}><img class="im npc" src="img/npc_crone.webp" alt=""><div style="flex:1"><b>العرّافة العجوز</b><span>تشتري بطاقاتك بالذهب. باقي لها ${3-(s.sells||0)} في هذه الزيارة</span></div></button><button class="it" data-a="kpath" ${s.kn||run.gold<25||!run.deck.some(x=>x.up&&G.C[x.id].up&&G.C[x.id].up2)?'disabled':''}><img class="im npc" src="img/npc_crone.webp" alt=""><div style="flex:1"><b>غيّر مسار تطوير</b><span>بطاقة مطوّرة تنتقل إلى تطويرها الآخر${s.kn?'. استعملت خدمتها هذه الزيارة':''}</span></div>${pr(25)}</button><button class="it" data-a="kmove" ${s.kn||run.gold<50||!run.deck.some(x=>x.up&&kOk(x))?'disabled':''}><img class="im npc" src="img/npc_crone.webp" alt=""><div style="flex:1"><b>انقل تطويرًا</b><span>تأخذ التطوير من بطاقة وتعطيه لبطاقة أخرى. خدمة واحدة من الاثنتين في الزيارة</span></div>${pr(50)}</button></div></div><button class="btn" data-a="tomap" style="margin-top:12px">غادر</button>`);$('.scroll').scrollTop=st;}
const pay=p=>{if(run.gold<p){toast('ذهبك لا يكفي');return false;}run.gold-=p;sfx('coin');return true;};
ACT.buyC=v=>{const x=run.pend.stock.cards[v];if(x.sold||!pay(x.price))return;x.sold=1;run.deck.push(G.mk(x.c.id,x.c.up));save();shop();};
ACT.buyR=v=>{const x=run.pend.stock.relics.find(k=>k.id===v);if(x.sold||!pay(x.price))return;x.sold=1;G.gainRelic(run,v);save();shop();};
ACT.buyX=()=>pickCard('احرق بطاقة',run.deck,x=>{const s=run.pend.stock;if(!pay(s.remove))return;delCard(x);run.removes++;s.rm=1;save();shop();},true);
function event_(){const E=G.EVENTS[run.pend.ev];if(run.pend.done)return map();if(run.pend.pick)return evPick(run.pend.pick);if(E.say&&!run.pend.said){run.pend.said=1;save();setTimeout(()=>{if(run&&run.pend&&run.pend.k==='event')dialog(E.say.map(t=>({w:evWho(E),t})));},450);}
  const art={altar:'blood',well:'event',grave:'elite',smith:'atk',hermit:'rest',mirror:'event',merchant:'shop',seals:'bone',crows:'elite',forge:'rest',statue:'event',scribe:'event',pyre:'rest',knight:'elite',prisoner:'elite',voice:'boss',rival:'rest'}[run.pend.ev]||'event';
  screen(`${topBar()}<div class="scr cen" style="position:relative;flex:1"><div class="sm" style="color:var(--moon)">${ART.icon[art]}</div><h2>${E.name}</h2><p>${E.text}</p>${E.ch.map((x,i)=>`<button class="it" data-a="ev" data-v="${i}" ${x.need&&run.gold<x.need?'disabled':''}><div><b>${x.l}</b><span>${x.d}</span></div></button>`).join('')}</div>`);}
function evHurt(n){run.hp=Math.max(1,run.hp-n);sfx('hurt');}
function evPick(k){run.pend.pick=k;save();if(!$('.top'))screen(topBar());
  if(k==='upgrade')upgradePick(map,false);
  if(k==='remove')pickCard('اتركها عنده',run.deck,x=>{delCard(x);map();},false);
  if(k==='copy')pickCard('انسخ بطاقة',run.deck,x=>{run.deck.push(G.mk(x.id,x.up));map();},false);
  if(k==='rare'){if(!run.pend.opts){run.pend.opts=G.shuf(run,G.pool(run).filter(i=>G.C[i].rar==='rare')).slice(0,3).map(i=>G.mk(i));save();}run.pend.opts.forEach(x=>see(x.id));pickCard('خذ بطاقة',run.pend.opts,x=>{run.deck.push(G.mk(x.id));map();},false);}
  if(!$('.ov [data-a=pk]')){closeOv();map();}}
ACT.ev=v=>{const f=G.EVENTS[run.pend.ev].ch[v].fx;if(f&&f.startsWith('s_'))return storyEv(G.EVENTS[run.pend.ev],G.EVENTS[run.pend.ev].ch[v]);
  switch(f){
    case'altar':{evHurt(9);const r=G.relicChoices(run,1)[0];if(r){G.gainRelic(run,r);map();toast(`<b>${G.R[r].name}</b><br>${G.R[r].desc}`);return;}break;}
    case'wellpay':run.gold-=40;G.heal(run,28);sfx('up');break;
    case'welldrink':run.max+=6;run.hp+=6;evHurt(6);break;
    case'grave':run.gold+=80;run.deck.push(G.mk('curse'));sfx('coin');break;
    case'bury':G.heal(run,10);sfx('up');break;
    case'up2':{evHurt(8);const n=G.shuf(run,run.deck.filter(G.canUp)).slice(0,2);n.forEach(x=>x.up=true);map();if(n.length)toast('تطوّرت: '+n.map(x=>G.C[x.id].name).join('، '));return;}
    case'rare':evHurt(10);return evPick(f);
    case'upgrade':case'remove':case'copy':return evPick(f);
    case'gold35':run.gold+=35;sfx('coin');break;
    case'gold25':run.gold+=25;sfx('coin');break;
    case'gold40':run.gold+=40;sfx('coin');break;
    case'sellblood':evHurt(7);run.gold+=50;break;
    case'maxhp5':run.max+=5;run.hp+=5;sfx('up');break;
    case'payremove':run.gold-=20;save();return evPick('remove');
    case'buyrelic':{run.gold-=90;const r=G.relicChoices(run,1)[0];if(r){G.gainRelic(run,r);map();toast(`<b>${G.R[r].name}</b><br>${G.R[r].desc}`,4200);return;}break;}
    case'up3':{evHurt(6);const n=G.shuf(run,run.deck.filter(G.canUp)).slice(0,3);n.forEach(x=>x.up=true);map();if(n.length)toast('تطوّرت: '+n.map(x=>G.C[x.id].name).join('، '),4200);return;}
  }
  map();};
/* زر الرجوع في الأندرويد: يرجع true إذا اللعبة تعاملت معه */
window.onBack=()=>{if($('.ov')){if($('.ov [data-a=close]'))closeOv();return true;}if(sel!==null){sel=null;draw();return true;}if(run){ACT.set();return true;}return false;};
window.addEventListener('resize',()=>{if(c)hand();});

/* v3.5: وحوش حيّة: تحفّز عشوائي */
setInterval(()=>{try{if(!c||busy||document.hidden||window.FAST||$('.ov')||$('.dlg'))return;const A=[...$$('.foe:not(.dead)')];if(!A.length)return;const f=A[Math.floor(Math.random()*A.length)];f.classList.remove('tw');f.offsetWidth;f.classList.add('tw');setTimeout(()=>f.classList.remove('tw'),900);}catch(e){}},4300);
