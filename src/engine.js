(function(root){
'use strict';
/* ---------- البطاقات ---------- */
// op: dmg n [times] | block | poison | weak | vuln | str | draw | energy | heal | hurt | thorns | slam | burst x | cata x | pw name n
const C={};
function card(id,name,seal,type,rar,cost,target,fx,up,extra){C[id]=Object.assign({id,name,seal,type,rar,cost,target,fx,up},extra||{});}
const B='blood',N='bone',S='shadow';
card('strike','طعنة',B,'atk','start',1,'one',[['dmg',6]],{fx:[['dmg',9]]});
card('guard','صدّ',N,'skill','start',1,'self',[['block',5]],{fx:[['block',8]]});
card('whisper','همسة سمّ',S,'skill','start',1,'one',[['poison',4]],{fx:[['poison',6]]});
card('crack','شقّ العظم',N,'atk','start',2,'one',[['dmg',9],['vuln',2]],{fx:[['dmg',12],['vuln',3]]});
// دم
card('harvest','حصاد',B,'atk','common',1,'all',[['dmg',7]],{fx:[['dmg',10]]});
card('fangs','نابان',B,'atk','common',1,'one',[['dmg',4,2]],{fx:[['dmg',6,2]]});
card('bleed','فصد',B,'skill','common',0,'self',[['hurt',3],['energy',2]],{fx:[['hurt',3],['energy',2],['draw',1]]},{exhaust:true});
card('lunge','انقضاض',B,'atk','common',1,'one',[['dmg',7]],{fx:[['dmg',9]],echo:[['dmg',8]]},{echo:[['dmg',5]]});
card('hook','خطّاف',B,'atk','common',1,'one',[['dmg',6],['vuln',1]],{fx:[['dmg',8],['vuln',2]]});
card('hilt','مقبض السيف',B,'atk','common',1,'one',[['dmg',7],['draw',1]],{fx:[['dmg',10],['draw',1]]});
card('sip','رشفة',B,'atk','uncommon',2,'one',[['dmg',11],['heal',4]],{fx:[['dmg',15],['heal',6]]},{exhaust:true});
card('frenzy','هياج',B,'atk','uncommon',1,'one',[['dmg',3,3]],{fx:[['dmg',3,4]]});
card('oath','عهد الدم',B,'power','uncommon',1,'self',[['str',2]],{fx:[['str',3]]});
card('butcher','جزّار',B,'atk','uncommon',2,'one',[['dmg',17]],{fx:[['dmg',23]]});
card('massacre','مذبحة',B,'atk','uncommon',2,'all',[['dmg',11]],{fx:[['dmg',15]]},{echo:[['vuln',1]]});
card('scythe','منجل الموت',B,'atk','rare',2,'all',[['dmg',10],['heal',6]],{fx:[['dmg',14],['heal',8]]},{exhaust:true});
card('verdict','حكم الجلّاد',B,'atk','rare',3,'one',[['dmg',32]],{fx:[['dmg',42]]});
card('bloodmoon','قمر الدم',B,'power','rare',1,'self',[['pw','blood',4]],{fx:[['pw','blood',6]]});
// عظم
card('wall','جدار العظام',N,'skill','common',2,'self',[['block',13]],{fx:[['block',18]]});
card('ram','نطحة',N,'atk','common',1,'one',[['dmg',5],['block',5]],{fx:[['dmg',7],['block',7]]});
card('splint','جبيرة',N,'skill','common',1,'self',[['block',7]],{fx:[['block',10]]},{echo:[['draw',1]]});
card('brace','تحصّن',N,'skill','common',0,'self',[['block',4]],{fx:[['block',7]]});
card('cage','قفص الشوك',N,'power','uncommon',1,'self',[['thorns',3]],{fx:[['thorns',5]]});
card('crush','سحق',N,'atk','uncommon',1,'one',[['slam']],{cost:0});
card('marrow','نخاع',N,'skill','uncommon',1,'self',[['block',6],['draw',2]],{fx:[['block',9],['draw',2]]},{exhaust:true});
card('bury','دفن',N,'skill','uncommon',1,'one',[['block',9],['weak',1]],{fx:[['block',12],['weak',2]]});
card('ossuary','مدفن',N,'power','uncommon',1,'self',[['pw','ossuary',4]],{fx:[['pw','ossuary',6]]});
card('fort','حصن الموتى',N,'skill','rare',2,'self',[['block',25]],{fx:[['block',33]]},{exhaust:true});
card('ivory','جلد العاج',N,'power','rare',3,'self',[['pw','ivory',1]],{cost:2});
card('rib','ضلع العملاق',N,'atk','rare',2,'one',[['dmg',13],['block',13]],{fx:[['dmg',17],['block',17]]});
// ظل
card('dart','شوكة مسمومة',S,'atk','common',0,'one',[['dmg',3],['poison',2]],{fx:[['dmg',4],['poison',3]]});
card('fog','ضباب',S,'skill','common',1,'all',[['weak',1],['block',6]],{fx:[['weak',2],['block',8]]});
card('creep','زحف',S,'skill','common',1,'one',[['poison',4]],{fx:[['poison',5]],echo:[['poison',4]]},{echo:[['poison',3]]});
card('plot','مكيدة',S,'skill','common',1,'self',[['draw',3]],{fx:[['draw',4]]});
card('plague','وباء',S,'skill','uncommon',2,'all',[['poison',6]],{fx:[['poison',9]]});
card('raven','عين الغراب',S,'skill','uncommon',0,'self',[['draw',2]],{fx:[['draw',3]]});
card('burst','تفجّر',S,'atk','uncommon',1,'one',[['burst',2]],{cost:0});
card('brew','تخمير',S,'skill','uncommon',1,'one',[['cata',2]],{fx:[['cata',3]]},{exhaust:true});
card('cloak','عباءة الليل',S,'skill','uncommon',1,'all',[['block',7],['poison',2]],{fx:[['block',9],['poison',3]]});
card('venom','سمّ قديم',S,'power','uncommon',1,'self',[['pw','shadow',2]],{fx:[['pw','shadow',3]]});
card('night','ليل لا ينتهي',S,'power','rare',1,'self',[['pw','night',2]],{fx:[['pw','night',3]]});
card('pact','عهد الظل',S,'skill','rare',0,'self',[['hurt',4],['draw',3],['energy',1]],{fx:[['hurt',2],['draw',4],['energy',1]]},{exhaust:true});
card('blackseal','الختم الأسود',S,'power','rare',3,'self',[['pw','black',1]],{cost:2});
// v1.3: بطاقات جديدة
card('cleave','شطر',B,'atk','common',1,'all',[['dmg',5]],{fx:[['dmg',8]]},{echo:[['dmg',3]]});
card('execute','إجهاز',B,'atk','uncommon',2,'one',[['exe',10]],{fx:[['exe',14]]});
card('warcry','صرخة حرب',B,'skill','common',0,'self',[['str',1],['draw',1]],{fx:[['str',2],['draw',1]]},{exhaust:true});
card('heavy','نصل ثقيل',B,'atk','uncommon',2,'one',[['dmgs',12,3]],{fx:[['dmgs',14,4]]});
card('price','ثمن الدم',B,'atk','common',0,'one',[['hurt',2],['dmg',9]],{fx:[['hurt',2],['dmg',13]]});
card('rampage','اجتياح',B,'atk','uncommon',1,'one',[['dmg',5,2]],{fx:[['dmg',7,2]]},{echo:[['dmg',5]]});
card('seeker','قاصد القلب',B,'atk','rare',1,'one',[['dmg',9],['vuln',2],['draw',1]],{fx:[['dmg',12],['vuln',3],['draw',1]]});
card('spiked','ترس مسنّن',N,'skill','common',1,'self',[['block',6],['thorns',1]],{fx:[['block',8],['thorns',2]]});
card('bonemeal','رميم',N,'skill','common',1,'self',[['block',5],['heal',2]],{fx:[['block',7],['heal',3]]});
card('swall','صفّ الدروع',N,'skill','uncommon',2,'self',[['bhand',3]],{fx:[['bhand',4]]});
card('bash','دفعة الترس',N,'atk','common',1,'one',[['dmg',6],['weak',1]],{fx:[['dmg',8],['weak',2]]});
card('reinforce','تدعيم',N,'skill','rare',1,'self',[['dblk']],{cost:0},{exhaust:true});
card('tomb','ضريح',N,'power','uncommon',2,'self',[['thorns',2],['pw','ossuary',3]],{fx:[['thorns',3],['pw','ossuary',4]]});
card('bstorm','عاصفة عظام',N,'atk','rare',2,'all',[['slam']],{cost:1});
card('needle','إبرة',S,'atk','common',1,'one',[['dmg',5],['poison',3]],{fx:[['dmg',7],['poison',4]]});
card('miasma','عفن',S,'skill','common',1,'all',[['poison',3]],{fx:[['poison',4]]},{echo:[['weak',1]]});
card('sstep','خطوة ظل',S,'skill','common',0,'self',[['block',3],['draw',1]],{fx:[['block',5],['draw',1]]});
card('wither','ذبول',S,'skill','uncommon',1,'one',[['weak',2],['vuln',2]],{fx:[['weak',3],['vuln',3]]});
card('siphon','امتصاص',S,'skill','uncommon',1,'one',[['siph',6]],{fx:[['siph',9]]},{exhaust:true});
card('nightmare','كابوس',S,'skill','rare',2,'one',[['poison',5],['cata',2]],{fx:[['poison',8],['cata',2]]},{exhaust:true});
card('ritual','طقس الظلام',S,'power','uncommon',1,'self',[['pw','night',1],['pw','shadow',1]],{fx:[['pw','night',2],['pw','shadow',1]]});
// v1.6: بطاقات خاصة بكل بطل
const HB={hero:'blood'},HN={hero:'bone'},HS={hero:'shadow'};
card('duel','مبارزة',B,'atk','common',1,'one',[['dmg',8]],{fx:[['dmg',11]]},{echo:[['block',4]],...HB});
card('whirl','دوّامة النصل',B,'atk','uncommon',1,'all',[['dmg',4,2]],{fx:[['dmg',5,2]]},HB);
card('scar','ندبة قديمة',B,'power','uncommon',1,'self',[['str',1],['thorns',2]],{fx:[['str',2],['thorns',2]]},HB);
card('bloodlust','تعطّش',B,'skill','common',1,'self',[['hurt',2],['draw',2]],{fx:[['hurt',2],['draw',3]]},HB);
card('finisher','الضربة الأخيرة',B,'atk','rare',2,'one',[['exe',16]],{fx:[['exe',22]]},HB);
card('banner','راية الدم',B,'power','rare',2,'self',[['pw','blood',4],['str',1]],{cost:1},HB);
card('stance','وقفة الحارس',N,'skill','common',1,'self',[['block',8]],{fx:[['block',11]]},{echo:[['thorns',1]],...HN});
card('bulwark','متراس',N,'skill','uncommon',1,'self',[['block',5],['draw',1]],{fx:[['block',7],['draw',1]]},{echo:[['block',3]],...HN});
card('retaliate','قصاص',N,'atk','uncommon',1,'all',[['thdmg',3]],{fx:[['thdmg',4]]},HN);
card('oathkeeper','حافظ العهد',N,'power','rare',2,'self',[['block',8],['pw','ossuary',5]],{cost:1},HN);
card('guardup','تأهّب',N,'skill','common',0,'self',[['block',3],['thorns',1]],{fx:[['block',5],['thorns',1]]},{exhaust:true,...HN});
card('avalanche','انهيار',N,'atk','rare',2,'one',[['dblk'],['slam']],{cost:1},{exhaust:true,...HN});
card('coat','طلاء النصل',S,'power','common',0,'self',[['pw','shadow',1]],{fx:[['pw','shadow',2]]},HS);
card('spray','رذاذ',S,'skill','common',1,'all',[['poison',2],['weak',1]],{fx:[['poison',3],['weak',1]]},HS);
card('backstab','طعنة غادرة',S,'atk','uncommon',0,'one',[['dmg',6],['poison',2]],{fx:[['dmg',9],['poison',3]]},{exhaust:true,...HS});
card('toxin','سمّ مركّز',S,'skill','uncommon',1,'one',[['poison',7]],{fx:[['poison',10]]},HS);
card('epidemic','جائحة',S,'skill','rare',2,'all',[['cata',2]],{cost:1},{exhaust:true,...HS});
card('shroud','كفن الدخان',S,'skill','uncommon',1,'self',[['block',6],['draw',2]],{fx:[['block',9],['draw',2]]},HS);
// v1.8: بطاقات عامة جديدة
card('gash','شقّ',B,'atk','common',1,'one',[['dmg',7],['vuln',1]],{fx:[['dmg',10],['vuln',1]]});
card('reap','حصاد',B,'atk','uncommon',1,'all',[['dmg',6]],{fx:[['dmg',9]]},{echo:[['heal',3]]});
card('horn','نفير',B,'skill','common',0,'all',[['vuln',1],['draw',1]],{fx:[['vuln',2],['draw',1]]},{exhaust:true});
card('colossus','ضربة الجبّار',B,'atk','rare',2,'one',[['dmgs',12,3]],{fx:[['dmgs',16,3]]});
card('crossarm','تصالب',N,'skill','common',1,'self',[['bhand',2]],{fx:[['bhand',3]]});
card('shatter','تهشيم',N,'atk','uncommon',2,'one',[['dmg',12],['block',8]],{fx:[['dmg',16],['block',10]]});
card('fortify','تحصين',N,'skill','uncommon',2,'self',[['block',10],['thorns',2]],{fx:[['block',14],['thorns',3]]});
card('ossify','تعظّم',N,'power','rare',1,'self',[['pw','ossuary',3],['thorns',1]],{fx:[['pw','ossuary',5],['thorns',1]]});
card('bite','عضّة أفعى',S,'atk','common',1,'one',[['dmg',3,2],['poison',2]],{fx:[['dmg',4,2],['poison',3]]});
card('rot','تعفّن',S,'skill','uncommon',1,'one',[['poison',4],['weak',1]],{fx:[['poison',6],['weak',2]]});
card('haze','ضباب خانق',S,'skill','uncommon',1,'all',[['weak',2]],{fx:[['weak',2],['vuln',1]]});
card('drain','نزف الظل',S,'atk','rare',2,'one',[['dmg',10],['siph',8]],{fx:[['dmg',14],['siph',10]]});
// v1.9: بطاقات العرّافة
const HV={hero:'seer'};
card('omen','نذير',S,'skill','common',0,'self',[['draw',1]],{fx:[['draw',2]]},{echo:[['draw',1]],exhaust:true,...HV});
card('ward','حِرز',N,'skill','common',1,'self',[['block',5]],{fx:[['block',8]]},{echo:[['heal',2]],...HV});
card('triad','ثالوث',B,'atk','uncommon',1,'one',[['dmg',7]],{fx:[['dmg',10]]},{echo:[['energy',1]],...HV});
card('thread','خيط المصير',N,'skill','uncommon',1,'self',[['block',4],['energy',1]],{fx:[['block',7],['energy',1]]},{exhaust:true,...HV});
card('fate','قدر محتوم',B,'atk','rare',2,'all',[['dmg',9]],{fx:[['dmg',12]]},{echo:[['dmg',9]],...HV});
card('vision','رؤيا',S,'power','rare',1,'self',[['pw','shadow',1],['pw','blood',2]],{fx:[['pw','shadow',2],['pw','blood',3]]},HV);
// v2.2: السحر والاستدعاءات
const SUM={hound:{name:'كلب الدم',desc:'يعضّ عدوًا عشوائيًا بضرر 6'},imp:{name:'عفريت النار',desc:'يحرق كل الأعداء بضرر 5'},skel:{name:'هيكل حارس',desc:'يعطيك درع 5'},bgolem:{name:'غولم العظام',desc:'يعطيك درع 4 ويضرب عدوًا عشوائيًا بضرر 6'},sraven:{name:'غراب الظل',desc:'يسمّم عدوًا عشوائيًا بسمّ 3'},wraith:{name:'شبح الضباب',desc:'يصيب كل الأعداء بوهن 1 وهشاشة 2'}};
card('hound','كلب الدم',B,'skill','uncommon',1,'self',[['sum','hound',3]],{fx:[['sum','hound',4]]},{exhaust:true});
card('imp','عفريت النار',B,'skill','rare',2,'self',[['sum','imp',3]],{fx:[['sum','imp',4]]},{exhaust:true});
card('meteor','نيزك',B,'atk','rare',3,'all',[['dmg',22]],{fx:[['dmg',29]]});
card('skel','هيكل حارس',N,'skill','common',1,'self',[['sum','skel',3]],{fx:[['sum','skel',4]]},{exhaust:true});
card('bgolem','غولم العظام',N,'skill','rare',2,'self',[['sum','bgolem',3]],{fx:[['sum','bgolem',4]]},{exhaust:true});
card('mend','تجبير سحري',N,'skill','uncommon',1,'self',[['heal',5]],{fx:[['heal',7]]},{exhaust:true});
card('bspear','رمح العظم',N,'atk','common',1,'one',[['dmg',8]],{fx:[['dmg',11]]},{echo:[['block',3]]});
card('sraven','غراب الظل',S,'skill','common',1,'self',[['sum','sraven',3]],{fx:[['sum','sraven',4]]},{exhaust:true});
card('wraith','شبح الضباب',S,'skill','rare',2,'self',[['sum','wraith',3]],{fx:[['sum','wraith',4]]},{exhaust:true});
card('hex','لعنة سوداء',S,'skill','uncommon',1,'one',[['poison',3],['vuln',2]],{fx:[['poison',5],['vuln',2]]});
// v2.3: مجموعة الساحر
const HM={hero:'mage'};
Object.assign(SUM,{fam:{name:'تابع صغير',desc:'يخدش عدوًا عشوائيًا بضرر 4'},storm:{name:'عنصر العاصفة',desc:'يصعق كل الأعداء بضرر 4 ويعطيك درع 2'},phoenix:{name:'عنقاء العظام',desc:'تعيد لك 3 صحة وتحرق عدوًا عشوائيًا بضرر 3'}});
card('spark','شرارة',B,'atk','common',0,'one',[['dmg',4]],{fx:[['dmg',6]]},HM);
card('fam','تابع صغير',S,'skill','common',1,'self',[['sum','fam',3]],{fx:[['sum','fam',4]]},{exhaust:true,...HM});
card('aegis','درع أثيري',N,'skill','common',1,'self',[['sblk',5,3]],{fx:[['sblk',7,4]]},HM);
card('command','أمر الساحر',B,'skill','uncommon',1,'self',[['cmd']],{cost:0},HM);
card('bolt','صاعقة',B,'atk','uncommon',2,'one',[['sdmg',10,4]],{fx:[['sdmg',13,5]]},HM);
card('storm','عنصر العاصفة',B,'skill','rare',2,'self',[['sum','storm',3]],{fx:[['sum','storm',4]]},{exhaust:true,...HM});
card('phoenix','عنقاء العظام',N,'skill','rare',2,'self',[['sum','phoenix',3]],{fx:[['sum','phoenix',4]]},{exhaust:true,...HM});
card('spirit','ميثاق الأرواح',S,'power','rare',1,'self',[['pw','spirit',2]],{fx:[['pw','spirit',3]]},HM);
// v2.5: استدعاءات أكثر
Object.assign(SUM,{bknight:{name:'فارس الدم',desc:'يضرب عدوًا عشوائيًا بضرر 9'},bats:{name:'سرب خفافيش',desc:'يعضّ عدوًا عشوائيًا بضرر 3 ويعيد لك 1 صحة'},warlord:{name:'أمير الحرب',desc:'يزيد قوتك 1'},totem:{name:'طوطم الدم',desc:'ضرر 2 لكل الأعداء وهشاشة 1 لعدو عشوائي'},archer:{name:'رامي العظام',desc:'يرمي أضعف عدو بضرر 5'},turtle:{name:'سلحفاة الضريح',desc:'تعطيك درع 3 وشوك 1'},priest:{name:'كاهن العظام',desc:'يعيد لك 2 صحة ويعطيك درع 4'},spider:{name:'عنكبوت الظل',desc:'يسمّم كل الأعداء بسمّ 2'},owl:{name:'بومة الليل',desc:'تعطيك طاقة إضافية في دورك القادم'},djinn:{name:'مارد الظل',desc:'ضرر 6 ووهن 1 لكل الأعداء'}});
SUM.ally={name:'السجين المحرَّر',desc:'يضرب عدوًا عشوائيًا بضرر 7'};
const smn=(id,seal,rar,cost,t)=>card(id,SUM[id].name,seal,'skill',rar,cost,'self',[['sum',id,t]],{fx:[['sum',id,t+1]]},{exhaust:true});
smn('bknight',B,'uncommon',2,2);smn('bats',B,'common',1,3);smn('warlord',B,'rare',2,3);smn('totem',B,'uncommon',1,3);
smn('archer',N,'common',1,3);smn('turtle',N,'uncommon',2,3);smn('priest',N,'rare',2,3);
smn('spider',S,'uncommon',1,3);smn('owl',S,'uncommon',1,2);smn('djinn',S,'rare',3,3);
// v3.6: بطاقات التآزر
card('rage','سُعار الدم',B,'power','uncommon',1,'self',[['pw','rage',1]],{fx:[['pw','rage',2]]});
card('carnage','نشوة القتل',B,'power','rare',2,'self',[['pw','carn',1]],{cost:1});
card('combo','ضربات متلاحقة',B,'atk','uncommon',1,'one',[['cdmg',5,3]],{fx:[['cdmg',6,4]]});
card('vamp','عطش',B,'power','uncommon',1,'self',[['pw','vamp',2]],{fx:[['pw','vamp',3]]});
card('spikes','حصن حيّ',N,'power','uncommon',1,'self',[['pw','spk',2]],{fx:[['pw','spk',3]]});
card('counter','ردّ الضربة',N,'power','rare',2,'self',[['pw','ctr',8]],{fx:[['pw','ctr',11]]});
card('stock','ذخيرة',N,'skill','common',1,'self',[['cblk',5,3]],{fx:[['cblk',6,4]]});
card('earmor','درع الصدى',N,'power','uncommon',1,'self',[['pw','earm',3]],{fx:[['pw','earm',4]]});
card('toxmind','عقل مسموم',S,'power','uncommon',1,'self',[['pw','tox',1]],{cost:0});
card('rotburst','انفجار العفن',S,'power','rare',2,'self',[['pw','rotb',1]],{cost:1});
card('exploit','استغلال',S,'atk','common',1,'one',[['xdmg',4,3]],{fx:[['xdmg',5,4]]});
card('ambush','كمين',S,'skill','uncommon',0,'self',[['amb',1]],{fx:[['amb',2]]});
// v3.7: البطاقات الأسطورية (تُعرض فقط بعد إسقاط زعيم)
card('dragon','نَفَس التنين',B,'atk','legend',2,'all',[['dmg',14],['vuln',2]],{fx:[['dmg',18],['vuln',2]]});
card('lking','تاج الدم',B,'power','legend',2,'self',[['pw','lking',1]],{cost:1});
card('lpact','الميثاق الأخير',B,'skill','legend',0,'self',[['hurt',6],['energy',3],['draw',3]],{fx:[['hurt',4],['energy',3],['draw',4]]},{exhaust:true});
card('lexe','سيف الجلاد',B,'atk','legend',2,'one',[['exe',20]],{fx:[['exe',26]]});
card('lthrone','عرش العظام',N,'power','legend',2,'self',[['pw','lthr',7]],{fx:[['pw','lthr',10]]});
card('llord','سيّد العظام',N,'skill','legend',2,'self',[['block',20],['thorns',4]],{fx:[['block',26],['thorns',5]]});
card('lslam','انهيار القلعة',N,'atk','legend',2,'all',[['block',8],['slam']],{fx:[['block',12],['slam']]});
card('ldawn','فجر المقابر',N,'skill','legend',1,'self',[['heal',10],['block',10]],{fx:[['heal',14],['block',14]]},{exhaust:true});
card('lplague','أمّ الأوبئة',S,'skill','legend',2,'all',[['poison',7],['weak',2]],{fx:[['poison',9],['weak',2]]});
card('lmark','علامة الموت',S,'skill','legend',1,'one',[['cata',3]],{cost:0},{exhaust:true});
card('leclipse','كسوف',S,'power','legend',3,'self',[['pw','lecl',1]],{cost:2});
card('labyss','خنجر الهاوية',S,'atk','legend',1,'one',[['dmg',8],['poison',8]],{fx:[['dmg',10],['poison',11]]});
card('wound','جرح',null,'junk','junk',-1,'self',[],null);
card('curse','لعنة',null,'junk','junk',-1,'self',[],null);
/* v3.4: موازنة على إحصائيات اللاعب الحقيقية */
{const TW=(id,fx,up,ex)=>{C[id].fx=fx;if(up)C[id].up=Object.assign({},C[id].up,up);if(ex)Object.assign(C[id],ex);};
 TW('fog',[['weak',1],['block',7]],{fx:[['weak',2],['block',9]]});
 TW('dart',[['dmg',4],['poison',3]],{fx:[['dmg',5],['poison',4]]});
 TW('bleed',[['hurt',2],['energy',2]],{fx:[['hurt',2],['energy',2],['draw',1]]});
 TW('ram',[['dmg',6],['block',6]],{fx:[['dmg',8],['block',8]]});
 TW('creep',[['poison',5]],{fx:[['poison',6]],echo:[['poison',4]]});
 TW('hook',[['dmg',6],['vuln',2]],{fx:[['dmg',8],['vuln',3]]});
 TW('shatter',[['dmg',13],['block',10]],{fx:[['dmg',17],['block',13]]});
 TW('nightmare',[['poison',6],['cata',2]],{fx:[['poison',9],['cata',2]]});
 TW('brace',[['block',5]],{fx:[['block',8]]});
 TW('lunge',[['dmg',8]],{fx:[['dmg',10]],echo:[['dmg',8]]});
 TW('miasma',[['poison',4]],{fx:[['poison',5]]});
 TW('spiked',[['block',7],['thorns',1]],{fx:[['block',9],['thorns',2]]});
 TW('crossarm',[['bhand',2],['draw',1]],{fx:[['bhand',3],['draw',1]]});
 C.blackseal.cost=2;C.blackseal.up={cost:1};}
/* v3.14: جَمْرة والذخيرة */
const HG={hero:'gun'};
card('gshot','طلقة الحرس',B,'atk','common',1,'one',[['dmg',9]],{fx:[['dmg',12]]},{ammo:1,echo:[['block',2]],...HG});
card('gbutt','ضربة المقبض',N,'atk','common',1,'one',[['dmg0',6,10]],{fx:[['dmg0',9,13]]},HG);
card('gshrap','شظايا السور',B,'atk','common',1,'all',[['dmg',6]],{fx:[['dmg',8]]},{ammo:1,...HG});
card('gslow','طلقة مُعيقة',S,'atk','common',1,'one',[['dmg',7],['weak',1]],{fx:[['dmg',10],['weak',1]]},{ammo:1,echo:[['block',2]],...HG});
card('gbarr','خلف المتراس',N,'skill','common',1,'self',[['block',4],['ammo',1]],{fx:[['block',7],['ammo',1]]},HG);
card('gsmoke','ستار الدخان',S,'skill','common',1,'all',[['weak',1],['blk0',4]],{fx:[['weak',2],['blk0',4]]},{echo:[['block',2]],...HG});
card('gfoot','ثبات القدم',N,'skill','common',1,'self',[['blkhi',5,8]],{fx:[['blkhi',8,11]]},HG);
card('gpocket','ذخيرة الجيب',N,'skill','common',0,'self',[['ammo',1]],{fx:[['ammo',2]]},{exhaust:true,...HG});
card('gtwin','المسدّسان',B,'atk','uncommon',1,'one',[['dmg',5,2]],{fx:[['dmg',6,2]]},{ammo:2,...HG});
card('glast','الطلقة الأخيرة',B,'atk','uncommon',1,'one',[['dmgo',6,12]],{fx:[['dmgo',9,15]]},{ammo:1,...HG});
card('gbreach','خرق الصفوف',S,'atk','uncommon',2,'all',[['dmg',9],['vuln',1]],{fx:[['dmg',12],['vuln',1]]},{ammo:2,...HG});
card('ggap','ثغرة في الدرع',S,'skill','uncommon',1,'one',[['vuln',2],['block',4]],{fx:[['vuln',2],['block',7]]},{ammo:1,echo:[['block',2]],...HG});
card('gsand','أكياس الرمل',N,'skill','uncommon',1,'self',[['sand',5,2,0]],{fx:[['sand',8,2,0]]},HG);
card('gfort','حصن الدخان',N,'power','uncommon',1,'self',[['pw','fort',4]],{fx:[['pw','fort',6]]},HG);
card('gglow','وهج الفتيل',B,'power','uncommon',1,'self',[['pw','glow',2]],{fx:[['pw','glow',3]]},HG);
card('gsupply','مؤونة الحرس',B,'skill','rare',1,'self',[['fill'],['block',6]],{fx:[['fill'],['block',9]]},{echo:[['block',2]],...HG});
card('gsnuff','إطفاء الفتيل',S,'skill','rare',0,'one',[['block',4],['weak',1]],{fx:[['block',7],['weak',1]]},{ammo:1,exhaust:true,...HG});
card('geye','عين السور',S,'power','rare',1,'self',[['pw','eye',1]],{fx:[['pw','eye',2]]},HG);
card('gwatch','حراسة ليلية',N,'power','rare',1,'self',[['pw','watch',6]],{fx:[['pw','watch',9]]},HG);
card('gsilence','حين يسكت السور',B,'atk','legend',1,'one',[['dmg',12],['fill']],{fx:[['dmg',16],['fill']]},{need0:true,exhaust:true,...HG});
/* v3.3: فرع تطوير ثانٍ لكل بطاقة */
function genB(c){const u=c.up||{};const inc=fx=>{const f=fx.map(x=>x.slice());for(const x of f){if(x[0]==='pw'||x[0]==='sum'){x[2]=Math.ceil(x[2]*1.5);return f;}if(typeof x[1]==='number'){x[1]=Math.ceil(x[1]*1.5);return f;}}return null;};const dr=()=>({fx:c.fx.concat([['draw',1]])});
  if(u.cost!==undefined&&u.cost<c.cost){const f=inc(c.fx);return f?{fx:f}:dr();}
  if(c.cost>=2)return{cost:c.cost-1};
  if(c.cost===1)return c.type==='power'?{cost:0}:dr();
  if(c.exhaust)return{exhaust:false};
  const same=x=>JSON.stringify(x)===JSON.stringify(u.fx),hasD=c.fx.some(x=>x[0]==='draw');const f=inc(c.fx);if(f&&!same(f))return{fx:f};if(!hasD)return dr();
  const g=c.fx.map(x=>x.slice());let k=0;for(const x of g){if(typeof x[1]==='number'){if(k++){x[1]=Math.ceil(x[1]*1.5)+(x[1]===1?1:0);if(!same(g))return{fx:g};}}}
  return{fx:c.fx.concat([['block',3]])};}
Object.values(C).forEach(c=>{if(c.up)c.up2=genB(c);});
C.blackseal.up2={fx:[['pw','black',1],['draw',2]]};['rage','vamp','spikes','earmor'].forEach(k=>{C[k].up2={cost:0};});C.counter.up2={cost:1};C.rotburst.up2={fx:[['pw','rotb',1],['draw',1]]};if(C.ivory&&JSON.stringify(C.ivory.up2||{}).includes('"ivory",2'))C.ivory.up2={fx:C.ivory.fx.concat([['block',8]])};
{const U=(k,v)=>{C[k].up2=v;};U('gshot',{fx:[['dmg',9],['block',3]]});U('gbutt',{fx:[['dmg0',6,10],['blk0',4]]});U('gshrap',{fx:[['dmg',6],['weako',1]]});U('gslow',{fx:[['dmg',7],['weak',2]]});U('gbarr',{fx:[['block',4],['ammo',2]]});U('gsmoke',{fx:[['weak',1],['block',4]]});U('gfoot',{fx:[['block',7],['cleanse',1]]});U('gpocket',{fx:[['ammo',1],['block',3]]});U('gtwin',{fx:[['dmg',5,2],['block',4]]});U('glast',{fx:[['dmgo',6,12],['weako',2]]});U('gbreach',{fx:[['dmg',9],['vuln',2]]});U('ggap',{fx:[['vuln',2],['block',4],['weak',1]]});U('gsand',{fx:[['sand',5,4,1]]});U('gfort',{cost:0});U('gglow',{fx:[['pw','glow',2],['pw','glowb',4]]});U('gsupply',{fx:[['fill'],['block',6],['cleanse',2]]});U('gsnuff',{fx:[['block',4],['weak',2]]});U('geye',{fx:[['pw','eye',1],['pw','eyeb',4]]});U('gwatch',{fx:[['pw','watch',6],['pw','watch1',1]]});U('gsilence',{fx:[['dmg',12],['fill'],['block',9]]});}
const POOL=Object.values(C).filter(c=>['common','uncommon','rare'].includes(c.rar)).map(c=>c.id);

function def(ci){ // ci={id,up}
  const c=C[ci.id]; if(!ci.up||!c.up) return c;
  if(ci.up===2&&c.up2) return Object.assign({},c,c.up2,{name:c.name+' ◆'});
  return Object.assign({},c,c.up,{name:c.name+'+'});
}
const pool=run=>POOL.filter(i=>!C[i].hero||C[i].hero===(run.hero||'blood'));
const SEAL={blood:'الدم',bone:'العظم',shadow:'الظل'};

/* ---------- التمائم ---------- */
const R={
 skull:{name:'جمجمة غراب',desc:'اسحب بطاقتين إضافيتين في أول دور.'},
 heart:{name:'قلب حديد',desc:'صحتك القصوى +12.'},
 candle:{name:'شمعة سوداء',desc:'طاقة إضافية في أول دور.'},
 fang:{name:'ناب الذئب',desc:'تبدأ كل قتال بقوة 1.'},
 ribs:{name:'درع الأضلاع',desc:'تبدأ كل قتال بدرع 8.'},
 vial:{name:'قارورة المستنقع',desc:'يبدأ كل عدو بسمّ 3.'},
 redwax:{name:'شمع أحمر',desc:'صدى الدم أقوى بـ 2.'},
 whitewax:{name:'شمع أبيض',desc:'صدى العظم أقوى بـ 2.'},
 darkwax:{name:'شمع بنفسجي',desc:'صدى الظل أقوى بـ 1.'},
 coin:{name:'عملة الميت',desc:'الذهب من القتال يزيد بمقدار النصف.'},
 bread:{name:'خبز يابس',desc:'تستعيد 5 صحة بعد كل قتال.'},
 mirror:{name:'مرآة مشروخة',desc:'تبدأ كل قتال بشوك 2.'},
 glass:{name:'ساعة رملية',desc:'طاقة إضافية كل ثالث دور.'},
 crown:{name:'تاج مكسور',desc:'طاقة إضافية في كل دور.',boss:true},
 book:{name:'كتاب مقفل',desc:'اسحب بطاقة إضافية في كل دور.',boss:true},
 h_gun:{name:'جراب الحرس',desc:'معك 3 طلقات. إذا بدأ دورك وذخيرتك 0 تمتلئ إلى 3.',hero:true},
 h_bone:{name:'عهد الحارس',desc:'تبدأ كل قتال بدرع 3.',hero:true},
 h_mage:{name:'عصا الساحر',desc:'كل مخلوق تستدعيه يبقى دورًا إضافيًا، ولا حدّ لعدد مخلوقاتك.',hero:true},
 h_seer:{name:'عين العرّافة',desc:'أول صدى في كل دور يعطيك درع 3.',hero:true},
 h_shadow:{name:'قارورة الناسج',desc:'يبدأ كل عدو بسمّ 2.',hero:true},
 tooth:{name:'سنّ ذهبي',desc:'12 ذهبًا إضافيًا بعد كل قتال.'},
 quill:{name:'ريشة غراب',desc:'تسحب بطاقتين إضافيتين كل ثالث دور.'},
 urn:{name:'جرّة رماد',desc:'كل صدى يعطيك درع 2.'},
 leech:{name:'علقة',desc:'تستعيد 3 صحة كلما سقط عدو.'},
 ring:{name:'خاتم السمّ',desc:'كل سمّ تضعه يزيد 1.'},
 bell:{name:'جرس المقبرة',desc:'يبدأ كل عدو بهشاشة 1.'},
 chalice:{name:'كأس النذر',desc:'صحتك القصوى +8، وتستعيد 2 صحة بعد كل قتال.'},
 whet:{name:'حجر المسنّ',desc:'يبدأ كل عدو بضعف 1.'},
 buckler:{name:'ترس صدئ',desc:'درع 3 في بداية كل دور.'},
 idol:{name:'صنم الحرب',desc:'قوة 2 في قتال النخب والزعماء.'},
 dice:{name:'نرد عظمي',desc:'8 ذهب كلما سقط عدو.'},
 scale:{name:'ميزان الموتى',desc:'تبدأ كل قتال بدرع 5 وشوك 1.'},
 sigil:{name:'ختم مكسور',desc:'تبدأ كل قتال بقوة 1 ودرع 6.',boss:true},
 ink:{name:'محبرة الختم',desc:'أول بطاقة في كل دور لها صدى دائمًا.',boss:true},
};

/* ---------- الأعداء ---------- */
// move: {a:dmg,t:times,b:block,s:str,w:weak,v:vuln,j:wounds,h:heal}
const E={
 butcher:{name:'قصّاب المقبرة',hp:[78,84],elite:true,mv:[{a:12},{a:6,t:2},{s:2,b:8}],seq:true},
 shaman:{name:'كاهن الوحل',hp:[120,128],elite:true,mv:[{w:2,b:10},{a:14},{a:7,t:3},{s:3,h:10}],seq:true},
 golem:{name:'حارس الحديد',hp:[172,182],elite:true,mv:[{b:20},{a:18,v:1},{a:26},{s:3,b:10}],seq:true},
 wisp:{name:'شبح الشمع',hp:[60,68],mv:[{a:8,t:2},{a:12,w:1},{v:2,b:10}]},
 husk:{name:'درع أجوف',hp:[88,96],mv:[{a:18},{b:16,s:2},{a:9,t:2}],seq:true},
 sentinel:{name:'رقيب الحجر',hp:[110,120],mv:[{b:18,s:1},{a:19},{a:8,t:2}],seq:true},
 warden:{name:'سجّان الختم',hp:[200,210],elite:true,mv:[{a:16,v:2},{b:18,s:3},{a:10,t:3},{a:32}],seq:true},
 seal:{name:'الختم الأسود',hp:[380,380],boss:true,lock:true,mv:[{a:18,j:1},{a:9,t:3},{s:3,b:24},{a:15,w:2,v:2},{h:25,b:12},{a:36}],seq:true},
 ghoul:{name:'غول القبور',hp:[30,36],mv:[{a:7},{a:4,t:2},{a:5,h:5}]},
 bat:{name:'خفاش الدم',hp:[20,25],mv:[{a:3,t:2},{a:5,w:1},{a:4,v:1}]},
 toad:{name:'ضفدع المستنقع',hp:[58,66],mv:[{a:12},{b:9,j:1},{a:6,t:2}]},
 bogman:{name:'رجل الوحل',hp:[70,78],mv:[{b:12},{a:15},{a:8,w:1}],seq:true},
 jester:{name:'مهرّج البلاط',hp:[60,68],mv:[{a:5,t:3},{v:2,j:1},{a:13},{a:7,w:1}]},
 reaper:{name:'حاصد المقابر',hp:[120,120],boss:true,mv:[{a:8,v:1},{a:6,t:2},{s:2,b:10},{a:20}],seq:true},
 hydra:{name:'أفعى المستنقع',hp:[200,200],boss:true,mv:[{a:6,t:3},{b:14,h:10},{a:12,w:1},{s:3},{a:8,t:3}],seq:true},
 queen:{name:'الملكة الجوفاء',hp:[290,290],boss:true,mv:[{a:15,v:2},{b:22,s:2},{a:9,t:3},{j:2,w:2},{a:28},{h:20,b:10}],seq:true},
 crow:{name:'غراب الجيف',hp:[24,29],mv:[{a:3,t:2},{a:7},{a:4,w:1}]},
 skel:{name:'حارس القبر',hp:[34,40],mv:[{a:8},{b:7,s:1},{a:5,b:5}]},
 wolf:{name:'ذئب أجرب',hp:[28,33],mv:[{a:7},{a:3,t:3},{s:2}]},
 monk:{name:'ناسك مجنون',hp:[36,42],mv:[{s:2},{a:6},{a:8}],seq:true,loop:1},
 digger:{name:'حفّار القبور',hp:[74,80],elite:true,mv:[{a:14},{a:7,v:2},{b:10,s:2}],seq:true},
 king:{name:'ملك الجيف',hp:[125,125],boss:true,mv:[{a:9,j:1},{a:5,t:3},{b:12,s:2},{a:18}],seq:true},
 spider:{name:'عنكبوت الأكفان',hp:[40,46],mv:[{a:9,w:1},{a:5,t:2},{b:8,j:1}]},
 witch:{name:'ساحرة المستنقع',hp:[52,58],mv:[{a:11},{v:2,w:1},{h:8,b:8},{a:7,j:1}]},
 tree:{name:'شجرة المشنقة',hp:[64,72],mv:[{b:10,s:2},{a:14},{a:6,t:2}],seq:true},
 stag:{name:'الأيل الأسود',hp:[118,126],elite:true,mv:[{a:11,v:1},{s:3,b:10},{a:7,t:3},{a:20}],seq:true},
 mother:{name:'سيدة المستنقع',hp:[210,210],boss:true,mv:[{a:13,w:2},{j:2,b:14},{a:7,t:3},{s:3,h:12},{a:24}],seq:true},
 knight:{name:'فارس بلا رأس',hp:[76,84],mv:[{a:16},{b:14,s:2},{a:8,t:2},{a:11,v:1}]},
 ghost:{name:'طيف نائح',hp:[56,62],mv:[{a:6,t:3},{w:2,v:2},{a:14}]},
 garg:{name:'غرغول',hp:[70,78],mv:[{b:16,s:2},{a:17},{a:10,b:8}],seq:true},
 hangman:{name:'الجلّاد',hp:[170,180],elite:true,mv:[{a:15,v:2},{b:15,s:3},{a:9,t:3},{a:28}],seq:true},
 bearer:{name:'حامل الختم',hp:[300,300],boss:true,lock:true,mv:[{a:16,j:1},{a:8,t:3},{s:3,b:20},{a:14,w:2},{a:30}],seq:true},
};
/* v3.4: تخفيف الضربات المفاجئة التي ظهرت في إحصائيات اللاعب */
E.ghost.mv=[{a:5,t:3},{w:1,v:1},{a:12}];E.stag.mv=[{a:11,v:1},{s:3,b:10},{a:6,t:3},{a:19}];E.king.hp=[118,118];E.king.mv=[{a:9,j:1},{a:5,t:3},{b:12,s:2},{a:16}];
E.wisp.mv=[{a:7,t:2},{a:12,w:1},{v:1,b:10}];
E.king.hp=[112,112];E.mother.mech='regen';E.hydra.mech='enrage';E.reaper.mech='enrage';E.bearer.mech='echo';E.queen.mech='thorns';
const MECH={skill:'كلما لعبت بطاقة مهارة يأخذ درع 2.',regen:'إن مرّت جولة لم تخسر فيها صحة تستعيد 6.',enrage:'حين تنزل صحته إلى النصف تزداد قوته 2.',echo:'كل صدى تخرجه يعطيه درع 2.',thorns:'كل بطاقة هجوم تلعبها تردّ عليك ضرر 1.'};
const ACTS=[
 {name:'المقابر',easy:[['crow'],['skel'],['wolf'],['ghoul'],['bat','bat']],hard:[['crow','crow'],['wolf','crow'],['monk'],['skel','crow'],['ghoul','bat'],['ghoul','crow']],elite:['digger'],elite2:['butcher'],boss:['king'],boss2:['reaper']},
 {name:'المستنقع',easy:[['spider'],['witch'],['toad']],hard:[['spider','spider'],['tree'],['witch','crow'],['wolf','spider'],['monk','skel'],['bogman'],['toad','bat']],elite:['stag'],elite2:['shaman'],boss:['mother'],boss2:['hydra']},
 {name:'القلعة',easy:[['knight'],['ghost'],['jester']],hard:[['ghost','ghost'],['garg','spider'],['knight','monk'],['garg','ghost'],['jester','ghost'],['jester','bogman']],elite:['hangman'],elite2:['golem'],boss:['bearer'],boss2:['queen']},
 {name:'قلب الختم',easy:[['wisp'],['husk']],hard:[['husk','wisp'],['sentinel'],['wisp','wisp'],['husk','husk'],['sentinel','wisp']],elite:['warden'],boss:['seal']},
];
const FLOORS=8;

/* ---------- عشوائية محفوظة ---------- */
function rnd(r){r.seed=(r.seed+0x6D2B79F5)|0;let t=r.seed;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;}
const ri=(r,a,b)=>a+Math.floor(rnd(r)*(b-a+1));
const pick=(r,a)=>a[Math.floor(rnd(r)*a.length)];
function shuf(r,a){for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd(r)*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

/* ---------- الجولة ---------- */
let uid=1;
const mk=(id,up)=>({id,up:!!up,u:uid++});
const HERO={blood:{name:'السيّاف',hp:72,deck:['strike','strike','strike','strike','guard','guard','guard','guard','whisper','crack'],desc:'أكثر الأبطال صحة، بمجموعة متوازنة بين الهجوم والدفاع.'},
 bone:{name:'عبايد',hp:62,relic:'h_bone',deck:['strike','strike','strike','strike','guard','guard','guard','guard','crack','bash']},
 shadow:{name:'ناسج السم',hp:48,relic:'h_shadow',deck:['strike','strike','strike','guard','guard','guard','whisper','whisper','dart','sstep']},
 seer:{name:'العرّافة',hp:44,relic:'h_seer',deck:['strike','strike','strike','guard','guard','guard','whisper','whisper','omen','ward']},
 mage:{name:'الساحر',hp:54,relic:'h_mage',deck:['strike','strike','guard','guard','guard','whisper','spark','spark','fam','aegis']},
 gun:{name:'جَمْرة',hp:60,relic:'h_gun',deck:['strike','strike','guard','guard','gshot','gbutt','gbarr','gfoot','gtwin','glast']}};
const CHAL={frail:{name:'جسد هش',desc:'تبدأ بصحة أقل بالربع.'},poor:{name:'جيب فارغ',desc:'تبدأ بلا ذهب، وذهب المعارك أقل 40%.'},cursed:{name:'مجموعة ملعونة',desc:'تبدأ ومعك جرحان في مجموعتك.'}};
/* v3.16: خريطة المهارات: لكل بطل ثلاثة فروع، في كل فرع أربع مهارات بالترتيب */
const SKC={name:'الزاد',sk:[{n:'صرّة ذهب',d:'تبدأ الجولة بـ 20 ذهبًا إضافيًا',r:[['gold',20]]},{n:'حمل أخف',d:'تبدأ الجولة بطعنة أقل في مجموعتك',r:[['rm','strike']]},{n:'عين الخبير',d:'بطاقة رابعة للاختيار في كل مكافأة',r:[['c4']]},{n:'تميمة موروثة',d:'تبدأ الجولة بتميمة عشوائية',r:[['relic']]}]};
const HPS=n=>({n:'جسد قوي',d:`صحتك القصوى +${n}`,r:[['hp',n]]}),UPS=(id,n)=>({n,d:`بطاقة «${C[id].name}» واحدة تبدأ مطوّرة`,r:[['up',id]]}),BLK=(n,nm)=>({n:nm,d:`درع ${n} في بداية كل قتال`,c:[['block',n]]}),HEAL={n:'لا يسقط',d:'تستعيد 2 صحة بعد كل قتال',r:[['heal',2]]},EN1={n:'الاندفاع الأول',d:'طاقة +1 في أول دور من كل قتال',c:[['e1',1]]},DR1={n:'يد سريعة',d:'تسحب بطاقة إضافية في أول دور من كل قتال',c:[['d1',1]]};
const SKT={
 blood:{a:{name:'الهجوم',sk:[UPS('strike','حدّ مسنون'),{n:'دم حار',d:'قوة 1 في بداية كل قتال',c:[['str',1]]},{n:'قراءة الخصم',d:'كل الأعداء يبدؤون القتال بهشاشة 1',c:[['vuln',1]]},EN1]},b:{name:'الصمود',sk:[HPS(3),UPS('guard','ساعد ثابت'),BLK(3,'وقفة الحارس'),HEAL]},c:SKC},
 bone:{a:{name:'الردّ',sk:[UPS('guard','ترس مصقول'),{n:'أشواك الجنبية',d:'شوك 2 في بداية كل قتال',c:[['thorns',2]]},BLK(3,'صف متراص'),{n:'عهد لا ينكسر',d:'شوك 2 إضافية وقوة 1 في بداية كل قتال',c:[['thorns',2],['str',1]]}]},b:{name:'الجَلَد',sk:[HPS(3),UPS('bash','ساعد الحارس'),HEAL,EN1]},c:SKC},
 shadow:{a:{name:'السمّ',sk:[{n:'قوارير جاهزة',d:'كل عدو يبدأ القتال بسمّ 2 إضافي',c:[['psn',2]]},UPS('whisper','همسة أعمق'),{n:'جرعة أثقل',d:'كل عدو يبدأ القتال بسمّ 2 إضافي آخر',c:[['psn',2]]},{n:'أنفاس مسمومة',d:'كل الأعداء يبدؤون القتال بوهن 1',c:[['weak',1]]}]},b:{name:'الخفاء',sk:[HPS(3),UPS('guard','ساعد ثابت'),BLK(3,'عباءة الظل'),DR1]},c:SKC},
 seer:{a:{name:'الصدى',sk:[{n:'صوت مضاعف',d:'صدى الدم والظل أقوى بـ 1',c:[['pw','blood',1],['pw','shadow',1]]},UPS('omen','فأل واضح'),DR1,EN1]},b:{name:'الحجاب',sk:[HPS(3),UPS('ward','حجاب محكم'),BLK(3,'دائرة الحماية'),HEAL]},c:SKC},
 mage:{a:{name:'الاستدعاء',sk:[{n:'تابع وفيّ',d:'تابع صغير يقف معك دورين في بداية كل قتال',c:[['sum','fam',2]]},UPS('fam','نداء أقوى'),{n:'حارس العظام',d:'هيكل حارس يقف معك دورين في بداية كل قتال',c:[['sum','skel',2]]},EN1]},b:{name:'الحصن',sk:[HPS(3),UPS('aegis','درع محكم'),BLK(3,'دائرة الحماية'),HEAL]},c:SKC},
 gun:{a:{name:'البارود',sk:[UPS('gshot','فوهة مصقولة'),{n:'يد ثابتة',d:'قوة 1 في بداية كل قتال',c:[['str',1]]},{n:'دخان جاهز',d:'أول مرة تفرغ ذخيرتك كل دور تأخذ درع 3',c:[['pw','fort',3]]},{n:'عين الحارسة',d:'كل الأعداء يبدؤون القتال بهشاشة 1',c:[['vuln',1]]}]},b:{name:'المتراس',sk:[HPS(3),UPS('gbarr','متراس أمتن'),BLK(3,'وقفة الحرس'),EN1]},c:SKC}};
const skDef=(h,id)=>{const T=SKT[h]||SKT.blood,B=T[id[0]];return B?B.sk[+id[1]-1]:null;};
/* ترتيب صحيح: لا تؤخذ مهارة قبل التي تسبقها في فرعها */
const skCost=id=>id[1]==='4'?2:1,skSpent=list=>(list||[]).reduce((n,id)=>n+skCost(id),0);
function skValid(h,list,pts){const out=[];let sp=0;for(const id of list||[]){if(!skDef(h,id)||out.includes(id))continue;const t=+id[1];if(t>1&&!out.includes(id[0]+(t-1)))continue;if(sp+skCost(id)>pts)continue;sp+=skCost(id);out.push(id);}return out;}
function newRun(seed,level,hero,acts,pl,ch,sk){
  const H=HERO[hero]||HERO.blood;
  const run={v:1,last:(acts||3)-1,hero:HERO[hero]?hero:'blood',seed:seed|0,level:level||0,hp:H.hp,max:H.hp,gold:60,deck:[],relics:[],act:0,floor:-1,lane:-1,map:null,kills:0,removes:0,events:[]};
  H.deck.forEach(i=>run.deck.push(mk(i)));if(H.relic)run.relics.push(H.relic);
  run.ch=(ch||[]).filter(k=>CHAL[k]);
  pl=pl|0;run.pl=pl;if(Array.isArray(sk)){run.sk=skValid(run.hero,sk,Math.max(0,pl-1));pl=0;run.sk.forEach(id=>(skDef(run.hero,id).r||[]).forEach(([o,a])=>{if(o==='hp'){run.max+=a;run.hp+=a;}else if(o==='gold')run.gold+=a;else if(o==='up'){const x=run.deck.find(d=>d.id===a&&!d.up);if(x)x.up=true;}else if(o==='rm'){const i=run.deck.findIndex(d=>d.id===a&&!d.up);const j=i>=0?i:run.deck.findIndex(d=>d.id===a);if(j>=0)run.deck.splice(j,1);}else if(o==='relic')run.skRel=1;else if(o==='c4')run.c4=1;else if(o==='heal')run.skHeal=a;}));}
  if(pl>=2){run.max+=4;run.hp+=4;}if(pl>=6){run.max+=4;run.hp+=4;}if(pl>=3)run.gold+=25;if(pl>=9)run.gold+=25;
  if(pl>=4){const x=run.deck.find(d=>d.id==='strike');if(x)x.up=true;}if(pl>=7){const x=run.deck.find(d=>d.id==='guard');if(x)x.up=true;}
  if(pl>=8||run.skRel){const r=relicChoices(run,1)[0];if(r)gainRelic(run,r);}
  run.map=genMap(run); if(run.ch.includes('frail')){run.max=Math.ceil(run.max*.75);run.hp=run.max;}if(run.ch.includes('poor'))run.gold=0;if(run.ch.includes('cursed')){run.deck.push(mk('wound'));run.deck.push(mk('wound'));}
  return run;
}
function fixUid(run){run.deck.forEach(c=>{if(c.u>=uid)uid=c.u+1;});}
function genMap(run){
  const L=4,g=[];for(let f=0;f<FLOORS-1;f++)g.push({});
  const starts=shuf(run,[0,1,2,3]);
  for(let p=0;p<4;p++){
    let x=p<3?starts[p]:pick(run,starts.slice(0,3));
    for(let f=0;f<FLOORS-1;f++){
      const n=g[f][x]=g[f][x]||{f,x,next:[]};
      if(f===FLOORS-2){n.next=[0];break;}
      let nx=Math.max(0,Math.min(L-1,x+ri(run,-1,1)));
      // منع تقاطع الطرق
      if(nx!==x){const o=g[f][nx];if(o&&o.next.includes(x))nx=x;}
      if(!n.next.includes(nx))n.next.push(nx);
      x=nx;
    }
  }
  const map=g.map((row,f)=>Object.values(row).map(n=>{n.type=nodeType(run,f);return n;}));
  // ضمان متجر ونخبة في كل فصل
  const mid=map.slice(2,6).flat();
  if(!mid.some(n=>n.type==='shop'))pick(run,mid).type='shop';
  const late=map.slice(3,6).flat().filter(n=>n.type!=='shop');
  if(!late.some(n=>n.type==='elite')&&late.length)pick(run,late).type='elite';
  map.push([{f:FLOORS-1,x:0,type:'boss',next:[]}]);
  return map;
}
function nodeType(run,f){
  if(f===0)return'fight'; if(f===FLOORS-2)return'rest';
  const r=rnd(run);
  if(f===1)return r<.65?'fight':'event';
  if(r<.42)return'fight'; if(r<.64)return'event'; if(r<.76)return'shop';
  if(f>=3){if(r<.92)return'elite';return'chest';}
  return r<.88?'fight':'chest';
}
function options(run){
  if(run.floor<0)return run.map[0];
  if(run.floor>=FLOORS-1)return[];
  const cur=run.map[run.floor].find(n=>n.x===run.lane);
  return run.map[run.floor+1].filter(n=>cur.next.includes(n.x));
}
const has=(run,id)=>run.relics.includes(id);
function enemiesFor(run,type){
  const a=ACTS[run.act]; if(type==='boss')return a.boss2&&rnd(run)<.5?a.boss2:a.boss; if(type==='elite')return a.elite2&&rnd(run)<.5?a.elite2:a.elite;
  return pick(run,run.floor<=1?a.easy:a.hard);
}

/* ---------- القتال ---------- */
let IMPM=2;
function startCombat(run,type){
  const k=1+run.level*.08;
  run.imp=null;if(type==='fight')run.fN=(run.fN||0)+1;const c={type,impOk:type==='fight'&&(IMPM===1||(IMPM===2&&run.fN%2===0)),turn:0,ammo:0,energy:0,maxE:3+(has(run,'crown')?1:0),block:0,str:0,weak:0,vuln:0,thorns:0,pw:{},last:null,played:0,locked:null,
    draw:[],hand:[],disc:[],exh:[],en:[],ev:[],over:null};
  c.draw=shuf(run,run.deck.map(x=>({id:x.id,up:x.up,u:x.u})));
  enemiesFor(run,type).forEach((id,i)=>{const d=E[id],hp=Math.round(ri(run,d.hp[0],d.hp[1])*k);
    c.en.push({id,i,hp,max:hp,block:0,str:0,weak:has(run,'whet')?1:0,vuln:has(run,'bell')?1:0,poison:(has(run,'vial')?3:0)+(has(run,'h_shadow')?2:0),mi:-1,hist:[],mv:null});});
  if(run.fl){if(run.fl.heard)c.str+=1;if(run.fl.ally&&type==='boss')c.sum=[{id:'ally',t:4}];}
  if((run.pl|0)>=5&&!run.sk){const h=run.hero||'blood';if(h==='blood')c.str+=1;else if(h==='bone')c.thorns+=2;else if(h==='shadow')c.en.forEach(e=>{e.poison+=2;});else if(h==='seer'){c.pw.blood=(c.pw.blood||0)+1;c.pw.shadow=(c.pw.shadow||0)+1;}else if(h==='mage'){c.sum=(c.sum||[]).concat([{id:'fam',t:2}]);}}
  c.pr=has(run,'ring');if(has(run,'fang'))c.str+=1;if(has(run,'sigil'))c.str+=1;if(has(run,'idol')&&type!=='fight')c.str+=2;if(has(run,'scale'))c.thorns+=1; if(has(run,'mirror'))c.thorns+=2;
  c.en.forEach(e=>nextMove(run,c,e));
  startTurn(run,c);
  if(has(run,'ribs'))c.block+=8;if(has(run,'sigil'))c.block+=6;if(has(run,'scale'))c.block+=5;if(has(run,'h_bone'))c.block+=3;if((run.pl|0)>=5&&!run.sk&&run.hero==='gun')c.block+=4;
  (run.sk||[]).forEach(id=>((skDef(run.hero,id)||{}).c||[]).forEach(([o,a,b])=>{if(o==='str')c.str+=a;else if(o==='thorns')c.thorns+=a;else if(o==='block')c.block+=a;else if(o==='psn')c.en.forEach(e=>{e.poison+=a;});else if(o==='vuln')c.en.forEach(e=>{e.vuln+=a;});else if(o==='weak')c.en.forEach(e=>{e.weak+=a;});else if(o==='pw')c.pw[a]=(c.pw[a]||0)+b;else if(o==='sum')c.sum=(c.sum||[]).concat([{id:a,t:b}]);else if(o==='e1')c.energy+=a;else if(o==='d1')drawCards(run,c,a);}));
  return c;
}
function nextMove(run,c,e){
  const d=E[e.id];
  if(d.seq){e.mi=e.mi+1; if(e.mi>=d.mv.length)e.mi=d.loop||0;}
  else{let n,g=0;do{n=Math.floor(rnd(run)*d.mv.length);}while(++g<20&&e.hist[0]===n&&(e.hist[1]===n||!d.mv[n].a));e.hist=[n,e.hist[0]];e.mi=n;}
  e.mv=d.mv[e.mi];
}
const alive=c=>c.en.filter(e=>e.hp>0);
const ev=(c,o)=>c.ev.push(o);
function startTurn(run,c){
  c.turn++; c.fortT=0;c.glowT=0;if(c.pw.eye&&c.ammo===1){alive(c).forEach(e=>{e.vuln+=c.pw.eye;ev(c,{t:'st',i:e.i,s:'vuln',n:c.pw.eye});});c.eyeB=c.pw.eyeb||0;}
  if(has(run,'h_gun')&&c.ammo===0){c.ammo=3;ev(c,{t:'ammo',n:3});} c.energy=c.maxE; c.last=null; c.played=0; c.eT=0; c.atkT=0; c.skT=0; c.tmT=0;
  if(!c.pw.ivory)c.block=0; if(c.eyeB){c.block+=c.eyeB;ev(c,{t:'block',n:c.eyeB});c.eyeB=0;}
  if(c.bE){c.energy+=c.bE;c.bE=0;}
  if(has(run,'buckler'))c.block+=3;
  if(c.turn===1&&has(run,'candle'))c.energy++;
  if(c.turn%3===0&&has(run,'glass'))c.energy++;
  c.locked=alive(c).some(e=>E[e.id].lock)?pick(run,[B,N,S]):null;
  if(c.pw.lthr){c.block+=c.pw.lthr;ev(c,{t:'block',n:c.pw.lthr});}
  if(c.pw.lking){c.str+=c.pw.lking;ev(c,{t:'pst',s:'str',n:c.pw.lking});}
  if(c.pw.lecl)c.energy+=c.pw.lecl;
  if(c.pw.night)alive(c).forEach(e=>addPoison(c,e,c.pw.night));
  drawCards(run,c,5+(c.pw.lecl||0)+(has(run,'book')?1:0)+(c.turn===1&&has(run,'skull')?2:0)+(c.turn%3===0&&has(run,'quill')?2:0));
}
function drawCards(run,c,n){
  for(let i=0;i<n;i++){
    if(c.hand.length>=9)return;
    if(!c.draw.length){if(!c.disc.length)return;c.draw=shuf(run,c.disc);c.disc=[];ev(c,{t:'shuffle'});}
    c.hand.push(c.draw.pop()); ev(c,{t:'draw'});
  }
}
function atkVal(c,base){let n=base+c.str+(c.glowB||0);if(c.weak>0)n*=.75;return Math.max(0,Math.floor(n));}
function onEnemy(e,n){return e.vuln>0?Math.floor(n*1.5):n;}
function hitEnemy(run,c,e,n,kind){
  if(e.hp<=0)return; let v=kind==='poison'?n:onEnemy(e,n);
  let bl=0; if(kind!=='poison'){bl=Math.min(e.block,v);e.block-=bl;v-=bl;}
  {const S=run.st;if(S){S.dealt+=Math.min(e.hp,v);if(kind!=='poison'&&c.cur&&v>S.big){S.big=v;S.bc=c.cur;}}}
  e.hp=Math.max(0,e.hp-v); ev(c,{t:'hit',i:e.i,n:v,bl,kind});if(v>0)e.hitT=1;
  if(e.hp>0&&E[e.id].mech==='enrage'&&!e.enr&&e.hp<=e.max/2){e.enr=1;e.str+=2;ev(c,{t:'st',i:e.i,s:'str',n:2});}
  if(e.hp===0){ev(c,{t:'die',i:e.i});run.kills++;if(has(run,'leech'))heal(run,3,c);if(has(run,'dice'))run.gold+=8;if(c.pw.carn&&alive(c).length){c.energy+=c.pw.carn;drawCards(run,c,c.pw.carn);}if(c.pw.rotb&&e.poison>0){const P=e.poison;alive(c).forEach(x=>addPoison(c,x,P));}}
  if(!alive(c).length)c.over='win';
}
function addPoison(c,e,n){if(e.hp<=0||n<=0)return;if(c.pr)n+=1;e.poison+=n;ev(c,{t:'poison',i:e.i,n});}
function hurtPlayer(run,c,n,raw){
  let bl=0;if(!raw){bl=Math.min(c.block,n);c.block-=bl;n-=bl;}
  if(run.st&&n>0){run.st.took+=Math.min(run.hp,n);if(n>run.st.hit)run.st.hit=n;}
  run.hp=Math.max(0,run.hp-n);ev(c,{t:'phit',n,bl});
  if(run.hp===0)c.over='lose';
}
function heal(run,n,c){const h=Math.min(n,run.max-run.hp);run.hp+=h;if(c&&h)ev(c,{t:'heal',n:h});return h;}
function apply(run,c,list,target,d){
  const tg=()=>d.target==='all'?alive(c):(target&&target.hp>0?[target]:[]);
  for(const [op,a,b] of list){
    if(c.over)return;
    switch(op){
      case'dmg':for(let k=0;k<(b||1);k++)tg().forEach(e=>hitEnemy(run,c,e,atkVal(c,a)));break;
      case'exe':tg().forEach(e=>hitEnemy(run,c,e,atkVal(c,a)*(e.hp*2<=e.max?2:1)));break;
      case'dmgs':tg().forEach(e=>hitEnemy(run,c,e,atkVal(c,a+c.str*(b-1))));break;
      case'bhand':{const n=a*c.hand.length;c.block+=n;ev(c,{t:'block',n});break;}
      case'dblk':{const n=c.block;c.block+=n;if(n)ev(c,{t:'block',n});break;}
      case'siph':tg().forEach(e=>heal(run,Math.min(a,e.poison),c));break;
      case'thdmg':tg().forEach(e=>hitEnemy(run,c,e,atkVal(c,c.thorns*a)));break;
      case'slam':tg().forEach(e=>hitEnemy(run,c,e,atkVal(c,c.block)));break;
      case'burst':tg().forEach(e=>hitEnemy(run,c,e,atkVal(c,e.poison*a)));break;
      case'cata':tg().forEach(e=>addPoison(c,e,e.poison*(a-1)));break;
      case'block':c.block+=a;ev(c,{t:'block',n:a});if(c.pw.spk){const A=alive(c);if(A.length)hitEnemy(run,c,pick(run,A),c.pw.spk,'thorns');}break;
      case'poison':tg().forEach(e=>addPoison(c,e,a));if(c.pw.tox&&!c.tmT){c.tmT=1;drawCards(run,c,c.pw.tox);}break;
      case'weak':tg().forEach(e=>{e.weak+=a;ev(c,{t:'st',i:e.i,s:'weak',n:a});});break;
      case'vuln':tg().forEach(e=>{e.vuln+=a;ev(c,{t:'st',i:e.i,s:'vuln',n:a});});break;
      case'str':c.str+=a;ev(c,{t:'pst',s:'str',n:a});break;
      case'thorns':c.thorns+=a;ev(c,{t:'pst',s:'thorns',n:a});break;
      case'draw':drawCards(run,c,a);break;
      case'energy':c.energy+=a;ev(c,{t:'energy',n:a});break;
      case'heal':heal(run,a,c);break;
      case'sblk':{const n=a+b*(c.sum?c.sum.length:0);c.block+=n;ev(c,{t:'block',n});break;}
      case'sdmg':{const n=a+b*(c.sum?c.sum.length:0);tg().forEach(e=>hitEnemy(run,c,e,atkVal(c,n)));break;}
      case'cmd':sumAct(run,c,true);break;
      case'sum':{c.sum=c.sum||[];const T=b+(has(run,'h_mage')?1:0);const o=c.sum.find(s=>s.id===a);if(o)o.t=Math.max(o.t,T);else{if(!has(run,'h_mage')&&c.sum.length>=3)c.sum.shift();c.sum.push({id:a,t:T});}ev(c,{t:'sum',id:a});break;}
      case'hurt':hurtPlayer(run,c,a,true);if(c.pw.rage&&!c.over){c.str+=c.pw.rage;ev(c,{t:'pst',s:'str',n:c.pw.rage});}break;
      case'cdmg':{const n=a+b*(c.atkT||0);tg().forEach(e=>hitEnemy(run,c,e,atkVal(c,n)));break;}
      case'cblk':{const n=a+b*(c.skT||0);c.block+=n;ev(c,{t:'block',n});break;}
      case'xdmg':tg().forEach(e=>hitEnemy(run,c,e,atkVal(c,a+b*((e.poison>0)+(e.weak>0)+(e.vuln>0)))));break;
      case'amb':if(c.played===0){c.energy+=1;drawCards(run,c,a);}break;
      case'ammo':c.ammo=Math.min(3,c.ammo+a);ev(c,{t:'ammo',n:a});break;
      case'fill':c.ammo=3;ev(c,{t:'ammo',n:3});break;
      case'dmg0':tg().forEach(e=>hitEnemy(run,c,e,atkVal(c,c.ammo===0?b:a)));break;
      case'dmgo':tg().forEach(e=>hitEnemy(run,c,e,atkVal(c,c.ranOut?b:a)));break;
      case'blk0':if(c.ammo===0){c.block+=a;ev(c,{t:'block',n:a});}break;
      case'blkhi':{const n=c.ammo>=2?b:a;c.block+=n;ev(c,{t:'block',n});break;}
      case'weako':if(c.ranOut)tg().forEach(e=>{e.weak+=a;ev(c,{t:'st',i:e.i,s:'weak',n:a});});break;
      case'cleanse':c.weak=Math.max(0,c.weak-a);break;
      case'sand':{const keep=list[0][3]||0,sp=Math.max(0,c.ammo-keep),pv=c.ammo;c.ammo-=sp;const n=a+b*sp;c.block+=n;ev(c,{t:'block',n});if(pv>0&&c.ammo===0)ammoOut(run,c);break;}
      case'pw':c.pw[a]=(c.pw[a]||0)+b;ev(c,{t:'pst',s:a,n:b});break;
    }
  }
}
function ammoOut(run,c){if(c.pw.fort&&!c.fortT){c.fortT=1;c.block+=c.pw.fort;ev(c,{t:'block',n:c.pw.fort});}}
function echoVal(run,c,seal){
  if(seal===B)return 3+(c.pw.blood||0)+(has(run,'redwax')?2:0);
  if(seal===N)return 3+(has(run,'whitewax')?2:0)+(has(run,'h_bone')?0:0);
  return 2+(c.pw.shadow||0)+(has(run,'darkwax')?1:0)+(has(run,'h_shadow')?0:0);
}
function willEcho(run,c,d){
  if(!d.seal||c.locked===d.seal)return false;
  if(c.last===null)return has(run,'ink')&&c.played===0;
  return c.last===d.seal||!!c.pw.black;
}
function canPlay(c,ci){const d=def(ci);return!c.over&&d.cost>=0&&d.cost<=c.energy&&(d.ammo||0)<=(c.ammo||0)&&!(d.need0&&c.ammo>0);}
function play(run,c,u,ti){
  const ix=c.hand.findIndex(x=>x.u===u);if(ix<0)return false;
  const ci=c.hand[ix],d=def(ci);if(!canPlay(c,ci))return false;
  let target=d.target==='one'?c.en[ti]:null;
  if(d.target==='one'&&(!target||target.hp<=0))target=alive(c)[0];
  if(d.type==='skill')alive(c).forEach(e=>{if(E[e.id].mech==='skill'){e.block+=2;ev(c,{t:'eblock',i:e.i,n:2});}});
  const echo=willEcho(run,c,d);
  c.energy-=d.cost;c.hand.splice(ix,1);{const S=run.st=run.st||{pl:{},big:0,bc:'',dealt:0,took:0,hit:0};S.pl[ci.id]=(S.pl[ci.id]||0)+1;c.cur=ci.id;}if(!d.hero&&d.seal&&(d.rar==='common'||d.rar==='uncommon'))run.lastGen=ci.id;
  c.ranOut=false;if(d.ammo){c.ammo-=d.ammo;if(c.ammo===0){c.ranOut=true;ammoOut(run,c);if(d.type==='atk'&&c.pw.glow&&!c.glowT){c.glowT=1;c.glowB=c.pw.glow;if(c.pw.glowb){c.block+=c.pw.glowb;ev(c,{t:'block',n:c.pw.glowb});}}}}
  apply(run,c,d.fx,target,d);c.glowB=0;
  if(echo&&!c.over){if(c.impOk&&!run.imp&&c.last===d.seal)run.imp=d.seal;
    ev(c,{t:'echo',seal:d.seal});if(c.pw.vamp&&d.seal===B)heal(run,c.pw.vamp,c);if(c.pw.earm){c.block+=c.pw.earm;ev(c,{t:'block',n:c.pw.earm});}alive(c).forEach(e=>{if(E[e.id].mech==='echo'){e.block+=2;ev(c,{t:'eblock',i:e.i,n:2});}});if(has(run,'h_seer')&&!c.eT){c.eT=1;c.block+=3;ev(c,{t:'block',n:3});}if(has(run,'urn')){c.block+=2;ev(c,{t:'block',n:2});}
    const n=echoVal(run,c,d.seal);
    if(d.seal===B){const e=target&&target.hp>0?target:pick(run,alive(c));if(e)hitEnemy(run,c,e,n,'echo');}
    else if(d.seal===N){c.block+=n;ev(c,{t:'block',n});}
    else{const e=target&&target.hp>0?target:pick(run,alive(c));if(e)addPoison(c,e,n);}
    if(d.echo&&!c.over)apply(run,c,d.echo,target,d);
  }
  if(d.type==='atk'&&!c.over)alive(c).forEach(e=>{if(E[e.id].mech==='thorns')hurtPlayer(run,c,1);});
  c.last=d.seal;c.played++;if(d.type==='atk')c.atkT=(c.atkT||0)+1;if(d.type==='skill')c.skT=(c.skT||0)+1;
  if(d.type==='power'){}else if(d.exhaust)c.exh.push(ci);else c.disc.push(ci);
  c.cur=null;return true;
}
function sumAct(run,c,keep){if(!c.sum||!c.sum.length)return;const sp=c.pw.spirit||0;
  for(const s of c.sum){if(c.over)break;const A=alive(c);if(!A.length)break;ev(c,{t:'sumact',id:s.id});
    switch(s.id){
      case'hound':hitEnemy(run,c,pick(run,A),6+sp,'sum');break;
      case'bknight':hitEnemy(run,c,pick(run,A),9+sp,'sum');break;
      case'bats':hitEnemy(run,c,pick(run,A),3+sp,'sum');heal(run,1,c);break;
      case'warlord':c.str+=1;ev(c,{t:'pst',s:'str',n:1});break;
      case'totem':A.forEach(e=>hitEnemy(run,c,e,2+sp,'sum'));{const L=alive(c);if(L.length){const e=pick(run,L);e.vuln+=1;ev(c,{t:'st',i:e.i,s:'vuln',n:1});}}break;
      case'archer':hitEnemy(run,c,A.slice().sort((x,y)=>x.hp-y.hp)[0],5+sp,'sum');break;
      case'turtle':c.block+=3;c.thorns+=1;ev(c,{t:'block',n:3});break;
      case'priest':heal(run,2,c);c.block+=4;ev(c,{t:'block',n:4});break;
      case'spider':A.forEach(e=>addPoison(c,e,2));break;
      case'owl':c.bE=(c.bE||0)+1;break;
      case'djinn':A.forEach(e=>{hitEnemy(run,c,e,6+sp,'sum');if(e.hp>0){e.weak+=1;ev(c,{t:'st',i:e.i,s:'weak',n:1});}});break;
      case'ally':hitEnemy(run,c,pick(run,A),7+sp,'sum');break;
      case'fam':hitEnemy(run,c,pick(run,A),4+sp,'sum');break;
      case'storm':A.forEach(e=>hitEnemy(run,c,e,4+sp,'sum'));c.block+=2;ev(c,{t:'block',n:2});break;
      case'phoenix':heal(run,3,c);hitEnemy(run,c,pick(run,A),3+sp,'sum');break;
      case'imp':A.forEach(e=>hitEnemy(run,c,e,5+sp,'sum'));break;
      case'skel':c.block+=5;ev(c,{t:'block',n:5});break;
      case'bgolem':c.block+=4;ev(c,{t:'block',n:4});hitEnemy(run,c,pick(run,A),6+sp,'sum');break;
      case'sraven':addPoison(c,pick(run,A),3);break;
      case'wraith':A.forEach(e=>{e.weak+=1;e.vuln+=2;ev(c,{t:'st',i:e.i,s:'weak',n:1});ev(c,{t:'st',i:e.i,s:'vuln',n:2});});break;}
    if(!keep)s.t--;}
  c.sum=c.sum.filter(s=>s.t>0);}
function endTurn(run,c){
  if(c.over)return;
  if(c.pw.ctr&&c.block>=10)alive(c).forEach(e=>hitEnemy(run,c,e,c.pw.ctr,'thorns'));if(c.over)return;
  sumAct(run,c);if(c.over)return;
  if(c.pw.watch&&c.ammo>=(c.pw.watch1?1:2)){c.block+=c.pw.watch;ev(c,{t:'block',n:c.pw.watch});}
  if(c.pw.ossuary){c.block+=c.pw.ossuary;ev(c,{t:'block',n:c.pw.ossuary});}
  c.disc.push(...c.hand);c.hand=[];
  if(c.weak>0)c.weak--;
  c.preVuln=c.vuln>0;
}
function foeHit(run,c,e){const m=e.mv;let n=m.a+e.str;if(e.weak>0)n*=.75;n*=1+run.level*.06;if(c.vuln>0)n*=1.5;return Math.max(0,Math.floor(n));}
function enemyAct(run,c,i){
  const e=c.en[i];if(!e||e.hp<=0||c.over)return;
  e.block=0;
  if(e.poison>0){hitEnemy(run,c,e,e.poison,'poison');e.poison--;if(e.hp<=0)return;}
  const m=e.mv;ev(c,{t:'act',i});
  if(m.a){for(let k=0;k<(m.t||1);k++){hurtPlayer(run,c,foeHit(run,c,e));if(c.over)return;
    if(c.thorns){hitEnemy(run,c,e,c.thorns,'thorns');if(e.hp<=0)return;}}}
  if(m.b){e.block+=m.b;ev(c,{t:'eblock',i,n:m.b});}
  if(m.s){e.str+=m.s;ev(c,{t:'st',i,s:'str',n:m.s});}
  if(m.h){const h=Math.min(m.h,e.max-e.hp);e.hp+=h;ev(c,{t:'eheal',i,n:h});}
  if(m.w){c.weak+=m.w;ev(c,{t:'pst',s:'weak',n:m.w,bad:1});}
  if(m.v){c.vuln+=m.v;ev(c,{t:'pst',s:'vuln',n:m.v,bad:1});}
  if(m.j){for(let k=0;k<m.j;k++)c.disc.push(mk('wound'));ev(c,{t:'wound',n:m.j});}
}
function endRound(run,c){
  if(c.over)return;
  alive(c).forEach(e=>{if(E[e.id].mech==='regen'&&!e.hitT){const h=Math.min(6,e.max-e.hp);if(h>0){e.hp+=h;ev(c,{t:'eheal',i:e.i,n:h});}}e.hitT=0;});
  alive(c).forEach(e=>{if(e.weak>0)e.weak--;if(e.vuln>0)e.vuln--;nextMove(run,c,e);});
  if(c.preVuln&&c.vuln>0)c.vuln--;
  startTurn(run,c);
}

/* ---------- الجوائز ---------- */
function rollCard(run,ex,boost){
  let r=rnd(run)-(boost||0),rar=r<.06?'rare':r<.38?'uncommon':'common';
  const p=pool(run).filter(i=>C[i].rar===rar&&!ex.includes(i));
  /* v3.5: المكافآت تميل لبطلك ولما في مجموعتك */
  const h=run.hero||'blood',main={blood:B,bone:N,shadow:S}[h],cnt={};run.deck.forEach(d=>{const s=C[d.id].seal;if(s)cnt[s]=(cnt[s]||0)+1;});const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
  const w=p.map(i=>{const c=C[i];let x=1;if(c.hero===h)x*=1.4;if(main&&main!==B&&c.seal===main)x*=1.1;if(h==='mage'&&c.fx.some(f=>f[0]==='sum'))x*=1.4;if(top&&c.seal===top)x*=1.1;return x;});
  let t=rnd(run)*w.reduce((a,b)=>a+b,0);for(let i=0;i<p.length;i++){t-=w[i];if(t<=0)return p[i];}return p[p.length-1];
}
function cardChoices(run,n,boost){const o=[];while(o.length<n)o.push(rollCard(run,o,boost));return o.map(id=>({id,up:rnd(run)<run.act*.15}));}
function relicChoices(run,n,boss){const p=shuf(run,Object.keys(R).filter(k=>!R[k].hero&&!!R[k].boss===!!boss&&!has(run,k)));return p.slice(0,n);}
function gainRelic(run,id){if(!id||has(run,id))return;run.relics.push(id);if(id==='heart'){run.max+=12;run.hp+=12;}if(id==='chalice'){run.max+=8;run.hp+=8;}}
function legendChoices(run,n){
  const h=run.hero||'blood',main={blood:B,bone:N,shadow:S}[h],cnt={};run.deck.forEach(d=>{const s=C[d.id].seal;if(s)cnt[s]=(cnt[s]||0)+1;});const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
  let p=Object.keys(C).filter(i=>C[i].rar==='legend'&&(!C[i].hero||C[i].hero===h)&&!run.deck.some(d=>d.id===i));const o=[];
  while(o.length<n&&p.length){const w=p.map(i=>(C[i].seal===main?1.6:1)*(C[i].seal===top?1.3:1));let t=rnd(run)*w.reduce((a,b)=>a+b,0),k=0;for(;k<p.length-1;k++){t-=w[k];if(t<=0)break;}o.push(p[k]);p.splice(k,1);}
  return o.map(id=>({id,up:false}));
}
function rewards(run,type){
  let g=type==='boss'?90:type==='elite'?ri(run,35,45):ri(run,15,24);
  if(has(run,'coin'))g=Math.floor(g*1.5);if(has(run,'tooth'))g+=12;if((run.ch||[]).includes('poor'))g=Math.floor(g*.6);
  run.gold+=g; let healed=(has(run,'bread')?heal(run,5):0)+(has(run,'chalice')?heal(run,2):0)+(run.skHeal?heal(run,run.skHeal):0);
  const w={gold:g,healed,cards:cardChoices(run,3+(((run.pl|0)>=10&&!run.sk)||run.c4?1:0),type==='boss'?1:type==='elite'?.12:0),relics:[]};
  /* v3.15: بصمة الغنيمة: أول صدى طبيعي في القتال العادي يضمن بطاقة من ختمه */
  if(type!=='boss'&&type!=='elite'&&run.imp&&IMPM){{
    if(w.cards.some(x=>C[x.id].seal===run.imp))w.imp={seal:run.imp,i:-1};
    else{const h=run.hero||'blood',keep=x=>C[x.id].hero===h||(h==='mage'&&C[x.id].fx.some(f=>f[0]==='sum'));for(const k of shuf(run,w.cards.map((_,i)=>i))){if(keep(w.cards[k]))continue;const rar=C[w.cards[k].id].rar,cand=pool(run).filter(i=>C[i].rar===rar&&C[i].seal===run.imp&&!w.cards.some(x=>x.id===i));if(cand.length){w.cards[k]={id:pick(run,cand),up:w.cards[k].up};w.imp={seal:run.imp,i:k};break;}}}}}
  if(type==='boss')w.cards=legendChoices(run,3);
  if(type==='elite')w.relics=relicChoices(run,1);
  if(type==='boss')w.relics=relicChoices(run,3,true);
  return w;
}
function nextAct(run){run.act++;run.floor=-1;run.lane=-1;heal(run,Math.ceil((run.max-run.hp)*.7));run.map=genMap(run);}
function shopStock(run){
  const cs=cardChoices(run,5,.1).map(c=>({c,price:{common:45,uncommon:70,rare:130}[C[c.id].rar]+ri(run,-6,8)+(c.up?20:0)}));
  const rs=relicChoices(run,2).map(id=>({id,price:ri(run,130,160)}));
  return{cards:cs,relics:rs,remove:60+run.removes*25};
}
const EVENTS={
 altar:{name:'مذبح منسي',text:'حجر أسود بارد، وفوقه وعاء ينتظر قطرات.',ch:[{l:'انزف في الوعاء',d:'تخسر 9 صحة وتأخذ تميمة',fx:'altar'},{l:'ابتعد',d:'لا يحدث شيء'}]},
 well:{name:'بئر بلا قاع',text:'يصعد من البئر صوت يشبه صوتك.',ch:[{l:'ارمِ 40 ذهبًا',d:'تستعيد 28 صحة',fx:'wellpay',need:40},{l:'اشرب من مائه',d:'صحتك القصوى +6 وتخسر 6 صحة',fx:'welldrink'},{l:'ابتعد',d:'لا يحدث شيء'}]},
 grave:{name:'قبر مفتوح',text:'التراب ما زال رطبًا، وشيء يلمع في الأسفل.',ch:[{l:'انبش',d:'تأخذ 80 ذهبًا وتدخل لعنة مجموعتك',fx:'grave'},{l:'أعد التراب',d:'تستعيد 10 صحة',fx:'bury'}]},
 smith:{name:'حدّاد بلا ظل',text:'يطرق على سندان لا يصدر صوتًا، ثم يمد يده نحو بطاقاتك.',ch:[{l:'أعطه بطاقة',d:'تختار بطاقة وتطوّرها',fx:'upgrade'},{l:'أعطه دمك',d:'تخسر 8 صحة وتتطوّر بطاقتان عشوائيتان',fx:'up2'}]},
 hermit:{name:'ناسك الطريق',text:'يقول: ما تحمله أثقل مما تحتاجه.',ch:[{l:'اترك بطاقة عنده',d:'تختار بطاقة وتحذفها',fx:'remove'},{l:'خذ ما يحمله',d:'تخسر 10 صحة وتختار بطاقة نادرة',fx:'rare'}]},
 merchant:{name:'تاجر تائه',text:'يفرش بضاعته على حجر ويقول إنه لا يتذكر من أين جاء.',ch:[{l:'اشترِ تميمته',d:'تدفع 90 ذهبًا وتأخذ تميمة',fx:'buyrelic',need:90},{l:'بعه من دمك',d:'تخسر 7 صحة وتأخذ 50 ذهبًا',fx:'sellblood'},{l:'ابتعد',d:'لا يحدث شيء'}]},
 seals:{name:'نصب الأختام',text:'ثلاثة أختام محفورة في صخرة واحدة، وكل ختم دافئ تحت يدك.',ch:[{l:'المس ختم الدم',d:'صحتك القصوى +5',fx:'maxhp5'},{l:'المس ختم العظم',d:'تختار بطاقة وتطوّرها',fx:'upgrade'},{l:'المس ختم الظل',d:'تختار بطاقة وتنسخها',fx:'copy'}]},
 crows:{name:'سرب الغربان',text:'تحطّ الغربان حولك وتحدّق في حقيبتك.',ch:[{l:'أطعمها',d:'تدفع 20 ذهبًا وتختار بطاقة وتحذفها',fx:'payremove',need:20},{l:'اطردها',d:'تأخذ 25 ذهبًا',fx:'gold25'}]},
 statue:{name:'تمثال باكٍ',text:'دموعه حمراء، وعند قدميه عملات تركها من مرّ قبلك.',ch:[{l:'امسح دموعه',d:'صحتك القصوى +5',fx:'maxhp5'},{l:'خذ العملات',d:'تأخذ 35 ذهبًا',fx:'gold35'}]},
 scribe:{name:'ناسخ أعمى',text:'يكتب بلا توقف على رقّ لا ينتهي، ويمدّ يده نحوك.',ch:[{l:'أعطه بطاقة ينسخها',d:'تختار بطاقة وتنسخها',fx:'copy'},{l:'دعه يصحّح بطاقة',d:'تختار بطاقة وتطوّرها',fx:'upgrade'}]},
 pyre:{name:'محرقة',text:'نار هادئة تحرق ما يُرمى فيها ولا تترك رمادًا.',ch:[{l:'ارمِ بطاقة',d:'تختار بطاقة وتحذفها',fx:'remove'},{l:'تدفّأ قربها',d:'تستعيد 10 صحة',fx:'bury'}]},
 knight:{name:'فارس يحتضر',text:'مسنود إلى جدار، وسيفه ما زال في يده.',ch:[{l:'خذ ما يحمله',d:'تخسر 10 صحة وتختار بطاقة نادرة',fx:'rare'},{l:'خذ كيس نقوده',d:'تأخذ 40 ذهبًا',fx:'gold40'},{l:'ابتعد',d:'لا يحدث شيء'}]},
 prisoner:{name:'سجين الختم',text:'فارس مقيّد بسلاسل مختومة بالشمع الأسود.',npc:'prisoner',say:['لا تقترب... أو اقترب. لم أعد أفرّق.','نزلتُ قبلك لأكسره. الختم لا يقتل من يفشل، بل يحتفظ به.'],ch:[{l:'اكسر سلاسله',d:'تخسر 6 صحة، ويقاتل معك في معارك الزعماء',fx:'s_free',r:'دَيني عندك. حين تقف أمام زعيم، لن تقف وحدك.'},{l:'خذ ما معه واتركه',d:'تأخذ 45 ذهبًا',fx:'s_rob',r:'خذه. الذهب لا ينفع من لا يخرج من هنا.'}]},
 voice:{name:'همس تحت الأرض',text:'صوت يخرج من شقّ في الحجر، ويعرف اسمك.',npc:'seal',say:['أسمع خطواتك منذ أول قبر. تعبت، أليس كذلك؟','دعني أحمل عنك بعض التعب. لا أطلب شيئًا... الآن.'],ch:[{l:'أصغِ إليه',d:'قوة 1 في بداية كل قتال، وتدخل لعنة مجموعتك',fx:'s_listen',r:'جيد. من يسمعني مرة، يسمعني دائمًا.'},{l:'سدّ أذنيك وامضِ',d:'صحتك القصوى +4',fx:'s_deaf',r:'ستعود. كلكم تعودون.'}]},
 rival:{name:'جريح على الطريق',text:'مسافر مثلك نزل إلى الختم، وسقط قبل أن يصل.',npc:'rival',say:['لا ترفع سلاحك. لم يبقَ فيّ ما يستحق.','كلانا نزل للسبب نفسه: شيء فقدناه، وصوت وعدنا به.'],ch:[{l:'ضمّد جراحه',d:'تخسر 7 صحة، ويعطيك بطاقة من بطاقاته',fx:'s_aid',r:'خذ هذه. كانت تنفعني، ولعلها تنفعك أكثر.'},{l:'خذ زاده وامضِ',d:'تأخذ 50 ذهبًا',fx:'s_loot',r:'هكذا إذن. الختم لا يحتاج أن يغيّرنا، نحن نتغيّر وحدنا.'}]},
 forge:{name:'فرن مهجور',text:'ما زال في قاعه جمر أحمر.',ch:[{l:'أشعله بيدك',d:'تخسر 6 صحة وتتطوّر 3 بطاقات عشوائية',fx:'up3'},{l:'نقّب في الرماد',d:'تأخذ 40 ذهبًا',fx:'gold40'}]},
 mirror:{name:'مرآة في الغابة',text:'انعكاسك يحمل البطاقات نفسها، لكنه يبتسم.',ch:[{l:'مدّ يدك',d:'تختار بطاقة وتنسخها',fx:'copy'},{l:'اكسرها',d:'تأخذ 35 ذهبًا',fx:'gold35'}]},
};
function pickEvent(run){const st=['prisoner','voice','rival'].filter(k=>!run.events.includes(k));if(st.length&&run.floor>=1&&rnd(run)<.4){const k=pick(run,st);run.events.push(k);return k;}const NS=k=>!EVENTS[k].npc;let p=Object.keys(EVENTS).filter(k=>NS(k)&&!run.events.includes(k));if(!p.length){run.events=run.events.filter(k=>!NS(k));p=Object.keys(EVENTS).filter(NS);}const k=pick(run,p);run.events.push(k);return k;}
const canUp=ci=>!!C[ci.id].up&&!ci.up;
const API={SKT,skDef,skValid,skCost,skSpent,setImp:m=>{IMPM=m;},CHAL,MECH,SUM,pool,HERO,C,R,E,ACTS,FLOORS,POOL,SEAL,EVENTS,def,mk,newRun,fixUid,options,has,startCombat,alive,play,canPlay,endTurn,enemyAct,endRound,foeHit,atkVal,onEnemy,echoVal,willEcho,heal,rewards,cardChoices,relicChoices,gainRelic,nextAct,shopStock,pickEvent,canUp,rnd,pick,shuf};
if(typeof module!=='undefined')module.exports=API;else root.G=API;
})(this);
