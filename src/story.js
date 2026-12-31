/* v2.4: القصة والحوارات */
const STORY={
 intro:{
  blood:['نزل أخوك إلى هذه الأرض قبل ثلاثة شتاءات، ولم يرجع منه إلا مقبض سيفه.','يقولون إن تحت المقابر ختمًا أسود ينادي من فقد شيئًا.','أنت لا تسمع نداءً. أنت تسمع صوت أخيك.'],
  bone:['كنتم سبعة حرّاس أقسمتم أن يبقى الختم مغلقًا ألف عام.','مات الستة على عروشهم، وبقي قسمهم في عظامك أنت.','الختم يضعف. والقسم لم ينتهِ بعد.'],
  shadow:['السمّ الذي صنعته بيدك صار يجري في عروقك.','قرأت في كتاب محروق أن الختم الأسود يحبس الموت نفسه.','إن كان يحبس الموت، فربما يحبس موتك أنت أيضًا.'],
  seer:['سحبتِ البطاقة ألف مرة، وفي كل مرة تخرج البطاقة نفسها: ختم أسود، ولا شيء بعده.','البطاقات لا تكذب، لكنها لا تقول كل شيء.','جئتِ لتري ما بعد البطاقة الأخيرة.'],
  mage:['قبل أربعين عامًا أردت أن تعرف ما تحت الختم، فطرقته بعصاك مرة واحدة.','مرة واحدة كانت كافية. منذ ذلك اليوم والشقّ يكبر.','لم يعرف أحد أنك السبب. أنت تعرف.'],
  gun:['كنتِ تحرسين بوابة السور مع أختك، مسدّس في يدك ومسدّس في يدها.','ابتلع الختم الأسود الحامية كلها في ليلة واحدة، ونجوتِ وحدك.','ومنذ تلك الليلة تسمعين من تحته ثلاث طلقات كل فجر. إنها إشارة أختك، وقد نزلتِ لتردّي عليها.']},
 boss:{
  king:{say:['من يطرق باب مملكتي؟ هنا لا يدخل إلا الموتى.','اخلع لحمك عند العتبة، وسأجد لك قبرًا يليق بك.'],
   re:{gun:'حاميتي نزلت إلى أرضك ولم تصعد. جئت أعدّهم.',blood:'مرّ من هنا رجل يحمل سيفًا مثل سيفي. أين هو؟',bone:'عرفتك حين كنت إنسانًا يا ملك. لم يبقَ منك ما أحترمه.',shadow:'الموتى لا يخيفون من يحمل موته في دمه.',seer:'رأيت سقوطك في بطاقة هذا الصباح. تعال نتأكد.',mage:'تاجك من عظام ليست لك. سأعيدها لأصحابها.'},
   end:{blood:'نزل... كلهم ينزلون. اسأل الماء الأسود عنه.',_:'انزل إذن. الماء الأسود لا يردّ أحدًا.'}},
  reaper:{say:['كل قبر هنا حفرته بيدي، وتركت واحدًا فارغًا.','كنت أتساءل لمن هو. الآن عرفت.'],
   re:{gun:'احفر على مهلك. معي ثلاث طلقات، وواحدة منها لك.',blood:'هل حفرت قبرًا لأخي؟',bone:'حفرت لرفاقي الستة. لن تحفر للسابع.',shadow:'قبري جاهز منذ زمن. لكن ليس اليوم.',seer:'بطاقتك تقول إن المنجل ينكسر.',mage:'احفر لنفسك. أنا مشغول.'},
   end:{blood:'قبره ليس عندي. من ينزل إلى الختم لا يُدفن.',_:'القبر الفارغ يبقى فارغًا... إلى حين.'}},
  mother:{say:['صغيري التائه، تعال. المستنقع يحفظ كل من يغرق فيه.','لا ألم تحت الماء. نم عندي.'],
   re:{gun:'أختي ليست تحت مائك. طلقاتها ما زالت تُسمع.',blood:'أبحث عن أخي، لا عن أمّ.',bone:'أقسمت ألا أنام حتى يُغلق الختم.',shadow:'ماؤك مسموم. أعرف السمّ حين أشمّه.',seer:'رأيتك تبكين في البطاقات. لماذا؟',mage:'أنا أكبر من أن أكون صغير أحد.'},
   end:{seer:'أبكي لأني سمعته يناديني مثلكم... ولم أستطع أن أقول لا.',_:'ستسمعه يناديك في القلعة. كلنا سمعناه... وكلنا أجبنا.'}},
  hydra:{say:['ششش... رأس يسأل، ورأس يكذب، ورأس يأكل.','أيّ رؤوسي تريد أن تكلّم؟'],
   re:{gun:'الرأس الذي يسمع. أريده أن يسمع الطلقة قبل أن تصله.',blood:'الذي يعرف طريق القلعة.',bone:'لا أكلّم الوحوش. أقطع رؤوسها.',shadow:'الذي يحمل السمّ. أريد أن أقارنه بسمّي.',seer:'الذي يكذب. أحب أن أرى الكذب قبل أن يُقال.',mage:'كلها معًا. وقتي ضيق.'},
   end:{_:'الطريق إلى القلعة... صاعد. والختم... في أعلاها... ينتظر.'}},
  bearer:{say:['توقّف. أعرف هذه الخطوات، مشيتها قبلك.','جئتُ مثلك لأكسره. وحين لمسته فهمت: الختم لا يُكسر، الختم يُحمل.','وأنا تعبت من حمله.'],
   re:{gun:'ثلاث طلقات كل فجر. قل لي من يطلقها.',blood:'هذا الصوت... أخي؟',bone:'أنت من الحرّاس الأوائل. خنت القسم.',shadow:'إن كان يبقيك حيًّا ألف عام، فأعطني إياه.',seer:'أنت البطاقة التي كانت تختبئ خلف الأخيرة.',mage:'لو لم أطرقه لما احتجت أن تحمله. سامحني.'},
   end:{blood:'لم أعد أخاك منذ زمن. اضربني قبل أن أتذكّر اسمك.',bone:'القسم قال: يبقى مغلقًا. لم يقل: نبقى بشرًا.',_:'إذن خذه مني... إن استطعت.'}},
  queen:{say:['كان لي وجه، وكان لي اسم. أخذهما الختم وأعطاني عرشًا.','هل جئت تأخذ عرشي أم تعطيني اسمي؟'],
   re:{gun:'لا عرش ولا اسم. جئت آخذ أختي وأرجع إلى سوري.',blood:'جئت آخذ من سلب أخي.',bone:'كنتِ ملكتنا. اسمكِ محفوظ في قسمي.',shadow:'لا أريد عرشًا. أريد يومًا آخر.',seer:'اسمكِ مكتوب في بطاقة لم أفهمها حتى الآن.',mage:'جئت أصلح ما كسرته. وأنتِ مما انكسر.'},
   end:{bone:'قله إذن... قله وأنت تضرب.',_:'لا أحد يتذكّر. اضرب إذن.'}},
  seal:{say:['أخيرًا. ألف عام وأنا أنادي، وأنت أول من وصل إلى قلبي.','لا تكسرني. احملني. سأعطيك ما جئت من أجله.'],
   re:{gun:'أعد لي أختي والحامية.',blood:'أعد لي أخي.',bone:'قسمي أن تبقى مغلقًا، لا أن أصير أنا القفل.',shadow:'أعطني حياة بلا سمّ.',seer:'أرني ما بعد البطاقة الأخيرة.',mage:'أريد أن أمحو طرقة واحدة.'},
   end:{gun:'أختك تطلق من داخلي كل فجر لتقول لك: لا تنزلي. وقد نزلتِ.',blood:'أخوك صار أنا. احملني تكن معه إلى الأبد.',bone:'كل قفل كان حارسًا يومًا ما.',shadow:'خذها. ألف عام بلا موت... وبلا حياة.',seer:'لا شيء بعدها. أنا البطاقة الأخيرة.',mage:'لا يُمحى شيء. لكنك تستطيع أن تحمله بدل أن تندم عليه.'},
   last:'لا. جئت لأكسرك.'}},
 bark:{king:'وجه جديد لمملكتي.',reaper:'القبر الفارغ ما زال ينتظرك.',mother:'عدت إليّ يا صغيري.',hydra:'ششش... رجع الطعام.',bearer:'ما زلت تحاول؟',queen:'أنت مرة أخرى، بلا اسم لي.',seal:'عدت. كنت أعرف أنك ستعود.'}};
