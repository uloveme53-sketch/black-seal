/* v2.4: القصة والحوارات */
const STORY={
 intro:{
  blood:['نزل أخوك إلى هذه الأرض قبل ثلاثة شتاءات، ولم يرجع منه إلا مقبض سيفه.','يقولون إن تحت المقابر ختمًا أسود ينادي من فقد شيئًا.','أنت لا تسمع نداءً. أنت تسمع صوت أخيك.'],
  bone:['كنتم سبعة حرّاس أقسمتم أن يبقى الختم مغلقًا ألف عام.','مات الستة على عروشهم، وبقي قسمهم في عظامك أنت.','الختم يضعف. والقسم لم ينتهِ بعد.'],
  shadow:['السمّ الذي صنعته بيدك صار يجري في عروقك.','قرأت في كتاب محروق أن الختم الأسود يحبس الموت نفسه.','إن كان يحبس الموت، فربما يحبس موتك أنت أيضًا.'],
  seer:['سحبتِ البطاقة ألف مرة، وفي كل مرة تخرج البطاقة نفسها: ختم أسود، ولا شيء بعده.','البطاقات لا تكذب، لكنها لا تقول كل شيء.','جئتِ لتري ما بعد البطاقة الأخيرة.'],
  mage:['قبل أربعين عامًا أردت أن تعرف ما تحت الختم، فطرقته بعصاك مرة واحدة.','مرة واحدة كانت كافية. منذ ذلك اليوم والشقّ يكبر.','لم يعرف أحد أنك السبب. أنت تعرف.']},
 boss:{
  king:{say:['من يطرق باب مملكتي؟ هنا لا يدخل إلا الموتى.','اخلع لحمك عند العتبة، وسأجد لك قبرًا يليق بك.'],
   re:{blood:'مرّ من هنا رجل يحمل سيفًا مثل سيفي. أين هو؟',bone:'عرفتك حين كنت إنسانًا يا ملك. لم يبقَ منك ما أحترمه.',shadow:'الموتى لا يخيفون من يحمل موته في دمه.',seer:'رأيت سقوطك في بطاقة هذا الصباح. تعال نتأكد.',mage:'تاجك من عظام ليست لك. سأعيدها لأصحابها.'},
   end:{blood:'نزل... كلهم ينزلون. اسأل الماء الأسود عنه.',_:'انزل إذن. الماء الأسود لا يردّ أحدًا.'}},
  reaper:{say:['كل قبر هنا حفرته بيدي، وتركت واحدًا فارغًا.','كنت أتساءل لمن هو. الآن عرفت.'],
   re:{blood:'هل حفرت قبرًا لأخي؟',bone:'حفرت لرفاقي الستة. لن تحفر للسابع.',shadow:'قبري جاهز منذ زمن. لكن ليس اليوم.',seer:'بطاقتك تقول إن المنجل ينكسر.',mage:'احفر لنفسك. أنا مشغول.'},
   end:{blood:'قبره ليس عندي. من ينزل إلى الختم لا يُدفن.',_:'القبر الفارغ يبقى فارغًا... إلى حين.'}},
  mother:{say:['صغيري التائه، تعال. المستنقع يحفظ كل من يغرق فيه.','لا ألم تحت الماء. نم عندي.'],
   re:{blood:'أبحث عن أخي، لا عن أمّ.',bone:'أقسمت ألا أنام حتى يُغلق الختم.',shadow:'ماؤك مسموم. أعرف السمّ حين أشمّه.',seer:'رأيتك تبكين في البطاقات. لماذا؟',mage:'أنا أكبر من أن أكون صغير أحد.'},
   end:{seer:'أبكي لأني سمعته يناديني مثلكم... ولم أستطع أن أقول لا.',_:'ستسمعه يناديك في القلعة. كلنا سمعناه... وكلنا أجبنا.'}},
  hydra:{say:['ششش... رأس يسأل، ورأس يكذب، ورأس يأكل.','أيّ رؤوسي تريد أن تكلّم؟'],
   re:{blood:'الذي يعرف طريق القلعة.',bone:'لا أكلّم الوحوش. أقطع رؤوسها.',shadow:'الذي يحمل السمّ. أريد أن أقارنه بسمّي.',seer:'الذي يكذب. أحب أن أرى الكذب قبل أن يُقال.',mage:'كلها معًا. وقتي ضيق.'},
   end:{_:'الطريق إلى القلعة... صاعد. والختم... في أعلاها... ينتظر.'}},
  bearer:{say:['توقّف. أعرف هذه الخطوات، مشيتها قبلك.','جئتُ مثلك لأكسره. وحين لمسته فهمت: الختم لا يُكسر، الختم يُحمل.','وأنا تعبت من حمله.'],
   re:{blood:'هذا الصوت... أخي؟',bone:'أنت من الحرّاس الأوائل. خنت القسم.',shadow:'إن كان يبقيك حيًّا ألف عام، فأعطني إياه.',seer:'أنت البطاقة التي كانت تختبئ خلف الأخيرة.',mage:'لو لم أطرقه لما احتجت أن تحمله. سامحني.'},
   end:{blood:'لم أعد أخاك منذ زمن. اضربني قبل أن أتذكّر اسمك.',bone:'القسم قال: يبقى مغلقًا. لم يقل: نبقى بشرًا.',_:'إذن خذه مني... إن استطعت.'}},
  queen:{say:['كان لي وجه، وكان لي اسم. أخذهما الختم وأعطاني عرشًا.','هل جئت تأخذ عرشي أم تعطيني اسمي؟'],
   re:{blood:'جئت آخذ من سلب أخي.',bone:'كنتِ ملكتنا. اسمكِ محفوظ في قسمي.',shadow:'لا أريد عرشًا. أريد يومًا آخر.',seer:'اسمكِ مكتوب في بطاقة لم أفهمها حتى الآن.',mage:'جئت أصلح ما كسرته. وأنتِ مما انكسر.'},
   end:{bone:'قله إذن... قله وأنت تضرب.',_:'لا أحد يتذكّر. اضرب إذن.'}},
  seal:{say:['أخيرًا. ألف عام وأنا أنادي، وأنت أول من وصل إلى قلبي.','لا تكسرني. احملني. سأعطيك ما جئت من أجله.'],
   re:{blood:'أعد لي أخي.',bone:'قسمي أن تبقى مغلقًا، لا أن أصير أنا القفل.',shadow:'أعطني حياة بلا سمّ.',seer:'أرني ما بعد البطاقة الأخيرة.',mage:'أريد أن أمحو طرقة واحدة.'},
   end:{blood:'أخوك صار أنا. احملني تكن معه إلى الأبد.',bone:'كل قفل كان حارسًا يومًا ما.',shadow:'خذها. ألف عام بلا موت... وبلا حياة.',seer:'لا شيء بعدها. أنا البطاقة الأخيرة.',mage:'لا يُمحى شيء. لكنك تستطيع أن تحمله بدل أن تندم عليه.'},
   last:'لا. جئت لأكسرك.'}},
 bark:{king:'وجه جديد لمملكتي.',reaper:'القبر الفارغ ما زال ينتظرك.',mother:'عدت إليّ يا صغيري.',hydra:'ششش... رجع الطعام.',bearer:'ما زلت تحاول؟',queen:'أنت مرة أخرى، بلا اسم لي.',seal:'عدت. كنت أعرف أنك ستعود.'}};