Object.assign(STORY,{npc:{merchant:'بائع بلا وجه',crone:'العرّافة العجوز',prisoner:'سجين الختم'},
 merchant:{gun:'بارود؟ لا أبيعه. من يشتريه هنا يرجع ليبيع مسدّسه.',blood:'سيف مثل سيفك مرّ من هنا قبل ثلاثة شتاءات. اشترى، ولم يرجع ليبيع.',bone:'حارس؟ ظننتكم انقرضتم. بضاعتي لا تسأل عن القسم، تسأل عن الذهب.',shadow:'رائحة السمّ تسبقك. عندي ما يؤخّره، لا ما يشفيه.',seer:'لا تقرئي طالعي يا عرّافة. بعته منذ زمن.',mage:'أعرف صوت تلك العصا. الشقّ بدأ من عندك، أليس كذلك؟'},
 mgen:['الذهب لا يصدأ هنا. أنفقه قبل أن يأخذه غيري من جيبك.','كل ما تراه أُخذ من أحد لم يعد يحتاجه.','ما زلت حيًّا؟ إذن ما زلت زبونًا.'],
 mcruel:'رأيتك على الطريق تأخذ ممن لا يقدر أن يمنعك. لا أحكم على أحد. أنا أبيع فقط.',
 crone:{gun:'ورقك رائحته بارود. هاتيه قبل أن يشتعل.',blood:'بطاقاتك تبكي أخًا. أشتريها، لكني لا أشتري الحزن.',bone:'ورق قديم مثل قسمك. هاته.',shadow:'لا تلمسني بتلك اليد. ضع البطاقة على الطاولة.',seer:'أختي في الصنعة. تعرفين أن البطاقة التي تُباع ترجع يومًا.',mage:'ساحر يبيع ورقه؟ تغيّر الزمن فعلًا.'}});
const rivalOf=()=>{const K=Object.keys(G.HERO),i=K.indexOf(run.hero||'blood');return K[(i+2)%K.length];};
const evWho=E=>E.npc==='rival'?'hero:'+rivalOf():E.npc==='seal'?'seal':'npc:'+E.npc;
function storyEv(E,ch){run.fl=run.fl||{};let note='';
  switch(ch.fx){
    case's_free':evHurt(6);run.fl.ally=1;break;
    case's_rob':run.gold+=45;run.fl.cruel=(run.fl.cruel||0)+1;sfx('coin');break;
    case's_listen':run.fl.heard=1;run.deck.push(G.mk('curse'));sfx('up');break;
    case's_deaf':run.max+=4;run.hp+=4;run.fl.deaf=1;sfx('up');break;
    case's_aid':{evHurt(7);const R=rivalOf(),P=Object.keys(G.C).filter(k=>G.C[k].hero===R&&G.C[k].rar!=='rare');const id=P[Math.floor(Math.random()*P.length)];if(id){run.deck.push(G.mk(id));see(id);note=`أخذت بطاقة: <b>${G.C[id].name}</b>`;}run.fl.kind=1;break;}
    case's_loot':run.gold+=50;run.fl.cruel=(run.fl.cruel||0)+1;sfx('coin');break;}
  run.pend.done=1;save();dialog(ch.r?[{w:evWho(E),t:ch.r}]:[]).then(()=>{map();if(note)toast(note,3600);});}
let dlgRes=null,dlgQ=[],dlgT=null,dlgFull='',voA=null;
function voStop(){if(voA){try{voA.pause();}catch(e){}voA=null;}}
function voPlay(k){voStop();if(!k||!meta.snd||meta.vo===false||window.FAST)return;try{voA=new Audio('snd/vo_'+k+'.mp3');voA.volume=1;const p=voA.play();if(p&&p.catch)p.catch(()=>{});}catch(e){}}
function dlgShow(){const L=dlgQ[0];if(!L){voStop();$('.dlg')?.remove();const f=dlgRes;dlgRes=null;if(f)f();return;}
  const H=run&&run.hero||meta.hero||'blood';const isH=L.w==='h',nar=L.w==='n',np=L.w.startsWith('npc:')?L.w.slice(4):null,oh=L.w.startsWith('hero:')?L.w.slice(5):null;
  const img=nar?'':`<img class="dp ${isH||np||oh?'':'foe'}" src="img/${isH?'hero_'+H:np?'npc_'+np:oh?'hero_'+oh:'mon_'+L.w}.webp" alt="">`;
  const nm=nar?'':isH?G.HERO[H].name:np?STORY.npc[np]:oh?G.HERO[oh].name+' الجريح':G.E[L.w].name;
  $('.dlg')?.remove();app.insertAdjacentHTML('beforeend',`<div class="dlg ${nar?'nar':isH?'me':'en'}" data-a="dnext" data-q="1">${img}<div class="db">${nm?`<b>${nm}</b>`:''}<p id="dtx"></p></div><button class="dskip" data-a="dskip" data-q="1">تخطَّ</button><i class="dmore">▼</i></div>`);
  voPlay(L.v);dlgFull=L.t;let i=0;clearInterval(dlgT);const el=$('#dtx');dlgT=setInterval(()=>{i+=2;el.textContent=dlgFull.slice(0,i);if(i>=dlgFull.length){clearInterval(dlgT);dlgT=null;$('.dlg')?.classList.add('done');}},28);}