let dlgRes=null,dlgQ=[],dlgT=null,dlgFull='';
function dlgShow(){const L=dlgQ[0];if(!L){$('.dlg')?.remove();const f=dlgRes;dlgRes=null;if(f)f();return;}
  const H=run&&run.hero||meta.hero||'blood';const isH=L.w==='h',nar=L.w==='n';
  const img=nar?'':`<img class="dp ${isH?'':'foe'}" src="img/${isH?'hero_'+H:'mon_'+L.w}.webp" alt="">`;
  const nm=nar?'':isH?G.HERO[H].name:G.E[L.w].name;
  $('.dlg')?.remove();app.insertAdjacentHTML('beforeend',`<div class="dlg ${nar?'nar':isH?'me':'en'}" data-a="dnext" data-q="1">${img}<div class="db">${nm?`<b>${nm}</b>`:''}<p id="dtx"></p></div><button class="dskip" data-a="dskip" data-q="1">تخطَّ</button><i class="dmore">▼</i></div>`);
  dlgFull=L.t;let i=0;clearInterval(dlgT);const el=$('#dtx');dlgT=setInterval(()=>{i+=2;el.textContent=dlgFull.slice(0,i);if(i>=dlgFull.length){clearInterval(dlgT);dlgT=null;$('.dlg')?.classList.add('done');}},28);}
ACT.dnext=()=>{if(!$('.dlg'))return;if(dlgT){clearInterval(dlgT);dlgT=null;$('#dtx').textContent=dlgFull;$('.dlg').classList.add('done');return;}sfx('card');dlgQ.shift();dlgShow();};
ACT.dskip=()=>{clearInterval(dlgT);dlgT=null;dlgQ=[];dlgShow();};
function dialog(lines){if(window.FAST||!lines.length)return Promise.resolve();return new Promise(res=>{dlgRes=res;dlgQ=lines.slice();dlgShow();});}
function bossLines(id){const S=STORY.boss[id];if(!S)return[];const H=run.hero||'blood';const o=S.say.map(t=>({w:id,t}));
  if(S.re[H])o.push({w:'h',t:S.re[H]});const e=S.end&&(S.end[H]||S.end._);if(e)o.push({w:id,t:e});if(S.last)o.push({w:'h',t:S.last});return o;}
async function bossTalk(){if(!c||window.FAST)return;const id=c.en[0].id,H=run.hero||'blood',k=H+':'+id;meta.dl=meta.dl||{};
  if(meta.dl[k]){if(STORY.bark[id])setTimeout(()=>{if(c)toast(`<b>${G.E[id].name}</b><br>${STORY.bark[id]}`,2800);},1100);return;}
  const C0=c;busy=true;await new Promise(r=>setTimeout(r,1150));if(c!==C0)return;await dialog(bossLines(id));meta.dl[k]=1;saveMeta();if(c===C0){busy=false;draw();}}
async function heroIntro(){const H=run.hero||'blood';meta.in=meta.in||{};if(meta.in[H]||window.FAST||!STORY.intro[H])return;
  screen(`<div class="fin"><img src="img/intro_${H}.webp" alt=""><div class="ff" style="background:#000"></div></div>`,'finscr');AU.set('map',0);
  await new Promise(r=>setTimeout(r,900));await dialog(STORY.intro[H].map(t=>({w:'n',t})));meta.in[H]=1;saveMeta();}