ACT.dnext=()=>{if(!$('.dlg'))return;if(dlgT){clearInterval(dlgT);dlgT=null;$('#dtx').textContent=dlgFull;$('.dlg').classList.add('done');return;}sfx('card');dlgQ.shift();dlgShow();};
ACT.dskip=()=>{clearInterval(dlgT);dlgT=null;dlgQ=[];dlgShow();};
function dialog(lines){if(window.FAST||!lines.length)return Promise.resolve();return new Promise(res=>{dlgRes=res;dlgQ=lines.slice();dlgShow();});}
function bossLines(id){const S=STORY.boss[id];if(!S)return[];const H=run.hero||'blood';const V=id==='seal';const o=S.say.map((t,i)=>({w:id,t,v:V?'seal_s'+i:null}));
  if(id==='seal'&&run.fl&&run.fl.heard)o.push({w:id,t:'وقد أصغيت إليّ مرة على الطريق. نصفك لي بالفعل.',v:'seal_h'});if(S.re[H])o.push({w:'h',t:S.re[H],v:'h_'+id+'_'+H});const e=S.end&&(S.end[H]||S.end._);if(e)o.push({w:id,t:e,v:V?'seal_e_'+H:null});if(S.last)o.push({w:'h',t:S.last,v:'h_last_'+H});if(run.fl&&run.fl.ally)o.push({w:'npc:prisoner',t:'قلت لك: لن تقف وحدك.'});return o;}
async function bossTalk(){if(!c||window.FAST)return;const id=c.en[0].id,H=run.hero||'blood',k=H+':'+id;meta.dl=meta.dl||{};
  if(meta.dl[k]){if(STORY.bark[id])setTimeout(()=>{if(c)toast(`<b>${G.E[id].name}</b><br>${STORY.bark[id]}`,2800);},1100);return;}
  const C0=c;busy=true;await new Promise(r=>setTimeout(r,1150));if(c!==C0)return;await dialog(bossLines(id));meta.dl[k]=1;saveMeta();if(c===C0){busy=false;draw();}}
async function heroIntro(){const H=run.hero||'blood';meta.in=meta.in||{};if(meta.in[H]||window.FAST||!STORY.intro[H])return;
  screen(`<div class="fin"><img src="img/intro_${H}.webp" alt=""><div class="ff" style="background:#000"></div></div>`,'finscr');AU.set('map',0);
  await new Promise(r=>setTimeout(r,900));await dialog(STORY.intro[H].map((t,i)=>({w:'n',t,v:'in_'+H+'_'+i})));meta.in[H]=1;saveMeta();}

/* v2.7: النهايات وسجل القصة */
Object.assign(STORY,{end:{
 blood:['بين شظايا الشمع وجدت مقبض سيف ثانيًا، مثل الذي تحمله.','لم يخرج أخوك من القلب، لكنه لم يعد سجينًا فيه.','دفنت المقبضين معًا عند أول قبر، ومشيت دون أن تلتفت.'],
 bone:['عدت إلى قاعة العروش السبعة، وجلست على السابع لأول مرة.','ألف عام انتهت، والقسم انتهى معها.','خلعت الخوذة، ولم تجد تحتها عظمًا: وجدت وجهًا كنت قد نسيته.'],
 shadow:['لم يكن في الختم علاج. كان فيه موت محبوس، وقد أطلقته.','السمّ ما زال في عروقك، لكنه صار يمشي أبطأ منك.','لأول مرة منذ سنين لم تعدّ الأيام الباقية. عشت يومًا واحدًا كاملًا.'],
 seer:['سحبتِ البطاقة مرة أخيرة. خرجت بيضاء.','لا ختم، ولا نبوءة. ورقة فارغة تنتظر من يكتب عليها.','ابتسمتِ، ورميتِ الرزمة كلها في النار.'],
 mage:['انغلق الشقّ الذي فتحته قبل أربعين عامًا، ومعه انطفأ بلّور عصاك.','لم يبقَ فيها سحر. صارت عصا يتكئ عليها رجل عجوز.','ولأول مرة منذ أربعين عامًا نمت دون أن تسمع الطرق.'],
 gun:['انكسر الختم، وسكت السور لأول مرة منذ تلك الليلة.','عند الفجر لم تسمعي الطلقات الثلاث. سمعتِ خطوات تصعد الدرج.','أطلقتِ في الهواء ثلاثًا، وجاءك الردّ طلقة واحدة قريبة.']},
 endv:{heard:'لكن في الليالي الهادئة ما زال همس خافت يمرّ بك. أصغيت مرة، وبعض الأبواب لا تُغلق تمامًا.',clean:'ولم يبقَ في رأسك صوت غير صوتك.',ally:'خرج السجين المحرَّر معك، وافترقتما عند أول ضوء دون كلمة. كان ذلك كافيًا.',kind:'وعند البوابة كان الجريح الذي ضمّدته واقفًا ينتظر، ليمشي الطريق معك.',cruel:'وتذكّرت الوجوه التي أخذت منها على الطريق. الختم انكسر، وما فعلته لم ينكسر.'}});
function endLines(H,f){f=f||{};const o=STORY.end[H].slice();if(f.ally)o.push(STORY.endv.ally);if(f.kind)o.push(STORY.endv.kind);if(f.cruel)o.push(STORY.endv.cruel);o.push(f.heard?STORY.endv.heard:STORY.endv.clean);return o;}
async function heroEnding(){if(window.FAST||!run)return;const H=run.hero||'blood',f=run.fl||{};if(!STORY.end[H])return;
  screen(`<div class="fin"><img src="img/endh_${H}.webp" alt=""><div class="ff" style="background:#000"></div></div>`,'finscr');
  await new Promise(r=>setTimeout(r,1000));await dialog(endLines(H,f).map(t=>({w:'n',t})));
  meta.end=meta.end||{};const e=meta.end[H]=meta.end[H]||{n:0,v:{}};e.n++;['ally','kind','cruel','heard'].forEach(k=>{if(f[k])e.v[k]=1;});if(!f.heard)e.v.clean=1;saveMeta();}
ACT.story=()=>{const HK=Object.keys(G.HERO),BK=Object.keys(STORY.boss);let got=0,all=0;
  const sec=HK.map(h=>{const I=(meta.in||{})[h],E=(meta.end||{})[h];all+=2+BK.length;if(I)got++;if(E)got++;
    const bs=BK.map(b=>{const s=(meta.dl||{})[h+':'+b];if(s)got++;const S=STORY.boss[b];return s?`<li><b>${G.E[b].name}</b>: «${S.say[0]}»<br><i>${G.HERO[h].name}: «${S.re[h]}»</i></li>`:`<li class="lk"><b>${G.E[b].name}</b>: لم تلتقِ به بهذا البطل</li>`;}).join('');
    return `<h3>${G.HERO[h].name}</h3>${I?`<p>${STORY.intro[h].join(' ')}</p><button class="it" data-a="reintro" data-v="${h}" style="min-height:40px;margin:4px 0"><div style="flex:1"><b style="font-size:16px">أعد المقدمة بالصوت</b></div></button>`:'<p class="lk">المقدمة: العب به لتعرف لماذا نزل.</p>'}<ul>${bs}</ul>${E?`<p class="en"><b>النهاية</b> (وصلت إليها ${E.n} مرة): ${STORY.end[h].join(' ')}</p>${Object.keys(STORY.endv).filter(k=>E.v[k]).map(k=>`<p class="en">${STORY.endv[k]}</p>`).join('')}<p class="lk">خواتيم مكتشفة: ${Object.keys(STORY.endv).filter(k=>E.v[k]).length} من ${Object.keys(STORY.endv).length}</p>`:'<p class="lk">النهاية: اكسر الختم الأسود بهذا البطل.</p>'}`;}).join('');
  overlay(`<h2>سجل القصة</h2><p style="text-align:center;color:var(--copper)">اكتشفت ${got} من ${all}</p><div class="scroll nw stl">${sec}</div><button class="btn" data-a="close">رجوع</button>`,'story');};

ACT.reintro=v=>{closeOv();const keep=meta.hero;meta.in=meta.in||{};delete meta.in[v];const fake={hero:v};const R=run;run=fake;heroIntro().then(()=>{run=R;meta.hero=keep;home();});};
