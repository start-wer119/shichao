'use strict';
if(!Object.hasOwn)Object.hasOwn=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const ASSETS={"eclipse":"art/eclipse.webp","night":"art/night.webp","qun":"art/qun.webp","relics":"art/relics.webp","tiles":"art/tiles.webp","wei":"art/wei.webp","wu":"art/wu.webp","bolt":"sound/bolt.mp3","boom":"sound/boom.mp3","boss":"sound/boss.mp3","click":"sound/click.mp3","coin":"sound/coin.mp3","siege":"sound/siege.mp3","slash":"sound/slash.mp3","zap":"sound/zap.mp3"};
/* 尸潮三国 · 群英守关。数值和文案共用一份编目，索引均按精灵图从左到右、从上到下。 */
(() => {
'use strict';
const camps = {
  wei:{name:'魏',full:'曹魏',color:'#81c4ff',ink:'#23559e',leader:'cao',ally:'dun',third:'guo',relic:'jian',icon:'shield',
       motto:'铁壁破甲',intro:'抵御攻城，专克重甲与尸王',title:'魏武铁壁',steps:['对重甲和首领伤害 +30%，攻城减伤 10%','对重甲和首领伤害 +65%，攻城减伤 18%','对重甲和首领伤害 +110%，攻城减伤 26%']},
  shu:{name:'蜀',full:'蜀汉',color:'#72e7ac',ink:'#12634e',leader:'liu',ally:'guan',third:'fei',relic:'seal',icon:'sword',
       motto:'仁义同心',intro:'增伤援护，善破登城尸堆',title:'汉室同心',steps:['全军伤害 +10%，对攀墙敌人再加 10%','全军伤害 +23%，对攀墙敌人再加 18%','全军伤害 +39%，对攀墙敌人再加 32%']},
  wu:{name:'吴',full:'东吴',color:'#ff9476',ink:'#993a2e',leader:'quan',ally:'zhou',third:'lu',relic:'bow',icon:'fire',
       motto:'火烧连营',intro:'攻击附火，让密集尸群持续燃烧',title:'赤壁余烬',steps:['全军攻击附加 16% 灼烧伤害','全军攻击附加 34% 灼烧伤害','全军攻击附加 54% 灼烧伤害']},
  qun:{name:'群',full:'群雄',color:'#dbabff',ink:'#754191',leader:'lubu',ally:'diao',third:'zhang',relic:'ji',icon:'flag',
       motto:'乱世争锋',intro:'疾攻斩杀，连破残血尸兵',title:'群雄逐鹿',steps:['攻速 +9%，斩杀 5% 血以下的杂兵','攻速 +19%，斩杀 10% 血以下的杂兵','攻速 +32%，斩杀 15% 血以下的杂兵']},
  craft:{name:'械',full:'机关',color:'#ffd575',ink:'#906228'}
};
const roles={
  warrior:{name:'猛将',steps:['全军伤害 +10%','全军伤害 +20%']},
  sage:{name:'军师',steps:['绝技每 4 次攻击触发','绝技每 3 次攻击触发']},
  shot:{name:'神射',steps:['全军暴击率 +12%','全军暴击率 +26%']},
  guard:{name:'辅卫',steps:['积毒减缓 20%，波后修复 8 点','积毒减缓 40%，波后修复 18 点']},
  gear:{name:'机关',steps:['全军攻速 +10%','全军攻速 +20%']}
};
const U={};
function unit(id,name,camp,role,atlas,cell,fx,color,power,delay,hits,burst,skill,desc,asc,extra,more={}){
 U[id]={id,name,camp,role,atlas,cell,fx,color,power,delay,hits,burst,skill,desc,asc,extra,...more}
}
// 魏 · 护城、霜寒与破甲
unit('cao','曹操','wei','sage','wei',0,'sword','#86beff',31,1.04,2,6,'倚天号令','剑气号令全军，绝技使全军攻速提高 18%，持续 3 秒。','魏武挥鞭','号令增至 30% 并为全军破甲 3 秒。');
unit('dun','夏侯惇','wei','warrior','wei',1,'slash','#86e4ff',30,1.08,3,7,'独目震军','斩击攀墙目标时伤害提高 35%，绝技震慑 0.8 秒。','拔矢啖睛','对攀墙目标增伤提高至 80%，绝技再命中 3 敌。',{range:148});
unit('liao','张辽','wei','warrior','wei',2,'spear','#70b8ff',22,.66,2,6,'威震逍遥','突袭前列，绝技附加 1.3 秒眩晕。','八百破阵','绝技眩晕延长至 2 秒，普攻对受控目标伤害翻倍。');
unit('dian','典韦','wei','warrior','wei',3,'axe','#ffad62',46,1.32,2,7,'双戟护主','对重甲与首领造成 1.7 倍伤害，绝技无视重甲。','古之恶来','所有攻击无视重甲，对重甲与首领改为 2.6 倍。');
unit('xu','许褚','wei','guard','wei',4,'quake','#ff9272',40,1.48,3,8,'虎痴撼地','重锤溅射，绝技为城墙提供 4 点屏障。','裸衣奋战','每次绝技加 8 点屏障，屏障存在时自身伤害提高 45%。',{range:125});
unit('guo','郭嘉','wei','sage','wei',5,'ice','#9edfff',21,1.1,3,7,'十胜奇谋','霜雪使敌人减速 2 秒，绝技使受击目标易伤 22%，持续 3 秒。','遗计定辽','绝技再冻结 1.6 秒，易伤提高到 40%。');
unit('sima','司马懿','wei','sage','wei',6,'void','#ce92ff',33,1.24,3,7,'狼顾之相','绝技汲取残血敌人的生命，目标每损失 1% 生命便多受 1% 伤害。','星坠五丈','绝技还会引爆 12% 已损生命，最多追加 3 倍本次伤害。');
unit('zhen','甄姬','wei','guard','wei',7,'tide','#77dcff',20,1.08,3,7,'洛水惊鸿','绝技涤去 5 点尸毒，使目标减速 2 秒。','凌波微步','净化提高到 10 点，每次绝技还修复 4 点城防。');
// 蜀 · 连携与攻坚
unit('liu','刘备','shu','guard','wei',8,'sword','#93edaf',32,1.02,2,6,'仁德双剑','绝技修复 3 点城防，溢出的修复转为屏障。','昭烈归心','每次绝技修复 6 点，另使全军伤害提高 20%，持续 3 秒。');
unit('guan','关羽','shu','warrior','tiles',0,'slash','#61ffbd',29,1.17,3,8,'青龙偃月','刀气横扫成群敌兵，绝技挥出巨型青龙斩。','武圣临阵','斩杀生命不高于 28% 的杂兵，对首领伤害额外提高 60%。',{range:135});
unit('fei','张飞','shu','warrior','wu',7,'quake','#ffbd58',36,1.32,3,8,'当阳断喝','绝技震晕敌军 1.2 秒，使受击目标易伤 20%，持续 3 秒。','万夫莫敌','绝技覆盖 12 敌，易伤提高至 38%，眩晕提高至 1.8 秒。',{range:175});
unit('zhao','赵云','shu','warrior','tiles',3,'spear','#91dcff',24,.73,2,7,'七进七出','银枪连续穿刺，绝技无视重甲。','龙胆无双','每次普攻多穿透 1 敌，绝技威力翻倍。');
unit('ma','马超','shu','warrior','wu',8,'spear','#ffe582',28,.81,2,7,'西凉铁骑','对行进中的敌人增伤 40%，首领和重甲同样生效。','锦马踏阵','骑袭增伤提高至 85%，普攻无视重甲。');
unit('huang','黄忠','shu','shot','tiles',5,'arrow','#ffcd58',58,.87,1,1,'百步穿杨','优先点杀首领与重甲，对其伤害翻倍，绝技造成 3 倍伤害。','定军神射','绝技必定暴击并额外穿透 2 敌。',{first:'elite',scale:3});
unit('zhuge','诸葛亮','shu','sage','tiles',1,'thunder','#a8cbff',28,1.29,3,7,'八卦天雷','雷电连锁，绝技麻痹目标 0.7 秒。','卧龙借雷','普攻多连锁 1 敌，绝技再落 1 次 70% 威力的天雷。');
unit('pang','庞统','shu','sage','qun',7,'chain','#ed984f',23,1.05,3,6,'铁索连环','绝技使目标易伤 25%，持续 4 秒。','凤雏涅槃','普攻也施加 20% 易伤，绝技令 9 敌易伤 40%。');
// 吴 · 火攻与远射
unit('quan','孙权','wu','shot','wu',0,'arrow','#ffbc62',29,.84,2,6,'江东制衡','箭雨齐射，绝技使全军暴击率提高 15%，持续 3 秒。','虎踞江东','号令暴击率提高至 28%，自身暴击伤害额外提高 55%。');
unit('ce','孙策','wu','warrior','wu',1,'spear','#ff9f4c',34,1.02,2,7,'霸王破阵','每次普攻获得 1 层战意，每层伤害 +10%，绝技后消耗。','横扫江东','每层战意伤害 +18%，绝技命中 10 敌，并保留 2 层。');
unit('zhou','周瑜','wu','sage','tiles',4,'fire','#ff8954',22,1.35,3,8,'赤壁烈火','引燃目标，2 秒内额外造成 90% 灼烧伤害。','火烧赤壁','灼烧提高至 155%，绝技扩散至 12 敌。',{range:159});
unit('lu','陆逊','wu','sage','wu',2,'fire','#ffd076',27,1.05,2,7,'火烧连营','附加 45% 灼烧伤害，对已燃烧的敌人增伤 45%。','夷陵焚天','对燃烧目标增伤升至 100%，绝技再命中 3 敌。');
unit('gan','甘宁','wu','warrior','wu',3,'chain','#69efdc',22,.7,2,5,'锦帆劫营','每次绝技掠取 2 文，优先截击毒师。','百骑劫寨','每次绝技掠取 4 文，同时眩晕 1 秒。',{first:'witch'});
unit('xiang','孙尚香','wu','shot','wu',4,'arrow','#ff7466',28,.61,1,6,'枭姬连弩','连射追击，暴击率额外提高 18%。','弓腰烈姬','普攻额外命中 1 敌，暴击伤害额外提高 65%。');
unit('da','大乔','wu','guard','wu',5,'tide','#ffdf88',19,1.03,3,7,'国色清波','每次绝技为全军提供 4 点屏障，并净化 3 点尸毒。','江潮护阵','屏障提高至 7 点，净化提高到 6 点。');
unit('xiao','小乔','wu','guard','wu',6,'petal','#ffacdd',17,.92,3,6,'天香花雨','绝技使全军攻速提高 16%，持续 2.5 秒。','绮罗春风','攻速提高至 26%，每次绝技缩短天火冷却 1.2 秒，每轮冷却最多缩短 6 秒。');
// 群 · 斩杀与奇术
unit('lubu','吕布','qun','warrior','qun',0,'halberd','#ff6281',41,1.32,3,7,'方天画戟','戟刃命中首个目标时，伤害额外提高 45%。','无双飞将','首个目标增伤提高至 95%，绝技命中 11 敌。',{range:160});
unit('diao','貂蝉','qun','sage','tiles',6,'petal','#f7a6ff',24,1.01,2,6,'闭月离间','绝技震慑 1 秒，净化 5 点尸毒。','倾国连环','绝技控制 1.8 秒，使目标易伤 30%，持续 4 秒。');
unit('dong','董卓','qun','guard','qun',1,'quake','#ff9055',37,1.48,3,8,'酒池肉林','绝技每命中 1 名敌人就获得 1 点屏障。','乱世暴君','绝技命中 12 敌，屏障高于 10 时自身伤害提高 50%。',{range:175});
unit('hua','华佗','qun','guard','qun',2,'leaf','#82eb8a',16,1.08,3,6,'青囊济世','每次绝技修复 5 点城防，净化 6 点尸毒。','悬壶济世','每次修复 9 点，净化 10 点，过量修复转为屏障。');
unit('zhang','张角','qun','sage','qun',3,'thunder','#ffe34f',31,1.38,3,9,'黄天雷狱','引雷轰击，绝技对重甲和首领增伤 70%。','苍天已死','绝技击中 13 敌，并震慑 1.1 秒。');
unit('yuan','袁绍','qun','shot','qun',4,'arrow','#ffd58b',23,1.03,3,9,'万弩齐鸣','统率箭阵，多目标攻击不衰减。','四世三公','普攻与绝技额外覆盖 2 敌，绝技无视重甲。');
unit('jia','贾诩','qun','sage','qun',5,'venom','#8be253',19,1.19,3,7,'蚀骨毒策','以毒攻毒，附加 100% 毒伤，优先狙击毒师并对其伤害翻倍。','毒士绝计','毒伤增至 180%，绝技削去 6 点尸毒。',{first:'witch'});
unit('meng','孟获','qun','warrior','qun',6,'axe','#ffbc6f',35,1.13,2,7,'南蛮战象','战象践踏，绝技对攀城杂兵造成双倍伤害并震晕 0.7 秒。','七擒七纵','普攻多打击 1 敌，绝技对攀城目标改为 3 倍伤害。',{range:180});
// 机关 · 精研使用铜钱
unit('nu','诸葛连弩','craft','gear','tiles',2,'bolt','#ffdb8b',17,.34,1,5,'万箭齐发','高速连射，绝技散射破甲箭。','千机齐射','攻击速度提高 24%，绝技追加 3 支箭。');
unit('huo','投石火炮','craft','gear','tiles',7,'cannon','#ff8749',36,1.8,5,10,'熔岩爆破','火油弹爆炸，波及邻近目标。','霹雳火雨','扩大爆炸范围，附加 60% 灼烧伤害。',{range:155});
unit('bing','寒冰机关','craft','gear','tiles',8,'ice','#7deff7',17,1.12,3,8,'冰封千里','寒气减速 2 秒，绝技冻结目标 1.6 秒。','极寒冰狱','冻结延长到 2.4 秒，全军对被冰冻的敌人增伤 25%。');
unit('niu','木牛流马','craft','gear','qun',8,'gear','#81ffd1',23,1.09,2,6,'木牛运粮','以齿轮撞击，每次绝技运回 3 文。','连营辎重','每次绝技运回 5 文，并修复 2 点城防。');
const links=[
 ['oath','桃园结义','liu guan fei','三人伤害 +20%，每波开战获得 28 点屏障'],
 ['tigers','五虎上将','guan fei zhao ma huang','五虎伤害 +30%，普攻额外命中 1 敌'],
 ['phoenix','卧龙凤雏','zhuge pang','两人绝技增伤 35%，再命中 2 敌'],
 ['twins','虎卫双雄','dian xu','两人对重甲和首领伤害 +50%，攻城减伤 12%'],
 ['frost','冰谋鬼策','guo sima','全军对冰冻、眩晕或减速敌人增伤 26%'],
 ['river','江东双璧','ce zhou','全军对燃烧的敌人增伤 22%'],
 ['beauty','江东二乔','da xiao','全军攻速 +12%，积毒减缓 25%'],
 ['scheme','连环计','lubu diao','两人暴击率 +20%，暴击伤害额外 +30%'],
 ['cure','以毒攻毒','jia hua','两人攻速 +25%，毒师积毒减半'],
 ['kings','三足鼎立','cao liu quan','全军绝技增伤 32%'],
 ['arrows','三弓逐日','huang xiang yuan','神射无视重甲，对首领伤害 +45%'],
 ['wood','奇门巧匠','zhuge nu niu','机关伤害提高 28%，每波额外获得 25 文'],
 ['vanguard','破阵先锋','dun liao gan','三人对首个目标的伤害 +45%，甘宁每次绝技多掠取 2 文'],
 ['cold','洛水凝霜','zhen bing','积毒减缓 15%，两人的减速与冻结时长提高 35%'],
 ['inferno','天火奇阵','lu huo','两人攻击追加 60% 灼烧伤害，绝技多命中 2 敌'],
 ['rebel','乱世豪强','dong zhang meng','三人绝技伤害 +55%，每波开战获得 18 点屏障']
].map(([id,name,ids,desc])=>({id,name,ids:ids.split(' '),desc}));
const relics={};
function item(id,name,owners,amount,unit,text){
 relics[id]={id,cell:Object.keys(relics).length,name,owners:owners.split(' '),amount,unit,text};
}
item('jian','倚天剑','cao liao',30,'%','自身伤害 +');
item('blade','青龙偃月刀','guan dun',50,'%','对攀城敌人伤害 +');
item('spear','丈八蛇矛','fei zhao ma',75,'%','对重甲、首领伤害 +');
item('ji','方天画戟','lubu dian',42,'%','自身对首个目标增伤 +');
item('bow','落日弓','quan huang xiang',21,'%','自身暴击率 +');
item('fan','白羽扇','zhuge zhou guo',68,'%','自身绝技伤害 +');
item('book','太平要术','zhang sima pang jia',75,'%','绝技引雷，追加首击伤害的 ');
item('bag','青囊','hua da zhen',4,' 点','绝技修复城防并净化尸毒各 ');
item('seal','传国玉玺','liu yuan dong',10,'%','全军伤害 +');
item('horse','赤兔马','lubu guan ce',24,'%','自身攻击速度 +');
item('tiger','调兵虎符','cao gan quan',9,'%','全军攻击速度 +');
item('shield','玄武盾','xu dong meng',17,'%','抵御攻城，减伤 ');
item('pot','朱雀鼎','zhou lu huo',39,'%','攻击追加灼烧伤害 ');
item('pan','八阵图','zhuge pang diao',15,'%','全军绝技伤害 +');
item('orb','寒魄珠','guo bing xiao',1.2,' 秒','攻击令目标减速 ');
item('core','天工轮','nu huo bing niu',15,'%','所有机关伤害 +');
const tactics=[
 ['blade','淬锋','全军伤害提高 11%','sword'],
 ['speed','战鼓','全军攻速提高 10%','flag'],
 ['gold','屯田','立刻获得 100 文铜钱','coin'],
 ['cure','青囊术','修复 50% 城防并清空尸毒','hammer'],
 ['fire','借东风','天火冷却缩短 6 秒','fire',4],
 ['toxin','辟疫香','积毒速度降低 32%','skull',3],
 ['steel','铁壁','城防上限和当前城防 +45','wall'],
 ['magic','奇门','全军绝技伤害提高 24%','book'],
 ['boss','擒王','对重甲、首领增伤 35%','shield'],
 ['soul','英魂','获得 1 将魂和 35 文铜钱','soul'],
 ['focus','蓄势','全军暴击伤害提高 30%','star'],
 ['power','背水','城防低于一半时伤害 +40%','fire',2],
 ['artisan','巧作','神器锻造费用降低 20%','forge',3]
].map(([id,name,desc,icon,limit])=>({id,name,desc,icon,limit}));
const trials={
  supply:{name:'劫粮',foe:'运粮尸尉',desc:'额外获得 105 文',hp:7,drain:3,icon:'coin',color:'#ffcb71'},
  spirit:{name:'招魂',foe:'引魂尸巫',desc:'额外获得 1 将魂',hp:10,drain:5,icon:'soul',color:'#75eff4'},
  vault:{name:'夺宝',foe:'守宝尸将',desc:'战后三选一神器',hp:14,drain:8,icon:'chest',color:'#e9a4ff'}
};
const mutations=[
 {id:'rush',name:'狂奔',desc:'尸群行进加快 28%，疫犬增加',color:'#ffae65'},
 {id:'mist',name:'瘴雾',desc:'毒师增多，尸毒累积加快 50%',color:'#83ef93'},
 {id:'plate',name:'铁衣',desc:'重甲尸兵增多，普通攻击更易被格挡',color:'#9bdaff'},
 {id:'fury',name:'破城',desc:'尸堆和首领攻城伤害提高 50%',color:'#ff8250'},
 {id:'ember',name:'烬甲',desc:'杂兵抵挡一次天火，保留最多 25% 生命',color:'#ffc978'},
 {id:'frost',name:'寒夜',desc:'普通敌人生命提高 22%，减速与眩晕时长减半',color:'#8cdcfa'},
 {id:'swarm',name:'围城',desc:'出兵数量增加，尸群更密集',color:'#f59dfb'},
 {id:'hunger',name:'嗜血',desc:'尸兵和精英攻城时每秒恢复 1.5% 最大生命',color:'#ff7885'}
];
// 推荐阵容只提供追踪和点名入口，不改变发牌概率或实际部署。
const schemes=[
 ['wei','frostwall','虎卫冰谋','cao dun guo sima dian xu huang nu','先取郭嘉和司马懿控场，再补虎卫双雄抗住尸王。'],
 ['wei','raiders','奇袭洛水','cao dun liao gan guo zhen bing nu','甘宁掠取额外军资，洛水凝霜拖慢尸堆。优先觉醒张辽。'],
 ['shu','vow','五虎同心','liu guan fei huang zhao ma zhuge nu','先买张飞结义，再集齐五虎。黄忠、关羽适合优先觉醒。'],
 ['shu','crafts','卧龙巧匠','liu guan fei zhuge pang niu huo nu','木牛运粮，卧龙凤雏连锁破敌。将铜钱投给机关精研和锻造。'],
 ['wu','embers','赤壁春风','quan zhou lu ce da xiao huo nu','周瑜点燃，陆逊追击。二乔维持攻速和屏障，火炮引燃尸群。'],
 ['wu','sunbows','江东三弓','quan zhou lu ce xiang huang yuan nu','神射无视重甲。孙权号令全军暴击，三弓集火压制尸王。'],
 ['qun','rebels','群雄逐鹿','lubu diao zhang dong meng jia hua nu','吕布和貂蝉先稳住阵脚，乱世豪强迎战尸堆，华佗解毒。'],
 ['qun','lightning','雷狱毒阵','lubu diao zhang jia hua zhuge huang nu','军师频发绝技。贾诩处理毒师，张角和黄忠应对重甲。'],
 ['mix','thrones','三分天下','cao liu quan zhou lu da xiao nu','集齐三位主公强化绝技，搭配二乔和东吴火攻。优先觉醒曹操。'],
 ['mix','three','三军共守','cao liu quan zhang fei guan guo nu','三位主公配合桃园结义，开战生成屏障，郭嘉与张角交替控场。']
].map(([camp,id,name,team,tip])=>({camp,id,name,ids:team.split(' '),tip}));
const engines={
 thunder:{name:'震天雷弩',icon:'storm',color:'#ffd171',period:11,first:7,levels:[45,65,85],bonus:[10,16,22],
   desc:'追击强敌，连锁至多 6 名敌人。尸王波首发等候尸王现身。'},
 ice:{name:'玄冰奇阵',icon:'snow',color:'#8fe7ff',period:13,first:9,levels:[1.5,2.2,3],bonus:[18,26,35],
   desc:'冻结全场，令敌人易伤 3 秒。首领和寒夜异变会缩短冻结时间。'},
 vigor:{name:'回春灵鼎',icon:'heal',color:'#a1f9b1',period:14,first:10,levels:[5,9,13],bonus:[10,16,22],
   desc:'修复城防并净化尸毒，超出城防上限的修复量转为屏障。'}
};
window.SiegeData={camps,roles,U,links,relics,tactics,trials,mutations,schemes,engines};
})();


/* 原创像素图章。按需绘制 28 × 28 PNG。 */
(function(){
'use strict';
const cache=new Map();
const K='1c1220',N='352336',H='67322a',S='b15d29',G='f8ad30',Y='ffe16b',W='fff5c1',
  B='2b354f',M='425678',C='6c8fb2',I='aad7e8',F='f2fcff',R='831e27',T='cf3031',O='ff6345',L='48b188',J='b6ffaf';
function paint(id){
  const pixels=Array(784).fill(null);
  const p=(c,x,y)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<28&&y>=0&&y<28)pixels[y*28+x]=c};
  function r(c,x,y,w,h){for(let i=0;i<h;i++)for(let j=0;j<w;j++)p(c,x+j,y+i)}
  function e(c,x,y,w,h=w){for(let i=-h;i<=h;i++){const a=Math.round(w*Math.sqrt(1-(i/(h+.15))**2));r(c,x-a,y+i,2*a+1,1)}}
  function l(c,...pts){
    for(let i=2;i<pts.length;i+=2){
      const x=pts[i-2],y=pts[i-1],dx=pts[i]-x,dy=pts[i+1]-y,n=Math.max(1,Math.abs(dx),Math.abs(dy));
      for(let j=0;j<=n;j++)p(c,x+dx*j/n,y+dy*j/n)
    }
  }
  function poly(c,...pts){
    for(let y=0;y<28;y++){
      const xs=[];
      for(let i=0,j=pts.length-2;i<pts.length;j=i,i+=2){
        const a=pts[i+1],b=pts[j+1];
        if((y>=a)!=(y>=b))xs.push(Math.round(pts[i]+(y-a)*(pts[j]-pts[i])/(b-a)));
      }
      xs.sort((a,b)=>a-b);
      for(let i=0;i+1<xs.length;i+=2)r(c,xs[i],y,xs[i+1]-xs[i]+1,1)
    }
    l(c,...pts,pts[0],pts[1])
  }
  function shine(x,y){l(Y,x-2,y,x+2,y);l(W,x,y-2,x,y+2);p(F,x,y)}
  switch(id){
    case 'engine':{
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        r('c27d35',11+Math.cos(a)*10,11+Math.sin(a)*10,6,6);
        r(Y,11+Math.cos(a)*10,11+Math.sin(a)*10,5,2)
      }
      e(H,14,14,11);e(G,14,13,10);e(Y,14,12,9);
      e(N,14,14,8);e('254879',14,14,6);e('2a89aa',14,14,5);
      poly('6cefff',14,8,19,14,14,20,9,14);poly(I,14,11,17,14,14,17,11,14);
      shine(13,12);break
    }
    case 'storm':
      e(H,14,15,10);e(Y,14,14,10);e(S,14,14,9);e(N,14,14,7);
      poly('ed7725',17,1,22,1,15,11,23,10,9,26,13,17,5,17);
      poly(Y,16,1,21,1,13,12,21,11,10,24,14,15,6,16);
      poly(W,16,3,18,3,10,14,17,13,14,15,8,15);
      shine(7,6);break;
    case 'snow':
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3;
        const ray=(u,v,w)=>[14+u*Math.cos(a)-v*Math.sin(a),14+u*Math.sin(a)+v*Math.cos(a)];
        for(let d=-1;d<=1;d++){
          const color=d===0?'c6fbff':'4c93d6';
          l(color,...ray(0,d),...ray(12,d));l(color,...ray(7,d),...ray(10,d+3));l(color,...ray(7,d),...ray(10,d-3))
        }
      }
      e('215da2',14,14,5);e('7ae8ff',14,14,3);shine(14,14);break;
    case 'heal':
      poly(H,5,10,24,10,22,21,19,25,17,22,11,22,8,25,6,21);
      r(G,4,10,21,4);r(W,5,10,19,1);r('398c5a',7,14,15,7);r('104548',8,15,13,5);
      r(L,9,16,11,3);r(Y,7,21,15,2);r(S,7,23,3,3);r(S,19,23,3,3);
      poly('54cf86',14,12,9,10,7,5,13,7,17,1,16,9,21,4,20,9);
      r(J,13,12,3,9);r(J,10,15,9,3);shine(14,16);shine(20,6);break;
    case 'soul':
      poly('163380',12,26,4,22,2,15,8,8,8,13,15,1,15,7,21,3,20,12,24,10,25,18,21,24);
      poly('2c77da',12,25,5,20,4,17,9,10,9,15,15,4,15,10,20,6,19,14,23,12,23,19,20,22);
      poly('30e3ff',13,24,7,20,9,14,11,16,16,8,17,16,21,14,20,20);
      poly('dcffff',13,23,9,20,13,16,15,13,15,17,19,15,17,21);p(F,14,17);p(I,23,4);p(F,5,9);break;
    case 'chest':
      r(H,2,9,24,15);r(B,3,5,22,10);r(S,5,4,18,1);r(Y,5,5,18,1);r(R,4,7,20,7);
      for(let x of [3,7,19,23]){r(S,x,6,2,17);r(G,x,6,1,16);p(Y,x,7);p(Y,x,20)}
      r(T,9,8,10,4);r(R,9,15,10,7);r(T,9,16,10,2);r(G,2,12,24,3);r(W,2,12,24,1);
      r(G,3,22,22,2);r(Y,3,22,22,1);
      poly(H,9,12,14,9,19,12,19,16,14,20,9,16);
      poly(Y,10,12,14,10,18,12,18,15,14,19,10,15);
      e('6e36ab',14,14,3);e('c669ff',14,13,2);p(F,13,12);shine(5,6);break;
    case 'forge':
      r(B,5,23,18,3);r(C,5,22,18,2);r(M,9,18,11,6);poly(C,1,14,27,14,21,19,10,20,4,18);
      r(I,1,14,26,1);r(F,12,14,11,1);poly('82401a',9,7,13,5,25,17,23,19);
      l(G,12,6,24,18);poly(B,1,8,10,1,17,6,7,14);
      poly(C,2,7,10,1,15,5,6,12);l(I,2,7,10,1,13,4);l(F,4,8,11,2);l(M,7,9,13,4);
      shine(22,6);p(O,24,10);p(Y,18,4);break;
    case 'open':case 'lock':
      {let z=id==='lock'?0:-5;
       for(let i=0;i<3;i++)l(i?S:G,7+i+z,13,7+i+z,6,10+i+z,3,16+z,3,19+i+z,6,19+i+z,z?8:13);
       l(Y,7+z,12,7+z,6,10+z,3,16+z,3,19+z,6);
       r(S,4,11,20,14);r(G,5,11,18,12);r(Y,5,11,18,2);
       r(K,13,18,3,4);e(H,14,16,3);e(K,14,16,2);l(W,6,12,9,12);p(Y,6,22)
      }break;
    case 'formation':
      for(let [x,y] of [[7,10],[20,10],[14,17]]){
        e(K,x,y,6);r(K,x-6,y+2,13,6);r(x===14?T:M,x-5,y+2,11,5);
        e(x===14?S:C,x,y-2,5);r(x===14?W:I,x-4,y-3,9,4);r(B,x-3,y-2,2,2);r(B,x+2,y-2,2,2);
        r(x===14?G:I,x-6,y-5,13,2);l(x===14?Y:I,x-5,y+6,x,y+2,x+5,y+6)
      }break;
    case 'awakening':
      for(let x of [1,-1]){
       const shape=(...a)=>a.map((n,i)=>i%2?n:14+x*n);
       for(let y of [0,5,10]){
        poly(y===0?S:G,...shape(0,16,4,10+y,12,1+y,10,9+y,5,15+y));
        l(Y,...shape(1,15,5,9+y,12,2+y));l(W,...shape(7,8+y,11,4+y))
       }
      }
      poly(H,6,14,14,5,22,14,14,26);poly(Y,7,14,14,6,21,14,14,24);
      poly(T,10,14,14,9,18,14,14,21);poly(O,10,14,14,9,14,19);shine(13,13);break;
    case 'war':
      poly(H,9,0,18,0,24,5,24,20,14,27,4,20,4,5);
      poly(G,9,1,18,1,23,5,23,19,14,25,5,19,5,5);
      poly(R,9,3,18,3,21,6,21,18,14,23,7,18,7,6);
      poly(T,9,3,16,3,13,21,7,18,7,6);
      r(Y,13,5,3,10);r(W,13,5,1,8);r(Y,13,17,3,3);r(W,6,5,2,1);break;
    case 'link':
      for(let k=0;k<2;k++){
        const a=(...v)=>v.map((m,i)=>i%2?m+7*(1-k):m+7*k);
        for(let j=0;j<4;j++){
          l([H,G,Y,S][j],...a(2+j,13,11+j,4,16,4,20,8,20,11,12,19,7,19,2+j,14));
        }
      }shine(21,5);break;
    case 'record':case 'crown':
      poly(H,1,5,8,11,14,2,20,11,26,5,22,22,6,22);
      poly(G,2,6,8,12,14,3,20,12,25,6,21,20,7,20);
      poly(Y,2,6,9,12,14,3,13,16,6,16);
      r(S,5,18,18,5);r(Y,5,18,18,2);r(G,6,21,16,1);e(T,14,13,3);p(W,13,12);p(Y,8,15);p(W,21,12);shine(3,5);break;
    case 'hero':
      poly(H,3,10,6,5,13,1,21,5,24,10,22,22,17,25,16,17,11,17,9,25,4,21);
      poly(M,4,10,7,6,14,3,20,5,23,10,21,20,18,23,18,14,10,14,8,23,5,20);
      l(Y,3,10,9,10,14,14,19,10,24,10);l(C,5,9,10,4,14,3);r(K,10,14,8,2);e(G,14,9,3);e(R,14,9,2);p(W,14,8);break;
    case 'refresh':
      for(let k of [-1,1]){
       const a=(...v)=>v.map(n=>14+k*n);
       for(let j=-1;j<=1;j++)l(j?G:Y,...a(-10+j,-1,-8+j,-6,-3+j,-10,5,-10+j,10,-5+j));
       poly(G,...a(10,-11,12,-1,3,-3));l(W,...a(10,-11,11,-2,4,-3))
      }break;
    case 'unlimited':
      for(let k of [-1,1]){
       const a=(...v)=>v.map(n=>14+k*n);
       for(let j=-1;j<=2;j++)l(j===0?J:L,...a(0,j,-7,-7+j,-11,-5+j,-12,j,-10,5+j,-6,6+j,0,j))
      }break;
    case 'coin':
      e(H,13,14,12);e(S,13,13,12);e(Y,13,12,11);e(G,14,13,10);
      l(W,3,11,4,8,8,4,12,2,17,2,20,4);l(Y,18,23,22,20,24,16);
      e(S,13,13,9);e('e68b21',13,14,8);
      poly('f7b02c',6,12,10,7,14,6,18,8,9,19,6,16);l(Y,7,13,9,9,13,7);
      r(Y,9,9,10,10);r(W,9,9,9,1);r(S,10,10,8,8);r(H,11,11,6,6);r(null,12,12,5,5);
      l(G,9,18,18,18,18,10);l(Y,15,22,20,19,22,15);shine(6,6);break;
    case 'wall':
      r(B,4,12,20,13);r(M,2,24,24,2);r(C,3,14,22,2);
      for(let j=0;j<3;j++)for(let k=0;k<3;k++){
        const x=4+k*7,y=15+j*3;
        r(k===2?M:C,x,y,6,2);r(k===2?C:I,x,y,3,1)
      }
      r(K,10,18,8,8);r(K,11,17,6,1);r(K,12,16,4,1);
      r(H,11,19,6,7);r(S,12,18,4,7);r(H,13,18,1,8);r(G,12,21,1,1);r(G,15,21,1,1);
      for(let x=2;x<=22;x+=5){r(B,x,11,4,4);r(C,x,11,4,3);r(I,x,11,4,1)}
      r(H,8,7,12,6);r(T,9,7,9,4);r(G,10,8,2,3);r(Y,15,8,2,3);
      r(G,13,1,1,6);poly(T,14,1,19,1,24,3,20,3,19,5,14,4);l(O,14,1,19,1,22,2);
      poly(B,4,6,8,7,13,4,15,4,20,7,24,6,22,9,6,9);
      l(I,4,6,8,7,13,4,15,4,20,7,24,6);l(C,7,8,20,8);r(G,12,7,3,2);break;
    case 'hammer':
      poly(H,1,23,17,7,21,11,6,26,3,26);
      poly(S,2,23,16,9,19,11,5,25);l(G,3,23,16,10);l('e48e3c',5,24,17,12);
      for(let i=0;i<3;i++)l(i===1?G:H,5+i*2,20-i*2,8+i*2,23-i*2);
      poly(B,6,7,12,1,15,2,18,6,22,9,26,14,19,21,14,16,14,14,9,11);
      poly(M,7,7,12,2,15,3,23,11,17,17,9,10);poly(C,8,6,12,2,15,3,22,10,19,13);
      poly(I,7,7,12,2,14,2,8,8);l(F,7,7,12,2,14,2);
      poly(I,16,16,23,9,26,13,19,20);poly(C,18,17,25,12,26,13,19,20);
      l(F,16,16,23,9,25,11);l(B,14,14,20,8);l(G,13,13,19,7);l(Y,16,10,19,7);
      l(I,11,7,13,5);p(F,13,4);break;
    case 'fire':
      poly('ad1b22',2,19,4,12,13,4,11,9,18,4,26,1,22,10,25,8,22,16,15,24,7,26,3,23);
      poly('ef3820',3,20,4,15,10,9,9,13,15,8,24,3,20,13,24,10,19,18,13,24,6,24);
      poly('ff711d',4,21,5,15,10,11,9,14,16,8,21,6,17,13,21,12,16,20,10,24,6,24);
      poly(G,5,20,8,14,14,11,19,8,15,15,18,14,14,21,10,23,6,22);
      e('ffdd45',10,18,6);e('fff89c',10,18,5);
      poly(W,5,19,7,14,15,12,12,16,14,16,12,21,8,22);
      poly(F,7,19,9,15,13,14,11,19,9,20);
      l(O,4,8,9,4);l(G,5,7,7,5);l(T,18,24,23,19);l(G,18,24,21,21);p(Y,23,17);p(O,17,2);break;
    case 'scroll':
      poly(H,5,4,20,4,20,15,23,20,21,24,4,24,7,19);
      poly('ce803e',6,4,19,4,19,19,21,22,6,22,8,18);
      poly('e9b46b',6,5,18,5,18,18,19,20,8,20,9,17);
      r('ffdb8c',9,6,8,12);r(W,9,7,1,10);
      for(let x=11;x<=16;x+=2){r(S,x,8,1,3);r(S,x,16,1,2)}
      for(const y of [3,20]){
        r(H,1,y+1,25,3);r(S,3,y,20,5);r(G,4,y,18,4);r(Y,5,y+1,16,2);r(W,6,y+1,13,1);
        r(H,4,y,2,5);r(H,20,y,2,5);r(G,1,y+1,2,2);r(G,24,y+1,2,2);
      }
      r(R,6,11,15,5);r(T,6,11,15,3);r(O,7,11,12,1);
      poly(R,15,14,21,13,26,18,22,18,21,20);poly(T,17,14,20,14,24,17,21,17);
      poly(T,14,14,17,14,17,22,14,20,12,22);l(O,15,15,14,19);
      e(R,16,14,4);e(T,16,13,3);e(G,16,13,2);p(Y,16,12);p(R,16,13);break;
    case 'sword':
      for(const flip of [true,false]){
        const t=(...a)=>a.map((v,i)=>flip&&!(i%2)?27-v:v);
        poly(K,...t(1,23,8,16,7,14,15,6,20,2,26,1,25,7,20,13,13,20,11,19,4,26));
        poly(M,...t(8,15,19,4,25,2,23,8,13,18));
        poly(I,...t(8,15,19,4,25,2,11,17));
        l(F,...t(9,14,19,4,25,2));l(C,...t(13,17,22,8,24,4));
        poly(S,...t(5,13,8,13,14,19,14,22,11,21,6,16));l(Y,...t(5,13,8,13,14,19,14,21));
        l(G,...t(6,14,12,20));l(H,...t(2,23,8,17));l(T,...t(3,24,9,18));l(O,...t(4,23,7,20));
        e(G,...t(3,24),1);e(Y,...t(10,17),1);p(F,...t(3,23));p(R,...t(10,17));
      }
      break;
    case 'skull':
      e('426052',13,12,11,10);e('719681',13,11,11,9);e('a7c4a1',12,10,10,8);e('dae7b0',12,9,8,7);
      l('fbffd5',4,10,6,6,10,3,15,3);r('82a38e',4,16,19,4);r('bfd39f',4,15,15,4);
      r('557b68',7,18,13,6);r('cbdca1',8,18,10,5);r('a6b790',9,23,9,2);
      for(let i=8;i<20;i+=3){r(K,i,21,1,3);r('effcc0',i+1,21,1,2)}
      poly(K,12,18,13,16,15,19,12,19);
      poly(K,4,10,11,12,11,16,6,16,4,14);poly(K,15,12,22,10,22,15,20,16,15,16);
      r('58d839',6,13,5,2);r('58d839',15,13,5,2);r('d8ff5a',8,13,2,2);r('d8ff5a',16,13,2,2);p(F,8,13);p(F,16,13);
      l('557b68',17,3,15,6,17,7,15,9);l('719681',18,5,20,5);break;
    case 'flag':
      r(H,4,3,3,24);r(S,4,3,2,24);r(G,4,4,1,21);e(G,5,3,2);p(W,5,2);
      poly(R,7,5,14,4,21,7,26,6,22,12,26,19,20,20,13,17,7,18);
      poly(T,7,5,14,4,21,7,25,6,20,10,23,17,19,17,13,15,7,16);
      poly('e9402c',7,5,14,4,16,7,15,15,10,14,7,15);l(O,7,6,13,5,19,7);
      l(G,7,5,14,4,21,7,25,6);l(S,7,17,13,16,20,19,24,18);
      poly(G,10,10,13,7,16,10,13,13);l(Y,10,10,13,7,16,10);p(T,13,10);r(Y,4,7,4,1);r(Y,4,15,4,1);break;
    case 'star':
      poly(S,14,1,18,9,26,10,26,13,20,18,21,26,14,22,6,26,7,18,1,13,1,10,10,9);
      poly(G,14,1,18,9,26,10,19,16,21,24,14,20,6,24,8,16,1,10,10,9);
      poly(Y,14,1,14,14,1,10,10,9);poly(Y,14,14,26,10,19,16);poly('ffc844',14,14,14,20,6,24);
      l(W,1,10,10,9,14,1);l(Y,14,2,18,9,25,10);l(W,7,23,13,15);l('ef8723',14,14,21,24);p(W,13,12);break;
    case 'shield':
      poly(M,2,5,11,3,14,1,17,3,25,5,24,16,20,22,14,26,7,22,3,16);
      poly(I,2,5,11,3,14,1,17,3,25,5,23,15,19,21,14,24,8,21,4,15);
      poly(F,2,5,11,3,14,1,14,22,5,15);poly(B,5,7,14,4,22,7,21,15,18,19,14,22,9,19,6,14);
      poly('245798',6,8,14,5,21,8,20,15,14,21,8,14);poly('488fe3',6,8,14,5,14,21,8,15);
      l('a5efff',7,9,13,6);l(C,21,17,17,21,14,23);
      poly(S,10,13,14,7,18,13,14,18);poly(Y,10,12,14,7,17,12,14,16);l(W,10,12,14,7);p(F,13,11);break;
    case 'up':
      for(const y of [13,2]){
        poly('164e44',3,y+8,14,y,24,y+8,24,y+13,14,y+6,3,y+13);
        poly('29a464',3,y+8,14,y,24,y+8,24,y+11,14,y+5,3,y+11);
        poly('63d767',3,y+8,14,y,24,y+8,14,y+3);
        l('beff89',3,y+8,14,y,24,y+8);l(J,10,y+4,14,y+1,18,y+4)
      }
      break;
    case 'book':
      poly(B,4,5,21,2,24,5,24,23,7,26,3,23);
      poly(S,4,19,21,16,23,18,23,22,7,25,4,23);poly(Y,4,20,21,17,22,18,22,21,7,24,4,22);
      l(W,7,22,21,19);l(S,12,22,22,20);
      poly(M,3,5,20,2,23,3,23,18,6,21,3,20);
      poly('426c99',5,5,21,2,22,17,6,20);l(I,4,5,21,2);l(C,6,6,21,3);l(B,6,5,6,20);
      for(let i=7;i<20;i+=4)r(Y,3,i,5,1);
      poly(G,14,5,19,4,19,14,14,15);poly(W,15,6,18,5,18,13,15,14);l(H,16,7,16,12);p(H,17,8);p(H,17,11);
      poly(T,10,22,14,21,14,26,12,25,10,26);l(O,10,22,10,25);break
  }
  const canvas=document.createElement('canvas');canvas.width=canvas.height=28;
  const ctx=canvas.getContext('2d'),img=ctx.createImageData(28,28),data=img.data;
  for(let i=0;i<784;i++){
    let color=pixels[i];
    if(!color){if(!pixels[i-1]&&!pixels[i+1]&&!pixels[i-28]&&!pixels[i+28])continue;color=K}
    const n=parseInt(color,16);data[i*4]=n>>16;data[i*4+1]=n>>8&255;data[i*4+2]=n&255;data[i*4+3]=255
  }
  ctx.putImageData(img,0,0);
  return canvas.toDataURL()
}
window.Icons={get(id){if(!cache.has(id))cache.set(id,paint(id));return cache.get(id)}};
})();

/* 烽火守城 · 原创像素角色。各姿态在首次使用时绘入缓存。*/
(function(){
'use strict';
const K='120f21', N='252034', H='423347', W='fffae6', S='c47735', G='f5b94b', Y='fff294',
  C='90d6ed', I='edfaff', M='53779a', R='bc302f', D='6f2a2d', J='66ffc0',
  A='f9b977', B='ba5b41', F='ffe3a8', PI=Math.PI, round=Math.round;
const palettes={
 guan:['103039','14534a','118261','32c68c','89ffd3'],
 zhao:['182857','1f458b','317dcb','6fcbff','dcfbff'],
 zhuge:['242946','304879','607cb2','94cbef','effffd'],
 zhou:['56172a','9e1b32','e33a35','ff8245','ffdd69'],
 huang:['602a27','a44520','e37a21','ffb538','fff58b'],
 diao:['43163e','7b235a','be347d','ff72a5','ffd1da']
};
const cache=new Map();
const mask=new Array(112*104);
let ox,oy;
function offset(x=0,y=0){ox=56+round(x);oy=48+round(y)}
function p(c,x,y){mask[(round(y)+oy)*112+round(x)+ox]=c}
function r(c,x,y,w,h){x=round(x)+ox; y=round(y)+oy; for(let i=y;i<y+h;i++)mask.fill(c,i*112+x,i*112+x+round(w))}
function e(c,x,y,w,h=w){
  for(let i=-h;i<=h;i++){
    const a=round(w*Math.sqrt(1-(i/(h+.12))**2));r(c,x-a,y+i,2*a+1,1)
  }
}
function l(c,...pts){
  for(let i=2;i<pts.length;i+=2){
    const x=pts[i-2],y=pts[i-1],dx=pts[i]-x,dy=pts[i+1]-y,n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))));
    for(let j=0;j<=n;j++)p(c,x+j*dx/n,y+j*dy/n)
  }
}
function poly(c,...pts){
  let low=80,high=-80;
  for(let i=1;i<pts.length;i+=2){low=Math.min(low,pts[i]); high=Math.max(high,pts[i])}
  for(let y=Math.ceil(low);y<high;y++){
    const xs=[];
    for(let i=0,j=pts.length-2;i<pts.length;j=i,i+=2){
      const a=pts[i+1],b=pts[j+1];
      if((y>=a)!=(y>=b)) xs.push(round(pts[i]+(y-a)*(pts[j]-pts[i])/(b-a)));
    }
    xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)r(c,xs[i],y,xs[i+1]-xs[i]+1,1)
  }
  l(c,...pts,pts[0],pts[1])
}
function gem(x,y,c=J){e(S,x,y,2);e(Y,x,y,1);p(c,x,y);p(W,x,y-1)}
function blade(x,y,angle,length,guan){
  const a=Math.cos(angle),b=Math.sin(angle);
  const t=(...xy)=>xy.map((n,i)=>i%2?y+b*xy[i-1]+a*n:x+a*n-b*xy[i+1]);
  const bar=(col,d,from,to)=>l(col,...t(from,d,to,d));
  for(let k=-1;k<=1;k++)bar(k<0?G:k?K:guan?'3d9680':M,k,-length,12);
  for(const i of [-length+1,-length+2,-4,-3,6,7,9])l(i%2?S:Y,...t(i,-1,i,1));
  if(guan){
    poly('125054',...t(9,-2,14,-2,19,-1,24,-4,21,1,17,4,13,4,10,2));
    poly('2ac68f',...t(12,0,16,0,22,-2,19,2,15,3,12,2));
    l('9effd4',...t(10,2,13,4,17,4,20,2,24,-4));
    l(I,...t(14,4,17,4,21,1,24,-4));
    l(G,...t(10,2,11,-3,14,-3,13,-1,11,0,12,2,10,3));
    l(Y,...t(10,-2,10,2,13,1,14,0));
    l(J,...t(14,-2,18,-1,22,-3))
  }else{
    poly(M,...t(10,0,15,-2,24,0,15,2));
    poly(I,...t(10,0,15,-2,24,0));
    l(C,...t(12,1,16,1,23,0));l(G,...t(11,-2,11,2));
    poly(R,...t(11,1,10,4,3,6,7,4,5,3));l('ff6951',...t(11,1,9,3,5,4));
  }
}
// 袍色、头冠、兵器和发须是独立图层。相同阵营也有不同的剪影。
const silks={
 blue:'111f44 19397a 205bab 598cff b3e4ff',
 frost:'1b3251 355881 528cc5 8cdbff edfdff',
 plum:'271545 462568 77439d bd79ef fae3ff',
 gold:'592b22 9b5227 db8e28 ffc84a fff3ae',
 coral:'55172a 992738 c74940 fb9363 fff19e',
 white:'354367 586c87 adb8cb e1e6f0 fffbdb',
 green:'0e363a 105745 12835b 46cc86 c4ffd8',
 rose:'541b42 8c274c e0436c ff8a9f ffd3ce',
 ink:'201d35 342e4b 534961 8f8fad e8d3ff',
 copper:'51212b 81392d b9532d f98e3b ffd66b',
 teal:'153037 155e5c 248989 4bcaba d6ffe9',
 sun:'591b21 9c1c28 da312a ff643e ffd256'
};
const looks={
 cao:['blue','court','jian','trim'],dun:['blue','tail','dao','short'],
 liao:['blue','wing','crescent','trim'],dian:['ink','bald','axes','rugged'],xu:['coral','band','club','beast'],
 guo:['frost','pin','scroll','scholar'],sima:['plum','court','blackorb','grey'],zhen:['frost','moon','aqua','lady'],
 liu:['green','king','twin','trim'],fei:['green','curly','snake','rugged'],ma:['white','lion','silver','young'],
 pang:['green','phoenix','scroll','trim'],quan:['sun','king','bow','auburn'],ce:['coral','wind','silver','young'],
 lu:['coral','pin','scroll','scholar'],gan:['teal','band','sickle','short'],xiang:['sun','tail','bow','archer'],
 da:['gold','moon','fan','lady'],xiao:['rose','bun','petals','lady'],lubu:['ink','pheasant','halberd','young'],
 dong:['copper','king','maul','rugged'],hua:['teal','pin','herbs','white'],zhang:['gold','turban','staff','trim'],
 yuan:['plum','lion','bow','trim'],jia:['teal','hood','greenorb','grey'],meng:['copper','tribe','axes','beast']
};
for(const [id,v] of Object.entries(looks))palettes[id]=silks[v[0]].split(' ');
function finery(id,v,t,phase){
 const [,hat,,kind]=v,[deep,shade,base,lit,rim]=palettes[id];
 const [fur,mid,gleam]=kind==='white'?['9cb3c3','cfe8ef',W]:kind==='auburn'?['5c2527','9a3e27','df7040']:[K,N,'5c526e'];
 const girl=kind==='lady'||kind==='archer';
 if(!['bald','hood','turban','curly','tribe'].includes(hat)){
  e(mid,-1,3,8,4);l(gleam,-7,4,-4,1,1,0,5,2);
  poly(mid,-6,5,4,2,7,4,-1,5,-5,9);
  l(gleam,-7,5,-3,3,1,3);
  if(hat!=='band'){e(mid,-2,-2,4);l(gleam,-5,-3,-2,-5,1,-4)}
 }
 if(!girl&&kind!=='young'&&kind!=='scholar'){
  const lush=kind==='rugged'||kind==='beast',grey=kind==='grey';
  const beard=kind==='white'?W:kind==='auburn'?mid:K;
  const hairline=grey?'acb4bf':gleam;
  l(beard,5,11,3,12,0,12,-1,13);l(beard,6,11,9,12);
  if(kind==='trim'||kind==='grey'||kind==='auburn'){
   poly(beard,1,14,5,15,7,13,6,17,4,19,3,17,1,18);
   l(hairline,2,14,4,16,4,18);
  }else if(lush||kind==='short'){
   const len=kind==='short'||id==='xu'?16:20;
   poly(fur,-3,11,2,14,8,13,6,len,3,len-1,0,len+1,-3,len-3);
   for(let j=0;j<4;j++)l(j%2?mid:H,-3+j*2,13+j%3,-2+j*2,len-2-(j%2));
   p(B,5,13);p(A,6,13);
  }
  if(grey){l('adbaca',-6,5,-4,7,-4,10);l(I,-1,7,2,7,3,8)}
 }
 if(hat==='court'){
  poly(deep,-8,6,-10,-5,-5,-9,2,-8,4,-1,7,-3,8,5);
  poly(shade,-6,2,-8,-5,-5,-7,-1,-6,3,2);
  for(let i=-6;i<2;i+=3)l(base,i,2,i-1,-5);
  l(G,-9,-5,-5,-8,2,-7,3,-1,7,-3,9,4);l(S,-8,5,3,3,8,4);
  l(Y,-8,4,3,2,8,3);gem(5,2,lit);
  if(id==='cao'){l(G,-5,1,-7,-3,-4,-4,-2,-2,-4,0);l(Y,-4,0,-2,-2)}
 }
 if(hat==='king'){
  const hue=id==='liu'?J:R;
  poly(S,-7,-6,-4,-3,0,-7,3,-3,5,-5,4,0,0,2,-5,0);
  l(Y,-7,-6,-5,0,1,1,4,0,5,-5);l(G,-4,0,0,-6,2,0);gem(0,-2,hue);
  l(G,-8,4,-2,2,5,3);p(Y,5,3);
  if(id==='dong'){
   r(G,-8,-8,16,3);r(Y,-8,-8,16,1);
   for(let x=-8;x<=8;x+=4){l(S,x,-5,x,-1);p(Y,x,0)}
   for(let i=0;i<6;i++)e(W,-10+i*2,14+i%2,2)
  }
 }
 if(hat==='pheasant'){
  for(let j of [1,-1]){
   const x=j*6;
   poly(S,x,5,x*1.45,-3,x,-1,3,-8,0,-4,-5,-6,-2,3);
   l(Y,x,4,x*1.45,-3,x,-1,3,-8);
   for(let z=0;z<23;z++){
    const i=j===1?z:-z;
    const a=j*4+i*.81-(z*z*.014)+t*z*.055;
    const y=round(-4-13*Math.sin(z*.13)+z*.2);
    r(D,a,y,2,4);r(R,a,y-1,2,3);p('ff5261',a,y-1);
    if(z%3===0)p(G,a,y+1)
   }
  }
  l(G,-8,5,4,3,7,4);gem(4,3,'f52f44');l(R,-9,13,0,17,7,15);
  poly(R,-9,12,-16,11+t,-23,16+t,-18,16,-12,14);
  l('ff675b',-9,12,-15,12+t,-23,16+t);
 }
 if(hat==='tail'||hat==='wind'){
  const c=hat==='wind'?I:id==='xiang'?R:base;
  poly(mid,-4,1,-7,-5,-13,-7,-17,-5,-22,2+t,-26,3+t,-21,5+t,-15,3,-10,-2,-6,3);
  l(gleam,-6,-1,-11,-5,-15,-4,-22,3+t);
  l(c,-8,5,-13,1,-17,3,-23,2+t);l(c,-9,6,-15,4,-22,9+t);
  l(G,-7,1,-4,-3,-2,-3);gem(-4,0,lit);
  if(hat==='wind'){l(I,-8,5,1,3,8,4);l(C,-7,6,1,4,7,5)}
  if(id==='dun'){l(K,-6,5,3,9,9,4);e(K,2,9,3,2);p(M,2,8);l(B,4,11,0,13)}
 }
 if(hat==='curly'){
   for(let i=0;i<7;i++)e(mid,-8+2*i,1-(i%2)*2,4);
   for(let i=0;i<4;i++)e(mid,-10,2+i*3,3);
   for(let i=0;i<4;i++)l(H,-12+i*4,-1,-11+i*4,-3,-9+i*4,-2);
   l(S,-11,6,2,4,8,4);l(G,-10,5,3,3,8,3);gem(4,4,G);
   l(K,-1,6,4,8);r(W,1,9,2,2);p(K,2,10);
   r(D,2,12,6,3);r(W,3,12,4,1);l(R,3,14,6,14)
 }
 if(hat==='bald'){
   e(B,0,4,9,5);e('dd8a55',1,4,8,5);r(A,-3,3,11,4);r(F,-1,0,5,1);
   l('813a30',-6,6,-2,3,5,2);p(W,3,1);l(K,-1,7,3,8,4,9)
 }
 if(hat==='band'){
   poly(R,-9,7,-8,2,-4,-1,3,-1,8,3,9,6,2,4);
   poly('e14d43',-8,4,-2,1,5,1,8,4,3,3);
   l(G,-8,6,-1,3,8,5);
   poly(R,-8,6,-14,6,-21,2+t,-15,10,-10,8);l('fa645e',-8,6,-15,7,-20,3+t);
   if(id==='gan'){for(let i=0;i<4;i++)e(G,-8+i*3,16+i%2,1);e(G,-5,12,2);p(K,-5,12)}
   else for(let i=0;i<9;i++){e(i%3===1?N:I,i*2-12,14+i%2,2)}
 }
 if(hat==='wing'||hat==='lion'){
   const wing=hat==='wing',col=wing?base:I,edge=wing?lit:W;
   poly(col,-1,-2,-9,-8,-15,-8,-22,1+t,-16,-1,-13,2+t,-10,-3,-4,-2);
   l(edge,-2,-4,-7,-8,-15,-8,-20,-2+t);
   poly(wing?shade:'987035',-9,9,-8,2,-3,-2,3,-2,9,4,5,6,-5,6,-6,13,-9,14);
   poly(wing?base:id==='ma'?G:I,-7,3,-4,0,2,-1,7,3,4,4,1,3);
   l(Y,-8,2,-4,-2,4,-2,9,4,5,6,0,4,-7,5);
   for(let j=0;j<3;j++)l(j===1?I:G,-7,7+j,-15,1+j*2,-13,5+j*2,-10,8+j);
   gem(5,3,id==='ma'?R:'457cf9');
   if(id==='ma'){l(Y,0,-1,2,3,4,2,7,2);l(G,-1,-1,-5,-5,-4,1)}
 }
 if(hat==='pin'||hat==='phoenix'){
   l(G,-9,0,5,-4);l(Y,-8,-1,5,-5);gem(-4,-3,lit);
   if(id==='guo'||id==='hua')for(let j=0;j<4;j++){l(C,-9+j,-1,-10+j,4+j);p(I,-10+j,5+j)}
   if(id==='lu'){l(G,-7,5,3,4,8,5);gem(4,4,R)}
   if(hat==='phoenix'){
    poly('dc4826',-5,0,-14,-9,-10,-7,-8,-9,-3,-2);
    l('ff9b38',-4,-1,-8,-6,-14,-9);p(Y,-8,-4);
    l(gleam,-4,1,-7,-5,-11,-3,-16,-4+t)
   }
 }
 if(hat==='turban'){
   poly(S,-9,8,-11,1,-7,-6,-1,-7,6,-3,8,5,2,4);
   poly(G,-9,4,-8,-2,-5,-5,2,-5,6,-1,7,2);
   l(Y,-8,1,-3,-4,4,-3);l(W,-7,5,4,0,5,-2);l(S,-10,3,1,-1);
   poly(G,-10,0,-15,-5,-22,-3+t,-15,0,-13,5);
   l(Y,-9,0,-14,-5,-21,-3+t);gem(4,2,'f64930');p(R,5,6)
 }
 if(hat==='hood'){
   poly(deep,-9,12,-12,4,-10,-3,-3,-7,1,-3,6,-2,9,5,1,4,-5,7,-6,14);
   l(base,-11,8,-9,-1,-4,-5,1,-2,6,-1,9,4);
   l(G,-9,9,-5,5,2,3,8,4);gem(3,3,J);
   l('bdb6bf',-4,7,-6,16,-9,18)
 }
 if(hat==='tribe'){
   for(let i=-3;i<=3;i++){
     poly(i%2?'c82d28':W,i*3-2,3,i*5-3,-8+absI(i),i*4,3);
     l(G,i*3,3,i*4-2,-4)
   }
   r(D,-10,3,18,3);l(G,-10,3,7,3);gem(4,4,R);
   poly(W,-8,6,-10,9,-8,16,-6,18,-7,11,-5,7);l(R,-3,9,0,12);l(R,-4,11,0,14);
 }
 if(hat==='moon'||hat==='bun'){
   const silk=hat==='moon'&&id==='da'?I:lit;
   if(hat==='bun'){e(N,5,0,4);e(N,-6,0,5);l(gleam,1,1,4,-2,7,0)}
   l(G,-8,4,1,1,8,4);
   for(const [x,y]of [[-8,0],[-6,3],[-10,4],[2,2]]){
    e(base,x,y,2);e(silk,x,y,1);p(Y,x,y);p(W,x+1,y)
   }
   l(Y,-6,7,-7,12);p(I,-7,13);
   if(id==='zhen'){e(I,-6,-3,4);e(mid,-4,-4,3);gem(-6,0,base)}
 }
 if(girl)l(lit,-9,15,-17,13+t,-22,17+t,-27,16+t)
}
const absI=Math.abs;
function arms(id,v,t,q,atk){
 const [,hat,weapon]=v,[deep,shade,base,lit,rim]=palettes[id];
 const x=10+q,y=18;
 if(['silver','crescent','snake','halberd'].includes(weapon)){
  const ang=-.82+atk*.99;
  if(weapon==='silver'||weapon==='crescent')blade(x,y,ang,19,weapon==='crescent');
  else{
    const c=Math.cos(ang),s=Math.sin(ang);
    const a=(...xy)=>xy.map((n,i)=>i%2?y+s*xy[i-1]+c*n:x+c*n-s*xy[i+1]);
    for(let j=-1;j<=1;j++)l(j===-1?G:j?K:S,...a(-23,j,18,j));
    if(weapon==='halberd'){
      poly(C,...a(9,-1,17,-2,27,0,17,2,9,1));l(I,...a(10,0,26,0));
      for(let j of [-1,1]){
       poly(R,...a(9,j*2,13,j*7,19,j*7,22,j*4,15,j*5,12,j*2));
       l(Y,...a(9,j*2,13,j*7,19,j*7,22,j*4));l(G,...a(15,j*5,15,j*2))
      }
      gem(x+round(c*11),y+round(s*11),R);
    }else{
      for(let j=-1;j<=1;j++)l(j===1?M:I,...a(10,j,14,j-2,18,j+2,22,j-1,25,0));
      l(R,...a(9,-1,7,-6,3,-6,1,-8))
    }
  }
 }else if(weapon==='bow'){
   l(I,x-1,4,x-8+q,y,x-1,31);
   for(const i of [-1,0,1])l(i<0?S:i?Y:G,x-2+i,4,x-1+i,8,x+3+i,12,x+4+i,17,x+3+i,24,x-2+i,31);
   l(G,x-9+q,17,x+11,17);poly(I,x+9,15,x+14,17,x+9,19);gem(x+3,17,base);
 }else if(['twin','jian','dao','sickle'].includes(weapon)){
  const sword=(a,b,z)=>{
    l(S,a-6,b+4,a,b);l(Y,a-6,b+3,a+1,b);l(G,a-2,b-2,a+2,b+4);
    poly(M,a,b,a+11,b-10+z,a+18,b-13+z,a+12,b-6+z,a+2,b+2);
    l(I,a+1,b,a+11,b-10+z,a+18,b-13+z);l(C,a+2,b+1,a+15,b-10+z);
    if(weapon==='sickle')l(I,a+18,b-13+z,a+17,b-6+z,a+12,b-3+z)
  };
  sword(x,y,q*3);if(weapon==='twin')sword(-3,23,q*2+5);
 }else if(['club','maul','axes'].includes(weapon)){
  const bx=x+6,by=8+q*2;
  l(S,x-6,25,bx,by);l(G,x-5,25,bx+1,by);
  if(weapon==='maul'||weapon==='club'){
   e(H,bx,by,7);e(M,bx,by,6);e(C,bx-1,by-1,4);l(G,bx-6,by-3,bx+6,by-3);r(G,bx-1,by-6,2,13);
   for(let i=-1;i<=1;i++)p(W,bx+i*4,by-4)
  }else{
   poly(M,bx-6,by-2,bx+1,by-4,bx+7,by-3,bx+7,by+5,bx+2,by+8,bx+1,by+2,bx-4,by+3);
   l(I,bx-6,by-2,bx+1,by-4,bx+7,by-3,bx+7,by+5,bx+2,by+8);l(G,bx-3,by,bx+4,by);gem(bx,by,base);
   l(S,-9,28,-19,13);l(G,-8,28,-18,13);poly(M,-24,14,-23,9,-17,12,-12,9,-13,15,-19,19);
   l(I,-24,14,-23,9,-17,12,-12,9)
  }
 }else if(weapon==='fan'||weapon==='petals'){
   e(S,x+3,y-2,6);e(weapon==='fan'?W:'82e6dd',x+3,y-3,5);
   l(G,x,22,x+3,y-3);
   for(let i=0;i<4;i++)p(id==='da'?R:base,x+2+i%2,y-6+i);
   l(lit,-6,17,-14,20+t,-19,16+t,-23,16);
   l(rim,-6,18,-13,22+t,-20,18+t,-24,17);
   p(W,x+10,y-5+t)
 }else if(weapon==='scroll'){
   poly(S,x-6,14-q,x+3,16-q,x+10,12-q,x+10,21,x+4,23,x-6,21);
   poly(W,x-4,14-q,x+3,17-q,x+9,13-q,x+9,20,x+4,22,x-4,20);
   for(let j=0;j<4;j++)r(H,x+j*2,17-q,1,3);
   l(G,x-5,13-q,x-5,22);l(Y,x+10,11-q,x+10,22);
   l(lit,x+1,11-q,x+5,7+t,x+3,4+t);p(W,x+2,7+t)
 }else if(weapon==='herbs'||weapon==='staff'){
   l(S,x+1,30,x+5,3);l(G,x+2,30,x+6,3);
   if(weapon==='staff'){
    e(G,x+5,4,5);e(D,x+5,4,4);e(Y,x+5,4,2);p(W,x+5,3);
    l(Y,x+1,4,x-1,0,x+4,1,x+2,-4+t);
    l('fff5da',x+7,6,x+14,5,x+12,2,x+17,1+t)
   }else{
    e('2a8540',x+5,6,4);e(J,x+6,4,3);p(W,x+7,4);
    e('d95e2c',x+5,11,2);e(G,x+5,15,4);r(Y,x+3,14,4,2)
   }
 }else{
   const glow=weapon==='greenorb'?J:weapon==='aqua'?C:'c982fb';
   e(deep,x+4,11-q,5);e(glow,x+4,11-q,4);e(W,x+4,10-q,2);p(F,x+3,8-q);
   l(glow,x+8,9-q,x+10,5+t-q,x+8,1+t-q);l(lit,x,14,x-1,9,x,5+t);
   poly(shade,8,15,x+4,17-q,x+6,20,10,25);l(rim,8,15,x+5,17-q)
 }
 if(weapon!=='scroll'){r(B,x-1,17,4,4);r(A,x,17,3,2);p(F,x,17)}
}
function woodenOx(phase,wave,atk){
 const a=round(atk*5),j=round(phase);
 for(const x of [-10,7]){
  e('65301e',x,22,6);e(S,x,22,5);e(G,x,22,4);
  e(B,x,22,3);e(N,x,22,2);p(Y,x,21);p(J,x,22)
 }
 offset(j,-a*.3);
 r(H,-15,8,27,11);r('76401c',-14,5,24,12);
 for(let x=-14;x<8;x+=4){r(S,x,6,3,8);l(G,x,6,x+3,6);p(Y,x,8)}
 r(G,-14,15,24,1);r(N,-15,8,24,2);l(S,-15,8,-21,3,-22,8+j);
 e(G,-5,12,6);e(N,-5,12,5);e('14987c',-5,12,4);e(J,-5,12,2);p(W,-6,11);
 offset(a,j);
 poly(H,2,7,9,4,17,6,16,10,21,14,19,18,11,19,4,14);
 poly('af6932',6,8,14,7,19,15,15,17,10,15);
 for(const i of [1,-1]){
  const x=i===1?13:4;
  poly(S,x,8,x+i*5,3,x+i*4,-2,x+i*1,2,x,4,x-2,6);
  l(Y,x-1,7,x+i*4,2,x+i*4,-2)
 }
 l(G,3,5,10,7,15,5);r(K,8,9,6,3);r(J,10,10,4,1);p(W,11,10);
 l(Y,12,14,19,13,20,16,16,17);e(G,18,18,2);p(K,18,18);
 return 28;
}

function hero(id,phase,wave,atk){
  const v=looks[id],kind=v?.[3];
  const [deep,shade,base,lit,rim]=palettes[id], guan=id==='guan',dia=id==='diao'||kind==='lady'||kind==='archer', mage=id==='zhuge'||kind==='scholar'||kind==='grey'||id==='zhang', old=id==='huang'||id==='hua',red=id==='zhou', silver=id==='zhao';
  const t=round(wave*1.5),bow=round(atk*3),down=round((phase+1)*.49),hair=old?'dde9eb':N, hairLight=old?W:'595173';
  // Boots and layered cloak.
  for(const x of [-6,4]){
    r(K,x-2,27,5,7);r(deep,x-1,27,3,5);r(K,x,32,6,2);r(H,x,32,4,1);r(S,x-2,30,5,1);r(G,x+1,30,2,1)
  }
  offset(0,down);
  poly(deep,-4,13,-11,15,-16,21+t,-22,22+t,-18,24+t,-21,28+t,-12,27,-15,31,-1,28,3,17);
  poly(shade,-6,14,-12,16,-15,20+t,-20,22+t,-16,22+t,-16,26,-9,25,-3,20);
  poly(base,-6,14,-12,16,-15,20+t,-20,22+t,-14,21+t,-7,18);
  l(lit,-6,14,-12,16,-15,20+t,-18,21+t);l(base,-7,18,-12,22,-15,24+t);
  l(S,-18,27+t,-12,26,-8,24);p(G,-14,26);
  if(mage||dia){
    poly(shade,-4,16,6,16,9,30,3,28,-2,31,-12,30,-7,21);
    poly(rim,0,17,4,19,6,29,0,30,-6,29);l(lit,-1,20,-4,29,-8,29);l(G,-1,23,0,29,4,29);
    poly(base,-6,17,-2,22,-5,27,-10,29);
  }else{
    poly(deep,-6,19,6,19,8,27,1,25,-3,28,-10,28);
    for(let i=-8;i<=5;i+=4){
      const q=i<0?0:1;
      poly(i<0?shade:base,i+2,21,i+4,21,i+3,26-q,i,27-q);l(i<0?base:lit,i+2,22,i+1,25);l(G,i,27-q,i+2,27-q);
    }
    poly(base,-3,20,3,20,2,27,0,29,-4,27);l(lit,-2,22,-2,26,0,28);p(Y,0,25);
  }
  offset(bow,down);
  // Scale armour, gold collar and belt.
  r(deep,-6,13,14,9);r(base,-3,14,10,6);
  for(let i=0;i<2;i++){
    r(mage||dia?lit:silver?C:M,-3,16+i*2,10,1);
    r(mage||dia?rim:silver?I:C,3,16+i*2,3,1);
    p(shade,1-i,16+i*2);p(shade,6-i,16+i*2);
  }
  l(S,-4,14,3,20,8,14);l(Y,-3,14,3,19,7,14);r(K,-7,20,15,3);r(S,-6,21,14,1);gem(2,21,red?R:J);
  // Long hair and face.
  e(K,0,8,9,8);e(hair,-1,7,8,7);
  if(dia||red||old||mage){
    poly(hair,-6,4,-9,6,-11,14,-15,15+t,-11,16,-13,19+t,-7,17,-4,12);l(hairLight,-7,6,-9,12,-12,15+t);
    if(dia||old){
      poly(hair,-5,1,-12,-3,-16,-1,-17,5+t,-21,10+t,-15,9+t,-14,11+t,-11,6,-11,2,-5,4);
      l(hairLight,-8,0,-12,-2,-15,0,-16,5+t,-18,7+t);l(lit,-10,-1,-11,2,-9,3);
    }
  }
  const skin=guan?'de6342':dia?'ffcca7':id==='meng'?'d78550':id==='dian'?'da8857':A;
  e(guan?'942c29':B,2,9,7,6);r(skin,-3,6,12,7);r(skin,0,10,8,4);
  r(guan?'ff9554':F,6,8,3,4);r(guan?'ff9554':F,0,10,5,2);r(skin,8,10,2,2);
  r(B,-6,9,3,4);r(skin,-5,9,2,3);p(F,-5,9);
  r(hair,-5,5,3,5);r(hair,-4,8,2,5);p(hairLight,-4,8);
  r(K,0,9,4,2);r(W,0,9,2,2);r(K,7,9,2,2);
  if(dia){
    r(K,1,8,3,4);p(W,2,9);r('713554',1,11,2,1);p(W,7,9);r('fa8476',-1,11,2,1);r(R,4,13,2,1);l(K,0,8,2,7,3,7);
  }else{
    l(K,-1,7,0,7,4,9,4,8,1,7,-1,6);l(K,7,8,9,7);r(D,4,12,3,1);
  }
  if(guan||old||!v&&mage){
    const hc=old?'9eb8ca':K;
    poly(hc,-3,11,1,13,4,11,6,11,8,13,6,18,3,19,0,(guan?24:20)+t,-2,18,-4,16);
    poly(hair,-1,13,4,12,7,14,5,18,2,guan?22:19,1,18,-1,16);
    l(hairLight,-1,13,0,16,1,guan?20:17);l(hairLight,3,14,4,16,3,18);
    l(hc,5,11,2,12,1,14);l(hc,6,11,9,14);p(skin,5,13);
    if(guan){l(H,-2,13,-4,18,-6,18);p(H,1,21)}
  }
  // Each silhouette has its own headdress.
  if(v)finery(id,v,t,phase);else{
  if(guan){
    poly(shade,-9,8,-8,1,-4,-2,1,-2,5,-1,8,2,8,6,0,5,-6,7);
    poly(base,-7,3,-5,0,-2,-2,3,-1,7,2,7,4,-1,3);
    l(lit,-6,2,-2,-1,3,0,5,1);l(rim,2,-1,5,0,7,2);
    poly(base,-7,3,-11,4,-15,1+t,-18,2+t,-12,7,-7,6);l(lit,-9,4,-13,4+t,-15,2+t);
    l(S,-8,7,-3,5,3,5,8,6);l(G,-7,6,-2,4,3,4,8,5);gem(4,4);
  }
  if(silver){
    poly(shade,-1,-3,-8,-8,-14,-8,-16,-5,-23,-3+t,-19,-2+t,-21,1+t,-13,-1,-10,-4,-3,-2);
    l(lit,-2,-4,-8,-7,-13,-7,-17,-4,-21,-3+t);l(base,-5,-4,-11,-6,-14,-3,-18,-2+t);
    e(G,-2,-2,2);e(Y,-1,-3,1);
    poly(M,-9,8,-8,2,-4,-1,3,-1,8,3,10,5,6,5,4,7,1,5,-5,6,-6,12,-9,14);
    poly(C,-7,4,-5,1,0,-1,4,0,8,3,3,4,-1,3);l(I,-6,2,-1,0,4,0,7,2);
    poly(base,-8,10,-9,4,-14,0,-13,5,-10,7);l(I,-13,1,-8,5,-6,10,-8,12);
    l(I,-6,5,0,4,4,6,9,4);gem(4,4,base);p(W,4,2);r(I,0,2,2,1)
  }
  if(mage){
    poly(deep,-8,7,-9,-3,-3,-6,5,-5,7,-2,8,5,3,4,-4,5);
    poly(shade,-7,3,-8,-2,-3,-5,4,-4,6,-2,6,3);
    for(const x of [-6,-3,0,3])l(x<0?base:lit,x,3,x-1,-3);
    l(rim,-8,-2,-3,-5,4,-4,6,-2);l(C,-8,5,-4,4,2,4,8,5);l(M,-8,6,-4,5,2,5,8,6);gem(4,4);
    l(lit,-8,4,-14,8,-20,7+t);l(rim,-8,4,-14,7,-20,6+t);l(base,-9,5,-15,11,-20,10+t);
  }
  if(red||dia||old){
    e(hair,0,3,8,4);e(hair,-2,0,4,4);l(hairLight,-4,-2,-1,-3,1,-2);l(hairLight,-7,5,-4,2,0,2);
    l(hairLight,3,1,7,3,8,5);poly(hair,-5,4,6,2,2,5,-2,7,-4,8);
    if(old){
      l(base,-7,4,-1,3,7,4);l(G,-8,5,-1,4,8,5);gem(4,4,R);
      l(I,-2,7,2,7,4,8);l(I,7,8,9,7);
    }else if(red){
      poly(S,-6,-5,-2,-2,2,-5,2,-1,0,1,-5,0);l(Y,-6,-5,-5,-1,1,0,2,-5);gem(-2,-2,R);l(G,-4,0,-8,-2,-15,-2+t);
      l(lit,-6,4,1,3,7,4);p(Y,2,3);
    }else{
      for(const [x,y] of [[-7,3],[-4,0],[-9,0],[0,-1]]){e(base,x,y,2);l(lit,x-1,y,x+1,y);l(lit,x,y-1,x,y+1);p(Y,x,y)}
      l(Y,-6,5,-2,3,4,4,8,3);p(lit,4,5);l(G,-6,6,-6,11);p(Y,-6,12);e(lit,-6,14,1);p(rim,-6,13);
      l(G,-9,2,-13,-3);e(Y,-13,-3,1);
    }
  }
  }
  // Back arm and near pauldron.
  const reach=round(atk*4);
  if(dia||mage){
    poly(shade,5,15,11+reach,15-reach,12+reach,19,9,25,6,21);l(rim,6,15,11+reach,15-reach,11+reach,19);
    poly(base,-6,14,-9,17,-10,25,-14,28,-8,27,-3,21,-2,16);
    l(lit,-7,15,-8,18,-8,23,-12,27);l(rim,-6,15,-5,19,-3,21);
  }else{
    r(deep,7,15,5+reach,5);r(lit,7,15,4+reach,2);r(G,10+reach,16,2,3);
    poly(K,-11,20,-10,15,-7,13,-4,13,-1,16,-2,22,-7,24);
    for(let i=2;i>=0;i--){
      const y=15+i*2;
      poly(i===0?base:shade,-11,y+3,-9,y,-5,y-1,-2,y+1,-3,y+3,-7,y+2);
      l(i===0?Y:silver?C:G,-11,y+3,-9,y,-5,y-1,-2,y+1);p(lit,-8,y+1)
    }
    gem(-6,17,base);
  }
  if(v)arms(id,v,t,reach,atk);else{
  if(silver||guan){
    const ax=9+reach,ay=18+round(3*atk);
    blade(ax,ay,guan?-.96+1.13*atk:-.53+.52*atk,guan?16+round(9*atk):25,guan);
    r(B,ax-1,ay-1,3,4);r(A,ax-1,ay-1,3,2);p(F,ax+1,ay-1)
  }
  if(old){
    const x=13+reach,y=17;
    l(I,x-3,y-12,x-9+reach,y,x-3,y+13);
    for(let i=-1;i<2;i++)l(i===0?Y:i<0?S:G,x-4+i,y-13,x-4+i,y-10,x+i,y-7,x+1+i,y-3,x+i,y,x+1+i,y+4,x+i,y+8,x-4+i,y+11,x-4+i,y+13);
    l(S,x-11,y,x+9,y);poly(I,x+7,y-1,x+10,y,x+7,y+1);gem(x,y);r(A,x-2,y,3,2)
  }
  if(mage){
    const x=9+reach,y=21-reach;
    l(S,x-2,y+3,x+3,y-4);l(Y,x-1,y+3,x+4,y-4);
    for(let i=0;i<5;i++){
      const a=-1.38+i*.36+atk*.7,dx=Math.cos(a),dy=Math.sin(a),n=10-Math.abs(i-2);
      const fx=x+n*dx,fy=y+n*dy;
      poly(i%2?C:I,x,y,fx+dy*2,fy-dx*2,fx+dx*3,fy+dy*3,fx-dy*2,fy+dx*2);
      l(M,x,y,fx,fy);p(I,fx,fy);p(W,fx+dx,fy+dy)
    }
    gem(x,y)
  }
  if(dia){
    const q=16+reach;
    l(lit,10,15-reach,q,12-reach,q+4,17+t,q+8,18+t,q+12,15+t);
    l(rim,10,16-reach,q,13-reach,q+4,18+t,q+8,19+t,q+12,16+t);
    poly(base,-5,19,-11,22,-19,19+t,-23,21+t,-18,21+t,-12,25,-4,22);
    l(lit,-5,20,-11,23,-18,20+t,-21,20+t);
    e(lit,q,7-reach,2);l(rim,q,4-reach,q,10-reach);l(W,q-1,7-reach,q+1,7-reach)
  }
  if(red){
    const x=14+reach,y=14-reach;
    l(S,-7,25,8,18);l(Y,-7,24,8,17);l(G,5,15,8,20);
    poly(M,7,17,20,12,24,9,21,13,8,18);l(I,8,17,20,12,24,9);
    poly(R,x,y,x-4,y-3,x-2,y-7,x-1,y-5,x+2,y-11+t,x+2,y-6,x+4,y-7,x+3,y-2);
    poly('ff812e',x,y,x-3,y-3,x-1,y-4,x+1,y-8+t,x+2,y-3,x+3,y-4,x+2,y-1);
    poly(Y,x,y,x-1,y-3,x+1,y-5,x+1,y-2,x+2,y-2);p(W,x,y-2);p(G,x-4,y-8+t);p(Y,x+4,y-10+t)
  }
  }
  if(!dia){r(K,-7,21,5,4);r(S,-7,21,3,3);r(G,-7,21,3,1);r(A,-4,21,3,3);r(F,-4,21,2,1);p(B,-2,23)}
  return 34
}
function enemy(id,phase,wave,atk,variant){
  const special=id;
  id=({supply:'armor',spirit:'witch',vault:'boss',queen:'boss',iron:'boss',blood:'boss'})[id]||id;
  const armor=id==='armor',witch=id==='witch',t=round(phase),s=round(wave),q=round(atk*4);
  const dark='17413e',teal='337468',sick='65b584',mint='a9e6a5',lime='bbff45',ivory='edff90',blood='de463c',vk='371d4c',vp='733694',vl='b36cd5',vx='ffc0fe';
  if(id==='runner'){
    for(let i=0;i<4;i++){
      const fore=i<2,x=fore?-4:6,stride=round((fore?-1:1)*(wave*(i%2?4:5)+(i%2?-2:1))), y=15-Math.max(0,(fore?1:-1)*2*t);
      const c=i%2?teal:dark;
      poly(c,x-2,9,x+2,8,x+(fore?2:-2),12,x+stride,y,x+stride-2,y,x,12);
      p(i%2?lime:teal,x+stride-2,y)
    }
    offset(-q,-Math.max(s,0));
    poly(dark,5,7,12,5,16,7+t,20,5+t,16,9+t,13,7+t,8,11);l(sick,8,6,12,5,16,7+t,19,6+t);
    e(teal,1,8,8,4);e(dark,3,9,4,3);
    for(let i=0;i<4;i++)l(sick,1+i*2,6,0+i*2,9);
    poly('446144',-10,9,-9,4,-5,1,-6,4,2,1,0,4,6,3,3,6,0,7,-5,12);
    l(lime,-9,6,-6,4,-3,3,2,1);l('90c642',-5,6,-1,4,4,3);
    poly(dark,-15,9,-12,8,-10,5,-6,5,-4,8,-7,12,-14,11);
    poly(sick,-13,9,-11,6,-6,5,-8,8,-10,9);
    r(K,-14,10,7,2);p(W,-13,10);p(W,-10,10);r(K,-11,7,4,2);l(ivory,-10,8,-8,7);p(lime,-9,8);l(blood,-12,12,-8,12);
    return 16
  }
  if(id==='boss'){
    for(const x of [-8,5]){
      const z=x+(x>0?1:-1)*round(wave*3);
      poly(N,x-3,24,x+4,24,z+4,34,z+2,35,z-6,35,z-4,32);
      r('404360',z-3,31,7,2);r(S,z-3,31,7,1);r(G,z-3,31,2,1);r(H,z-5,34,4,1)
    }
    offset(-q,round(Math.abs(phase)));
    poly(vk,-4,11,11,10,16,17,23,20+t,17,22,22,26+t,14,25,17,31,7,28,-3,29);
    poly('6a2343',8,13,13,17,21,20+t,14,20,19,24+t,11,22);
    l(R,12,16,16,19,20,20+t);
    poly(N,-12,15,10,14,10,23,15,30,4,29,0,31,-4,27,-13,30,-11,24);
    for(let i=-11;i<=7;i+=4){
      r('3f4158',i,22,3,6);l(S,i,23,i+2,23);l(M,i,25,i+2,25);p(G,i,27)
    }
    poly(dark,-13,8,5,4,12,13,7,22,-9,21);
    poly(teal,-9,11,1,8,6,13,1,18,-5,18,-10,15);
    l(sick,-5,13,0,11,3,13);r(N,-11,20,20,3);r(S,-11,21,20,1);gem(-4,21,R);
    // Broken axe and oversized gauntlet
    const x=-19-q,y=11+round(atk*10);
    l(K,x, y,x+11,27);l(S,x-1,y,x+10,27);l(G,x,y,x+11,26);
    poly(M,x-7,y+3,x-8,y-2,x-4,y-1,x+1,y-4,x+2,y-8,x+5,y-5,x+6,y,x+2,y-1,x-2,y+3,x-3,y+8);
    l(I,x-8,y-2,x-7,y+3,x-3,y+8);l(C,x+2,y-8,x+5,y-5,x+6,y);l(S,x-5,y+3,x-4,y+1,x+1,y-2,x+3,y-5);
    r(dark,-16-q,14,10,7);e(teal,-16-q,17+round(atk*4),4,3);r(sick,-19-q,16+round(atk*4),5,1);
    // Mask, crown and horns
    e(K,-4,7,10,10);e(teal,-5,9,8,8);r(dark,-12,10,13,6);
    poly('57796c',-13,11,-10,12,-5,11,-2,12,-5,16,-11,16);
    r(N,-12,13,8,2);r(R,-10,14,5,1);r(I,-12,13,1,2);r(W,-6,13,1,3);p(W,-8,14);
    l(sick,-11,11,-8,8,-9,10);r(K,-14,7,4,3);r(K,-8,7,7,3);
    r('ff4338',-8,8,5,2);r('ff4338',-13,8,3,2);r(Y,-7,9,3,1);p(Y,-12,9);l(G,-8,7,-1,5);l(G,-11,7,-14,5);
    poly('444055',-14,5,-11,0,-4,-2,2,-1,5,4,3,11,0,12,-1,5,-9,7);
    poly('676586',-12,3,-9,0,-4,-1,0,0,3,3,-6,2);
    l(S,-14,4,-9,6,-2,4,1,6,1,11);l(G,-12,4,-9,5,-2,3,1,5);gem(-8,3,blood);
    for(const i of [-1,1]){
      const n=-5+i*7;
      poly(S,n,3,n+i*5,1,n+i*8,-6,n+i*7,2,n+i*2,6);
      l(Y,n,3,n+i*5,1,n+i*8,-6);l(G,n+i*2,4,n+i*6,1,n+i*8,-6);
    }
    // Spiked pauldron, beast shaped arm
    e(dark,10,18,6,8);e(teal,12,22,5,5);l(sick,15,21,16,23,14,25);
    for(let i=8;i<=14;i+=3){r(dark,i,23,2,4);l(I,i+1,26,i,28)}
    for(let i=0;i<=2;i++){
      const j=6+4*i;poly(M,j-2,11,j+1,4-i%2*3,j+2,11);l(I,j-2,10,j+1,4-i%2*3)
    }
    poly(N,1,12,6,7,11,7,16,10,18,16,11,15,6,19,3,17);
    poly('524665',2,12,7,8,11,8,15,11,16,14,10,13,5,16);
    l(G,1,12,6,7,11,7,15,10);l(S,3,17,10,14,17,16);l(Y,10,14,14,15);gem(8,11,blood);
    l(S,7,20,10,18,15,19);l(G,8,20,11,19,14,19);
    if(special==='vault'){
      for(let i=0;i<4;i++){r(G,-14+5*i,3,4,2);p(Y,-12+5*i,3)}
      gem(-6,1,'ac50dc');e(S,9,14,4);e(G,9,14,3);e('783399',9,14,2);p('ffc7ff',9,13)
    }else if(special==='queen'){
      for(let j=0;j<5;j++){
       const hx=-13+j*4,hy=-5+j%2*3+t;
       l('43a361',hx,3,hx,hy+4,hx-2,hy+1,hx,hy-4);
       l('adf35a',hx+1,3,hx+1,hy+3,hx-1,hy+1);p(J,hx-1,hy-2)
      }
      r(lime,-8,8,5,2);r(lime,-13,8,3,2);
      l('5cba42',-13,16,-9,18,-5,16,-1,18,3,15);e('92dd53',11,12,4);e(dark,11,12,3);p(lime,11,12);
    }else if(special==='iron'){
      poly(M,-14,11,-4,10,0,13,-1,18,-11,19,-14,15);l(I,-14,11,-5,10,0,12);
      for(let k=-12;k<-1;k+=3)l(N,k,12,k,17);
      for(let k=0;k<3;k++){r(M,2+k*2,10+k*4,14,4);r(C,2+k*2,10+k*4,14,1);p(I,4+k*2,11+k*4)}
      e(I,-7,1,4);e(M,-7,1,3);p(C,-8,0)
    }else if(special==='blood'){
      for(let j=0;j<2;j++){
       let x=16+j*3,y=12+j*4+t;
       poly('9a153c',x,y,x+10,y-12,x+9,y-6,x+14,y-6,x+11,y+4,x+6,y,x,y+3);
       l('ff4565',x,y,x+10,y-12,x+10,y-6,x+13,y-5)
      }
      e('be1641',11,12,4);e('ff3362',11,12,3);e(Y,11,12,1)
    }
    return 36
  }
  if(witch){
    offset(-q,t);
    poly(vk,0,3,7,7,7,13,11,20+s,5,19,7,23,2,21,-2,23,-2,20,-9,22,-6,16,-8,11);
    poly(vp,0,6,6,10,4,15,8,20+s,2,18,1,20,-3,17);
    l(vl,0,7,5,9,4,14,6,18);l(vl,-4,10,-6,17,-3,16,-4,20);
    poly(vp,-10,9,-7,3,0,0,5,1,4,3,7,6,7,11,2,15,-5,13);
    poly(vk,-9,9,-6,5,0,3,1,8,3,12,-5,12);
    l(vl,-10,9,-7,3,0,0,5,1);l(vx,-10,9,-6,5,-2,4);
    r(K,-8,7,8,4);r(J,-8,8,2,1);r(J,-4,8,3,1);p(W,-3,8);r(teal,-7,11,4,1);p(mint,-6,11);
    l(S,-4,13,2,15,6,11);gem(1,14,'a550f7');
    l(S,-11,22,-14-q,9);e(G,-14-q,8,3);e(vk,-14-q,8,2);e(J,-14-q,8,1);p(W,-14-q,8);l(J,-14-q,6,-13-q,4+s,-14-q,3+s);
    r(vp,-11-q,13,9+q,3);r(sick,-14-q,13,4,2);r(mint,-14-q,13,3,1);
    if(special==='spirit'){l(G,-11,5,-13,-3,-6,1,0,-5,5,1,9,-3,7,9);l(vx,-6,2,0,-4,5,2);gem(-4,3,J)}
    return 24
  }
  const wear=armor?'444c61':['3d4c5a','6c403f','50573f','45556a'][variant],edge=armor?'798ba0':['60899a','995c4c','77744c','6b859e'][variant];
  for(let i=-1;i<=1;i+=2){
    const x=round(i*(2+wave*2.7)),y=23-Math.max(0,i*t*2);
    poly(N,i*2-2,15,i*2+2,15,x+2,y,x-3,y,x-3,y-1,x-1,y-2);
    l(i===1?wear:dark,i*2,17,x,21,x,y-1);r(i===1?teal:wear,x-3,y-1,3,1)
  }
  offset(-q,round(Math.abs(phase)));
  r(dark,-9-q,10-t,6+q,3);r(teal,-12-q,9-t,4,3);r(sick,-12-q,9-t,3,1);
  poly(N,-4,8,4,6,6,11,5,15,7,19,1,17,-1,20,-3,17,-6,18);
  poly(wear,-4,10,4,7,5,13,4,16,0,17,-4,15);l(edge,1,11,-2,16);l(edge,-4,14,4,16);
  e(K,-3,5,6);e(teal,-4,6,5);r(sick,-9,4,8,5);r(mint,-9,5,4,1);r(dark,-8,9,6,3);p(teal,-3,8);
  r(K,-9,6,2,2);r(K,-6,6,4,3);r(lime,-6,7,3,1);p(ivory,-5,7);p(lime,-9,7);p(mint,-7,8);
  r(K,-9,9,5,2);p(W,-8,9);p(W,-5,9);p(blood,-7,10);p(blood,-7,11);
  if(armor){
    e(wear,-3,3,6,4);poly(edge,-9,4,-7,0,-3,-1,1,0,2,3);
    r(K,-10,4,13,2);r(S,-10,4,13,1);r(G,-9,4,5,1);
    poly(wear,0,4,3,2,5,10,1,10);l(S,0,6,4,5);l(S,0,8,4,7);p(G,1,6);
    l(R,-4,0,-5,-3,-2,-4,0,-2,4,-3+s);r(blood,-4,-3,3,2);
    r(wear,-3,12,8,5);l(G,-4,14,0,15,5,14);l(M,-4,16,0,17,5,16)
  }else{
    poly(N,-9,4,-8,2,-4,-1,1,0,2,3,3,7,0,6,-1,8,-2,4,-4,5,-4,3);
    l(H,-7,2,-3,0,1,1);
    if(variant===0||variant===2){r(wear,-8,2,10,2);r(edge,-7,2,8,1);e(N,-2,-1,2);p(H,-3,-2)}
    if(variant===1){r('8f422e',-9,3,11,2);r('ca7842',-8,3,6,1);l(R,1,3,5,4,9,2+t)}
    if(variant===3){r(teal,-8,2,7,3);p(sick,-7,3);p(R,-4,4);p(blood,-5,3)}
  }
  const h=13+round(phase*1.5)-q;
  poly(dark,3,10,5,12,0,h+3,-8-q,h+2,-9-q,h,-2,h);
  l(teal,2,11,-1,h+1,-8-q,h+1);l(sick,0,h,-8-q,h);r(sick,-10-q,h-1,3,3);p(mint,-10-q,h-1);p(mint,-11-q,h+1);p(sick,-9-q,h+2);
  e(wear,3,11,3,2);l(edge,0,11,2,9,5,10);
  if(armor){l(C,0,11,2,9,5,10);r(S,0,12,7,1);p(Y,2,12);l(S,-4,h,-4,h+2)}
  if(special==='supply'){
    r('804323',5,4,9,12);r(S,6,4,8,10);r(G,5,6,10,2);r(G,5,13,10,1);
    r(D,8,5,2,9);e(Y,8,8,2);p(H,8,8);l(Y,-10,6,-6,4,1,3);gem(-6,3);
  }
  return 24
}
function machine(id,phase,wave,atk){
  const nu=id==='nu',ice=id==='bing',t=round(phase*2),q=round(4*atk),bronze='7d482c',wood='985132',copper='d07937',wood2='a05834';
  const dark=ice?'192754':nu?'173430':'5b2329',base=ice?'2f609c':nu?'337062':R,lit=ice?'76c0ff':nu?'51af90':'fc6541',rim=ice?'affdff':nu?'a1ffd8':'ffb154';
  // Timber chassis with bronze fastenings.
  for(const x of [-10,8]){
    poly(K,x-3,27,x,20,x+4,20,x+6,27);
    r(dark,x-2,25,8,2);r(base,x-1,24,6,2);r(lit,x,24,3,1);p(G,x+2,26)
  }
  poly(dark,-14,21,-8,18,9,18,15,22,13,25,-13,25);
  r(base,-13,21,27,3);r(lit,-13,21,27,1);r(S,-14,24,29,1);r(G,0,24,13,1);
  for(const x of [-12,-8,7,11])r(Y,x,22,1,1);
  r(N,-6,17,13,7);r(wood,-5,16,11,6);r(copper,-3,16,2,6);r(G,3,17,1,6);
  if(ice){
    e(dark,0,20,9,5);r(base,-8,20,17,3);r(rim,-8,19,17,1);r(G,-5,23,11,1);gem(0,21,base);
    for(let i of [-1,1]){
      poly(dark,i*4,18,i*7,13,i*10,12,i*11,5,i*14,7,i*13,15,i*7,20);
      poly(base,i*6,17,i*8,13,i*11,12,i*11,6,i*13,8,i*12,14);
      l(lit,i*6,18,i*9,16,i*12,13,i*13,8);l(Y,i*7,15,i*10,12,i*11,5);
      l(rim,i*9,11,i*7,8,i*8,4);p(I,i*9,3);p(J,i*13,3+t);
      l(base,i*8,21,i*11,19,i*15,18,i*16,15);l(lit,i*9,21,i*15,19,i*16,16);
      l(G,i*6,18,i*8,20,i*9,24);
    }
    offset(q,t-q);
    poly('122d77',-6,8,0,-3,6,8,0,17);poly('3a8fea',-5,8,0,-3,5,8,0,16);
    poly('48def6',-5,8,0,-3,0,6);poly(rim,0,-3,5,8,0,6);
    l(I,-5,8,0,-3,5,8);l(lit,-5,8,0,15,5,8);l(rim,0,6,0,14);e(I,0,7,2);
    p(I,0,-4);p(I,-5,1);p(J,8,0);
    return 28
  }
  if(nu){
    offset(-q,0);
    // Parallel bolt rails, bow limbs and winding gears.
    poly(dark,-17,6,14,8,17,13,13,15,-16,12);
    poly(wood,-18,6,14,8,15,11,-16,9);
    l(G,-16,6,14,8,15,10);l(S,-16,9,15,11);
    poly(base,-10,3,-5,1,1,2,5,8,-10,7);l(lit,-10,3,-4,1,2,2);l(G,-8,4,2,5);l(G,-8,6,2,7);
    r(dark,-9,9,16,4);r(lit,-7,9,12,1);
    l(Y,6,-2,-12+q,10,5,20);l(wood2,7,0,-10+q,10,5,19);
    for(let i=-1;i<=1;i++){
      l(i===1?S:i?K:lit,6+i,-3,6+i,0,12+i,3,13+i,8,10+i,10,12+i,13,11+i,17,5+i,22,5+i,24);
    }
    l(G,7,-3,7,0,13,3,14,7);l(Y,12,16,6,22,6,24);
    for(const y of [6,10,14]){
      const dx=q*2;
      l(K,1,y,17+dx,y+1);l(G,2,y-1,17+dx,y);
      poly(M,16+dx,y-2,23+dx,y,16+dx,y+1);l(I,16+dx,y-2,23+dx,y);p(C,17+dx,y)
    }
    r(K,-16,12,23,3);r(wood2,-16,12,24,2);r(G,-15,12,22,1);
    for(const x of [-15,-11,5,9]){r(base,x,10,2,5);p(rim,x,11)}
    gem(11,10,J);gem(-12,9,R);
    r(S,-9,14,3,6);r(G,-7,15,1,5);r(S,5,14,3,6);r(G,7,15,1,5);
    offset();
    e(K,-3,17,5);e(bronze,-3,17,4);e(G,-3,17,3);e(dark,-3,17,2);e(lit,-3,17,1);p(Y,-4,17)
  }else{
    offset(-q,round(atk*1.6));
    // Lacquered dragon cannon.
    poly(N,-17,6,-13,2,8,4,15,5,17,15,10,16,-12,14,-16,12);
    poly(dark,-16,6,-12,3,11,5,12,15,-12,13,-15,11);
    poly(base,-15,6,-12,3,12,5,12,11,-13,9);
    l(lit,-14,6,-11,4,11,6);l(rim,-11,4,-5,4);
    for(const j of [-12,-7,4,8]){
      const y=round((j+13)/11)+3;
      r(bronze,j,y,3,11);r(S,j+1,y,2,9);r(G,j+1,y,2,5);r(Y,j+1,y,1,3);
    }
    e(S,14,10,5,7);e(G,15,10,4,6);e(K,16,10,3,5);e(D,16,10,2,3);e(R,16,10,1,2);
    if(atk>.2){
      poly('ff8a32',16,6,22,4,21,7,27+q,9,22,12,23,15,16,13);poly(Y,16,7,20,7,24+q,9,20,11,16,12);e(W,17,9,2)
    }
    l(S,-15,5,-18,3,-19,0,-22,0);e('ff7232',-22,t-1,2);e(Y,-22,t-1,1);
    l(S,-2,6,0,8,5,8,3,11,-2,12,-4,10,-1,8);l(Y,0,8,3,8);p(G,1,10);
    offset();
    poly(wood2,-13,12,7,15,11,19,-14,18);l(G,-12,13,6,15,9,18);
    for(const x of [-8,7]){
      e(K,x,20,7);e(bronze,x,20,6);e(S,x,20,5);e(dark,x,20,4);
      for(let i=0;i<6;i++)l(copper,x,20,x+round(4*Math.cos(i*PI/3+atk)),20+round(4*Math.sin(i*PI/3+atk)));
      e(G,x,20,2);e(R,x,20,1);p(Y,x,19);r(Y,x-2,15,4,1);
    }
  }
  return 28
}
function bake(id,frame,act,v){
  mask.fill(null);offset();
  const a=frame*PI/4,phase=Math.sin(a),wave=Math.cos(a),atk=Math.sin(Math.PI*act/8)**2;
  const height=id==='niu'?woodenOx(phase,wave,atk):palettes[id]?hero(id,phase,wave,atk):['nu','huo','bing'].includes(id)?machine(id,phase,wave,atk):enemy(id,phase,wave,atk,v);
  let left=111,right=0,top=103,bottom=0;
  for(let i=0;i<mask.length;i++){
    if(!mask[i])continue;
    const x=i%112,y=(i/112)|0;
    if(x<left)left=x;if(x>right)right=x;if(y<top)top=y;if(y>bottom)bottom=y;
  }
  left--;right++;top--;bottom++;
  const canvas=document.createElement('canvas'),w=canvas.width=right-left+1,h=canvas.height=bottom-top+1;
  const ctx=canvas.getContext('2d'),img=ctx.createImageData(w,h),d=img.data;
  for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++){
    const q=i+j*112;
    let pix=mask[q];
    if(!pix){if(!(mask[q-1]||mask[q+1]||mask[q-112]||mask[q+112])) continue;pix=K}
    const c=parseInt(pix,16),t=((j-top)*w+i-left)*4;
    d[t]=c>>16;d[t+1]=c>>8&255;d[t+2]=c&255;d[t+3]=255;
  }
  ctx.putImageData(img,0,0);
  return {canvas,height,dx:left-56,dy:top-48-height}
}
function draw(ctx,id,x,y,size,time=0,action=0,variant=0){
  const pace=palettes[id]?6:id==='runner'?16:id==='boss'?6:10;
  const frame=((time*pace+variant*3.17)|0)&7,act=Math.max(0,Math.min(8,round(action*8)))%8,v=id==='zombie'?(variant>>>0)%4:0;
  const k=id+'/'+(act?0:frame)+'/'+act+'/'+v;
  let b=cache.get(k);
  if(!b){b=bake(id,act?2:frame,act,v);cache.set(k,b)}
  const s=size/b.height,prev=ctx.imageSmoothingEnabled;
  if(prev)ctx.imageSmoothingEnabled=false;
  ctx.drawImage(b.canvas,round(x+b.dx*s),round(y+b.dy*s),round(b.canvas.width*s),round(b.canvas.height*s));
  if(prev)ctx.imageSmoothingEnabled=true;
}
window.Sprites={draw};
})();



/* 只负责局内状态与整备。战斗在 battle.js 的派生类中推进，无需 DOM。 */
(() => {
'use strict';
const {camps,roles,U,links,relics,tactics,trials,mutations}=SiegeData;
const {min,max,floor,round,ceil}=Math;
const ids=Object.keys(U), treasures=Object.keys(relics);
const factions=['wei','shu','wu','qun'];
const stars=n=>n>=9?3:n>=3?2:1;
const growth=[0,1,1.3,1.93,2.14,2.35,2.56,2.77,3.0,3.85];
const snapshotKeys=['mode','origin','camp','phase','seed','wave','gold','souls','hp','maxHp','level',
 'toxin','kills','time','cooldown','team','bench','capacity','inventory','boons','offers','locks',
 'filter','trial','training','dps','peak','waveReport','choices','loot','trialWins','defeatedBosses',
 'awakened','recruited','peakLinks','cleared','entrySeed','mutant','strategyReroll','runId','bossNames','fireCut','scheme','devices','engineDamage','engineUses'];
const FORT='fort',LONG='endless';
class Council{
 constructor(mode=FORT,camp='shu',seed){this.reset(mode,camp,seed)}
 reset(mode=FORT,camp='shu',seed){
   if(!factions.includes(camp)||![FORT,LONG].includes(mode)) throw Error('无效开局');
   this.seed=(Number.isFinite(seed)?seed:Math.random()*0xffffffff)>>>0;
   this.runId=Date.now().toString(36)+'-'+this.seed.toString(36);
   this.drill=null;
   this.mode=this.origin=mode;
   this.camp=camp;this.phase='ready';this.wave=1;this.cleared=0;
   this.gold=130;this.souls=1;this.level=1;this.hp=this.maxHp=100;
   this.toxin=this.kills=this.time=this.cooldown=this.dps=this.peak=this.shield=0;
   this.trialWins=this.defeatedBosses=this.peakLinks=0;
   this.training=0;this.capacity=6;this.fireCut=0;this.scheme='';
   this.devices={thunder:0,ice:0,vigor:0};this.engineDamage=0;this.engineUses=0;
   this.team=[];this.bench=[];this.events=[];this.choices=[];this.loot=[];this.awakened=[];this.recruited=[];this.bossNames=[];
   this.inventory={};this.boons={};this.waveReport=null;this.strategyReroll=false;
   this.trial='';this.filter='all';this.locks=[false,false,false,false];
   const {leader,ally,third,relic}=camps[camp];
   this.team=[this._new(leader,2),this._new(ally),this._new('nu')];
   this.inventory[relic]=1;this.team[0].gear=relic;
   this.offers=[leader,third,camp==='qun'?'dian':'huang','huo'];
   this._sync();this._prepare();
   return true;
 }
 get endless(){return this.mode===LONG}
 get top(){return 531-this.height*13.4}
 get height(){return 19+this.level}
 get wallCost(){return this.level>=6?0:25+10*this.level}
 get repairCost(){return 28+min(36,max(0,this.wave-10)*2)}
 get buyCost(){return 40}
 get lessonCost(){return 55}
 get expandCost(){return this.capacity===6?80:this.capacity===7?120:0}
 get expandWave(){return this.capacity===6?3:this.capacity===7?6:0}
 get trainCost(){return 100+this.training*12}
 get maxCooldown(){return max(18,42-6*this.boon('fire'))}
 get total(){return this._total||0}
 get progress(){return !this.total?0:min(1,max(0,1-(this._left+this.enemies.length)/this.total))}
 get all(){return this.team.concat(this.bench)}
 get ended(){return this.phase==='win'||this.phase==='lose'}
 get active(){return this.phase==='ready'||this.phase==='battle'}
 get mutation(){return mutations.find(m=>m.id===this.mutant)}
 get leader(){return this.team[0]}
 get elite(){return this.enemies.find(e=>e.elite&&e.hp>0)}
 get drawings(){return this.endless?min(9,floor(this.cleared/5)):0}
 get available(){return this.drawings-Object.values(this.devices).reduce((a,b)=>a+b,0)}
 get waiting(){return this.loot.length?this.loot[0]:null}
 get maxBarrier(){return ceil(this.maxHp*.55)}
 boon(k){return this.boons[k]||0}
 find(id){return this.team.find(t=>t.id===id)||this.bench.find(t=>t.id===id)}
 deployed(id){return this.team.some(t=>t.id===id)}
 holder(key){return key?this.all.find(t=>t.gear===key):null}
 // 保存种子，重载备战存档无法刷牌或更换怪物。
 random(){
   this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0;
   return this.seed/4294967296;
 }
 shuffle(array){
   for(let i=array.length-1;i>0;i--){
     const j=floor(this.random()*(i+1));
     [array[i],array[j]]=[array[j],array[i]];
   }return array
 }
 _new(id,count=1){
   if(!this.recruited.includes(id))this.recruited.push(id);
   return {id,star:stars(count),count,awake:false,gear:'',delay:this.random()*.44,
    shots:0,damage:0,thisWave:0,frags:0,fury:0,earnings:0}
 }
 _msg(text){this.events.push({type:'msg',text})}
 _status(){return this.active?null:'请先完成结算'}
 bondsFor(team){
   const present=new Set(team.map(t=>t.id)),list=[];
   const add=(kind,key,name,members,thresholds,steps)=>{
     const count=members.filter(k=>present.has(k)).length;
     const rank=thresholds.filter(v=>count>=v).length;
     list.push({key,name,kind,ids:members,count,thresholds,steps,rank,active:rank>0,
      next:thresholds[rank]||null,desc:steps[max(0,rank-1)]})
   };
   for(const k of factions)add('camp',k,camps[k].title,ids.filter(id=>U[id].camp===k),[2,4,6],camps[k].steps);
   for(const [k,b]of Object.entries(roles))add('role',k,b.name,ids.filter(id=>U[id].role===k),[2,3],b.steps);
   for(const l of links)add('link',l.id,l.name,l.ids,[l.ids.length],[l.desc]);
   return list;
 }
 // 把效果按在阵成员重算，换人、遣返、装备和锻造不写回基础属性。
 _sync(){
   const list=this.bonds=this.bondsFor(this.team);
   this.activeBonds=list.filter(b=>b.active);
   this.peakLinks=max(this.peakLinks,this.activeBonds.length);
   const k=this.ranks=Object.fromEntries(list.map(b=>[b.key,b.rank]));
   const a=this.auras={};
   for(const t of this.team)if(t.gear)a[t.gear]=this.gearValue(t.gear,t.id)/100;
   this.mods={
    power:1+.11*this.boon('blade')+.1*k.warrior+[0,.10,.23,.39][k.shu]+(a.seal||0)+this.training*.06,
    speed:1+.10*this.boon('speed')+.10*k.gear+[0,.09,.19,.32][k.qun]+(a.tiger||0)+.12*k.beauty,
    crit:.06+[0,.12,.26][k.shot],critDamage:1.75+.30*this.boon('focus'),
    skill:1+.24*this.boon('magic')+(a.pan||0)+.32*k.kings,period:5-k.sage,
    toxin:(1-.20*k.guard)*(1-.25*k.beauty)*(1-.15*k.cold)*Math.pow(.68,this.boon('toxin')),
    siege:(1-[0,.10,.18,.26][k.wei])*(1-(a.shield||0))*(1-.12*k.twins),
    climb:[0,.10,.18,.32][k.shu],burn:[0,.16,.34,.54][k.wu],execute:k.qun*.05,
    heavy:[0,.30,.65,1.10][k.wei]+.35*this.boon('boss'),
    frozen:this.team.some(t=>t.id==='bing'&&t.awake)
   };
   this.stats=Object.fromEntries(this.team.map(t=>[t.id,this.profile(t)]));
 }
 profile(t){
   const u=U[t.id],id=t.id,m=this.mods,k=this.ranks,eq=t.gear,aw=t.awake,
    val=eq?this.gearValue(eq,id)/100:0;
   const bond=name=>!!k[name]&&links.find(b=>b.id===name).ids.includes(id);
   let hits=u.hits,burst=u.burst,armorPierce=false,skillPierce=false;
   let power=m.power,rate=m.speed,skill=m.skill,crit=m.crit,critDamage=m.critDamage;
   let heavy=m.heavy,first=0,climb=m.climb,fire=m.burn;
   if(t===this.leader)power+=.18;
   if(eq==='jian')power+=val;
   if(eq==='blade')climb+=val;
   if(eq==='spear')heavy+=val;
   if(eq==='ji')first+=val;
   if(eq==='bow')crit+=val;
   if(eq==='fan')skill+=val;
   if(eq==='horse')rate+=val;
   if(eq==='pot')fire+=val;
   if(u.role==='gear')power+=(this.auras.core||0)+k.wood*.28;
   if(u.role==='shot'&&k.arrows)armorPierce=true;
   if(bond('oath'))power+=.20;
   if(bond('tigers')){power+=.30;hits++}
   if(bond('phoenix')){skill+=.35;burst+=2}
   if(bond('twins'))heavy+=.5;
   if(bond('scheme')){crit+=.2;critDamage+=.3}
   if(bond('cure'))rate+=.25;
   if(bond('vanguard'))first+=.45;
   if(bond('inferno')){fire+=.60;burst+=2}
   if(bond('rebel'))skill+=.55;
   if(id==='zhou')fire+=aw?1.55:.90;
   if(id==='lu')fire+=.45;
   if(id==='xiang')crit+=.18;
   if(id==='dun')climb+=aw?.8:.35;
   if(id==='lubu')first+=aw?.95:.45;
   if(['zhao','nu','dian'].includes(id)||(id==='yuan'&&aw))skillPierce=true;
   if(aw)switch(id){
    case 'dun':case 'lu':burst+=3;break;
    case 'dian':case 'ma':armorPierce=true;break;
    case 'fei':case 'zhou':case 'dong':burst=12;break;
    case 'zhao':case 'zhuge':case 'meng':hits++;break;
    case 'huang':burst+=2;break;
    case 'pang':burst=9;break;
    case 'quan':critDamage+=.55;break;
    case 'ce':burst=10;break;
    case 'xiang':hits++;critDamage+=.65;break;
    case 'lubu':burst=11;break;
    case 'zhang':burst=13;break;
    case 'yuan':hits+=2;burst+=2;break;
    case 'nu':rate+=.24;burst+=3;break;
    case 'huo':fire+=.60;break;
   }
   return {power:u.power*growth[t.count]*power*(aw?1.2:1),rate,delay:u.delay/rate,crit:min(1,crit),critDamage,
      skill:skill*(u.scale||1.5)*(id==='zhao'&&aw?2:1),period:m.period,hits,burst,armorPierce,skillPierce,
      first,climb,fire,heavy,reach:aw&&id==='huo'?265:u.range||1650,
      gear:val,capBoss:u.role==='shot'&&k.arrows?.45:0};
 }
 // 只允许从未满星的阵中将士和有空位的新将中抽取。
 _eligible(filter='all'){
   const full=this.team.length>=this.capacity&&this.bench.length>=4;
   return ids.filter(id=>{
     const t=this.find(id);
     if((!t&&full)||t?.count===9)return false;
     return filter==='all'||(filter==='same'?!!t:U[id].camp===filter);
   })
 }
 drawCost(filter){return filter==='all'?6:filter==='same'?12:9}
 _pickOffer(i,pool,current){
   const exclude=this.offers.filter((id,j)=>j!==i&&id);
   let fresh=pool.filter(k=>!exclude.includes(k)&&k!==current);
   if(!fresh.length)fresh=pool.filter(k=>!exclude.includes(k));
   if(!fresh.length)fresh=pool.filter(k=>k!==current);
   if(!fresh.length)fresh=pool;
   // 全卡池下对已拥有的卡提高权重，保留新阵容机会。
   if(this.filter==='all'&&this.random()<.36){
     const familiar=fresh.filter(k=>this.find(k));
     if(familiar.length)fresh=familiar;
   }
   return fresh[floor(this.random()*fresh.length)]||null;
 }
 _deal(filter){
   let pool=this._eligible(filter);
   if(!pool.length){filter='all';pool=this._eligible()}
   this.filter=filter;
   const prior=this.offers.slice();
   this.offers=this.offers.map((id,i)=>this.locks[i]&&this.find(id)?.count!==9?id:null);
   for(let i=0;i<4;i++)if(!this.offers[i]){
     this.locks[i]=false;
     this.offers[i]=this._pickOffer(i,pool,prior[i]);
   }
 }
 lock(i){
   if(!this.active||!this.offers[i])return '此位置没有可锁定的武将';
   this.locks[i]=!this.locks[i];return true;
 }
 roll(filter=this.filter){
   if(this._status())return this._status();
   if(this.locks.every(Boolean))return '请先解锁至少一张卡';
   if(!this._eligible(filter).length)return '该卡池暂无可招募成员';
   const cost=this.drawCost(filter);
   if(this.gold<cost)return '铜钱不足';
   const prev=this.offers.slice(),last=this.filter;
   this._deal(filter);
   if(prev.every(id=>this.offers.includes(id))&&this.offers.every(id=>prev.includes(id))){
     this.offers=prev;this.filter=last;return '本次没有新卡，未扣铜钱'
   }
   this.gold-=cost;return true;
 }
 buy(i){
   if(!Number.isInteger(i)||!this.offers[i])return '请选择招募卡';
   const id=this.offers[i],ok=this._hire(id,this.buyCost);
   if(ok!==true)return ok;
   this.locks[i]=false;
   const available=this._eligible(this.filter);
   this.offers[i]=this._pickOffer(i,available.length?available:this._eligible(),id);
   this._refresh();return true;
 }
 direct(id){
   if(!U[id])return '未找到武将';
   const at=this.offers.indexOf(id);
   if(at>=0)return this.buy(at);
   const ok=this._hire(id,this.find(id)?this.lessonCost:75);
   if(ok===true)this._refresh();
   return ok;
 }
 _refresh(){
   for(let i=0;i<4;i++)if(!this.offers[i]||this.find(this.offers[i])?.count===9){
     this.locks[i]=false;
     const pool=this._eligible(this.filter);
     this.offers[i]=this._pickOffer(i,pool.length?pool:this._eligible(),this.offers[i]);
   }
 }
 _hire(id,cost){
   if(this._status())return this._status();
   const t=this.find(id);
   if(t?.count>=9)return '已达三星';
   if(!t&&this.team.length>=this.capacity&&this.bench.length>=4)return '席位已满，请先遣返守军或扩军';
   if(this.gold<cost)return '铜钱不足';
   this.gold-=cost;
   if(t){
     const prev=t.star;t.count++;t.star=stars(t.count);
     if(t.star>prev)this._msg(U[id].name+(t.star===2?' 升至二星 · 可觉醒':' 升至三星'));
   }else{
     const list=this.team.length<this.capacity?this.team:this.bench;
     list.push(this._new(id));
     if(list===this.bench)this._msg(U[id].name+' 已入后备，布阵后生效');
   }
   this._sync();return true
 }
 refund(id){const t=this.find(id);return t?t.count*27:0}
 sell(id){
   if(this._status())return this._status();
   let t=this.find(id);if(!t)return '未拥有该守军';
   const list=this.team.includes(t)?this.team:this.bench;
   if(list===this.team&&this.team.length===1)return '请至少保留一名在阵守军';
   this.gold+=this.refund(id);
   if(t.awake&&U[id].role!=='gear')this.souls++;
   list.splice(list.indexOf(t),1);
   this._sync();this._refresh();return true;
 }
 switchUnit(id,other){
   if(!this.active)return this._status();
   const t=this.find(id),b=other?this.find(other):null;
   if(!t||t===b||other&&!b)return '请选择另一名守军';
   const src=this.team.includes(t)?this.team:this.bench,dst=src===this.team?this.bench:this.team;
   if(b){
     const src2=this.team.includes(b)?this.team:this.bench;
     const i=src.indexOf(t),j=src2.indexOf(b);
     src[i]=b;src2[j]=t;
   }else{
     if(src===this.team&&this.team.length===1)return '至少保留一名守军';
     if(dst.length>=(dst===this.team?this.capacity:4))return '该区域已满，可直接选择一名守军互换';
     src.splice(src.indexOf(t),1);dst.push(t);
   }
   this._sync();return true;
 }
 promote(id){
   if(!this.active||!this.deployed(id))return '请先上阵';
   if(this.leader.id===id)return '当前已是主将';
   return this.switchUnit(id,this.leader.id)
 }
 expand(){
   if(this._status())return this._status();
   if(!this.expandCost)return '已扩至八席';
   if(this.wave<this.expandWave)return '第 '+this.expandWave+' 波开放下一席';
   if(this.gold<this.expandCost)return '铜钱不足';
   this.gold-=this.expandCost;this.capacity++;this._refresh();
   return true;
 }
 awaken(id){
   if(this._status())return this._status();
   const t=this.find(id);if(!t)return '先招募该守军';
   if(t.awake)return '已经觉醒';
   if(t.star<2)return '集齐 3 张同名卡升至二星';
   if(U[id].role==='gear'){
     if(this.gold<80)return '机关精研需要 80 文';this.gold-=80;
   }else{
     if(!this.souls)return '将魂不足，守住偶数波或挑战招魂军令';this.souls--;
   }
   t.awake=true;
   if(!this.awakened.includes(id))this.awakened.push(id);
   this.events.push({type:'awake',id});this._sync();return true
 }
 holderId(key){return this.holder(key)?.id||''}
 gearValue(key,id,level=this.inventory[key]||1){
   const r=relics[key];
   if(!r)return 0;
   const value=r.amount*(1+.35*(level-1))*(r.owners.includes(id)?1.25:1);
   return key==='bag'?round(value):round(value*10)/10;
 }
 gearText(key,id,level){
   const r=relics[key];return r.text+this.gearValue(key,id,level)+r.unit;
 }
 equip(key,id){
   if(this._status())return this._status();
   const t=this.find(id);
   if(!t||!this.inventory[key]||!relics[key])return '请先取得神器与守军';
   const owner=this.holder(key);
   if(owner===t)return '已装备此神器';
   if(owner)owner.gear=t.gear;
   t.gear=key;this._sync();return true;
 }
 unequip(key){
   if(this._status())return this._status();
   const t=this.holder(key);
   if(!t)return '此神器已在库中';
   t.gear='';this._sync();return true;
 }
 forgeCost(key){
   const lv=this.inventory[key]||0;
   return ceil([0,50,85,130,195,0][lv]*Math.pow(.8,this.boon('artisan')))
 }
 forge(key){
   if(this._status())return this._status();
   const cost=this.forgeCost(key);
   if(!cost)return this.inventory[key]?'该神器已达五阶':'尚未取得该神器';
   if(cost>this.gold)return '铜钱不足';
   this.gold-=cost;this.inventory[key]++;this._sync();return true;
 }
 wall(){
   if(this._status())return this._status();
   if(!this.wallCost)return '城墙已满级';
   if(this.gold<this.wallCost)return '铜钱不足';
   this.gold-=this.wallCost;this.level++;this.maxHp+=20;this.hp+=20;return true;
 }
 repair(){
   if(this._status())return this._status();
   if(this.hp>=this.maxHp&&!this.toxin)return '城防完好，无需修复';
   if(this.gold<this.repairCost)return '铜钱不足';
   if(this.drill)this.drill.repairs++;
   this.gold-=this.repairCost;this._heal(ceil(this.maxHp*.25));this._purge(45);return true;
 }
 train(){
   if(this._status())return this._status();
   if(!this.endless||this.wave<11)return '无尽第 11 波开放练兵';
   if(this.souls<1||this.gold<this.trainCost)return '需要 1 将魂和 '+this.trainCost+' 文';
   this.gold-=this.trainCost;this.souls--;this.training++;this.hp+=8;this.maxHp+=8;
   this._sync();return true;
 }
 engineer(key){
   if(this.phase!=='ready')return '仅可在备战阶段改造机枢';
   if(!this.drawings)return '无尽模式守住第 5 波后解锁';
   if(!Object.hasOwn(this.devices,key))return '请选择机关';
   if(this.devices[key]>=3)return '该机关已达到三阶';
   if(this.available<1)return '图纸不足，守住下个尸王波可再获图纸';
   this.devices[key]++;return true
 }
 refit(){
   if(this.phase!=='ready'||!this.drawings)return '请在无尽模式备战时调整机枢';
   if(this.available===this.drawings)return '尚未安装机关';
   if(this.gold<35)return '改装需要 35 文';
   this.gold-=35;
   for(const k of Object.keys(this.devices))this.devices[k]=0;
   return true
 }
 track(key){
   if(this._status())return this._status();
   if(key&&!SiegeData.schemes.some(s=>s.id===key))return '阵容不存在';
   this.scheme=key||'';return true
 }
 command(key){
   if(this.phase!=='ready')return '军令只可在开战前选择';
   if(key!==''&&!trials[key])return '未知军令';
   this.trial=key;return true;
 }
 _purge(n){this.toxin=max(0,this.toxin-n)}
 _guard(n){this.shield=min(this.maxBarrier,this.shield+n)}
 _heal(n,over=false){
   if(over)this._guard(max(0,this.hp+n-this.maxHp));
   this.hp=min(this.maxHp,this.hp+n);
 }
 _options(skip=[]){
   const available=tactics.filter(b=>
      !skip.includes(b.id)&&(!b.limit||this.boon(b.id)<b.limit)&&
      !(b.id==='cure'&&this.hp===this.maxHp&&!this.toxin));
   return this.shuffle(available).slice(0,3).map(b=>b.id);
 }
 rerollTactics(){
   if(this.phase!=='reward'||!this.choices.length||this.strategyReroll)return '本波无法再换策';
   if(this.gold<15)return '换策需要 15 文';
   this.gold-=15;this.choices=this._options(this.choices);this.strategyReroll=true;return true
 }
 _queueChest(n=1){
   while(n-->0){
    const queued=this.loot.length;
    const remaining=treasures.filter(id=>!this.inventory[id]);
    if(remaining.length<=queued){
      this.gold+=90;this.souls++;this._msg('神器已齐 · 折为 90 文与 1 将魂');
      continue
    }
    this.loot.push(this.shuffle(remaining).slice(0,3))
   }
 }
 pickRelic(key){
   if(this.phase!=='reward'||!this.waiting?.includes(key)||this.inventory[key])return '请选择一件神器';
   this.inventory[key]=1;this.loot.shift();
   if(this.waiting){
     let remaining=this.waiting.filter(id=>!this.inventory[id]);
     const fresh=treasures.filter(id=>!this.inventory[id]&&!remaining.includes(id));
     this.loot[0]=remaining.concat(this.shuffle(fresh)).slice(0,3)
   }
   this._afterReward();return true
 }
 pick(i){
   if(this.phase!=='reward'||this.waiting||!Number.isInteger(i)||!this.choices[i])return '请选择战策';
   const id=this.choices[i];this.choices=[];
   this.boons[id]=this.boon(id)+1;
   switch(id){
     case 'gold':this.gold+=100;break;
     case 'cure':this._heal(ceil(this.maxHp*.5));this.toxin=0;break;
     case 'steel':this.hp+=45;this.maxHp+=45;break;
     case 'fire':this.cooldown=max(0,this.cooldown-6);break;
     case 'soul':this.souls++;this.gold+=35;break;
   }
   this._sync();this._afterReward();return true
 }
 _afterReward(){
   if(this.choices.length||this.loot.length)return;
   this.wave++;this.phase='ready';this.trial='';this.strategyReroll=false;this._deal(this.filter);
   this._prepare()
 }
 continueEndless(){
   if(this.phase!=='win'||this.mode!==FORT)return '守住十波后可转入无尽';
   this.mode=LONG;this.phase='reward';return true
 }
 _complete(){
   this.cleared=this.wave;this.shield=0;
   const reward=35+(this.ranks.wood?25:0);
   this.gold+=reward;
   const soul=+(this.wave%2===0)+ +(this.wave%5===0);
   this.souls+=soul;this._heal([0,8,18][this.ranks.guard]);
   const n=+(this.wave===2||this.wave===8||this.wave%5===0)+ +(this.trial==='vault'&&this.trialResult==='won');
   this._queueChest(n);
   this.choices=this._options();
   const top=this.all.slice().sort((a,b)=>b.thisWave-a.thisWave)[0];
   this.waveReport={wave:this.wave,gold:reward,soul,chests:this.loot.length,
    bonus:this.trialResult==='won'?this.trial:'',trial:this.trialResult,
    id:top.id,damage:top.thisWave,time:round(this._waveTime),count:this._total};
   this.phase=this.wave===10&&!this.endless?'win':'reward';
 }
 // 只存整备或结算快照。局中关闭时从开战前恢复，避免半次伤害、特效和实体引用写入存档。
 snapshot(){
   if(this.phase==='battle')throw Error('战斗中沿用备战快照');
   const data={version:2};
   for(const k of snapshotKeys)data[k]=this[k];
   return JSON.parse(JSON.stringify(data));
 }
 // 来自文件和浏览器存储的对象先校验类型、枚举和结算关系，再重建战斗对象。
 static loadSlot(s){
   const require=ok=>{if(!ok)throw Error('无效的行军存档')};
   const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
   const num=(v,lo=0,hi=Number.MAX_SAFE_INTEGER)=>Number.isFinite(v)&&v>=lo&&v<=hi;
   const int=(v,lo=0,hi=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&v>=lo&&v<=hi;
   const list=(v,pool,n=pool.length)=>Array.isArray(v)&&v.length<=n&&new Set(v).size===v.length&&v.every(x=>pool.includes(x));
   const trialKeys=['',...Object.keys(trials)],tacticKeys=tactics.map(t=>t.id);
   require(obj(s)&&s.version===2&&typeof s.runId==='string'&&/^[a-z0-9-]{1,64}$/.test(s.runId));
   require(factions.includes(s.camp)&&[FORT,LONG].includes(s.mode)&&[FORT,LONG].includes(s.origin));
   require(['ready','reward','win'].includes(s.phase)&&int(s.wave,1)&&s.cleared===s.wave-Number(s.phase==='ready'));
   require(s.mode!==FORT||s.origin===FORT&&s.wave<=10);
   require(s.phase!=='win'||s.wave===10&&s.mode===FORT);
   require(int(s.seed,0,0xffffffff)&&int(s.entrySeed,0,0xffffffff)&&int(s.level,1,6)&&int(s.capacity,6,8));
   require(int(s.maxHp,1)&&int(s.hp,1,s.maxHp)&&num(s.toxin,0,100)&&num(s.time)&&num(s.cooldown,0,42)&&num(s.fireCut,0,6.001));
   for(const key of ['gold','souls','kills','training','dps','peak','trialWins','defeatedBosses','peakLinks','engineDamage','engineUses'])require(int(s[key]));
   require(typeof s.strategyReroll==='boolean'&&trialKeys.includes(s.trial)&&['all','same','craft',...factions].includes(s.filter));
   require(s.scheme===''||SiegeData.schemes.some(r=>r.id===s.scheme));
   require(s.mutant===''||mutations.some(m=>m.id===s.mutant));
   require(list(s.recruited,ids)&&list(s.awakened,ids)&&list(s.bossNames,this.bosses.map(b=>b.name)));
   require(obj(s.devices)&&obj(s.inventory)&&obj(s.boons));
   for(const [k,lv]of Object.entries(s.inventory))require(treasures.includes(k)&&int(lv,1,5));
   for(const [k,count]of Object.entries(s.boons)){
     const entry=tactics.find(t=>t.id===k);require(entry&&int(count,1,entry.limit||s.cleared))
   }
   require(Array.isArray(s.team)&&s.team.length>=1&&s.team.length<=s.capacity&&Array.isArray(s.bench)&&s.bench.length<=4);
   for(const u of [...s.team,...s.bench]){
     require(obj(u)&&s.recruited.includes(u.id)&&int(u.count,1,9)&&u.star===stars(u.count)&&typeof u.awake==='boolean');
     require(!u.awake||u.star>=2&&s.awakened.includes(u.id));
     require(u.gear===''||treasures.includes(u.gear)&&Object.hasOwn(s.inventory,u.gear));
     require(num(u.delay,-1,10));
     for(const key of ['shots','damage','thisWave','frags','fury','earnings'])require(int(u[key]))
   }
   require(Array.isArray(s.offers)&&s.offers.length===4&&s.offers.every(k=>k===null||ids.includes(k)));
   require(Array.isArray(s.locks)&&s.locks.length===4&&s.locks.every(x=>typeof x==='boolean'));
   require(list(s.choices,tacticKeys,3)&&Array.isArray(s.loot)&&s.loot.length<=2);
   for(const row of s.loot)require(list(row,treasures,3)&&row.length&&row.every(key=>!s.inventory[key]));
   if(s.phase==='ready')require(!s.loot.length&&!s.choices.length);
   else require(s.choices.length===3);
   const r=s.waveReport;
   if(!s.cleared)require(r===null);
   else{
     require(obj(r)&&r.wave===s.cleared&&ids.includes(r.id)&&trialKeys.includes(r.bonus)&&['','won','failed'].includes(r.trial));
     for(const key of ['gold','soul','chests','damage','time','count'])require(int(r[key]))
   }
   return this.restore(s)
 }
 static restore(data){
   if(!data||data.version!==2||!['ready','reward','win','lose'].includes(data.phase)||
      !factions.includes(data.camp)||![FORT,LONG].includes(data.mode)||
      !Number.isSafeInteger(data.wave)||data.wave<1||!/^[a-z0-9-]+$/.test(data.runId))throw Error('存档格式不符');
   const g=new this(data.mode,data.camp,1);
   const clean=JSON.parse(JSON.stringify(data));
   for(const k of snapshotKeys)if(clean[k]!==undefined)g[k]=clean[k];
   const roster=g.all,eq=roster.map(t=>t.gear).filter(Boolean);
   if(!g.devices||Object.keys(g.devices).length!==3||Object.keys(SiegeData.engines).some(k=>!Number.isInteger(g.devices[k])||g.devices[k]<0||g.devices[k]>3)||g.available<0||
     !g.team.length||g.team.length>g.capacity||g.capacity<6||g.capacity>8||g.bench.length>4||
     new Set(roster.map(t=>t.id)).size!==roster.length||new Set(eq).size!==eq.length||
     roster.some(t=>!ids.includes(t.id)||t.count<1||t.count>9||t.star!==stars(t.count))||
     eq.some(key=>!g.inventory[key])||Object.keys(g.inventory).some(key=>!treasures.includes(key)||g.inventory[key]<1||g.inventory[key]>5)||
     g.offers.length!==4||g.offers.some(id=>id&&!ids.includes(id))||
     g.choices.some(key=>!tactics.some(t=>t.id===key))||
     g.loot.some(p=>p.some(key=>!treasures.includes(key)))||
     g.gold<0||g.souls<0||g.level>6||g.level<1)throw Error('存档数据不完整');
   g.events=[];g._sync();
   g.plan=this.plan?.(g.wave,g.endless,g.mutant)||g.plan;
   if(g.phase==='ready'){
     const savedSeed=g.seed;
     g.seed=g.entrySeed;g._prepare();g.seed=savedSeed;
   }else{g.enemies=[];g._stack=[];g.pile=0;g.focusId=null;g.shield=0}
   return g
 }
}
window.SiegeCouncil=Council;
})();


/* 战斗循环。坐标统一按 1440×600、脚底中心计算。时间以游戏秒计。 */
(() => {
'use strict';
const {U,trials,mutations,engines}=SiegeData;
const {min,max,abs,floor,ceil,round,hypot}=Math;
const BASE=531,WALL=445,METER=13.4;
const HP=[252,369,522,705,924,1240,1630,1985,2520,3060];
const N=[94,109,118,128,134,143,149,161,177,192];
const FOES={
  zombie:[1,102,41,1],runner:[.7,179,29,1],armor:[2.2,82,51,2],
  witch:[1.4,95,46,2],boss:[1,71,102,30],
  supply:[1,88,75,0],spirit:[1,76,81,0],vault:[1,68,94,0]
};
const bosses=[
 {name:'裂城尸王',desc:'近身重击，间歇怒吼震损城防',tone:'#ff8042'},
 {name:'瘟疫尸后',desc:'每隔 4 秒向城中喷吐尸毒',tone:'#a9ff63'},
 {name:'玄甲尸王',desc:'生命在半数以上时减伤 34%',tone:'#73bdff'},
 {name:'血煞尸王',desc:'每次发出血咒时汲取守军屏障',tone:'#ff4b92'}
];
const slots=[];
for(let d=0;slots.length<300;d++){
 for(let j=0;j<=min(d,10);j++)slots.push({col:d-j,row:j})
}
const move=e=>e.freeze>0?0:e.slow>0?.52:1;
const clamp=(v,a,b)=>min(max(v,a),b);
const eliteType=t=>t==='boss'||!!trials[t];
function waveDesign(w,endless,mutation){
 const n=max(0,w-10), extra=endless&&w>1?1:0;
 // 无尽压力由生命、攻城、异变和尸王成长共同推动。同屏人数设上界，波次不限。
 const hpBase=w<=10?HP[w-1]:HP[9]*(1+.16*n+.016*n*n+.00085*n*n*n+.000032*n**4);
 const hp=round(hpBase*(extra&&w<=10?1.03:1));
 const count=(N[w-1]||min(218,192+2*n))+(mutation==='swarm'?32:0);
 const interval=16.6+min(14.4,w*1.46)-min(5,n*.19);
 const speed=1.30+min(n*.012,.35);
 const attack=(1+.065*n+.0015*n*n)*(mutation==='fury'?1.5:1);
 const bossIndex=(max(1,floor(w/5))-1)%4;
 return {hp,count,interval,speed,attack,bossIndex,boss:w%5===0?bosses[bossIndex]:null}
}
class SiegeGame extends SiegeCouncil{
 _prepare(){
   this.entrySeed=this.seed;
   this.mutant=this.endless&&this.wave>1?mutations[(this.wave-2)%mutations.length].id:'';
   this.plan=waveDesign(this.wave,this.endless,this.mutant);
   this.enemies=[];this._stack=[];this._seq=0;
   this._total=this._left=this.plan.count;
   this._spawnWait=.48;this._waveTime=this._siege=this.pile=this._clock=this._damaged=this.dps=0;
   this._boss=false;this.focusId=null;this.trialResult='';this.shield=0;
   this.aurasTimed={};this.attrition=0;this.rage=false;
   this.nextEngine=Object.fromEntries(Object.entries(engines).map(([k,d])=>[k,d.first]));
   for(const t of this.all){t.thisWave=0;t.fury=0}
   for(let i=0;i<35;i++){
     const e=this._spawn(true);
     if(i<10){
       this._stack.push(e);e.climbing=true;
       const p=this._place(e,i);e.x=p.x;e.y=p.y;
       this.pile=max(this.pile,(BASE-e.y+e.size)/METER);
     }else e.x=WALL+148+33*(i-10)+this.random()*24;
   }
 }
 start(){
   if(this.phase!=='ready')return '请先完成本轮整备';
   this.phase='battle';this.shield=0;
   if(this.ranks.oath)this._guard(28);
   if(this.ranks.rebel)this._guard(18);
   if(this.trial){this.trialResult='queued';this._total++;this._left++}
   return true
 }
 focus(id){
   if(this.phase!=='battle')return false;
   const target=this.enemies.find(e=>e.id===id&&e.hp>0);
   this.focusId=target&&id!==this.focusId?id:null;
   return true
 }
 cast(){
   if(this.phase!=='battle')return '开战后方可施放';
   if(this.cooldown>0)return '天火冷却中';
   if(!this.enemies.length)return '暂无目标';
   if(this.drill)this.drill.casts++;
   this.cooldown=this.maxCooldown;this.fireCut=0;this._purge(25);
   const impact={type:'cast',fallen:[]};this.events.push(impact);
   for(const e of this.enemies){
     let dmg=e.elite?e.maxHp*.28:e.hp;
     if(!e.elite&&this.mutant==='ember'&&!e.scorched){e.scorched=true;dmg=min(dmg,.75*e.maxHp)}
     this._hit(e,dmg,'#ffb045',null,false);
     if(!e.hp&&!e.elite)impact.fallen.push({id:e.id,type:e.type,x:e.x,y:e.y,size:e.size,climbing:e.climbing});
   }
   this._clean();return true
 }
 _spawn(initial=false,special=''){
   const w=this.wave,r=this.random(),m=this.mutant;
   let type=special||'zombie';
   if(!special){
     const chance=(w>=3?.045+min(w,15)*.004:0)+(m==='mist'?.10:0);
     const armored=.09+min(w,14)*.012+(m==='plate'?.175:0);
     if(!initial&&w%5===0&&!this._boss&&this._left<=this._total*.6){
       type='boss';this._boss=true;
       this._msg(this.plan.boss.name+'现身 · 点击集火');
     }else if(r<chance)type='witch';
     else if(r<chance+armored)type='armor';
     else if(r<chance+armored+.17+(m==='rush'?.18:0))type='runner';
   }
   const [v,s,h,gold]=FOES[type],elite=eliteType(type),boss=type==='boss',trial=trials[type];
   let scale=trial?trial.hp:boss?(w===5?21:30+min(max(0,w-10),60)*.55):v;
   if(!elite&&m==='frost')scale*=1.22;
   const depth=elite?8:round(this.random()*26-13);
   const hp=max(1,round(this.plan.hp*scale));
   const e={id:++this._seq,type,elite,boss,trial:!!trial,name:trial?.foe||(boss?this.plan.boss.name:''),
     x:trial?940:1450+this.random()*16,y:BASE+depth,hp,maxHp:hp,size:elite?h:round(h+depth*.18+this.random()*4-2),
     gold,speed:s*this.plan.speed*(elite?1:.85+this.random()*.30)*(m==='rush'&&!elite?1.28:1),
     depth,climbing:false,slow:0,freeze:0,flash:0,burn:0,venom:0,hex:0,hexFor:0,
     timer:trial?13:0,pulse:4,jitter:this.random()*8-4,dots:[]};
   this.enemies.push(e);this._left--;return e
 }
 _place(e,i){
   const {row,col}=slots[i];return {x:WALL+18+col*29+e.jitter,y:BASE-row*32+e.depth*.42}
 }
 _breach(damage,pierce=false){
   const block=pierce?0:min(damage,this.shield);
   this.shield-=block;damage-=block;
   this.hp=max(0,this.hp-damage);
   this.events.push({type:'breach',x:WALL,y:this.top,damage,block});
   if(!this.hp)this.phase='lose';
 }
 _hit(e,power,color,t,show=true,crit=false,execute=0){
   if(e.hp<=0)return;
   let damage=min(max(0,round(power)),e.hp);
   if(!e.elite&&e.hp-damage<=execute*e.maxHp)damage=e.hp;
   if(!damage)return;
   e.hp-=damage;e.flash=.095;this._damaged+=damage;
   if(t){t.damage+=damage;t.thisWave+=damage}
   const x=e.x,y=e.y-e.size*.62;
   if(show)this.events.push({type:'hit',target:e.id,x,y,damage,color,crit});
   if(e.hp<=0){
     this.kills++;this.gold+=e.gold;
     if(t)t.frags++;
     if(e.boss){
       this.defeatedBosses++;
       if(!this.bossNames.includes(e.name))this.bossNames.push(e.name);
       this._msg('击退'+e.name);
     }
     if(e.trial){
       this.trialResult='won';this.trialWins++;
       if(e.type==='supply')this.gold+=105;
       if(e.type==='spirit')this.souls++;
       this._msg('军令达成 · '+trials[e.type].desc)
     }
     this.events.push({type:'kill',x,y,gold:e.gold,elite:e.elite});
   }
 }
 _clean(){
   if(!this.enemies.some(e=>e.hp<=0))return;
   this.enemies=this.enemies.filter(e=>e.hp>0);
   if(this.focusId&&!this.enemies.some(e=>e.id===this.focusId))this.focusId=null;
   // 上层尸兵优先填补同一列的空位；下坠动画由下一帧的速度推进。
   const a=this._stack,alive=a.reduce((n,e)=>n+(e.hp>0),0);
   for(let i=0;i<alive;i++){
     if(a[i].hp>0)continue;
     const s=slots[i];let index=-1,cost=Infinity;
     for(let j=i+1;j<a.length;j++){
       if(a[j].hp<=0)continue;
       const p=slots[j],score=abs(p.col-s.col)*2+abs(p.row-s.row);
       if(score<cost){index=j;cost=score}
       if(cost===1)break;
     }
     [a[i],a[index]]=[a[index],a[i]];
   }
   a.length=alive;if(!alive)this.pile=0;
 }
 _dot(e,power,t,poison=false){
   if(power<=0||e.hp<=0)return;
   const total=round(power);
   if(total<1)return;
   e[poison?'venom':'burn']=2;
   e.dots.push({remain:total,ticks:4,clock:.5,t,poison});
 }
 _effects(e,dt){
   e.flash=max(0,e.flash-dt);e.slow=max(0,e.slow-dt);e.freeze=max(0,e.freeze-dt);
   e.burn=max(0,e.burn-dt);e.venom=max(0,e.venom-dt);
   e.hexFor=max(0,e.hexFor-dt);if(!e.hexFor)e.hex=0;
   for(let i=e.dots.length-1;i>=0;i--){
     const d=e.dots[i];d.clock-=dt;
     if(d.clock>1e-7)continue;
     const damage=round(d.remain/d.ticks);
     this._hit(e,damage,d.poison?'#b7ed51':'#ff8239',d.t,false);
     d.clock+=.5;d.remain-=damage;if(--d.ticks===0)e.dots.splice(i,1);
     if(e.hp<=0)break;
   }
 }
 _advance(dt){
   let witches=0,siege=0,peak=0;
   const n=this._stack.length;
   let edge=WALL+25+(slots[n].row+slots[n].col)*29;
   for(const e of this.enemies){
     if(e.hp<=0)continue;
     this._effects(e,dt);if(e.hp<=0)continue;
     if((e.type==='witch'||e.type==='spirit')&&e.x<WALL+260)witches+=e.trial?3:1;
     if(e.climbing){
       if(this.mutant==='hunger'){
         e.regen=(e.regen||0)+e.maxHp*.015*dt;
         if(e.regen>=1){e.hp=min(e.maxHp,e.hp+floor(e.regen));e.regen%=1}
       }
       continue
     }
     e.x-=e.speed*dt*move(e);
     if(e.elite){
       if(e.trial){
         e.timer-=dt;
         if(e.timer<=0){
           this.trialResult='failed';e.hp=0;this._breach(15);
           this._msg('军令逾期 · 敌将脱逃，冲击城墙 15 点');
           if(this.phase==='lose')return;
           continue
         }
       }
       if(e.boss){
         e.pulse-=dt;
         if(e.pulse<=0){
           e.pulse+=4;
           const i=this.plan.bossIndex;
           if(i===0)siege+=min(16,3+floor(this.wave/5))/dt;
           if(i===1)this.toxin+=14*this.mods.toxin;
           if(i===3){this.shield=max(0,this.shield-12);e.hp=min(e.maxHp,e.hp+ceil(e.maxHp*.04))}
           if(i!==2)this.events.push({type:'pulse',x:e.x,y:e.y-58,tone:this.plan.boss.tone})
         }
       }
       const front=WALL+(e.trial?102:69);
       if(e.x<=front){
         e.x=front;
         if(!e.freeze){
           siege+=e.boss?(this.wave===5?6:9):trials[e.type].drain;
           if(this.mutant==='hunger')e.regen=(e.regen||0)+e.maxHp*.015*dt;
           if(e.regen>=1){e.hp=min(e.maxHp,e.hp+floor(e.regen));e.regen%=1}
         }
       }
     }else if(e.x<=edge){e.climbing=true;this._stack.push(e)}
   }
   for(let i=0;i<this._stack.length;i++){
     const e=this._stack[i];if(e.hp<=0)continue;
     const p=this._place(e,i),step=dt*185*move(e);
     e.x+=clamp(p.x-e.x,-step,step);
     const f=min(BASE,p.y+max(0,e.x-p.x)*1.04);
     e.y+=clamp(f-e.y,-step*1.16,dt*320);
     peak=max(peak,BASE-e.y+e.size);
   }
   this.pile=clamp(peak/METER,0,this.height);
   if(this.pile>=this.height)siege+=7+max(0,this._stack.length-40)*.30;
   this._siege+=siege*this.plan.attack*this.mods.siege*dt;
   if(this._siege>=3){
     const loss=floor(this._siege);this._siege-=loss;this._breach(loss);
     if(this.phase==='lose')return;
   }
   const load=this.pile/this.height;
   const toxin=(load>=.50?load*4.5:0)+witches*1.4*(this.ranks.cure?.5:1);
   this.toxin+=dt*toxin*this.mods.toxin*(this.mutant==='mist'?1.5:1);
   if(this.toxin>=100){
     this.toxin=0;this._msg('尸毒爆发 · 城防受损');this._breach(ceil(this.maxHp*.15),true);
   }
   // 极限波防止补血与控制形成永久僵局。
   if(this._waveTime>58){
     if(!this.rage){this.rage=true;this._msg('久战惊变 · 尸潮狂暴')}
     this.attrition+=(this._waveTime-58)*dt*.024;
     if(this.attrition>=.05){this.attrition-=.05;this._breach(ceil(this.maxHp*.05),true)}
   }
 }
 _signal(t){
   const a=t.awake,b=this.aurasTimed;
   const order=(key,bonus,dur)=>{b[key]={amount:bonus,end:this.time+dur}};
   switch(t.id){
     case 'cao':order('wei',a?.30:.18,3);if(a)order('pierce',1,3);break;
     case 'xu':this._guard(a?8:4);break;
     case 'zhen':this._purge(a?10:5);if(a)this._heal(4);break;
     case 'liu':this._heal(a?6:3,true);if(a)order('shu',.2,3);break;
     case 'quan':order('wu',a?.28:.15,3);break;
     case 'da':this._guard(a?7:4);this._purge(a?6:3);break;
     case 'xiao':{
       order('wind',a?.26:.16,2.5);
       const delta=min(this.cooldown,1.2,6-this.fireCut);
       if(a&&delta>0){this.cooldown-=delta;this.fireCut+=delta}
       break
     }
     case 'diao':this._purge(5);break;
     case 'hua':this._heal(a?9:5,a);this._purge(a?10:6);break;
     case 'jia':if(a)this._purge(6);break;
     case 'gan':case 'niu':{
       const n=(t.id==='gan'?2+2*this.ranks.vanguard:3)+(a?2:0);
       this.gold+=n;t.earnings+=n;
       if(a&&t.id==='niu')this._heal(2);break;
     }
   }
   if(t.gear==='bag'){const n=round(this.gearValue('bag',t.id));this._heal(n);this._purge(n)}
 }
 signal(k){const b=this.aurasTimed[k];return b&&this.time<b.end?b.amount:0}
 _control(e,t,skill,s){
   const a=t.awake;
   let slow=t.gear==='orb'?s.gear*100:0,ice=0,hex=0,duration=3;
   if(t.id==='guo'||t.id==='bing')slow=max(slow,2);
   if(t.id==='pang'&&a)hex=.20;
   if(skill)switch(t.id){
     case 'dun':ice=.8;break;
     case 'liao':ice=a?2:1.3;break;
     case 'guo':hex=a?.40:.22;if(a)ice=1.6;break;
     case 'zhen':slow=max(slow,2);break;
     case 'fei':ice=a?1.8:1.2;hex=a?.38:.20;break;
     case 'zhuge':ice=.7;break;
     case 'pang':hex=a?.40:.25;duration=4;break;
     case 'gan':if(a)ice=1;break;
     case 'diao':ice=a?1.8:1;if(a){hex=.3;duration=4}break;
     case 'dong':this._guard(1);break;
     case 'zhang':if(a)ice=1.1;break;
     case 'meng':ice=.7;break;
     case 'bing':ice=a?2.4:1.6;break;
   }
   const resist=(e.elite?.35:1)*(this.mutant==='frost'?.5:1)*(this.ranks.cold&&['zhen','bing'].includes(t.id)?1.35:1);
   e.slow=max(e.slow,slow*resist);e.freeze=max(e.freeze,ice*resist);
   if(hex>0&&hex>=e.hex){e.hex=hex;e.hexFor=duration}
 }
 _attack(t){
   const id=t.id,u=U[id],a=t.awake,s=this.stats[id],m=this.mods;
   const targets=this.enemies.filter(e=>e.hp>0&&e.x<1400);
   if(!targets.length)return false;
   const priority=e=>e.id===this.focusId?-10000:e.x+(e.y-BASE)*.57-
     (u.first==='elite'?(e.elite?2500:e.type==='armor'?1100:0):0)-
     (u.first==='witch'&&(e.type==='witch'||e.type==='spirit')?1900:0);
   targets.sort((x,y)=>priority(x)-priority(y));
   const first=targets[0],skill=++t.shots%s.period===0;
   const event={type:'attack',id,x:first.x,y:first.y-first.size*.58,skill,awake:a,points:[]};
   this.events.push(event);
   if(skill)this._signal(t);
   const cap=skill?s.burst:s.hits;
   let strength=s.power*(skill?s.skill:1)*(1+this.signal('shu'));
   if(this.hp*2<this.maxHp)strength*=1+.4*this.boon('power');
   if(id==='ce')strength*=1+t.fury*(a?.18:.1);
   if(a&&((id==='xu'&&this.shield>0)||(id==='dong'&&this.shield>10)))strength*=id==='xu'?1.45:1.5;
   const piercing=s.armorPierce||(skill&&s.skillPierce)||this.signal('pierce');
   let hits=0;
   for(const e of targets){
     if(hits>=cap)break;
     if(hypot(e.x-first.x,e.y-first.y)>s.reach*(skill?1.8:1))continue;
     const heavy=e.elite||e.type==='armor';
     let p=strength*(hits===0?1+s.first:skill||id==='yuan'?1:.78);
     if(e.climbing)p*=1+s.climb;
     if(heavy){
       p*=1+s.heavy+(e.elite?s.capBoss:0);
       if(id==='dian')p*=a?2.6:1.7;
       if(id==='huang')p*=2;
       if(id==='zhang'&&skill)p*=1.7;
       if(id==='guan'&&a&&e.elite)p*=1.60;
     }
     if(id==='ma'&&(!e.climbing||heavy))p*=a?1.85:1.4;
     if(id==='meng'&&e.climbing&&skill)p*=a?3:2;
     if(id==='jia'&&(e.type==='witch'||e.type==='spirit'))p*=2;
     if(id==='sima'&&skill){
       p*=2-e.hp/e.maxHp;
       if(a)p+=min(3*p,.12*(e.maxHp-e.hp));
     }
     if(e.slow||e.freeze){
       if(this.ranks.frost)p*=1.26;
       if(e.freeze&&m.frozen)p*=1.25;
       if(!skill&&a&&id==='liao')p*=2;
     }
     if(e.burn){
       if(id==='lu')p*=a?2:1.45;
       if(this.ranks.river)p*=1.22
     }
     if(e.type==='armor'&&!piercing&&['warrior','shot','gear'].includes(u.role))
       p*=this.mutant==='plate'&&!skill?.51:.76;
     if(e.boss&&this.plan.bossIndex===2&&e.hp>e.maxHp*.5)p*=.66;
     if(e.hex)p*=1+e.hex;
     const crit=(skill&&a&&id==='huang')||this.random()<s.crit+this.signal('wu');
     if(crit)p*=s.critDamage;
     const execute=max(m.execute,id==='guan'&&a?.28:0);
     this._control(e,t,skill,s);
     if(hits<5)event.points.push([e.x,e.y-e.size*.58]);
     this._hit(e,p,u.color,t,hits<2,crit,execute);
     if(e.hp>0&&skill){
       if(id==='zhuge'&&a)this._hit(e,p*.7,'#b8fbff',t,!hits);
       if(!hits&&t.gear==='book'){
         this._hit(e,p*s.gear,'#f2a1ff',t,true);
         event.lightning=true
       }
     }
     if(e.hp>0){
       if(s.fire>0)this._dot(e,p*s.fire,t);
       if(id==='jia')this._dot(e,p*(a?1.8:1),t,true);
     }
     hits++;
   }
   if(id==='ce')t.fury=skill?(a?2:0):t.fury+1;
   return true
 }
 // 城门机枢使用独立计时器，不占武将席位，也不受攻速羁绊影响。
 _engines(){
   for(const [key,d]of Object.entries(engines)){
     const rank=this.devices[key];
     if(!rank||this._waveTime+1e-6<this.nextEngine[key])continue;
     const v=d.levels[rank-1],w=d.bonus[rank-1];
     const event={type:'engine',key,tone:d.color,points:[]};
     if(key==='vigor'){
       this._heal(ceil(this.maxHp*v/100),true);this._purge(w);
     }else{
       if(key==='thunder'&&this.plan.boss&&!this._boss)continue;
       const targets=this.enemies.filter(e=>e.hp>0&&e.x<=1400);
       if(!targets.length)continue;
       if(key==='thunder'){
         targets.sort((a,b)=>Number(b.boss)-Number(a.boss)||Number(b.elite)-Number(a.elite)||b.hp-a.hp);
         for(const e of targets.slice(0,6)){
           event.points.push([e.x,e.y-e.size*.53]);
           const prev=e.hp;
           this._hit(e,e.maxHp*(e.elite?w:v)/100,d.color,null,true);
           this.engineDamage+=prev-e.hp
         }
       }else{
         for(const e of targets){
           const resist=(e.elite?.35:1)*(this.mutant==='frost'?.5:1);
           e.freeze=max(e.freeze,v*resist);
           if(e.hex<=w/100){e.hex=w/100;e.hexFor=3}
         }
       }
     }
     this.engineUses++;this.nextEngine[key]=this._waveTime+d.period;
     this.events.push(event);
   }
 }
 _step(dt){
   this.time+=dt;this._waveTime+=dt;
   this.cooldown=max(0,this.cooldown-dt);this._spawnWait-=dt;
   if(this.trialResult==='queued'&&this._waveTime>=3.5){
     this.trialResult='active';this._spawn(false,this.trial);this._msg(trials[this.trial].foe+' · 限时 13 秒')
   }
   const normalLeft=this._left-(this.trialResult==='queued'?1:0);
   if(normalLeft>0&&this._spawnWait<=0){
     const flank=normalLeft>18&&this.random()<.24;
     const pack=min(normalLeft,(flank?11:3)+floor(this.random()*5));
     for(let i=0;i<pack;i++){const e=this._spawn();e.x+=i*(flank?12:22)}
     this._spawnWait+=pack*this.plan.interval/(this.plan.count-35);
   }
   this._advance(dt);
   if(this.phase==='lose')return;
   if(this.drawings)this._engines();
   const bonus=1+this.signal('wei')+this.signal('wind');
   for(const t of this.team){
     t.delay-=dt*this.stats[t.id].rate*bonus;
     if(t.delay<=0){
       if(this._attack(t))t.delay+=U[t.id].delay;
       else t.delay=0
     }
   }
   this._clean();
   this._clock+=dt;
   if(this._clock>=1-1e-8){this.dps=round(this._damaged/this._clock);this.peak=max(this.dps,this.peak);this._clock=this._damaged=0}
   if(!this.enemies.length&&!this._left)this._complete()
 }
 tick(dt){
   while(this.phase==='battle'&&dt>1e-9&&Number.isFinite(dt)){
     const step=min(dt,1/30);this._step(step);dt-=step
   }
 }
}
SiegeGame.units=U;SiegeGame.bosses=bosses;SiegeGame.plan=waveDesign;
window.SiegeGame=SiegeGame;
})();

/* 尸王试炼。固定整备局面，使用与正式战局相同的卡牌、羁绊、战斗和随机数规则。 */
(() => {
'use strict';
const cases=[
 {id:'redcliffs',name:'赤壁借风',camp:'wu',wave:5,boss:'boss',scheme:'embers',
  tip:'周瑜引燃，陆逊追击。试试花将魂觉醒陆逊，集火裂城尸王，留住天火。',
  team:[['quan',3,true,'bow'],['zhou',3,true,'fan'],['lu',3],['ce',2],['da',1],['nu',1]],
  offers:['lu','zhou','ce','huo'],items:{bow:1,fan:1,pot:1},boons:{speed:1,blade:1,boss:1,magic:1},
  gold:125,souls:1,level:2,devices:[0,0,0],training:0,
  goals:[['剩余城防至少 90%',g=>g.hp>=.9*g.maxHp],['不施放天火',g=>!g.drill.casts]]},
 {id:'miasma',name:'华佗破疫',limit:35,camp:'qun',wave:10,boss:'queen',scheme:'lightning',
  tip:'华佗和贾诩压制毒师。把青囊交给华佗，趁尸后现身集火，留意结算时的尸毒。',
  team:[['lubu',8,true,'ji'],['diao',4,true,'pan'],['zhang',6,true,'book'],['jia',3,true],['hua',3],['zhuge',3],['huang',5,true,'bow'],['nu',3]],
  offers:['lubu','zhang','huang','hua'],items:{ji:2,pan:1,book:1,bag:1,bow:1},boons:{magic:2,speed:2,boss:2,blade:2,fire:1},
  gold:150,souls:1,level:3,devices:[0,0,0],training:0,toxin:76,
  goals:[['未修墙且结算尸毒不超过 20%',g=>!g.drill.repairs&&g.toxin<=20],['35 秒内清场',(g,d)=>g.time<=d.limit+1e-6]]},
 {id:'vanguard',name:'五虎破甲',limit:40,camp:'shu',wave:15,boss:'iron',scheme:'vow',
  tip:'先集火守宝尸将，再迎战玄甲尸王。给张飞锻造蛇矛，或把机枢改成两阶雷弩。',
  team:[['liu',8,true,'seal'],['guan',9,true,'horse'],['fei',9,true,'spear'],['zhao',8,true,'pot'],['ma',8,true],['huang',9,true,'bow'],['zhuge',4,true,'fan'],['nu',7]],
  offers:['liu','zhao','ma','nu'],items:{seal:2,horse:1,spear:1,pot:1,bow:1,fan:1},boons:{magic:4,speed:2,boss:3,blade:2,fire:2,steel:1},
  gold:155,souls:2,level:4,devices:[1,1,0],training:1,trial:'vault',
  goals:[['完成夺宝军令',g=>g.trial==='vault'&&g.trialResult==='won'],['40 秒内清场',(g,d)=>g.time<=d.limit+1e-6]]},
 {id:'laststand',name:'虎卫决战',limit:38,camp:'wei',wave:20,boss:'blood',scheme:'frostwall',
  tip:'血煞尸王会吸取屏障。将虎符交给曹操，强化震天雷弩，天火留给重甲尸群。',
  team:[['cao',9,true,'jian'],['dun',9,true,'blade'],['guo',9,true,'fan'],['sima',9,true,'book'],['dian',9,true,'ji'],['xu',9,true,'shield'],['huang',9,true,'bow'],['nu',9,true]],
  offers:['bing','zhen','liao','niu'],items:{jian:2,blade:1,fan:1,book:1,ji:1,shield:1,bow:1,tiger:2},boons:{fire:4,speed:4,boss:3,magic:3,blade:3,focus:2},
  gold:235,souls:2,level:4,devices:[2,1,0],training:1,
  goals:[['结算时城防全满',g=>g.hp===g.maxHp],['38 秒内清场',(g,d)=>g.time<=d.limit+1e-6]]}
];
const get=id=>cases.find(d=>d.id===id);
function create(id){
 const d=get(id);
 if(!d)throw Error('未知的试炼');
 const g=new SiegeGame('endless',d.camp,214003+d.wave);
 g.wave=d.wave;g.cleared=d.wave-1;g.capacity=d.team.length;
 g.recruited=[];g.awakened=[];
 g.team=d.team.map(([key,count,awake=false,gear=''])=>{
  const t=g._new(key,count);
  t.awake=awake;t.gear=gear;if(awake)g.awakened.push(key);
  return t
 });
 g.gold=d.gold;g.souls=d.souls;g.level=d.level;g.training=d.training;
 g.toxin=d.toxin||0;g.trial=d.trial||'';
 g.hp=g.maxHp=100+(d.level-1)*20+(d.boons.steel||0)*45+g.training*8;
 g.boons={...d.boons};g.inventory={...d.items};g.offers=d.offers.slice();g.scheme=d.scheme;
 [g.devices.thunder,g.devices.ice,g.devices.vigor]=d.devices;
 g.drill={id,casts:0,repairs:0};g._sync();g._prepare();
 return g
}
function results(g){
 const passed=g.phase==='reward',d=get(g.drill.id);
 const goals=[['击退尸王并守住本波',passed],...d.goals.map(([text,condition])=>[text,passed&&condition(g,d)])];
 return {passed,goals,stars:goals.filter(x=>x[1]).length,seconds:Math.ceil(g.time*10-1e-6)/10}
}
window.SiegeDrills={cases,get,create,results};
})();

// 虎牢关 · 静态像素层按城墙高度缓存，火把、旗帜、瘴气和角色独立更新。
(() => {
'use strict';
const {floor,round,sin,cos,max,min,abs,PI}=Math;
const $=s=>document.querySelector(s);
const cv=$('#field'),ctx=cv.getContext('2d',{alpha:false});
const dawn=new Image(),dusk=new Image();
dawn.src=ASSETS.night;dusk.src=ASSETS.eclipse;
let camp=SiegeData.camps.shu;
const compact=v=>v>1e5?(v/1e4).toFixed(1)+'万':v;
const tile=document.createElement('canvas'); tile.width=720;tile.height=300;
const p=tile.getContext('2d');
let seed=8,level=-1,torchY=0,topY=0;
function rand(){ seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296 }
const int=n=>floor(rand()*n),one=a=>a[int(a.length)];
function box(x,y,w,h,c,q=p){q.fillStyle=c;q.fillRect(round(x),round(y),round(w),round(h))}
function line(c,x,y,u,v,w=1,q=p){
 const n=max(1,abs(u-x),abs(v-y));
 for(let i=0;i<=n;i++)box(x+i/n*(u-x),y+i/n*(v-y),w,w,c,q)
}
function glow(q,x,y,r,c){
 let g=q.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');
 q.fillStyle=g;q.fillRect(x-r,y-r,2*r,2*r);
}
function shade(q,y,a,b,h,w=1440){
 let g=q.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);box(0,y,w,h,g,q)
}
function ground(){
 seed=479;
 // Broken lances and torn banners on a distant bank
 for(let k=0;k<58;k++){
   let x=205+int(530),y=250+int(7),h=12+int(16),d=int(22)-10;
   if(k%9===0)h+=int(21)+12;
   let color=one(['#101e2c','#132937','#142938','#183343']);
   line(color,x,y,x+d,y-h,2);
   if(k%9===0){
     for(let i=0;i<17;i++){
       let j=floor(2*sin(i*.4));box(x+d+i,y-h+2+j,1,12-floor(i/4)-int(5),color)
     }
     line(color,x+d+1,y-h,x+d+1,y-h-3);
   }
 }
 for(let i=0;i<500;i++){
   let x=int(721),y=245+int(8);
   box(x,y,int(13)+1,16,one(['#0f1d2a','#0e202c','#112430','#152836']));
   line('#142734',x,y,x+int(7)-3,y-int(7));
 }
 shade(p,216,'#093f4900','#18636362',39,720);
 box(0,255,720,45,'#1b2930');
 shade(p,252,'#152e37','#1c2029',43,720);
 for(let i=0;i<1300;i++){
  let x=int(720),y=251+int(48),w=2+int(16);
  let c= y<264?one(['#31474c','#214147','#30505a','#142632','#3b4b4a']):one(['#101c26','#283b47','#314049','#13252e','#12202d','#212c38','#434249']);
  box(x,y,w,1+int(2),c);
  if(w>10)box(x+2,y-1,w-5,1,c);
 }
 for(let i=0;i<185;i++){
  let x=int(720),y=271+int(34),w=2+int(13),h=1+int(4);
  box(x-1,y+1,w+2,h,'#101c28');box(x,y,w,h,'#273646');box(x+1,y-1,w*.6,1,'#475259');
 }
 // Near silhouettes
 for(let i=0;i<210;i++){
  let x=int(720),y=288+int(11);
  box(x,y,int(17)+3,15,'#08101a');
  for(let j=0;j<6;j++)line('#0a1620',x,y+3,x+int(11)-5,y-int(9));
 }
 for(let i=0;i<9;i++){
  let x=240+int(490),y=287+int(7),d=5+int(9);
  if(x>284&&x<460)continue;
  line('#0a1721',x,y,x+d,y-d*1.5,2);line('#0a1721',x,y-d,x+d,y-2,3);
 }
}
function roof(cx,cy,w,h){
 // Graduated glazed tiles with a sweeping ridgeline
 const roofY=x=>cy-floor(h*.38*Math.pow(abs(x)/w,4));
 for(let i=-w;i<=w;i++){
  let y=roofY(i),x=cx+i;
  box(x,y,1,6,'#080f1e');box(x,y+2,1,1,'#9a4b33');
  if(i%5===0){box(x,y+3,2,5,'#542728');box(x,y+4,1,3,'#ca6d3d')}
 }
 for(let j=h;j>=0;j--){
   let width=round(w-j*.96);
   for(let i=-width;i<=width;i++){
    let f=i/width, y=roofY(i)-j,x=cx+i, stripe=round(f*w+90)%5;
    let color=['#203346','#152638','#0b192a','#354963','#263849'][stripe];
    if(j===0)color='#0a1019';
    if(j===1)color='#997058';if(j===2)color='#df9253';
    box(x,y,1,1,color);
   }
 }
 for(let k=-1;k<=1;k+=2){
   let x=cx+k*w,y=roofY(w);
   line('#0b1120',x-k*5,y-3,x+k*3,y-8,3);
   line('#df9654',x-k*6,y-1,x+k*5,y-9);
   line('#805039',x+k*2,y-4,x+k*5,y-11);
 }
 box(cx-w+h,cy-h,w*2-h*2,3,'#131d29');
 box(cx-w+h,cy-h,w*2-h*2,1,'#af744b');
 for(let k=-1;k<=1;k+=2)line('#c58348',cx+k*(w-h-4),cy-h,cx+k*(w-h+2),cy-h-4,2);
}
function lantern(x,y){
 box(x,y,1,7,'#46272a');box(x-3,y+4,7,12,'#72252c');box(x-4,y+6,9,8,'#d24124');box(x-2,y+5,5,10,'#ff651b');
 box(x-1,y+6,3,8,'#ffae2c');box(x,y+6,1,8,'#ffe076');
 for(let j of [4,15])box(x-2,y+j,5,1,'#ffb839');
 line('#d64a26',x,y+16,x,y+20);glow(p,x,y+10,15,'#ff751562');
}
function tower(cx,y){
 box(cx-28,y-55,56,58,'#101928');
 for(let k=0;k<2;k++){
   let b=y-k*30;
   box(cx-28+k*4,b-23,56-8*k,23,'#361e28');
   for(let i=-2;i<=2;i++){
    let x=cx+i*(k?9:11);
    box(x-4,b-19,7,14,'#1b1720');
    box(x-3,b-17,5,10,'#aa3922');box(x-3,b-16,5,7,'#ff8d2a');box(x-3,b-10,5,2,'#ffc042');
    box(x-1,b-17,1,12,'#702622');box(x-3,b-13,6,1,'#81332b');
    box(x+4,b-22,3,21,'#792930');box(x+6,b-19,1,18,'#b1492d');
   }
   for(let i=0;i<3;i++){box(cx-30+i,b-3-i*2,60-2*i,2,i===1?'#9e522c':'#121a2a')}
   roof(cx,b-23,k?36:44,k?15:12);
   if(!k){lantern(cx+35,b-22);lantern(cx-27,b-22)}
 }
}
function bricks(x,y,w,h,light=false){
 let cols=light?['#495470','#48566b','#415064','#536279']:['#283447','#2b384b','#303d50','#263143','#344155','#344157'];
 for(let j=0;j<h;j+=8){
  let start=x-(j%16?0:9);
  for(let i=start;i<x+w;i+=19){
   let a=max(i,x),b=min(i+18,x+w-1),n=b-a+1;
   box(a,y+j,n,8,'#101927');box(a,y+j,n-1,7,one(cols));
   box(a,y+j,n-1,1,light?'#788499':'#435268');box(a,y+j+1,1,5,'#505d6c69');
   if(rand()<.35)box(a,y+j,1+int(2),1+int(2),'#192433');
   box(a+int(n*.55),y+j+2+int(4),int(n*.35),1,'#0f182134');
   if(rand()<.55)box(a+int(n*.5),y+j+1,int(n*.48),1,'#72809235');
  }
 }
}
function gate(x,y){
 const top=y-65;
 for(let i=-44;i<=44;i++){
   let t=round(Math.sqrt(44*44-i*i)*.76);
   box(x+i,top-t,1,66+t,'#101626');
   box(x+i,top-t+2,1,60+t,'#3e4b5f');
   box(x+i,top-t+3,1,3,'#596477');
   box(x+i,top-t+10,1,54+t,'#273042');
 }
 for(let k=0;k<15;k++){
   let a=k*PI/14;
   line('#1a2436',x+round(cos(a)*43),top-round(sin(a)*33),x+round(cos(a)*32),top-round(sin(a)*23),1)
 }
 for(let i=-32;i<=32;i++){
   let t=round(Math.sqrt(32*32-i*i)*.73),a=x+i;
   box(a,top-t,1,66+t,'#0e1523');
   box(a,top-t+5,1,61+t,one(['#572729','#54272b','#60292b']));
   if(i%6===0)box(a,top-t+5,1,65+t,'#351d24');
   if(i%6===1)box(a,top-t+6,1,64+t,'#713431');
 }
 for(let j=0;j<5;j++){
   box(x-32,top+j*15,65,4,'#141b25');box(x-32,top+j*15,65,1,'#4b3a37');
   for(let i=-4;i<=4;i++){box(x+7*i-1,top+j*15+1,2,2,'#79513c');box(x+7*i-1,top+j*15+1,1,1,'#ce8850')}
 }
 box(x-2,top-20,5,87,'#1a141c');
 for(let k of [-1,1]){
   let a=x+k*8;box(a-4,top+17,9,10,'#281f22');box(a-3,top+18,7,8,'#925635');
   box(a-1,top+20,3,4,'#3f2826');box(a-2,top+19,5,2,'#cd8646');
   for(let j=0;j<6;j++){box(x+k*38-6,top+j*11,12,10,j%2?'#354256':'#3e485e');box(x+k*38-6,top+j*11,12,1,'#596378')}
 }
}
function banner(x,y){
 box(x-15,y-3,30,4,'#17101c');box(x-16,y-2,32,1,'#ffb958');
 for(let i=-12;i<=12;i++){
   let size=44-floor(abs(i)*.7)-int(4);
   box(x+i,y,1,size,abs(i)===11?'#ff992e':i%5===0?camp.ink:camp.ink);
 }
 p.font="bold 18px Brush, KaiTi, serif";p.fillStyle='#ffe6a4';p.textAlign='center';p.fillText(camp.name,x,y+25);
}
function wall(top){
 const y=top;
 seed=232;
 tower(22,y-6);
 // The cut masonry extends below the gate
 bricks(0,y+3,222,290-y);
 gate(84,272);
 for(let x of [4,26,140,197,216]){
   box(x-6,y+2,12,280-y,'#131d2d');bricks(x-4,y+2,8,274-y);
 }
 box(218,y,5,281-y,'#182131');
 for(let i=y;i<284;i+=9){box(217,i,5,8,'#47536a');box(221,i,1,8,'#6f7680');box(217,i,4,1,'#848894')}
 shade(p,2*y/2+6,'#00091bb8','#03081500',28,218);
 banner(17,y+17);banner(153,y+17);
 box(0,y,226,10,'#111a28');
 box(0,y+8,224,2,'#765941');box(0,y+10,224,1,'#b27948');
 box(0,y+11,223,2,'#121623');
 for(let i=0;i<224;i+=10){box(i,y+4,8,2,'#344152');box(i,y+8,1,2,'#d59a59')}
 bricks(0,y-1,225,6,true);
 box(0,y-2,226,2,'#8e999d');
 for(let x=0;x<220;x+=25){
    box(x-2,y+2,19,8,'#182032');bricks(x,y+1,16,7,true);box(x-1,y+1,18,1,'#acabad');
    box(x,y+10,14,3,'#242937');
 }
 box(0,y+13,223,1,'#0d1522');
 torchY=(y+67)*2;
 for(let x of [32,136]){
   let b=torchY*.5;
   box(x-4,b+3,8,12,'#0b1020');box(x-3,b+3,6,10,'#623a2c');box(x-2,b+4,2,9,'#d28a3a');
   for(let j=0;j<5;j++)box(x-6+j,b+j,13-j*2,1,j%2?'#402027':'#df8733');
 }
 // Rubble
 for(let k=0;k<100;k++){
   let x=int(249),b=265+int(20)+((x>38&&x<125)?9:0);
   let c=one(['#101927','#1c2a39','#263646','#182633']);
   box(x,b,6+int(7),6,c);box(x+1,b-1,5,c==='#182633'?1:2,'#34404d');
   for(let j=0;j<3;j++)line('#11242b',x,b+3,x+int(11)-5,b-int(8));
 }
}
function paintLayer(g){
 topY=round(g.top/2);level=g.level;camp=SiegeData.camps[g.camp];
 p.clearRect(0,0,720,300);ground();wall(topY);
}
function flags(t){
 let x=186,y=topY*2-128;
 box(x-4,y-2,7,134,'#121320',ctx);box(x-2,y-2,2,129,'#f7aa4b',ctx);
 for(let i=0;i<7;i++)box(x-i*.6,y-14+i*2,2+i*1.1,2,i<5?'#fddb87':'#a76735',ctx);
 for(let i=0;i<41;i++){
  let d=round(sin(t*3-i*.18)*i*.14+sin(t*4-i*.28)*2),h=25+sin(i*.45+t*2)*2-i*.14;
  if(i>27)h-=6*sin((i-27)*.12);
  let a=x-4-i*2,b=y+6+d*2;
  box(a,b,2,h*2,'#621724',ctx);box(a,b+2,2,h*2-5,i%3?camp.ink:camp.ink,ctx);
  box(a,b+3,2,2,'#ff9a38',ctx);box(a,b+h*2-7,2,2,'#e47f31',ctx);
  if(i>=6&&i<=20){let q=7-abs(i-13);box(a,b+24-q*1.7,2,q*3.4,'#ffcc64',ctx);if(q>3)box(a,b+24-(q-3)*1.7,2,(q-3)*3.4,camp.ink,ctx)}
 }
}
function flame(x,y,t){
 const a=sin(t*8+x);
 ctx.globalCompositeOperation='lighter';glow(ctx,x,y-11,77+a*10,'#ff680e70');glow(ctx,x,y-11,32+a*5,'#ff9c2066');
 ctx.globalCompositeOperation='source-over';
 for(let i=0;i<9;i++){
   let d=sin(i*12+t*6),h=floor(14+sin(t*11+i)*7+i%3*4);
   for(let j=0;j<h;j+=3)box(x+(i-4)*2+round(j*d*.28),y-j-3,4,3,j>h*.78?'#ff5513':j>h*.4?'#ffae13':'#fff39d',ctx);
 }
 for(let i=0;i<8;i++){
   let y1=(t*40+i*17)%55;box(x+9*sin(i*y1*.03+3),y-9-y1,2,3,y1<34?'#ffb851':'#cc5b25',ctx);
 }
}
function stamp(s,x,y,color,size=18,font='Arial',align='center',edge=4){
 ctx.save();ctx.font='bold '+size+'px '+font+',Microsoft YaHei,sans-serif';ctx.lineJoin='round';ctx.textAlign=align;
 ctx.lineWidth=edge;ctx.strokeStyle='#081019ed';ctx.strokeText(s,x,y);ctx.fillStyle=color;ctx.fillText(s,x,y);ctx.restore()
}
function heights(g){
 for(let i=5;i<=g.height;i+=5){
  let y=round(531-i*13.4)+(g.height===i?24:0);
  if((abs(y-max(g.top+25,531-g.pile*13.4))<28&&g.pile>0)||(i!==g.height&&i>g.height-4))continue;
  box(419,y,21,3,'#151925',ctx);box(419,y-1,21,2,'#ccd4ce',ctx);
  stamp(i+'米',410,y+6,'#e4e2ce',16,'Arial','right',4);
 }
 if(g.height%5!==0&&abs(g.height-g.pile)>2.8){stamp(g.height+'米',410,g.top+29,'#ffe9a8',16,'Arial','right',4)}
 if(g.pile>.2){
   const y=max(round(g.top)+25,round(531-g.pile*13.4)), c=g.pile>=g.height*.85?'#ff6560':'#ffd15b';
   box(430,y,6,531-y,'#201a22',ctx);box(432,y,3,531-y,c,ctx);
   box(348,y-16,78,32,'#0e111be8',ctx);box(348,y-16,3,32,c,ctx);
   for(let j=0;j<8;j++)box(426+j,y-8+j,1,16-j*2,c,ctx);
   stamp(g.pile.toFixed(1)+'米',387,y+7,c,19);
 }
}
// 远处队列按屏幕宽度压缩，同时映射特效和点击坐标，攀墙高度保持原比例。
function projectX(x){
 if(x<=575)return x;
 const right=Stage.portrait?854:1284;
 return x<=1400?575+(x-575)*(right-575)/825:right+(x-1400)*(Stage.portrait?.95:1.8)
}
function heroPos(g,id){
 const i=g.team.findIndex(t=>t.id===id),n=g.team.length;
 return {x:399-i*min(99,358/max(1,n-1)),y:topY*2-3-(n>6&&i%2?5:0)}
}
const devices=[],pulses=[],hits=[],strikes=[],debris=[],casting=[],cinders=[],action={},colors=SiegeGame.units;
let flash=0,quake=0,time=0;
function particles(x,y,col,n,s=1){
 if(debris.length>265)return;
 if(Stage.lite)n=min(n,1);
 for(let i=0;i<n;i++){
  let a=Math.random()*PI*2,v=(40+Math.random()*200)*s;
  debris.push({x,y,col,dx:cos(a)*v,dy:sin(a)*v-60,age:0,life:.15+Math.random()*.33,size:Math.random()*4+2});
 }
}
// 合并同一敌人在短时间内的伤害数字。金币只合并邻近击杀，保留实际收入。
function floatNumber(e,gain){
 const v=gain?e.gold:e.damage;
 const nearest=hits.find(h=>h.numeric&&gain===h.gold&&h.age<(gain?.21:.125)&&
   (gain?abs(h.x-e.x)<68&&abs(h.y-e.y)<75:h.target===e.target));
 if(nearest){
   nearest.value+=v;nearest.crit||=!!e.crit;
   nearest.text=(gain?'+':'')+compact(nearest.value)+(nearest.crit?'!':'');
   if(nearest.crit){nearest.c='#fff199';nearest.size=23}
   return
 }
 if(hits.length>=(Stage.lite?7:19)&&!e.elite)return;
 const x=max(478,min(Stage.portrait?892:1396,e.x+(gain?18:0)));
 hits.push({x,y:e.y-(gain?26:18),numeric:true,gold:gain,target:e.target,value:v,crit:!!e.crit,
   text:(gain?'+':'')+compact(v)+(e.crit?'!':''),age:0,life:gain?.76:.55,
   c:gain?'#ffd958':e.crit?'#fff199':e.color,size:gain?18:e.crit?23:v>160?19:16})
}
function put(e,g){
 if(Number.isFinite(e.x))e={...e,x:projectX(e.x),points:e.points?.map(([x,y])=>[projectX(x),y])};
 const {x,y}=e;
 if(e.type==='engine'){
   devices.push({...e,age:0,life:e.key==='vigor'?1.24:.85});
   particles(168,420,e.tone,21,.9);
   hits.push({x:165,y:369,text:SiegeData.engines[e.key].name,c:e.tone,age:0,life:1.17,size:27,skill:true});
 }
 if(e.type==='pulse')pulses.push({x,y,col:e.tone,radius:308,age:0,life:.72});
 if(e.type==='awake'&&g.deployed(e.id)){
   const a=heroPos(g,e.id);particles(a.x,a.y-22,'#ffc14d',22,.85);
   pulses.push({x:a.x,y:a.y-30,col:'#ffbc49',radius:110,age:0,life:.64})
 }
 if(e.type==='attack'){
  const o=heroPos(g,e.id);o.x+=22;o.y-=33;
  action[e.id]=time;
  if(!Stage.lite||e.skill||strikes.length<9)strikes.push({...e,o,age:0,life:e.skill?.46:.245,col:colors[e.id].color});
  if(e.skill&&!Stage.lite&&!hits.some(m=>m.skill&&abs(m.x-o.x+14)<86)){
   hits.push({x:max(47,o.x-14),y:max(144,o.y-64),text:e.awake?colors[e.id].asc:colors[e.id].skill,c:e.awake?'#ffdf74':colors[e.id].color,age:0,life:.69,size:20,skill:true});
  }
  if(e.id==='huo'&&e.skill)quake=.1;
 }
 if(e.type==='kill'){
  if(!casting.length||Stage.lite)particles(x,y,'#76de87',5);
  if(e.gold&&(e.elite||(!Stage.lite&&casting.length<1)))floatNumber(e,true);
 }
 if(e.type==='hit'){
  if(!Stage.lite||e.crit)floatNumber(e,false);
  particles(x,y,e.color,4);
 }
 if(e.type==='cast'){
  quake=.4;flash=.35;
  const spread=Stage.portrait?26:55;
  for(let i=0;i<18;i++)casting.push({x:475+i*spread,y:505+Math.random()*30,age:-Math.random()*.44,life:.94,fall:.33+Math.random()*.09});
  // 命中的尸兵在画面上保留到流星接触，再化为火星。它们已退出战斗，无法重复结算。
  if(!Stage.lite)for(const f of e.fallen){
    if(f.x>1470)continue;
    const x=projectX(f.x),m=casting[min(17,max(0,round((x-475)/spread)))];
    const impact=-m.age+m.fall*max(.42,1+(f.y-f.size*.58-m.y)/670);
    cinders.push({...f,x,age:0,life:impact+.2,impact})
  }
  cinders.sort((a,b)=>a.y-b.y);
 }
 if(e.type==='breach'){
  if(e.damage){flash=.11;quake=.12}
  hits.push({x:483,y:y-28,text:e.damage?'城防 -'+e.damage:'屏障 -'+e.block,age:0,life:.75,c:e.damage?'#ff754f':'#81e7ff',size:21})
 }
}
function beam(x,y,u,v,width,c){
 ctx.lineWidth=width;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
}
function blast(x,y,r,c){
 let grd=ctx.createRadialGradient(x,y,r*.1,x,y,r);
 grd.addColorStop(0,'#ffef9e');grd.addColorStop(.5,c);grd.addColorStop(1,c+'00');
 ctx.fillStyle=grd;ctx.fillRect(x-r,y-r,2*r,2*r);
}
function aura(x,y,color,t,s=1){
 ctx.save();ctx.translate(x,y);ctx.scale(s,s*.32);
 ctx.globalCompositeOperation='lighter';
 glow(ctx,0,0,46,color+'7a');
 for(let n=0;n<2;n++){
   ctx.beginPath();ctx.strokeStyle=n?color+'78':'#ffd97196';ctx.lineWidth=1.7;
   ctx.ellipse(0,0,29+6*n,29+6*n,0,t*1.7+n*1.4,t*1.7+5+n*1.4);ctx.stroke()
 }
 for(let j=0;j<8;j++){
   const angle=t*1.5+j*PI/4;
   box(31*cos(angle)-1,31*sin(angle)-2,3,5,j%2?'#ffea7c':color,ctx)
 }
 ctx.restore();
 for(let j=0;j<6;j++){
   let dx=sin(t*2+j*41)*28,f=(t*34+j*18)%63;
   ctx.globalAlpha=.9-f/90;box(x+dx,y-f,2,4,j%2?'#fff4ac':color,ctx)
 }
 ctx.globalAlpha=1
}
function fieldPulse(s){
 const k=s.age/s.life;
 ctx.save();ctx.globalAlpha=Math.max(0,1-k);ctx.translate(s.x,s.y);
 ctx.strokeStyle=s.col;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(0,0,8+k*s.radius,k*s.radius*.64,0,0,PI*2);ctx.stroke();
 glow(ctx,0,0,100+k*130,s.col+'97');ctx.restore()
}
function skillPattern(s){
 const k=s.age/s.life;
 const [x,y]=[s.x,s.y],fx=colors[s.id].fx,col=s.col,r=(s.awake?1.18:1)*(1.52-k*.5);
 ctx.save();ctx.translate(x,y);
 ctx.globalAlpha=.75*(1-k);ctx.globalCompositeOperation='lighter';
 if(['spear','arrow','bolt'].includes(fx)){
    for(let i=0;i<5;i++){
      const a=s.points[i%s.points.length],dx=a[0]-x,dy=a[1]-y;
      let y1=dy-(1-k)*177-i*12;
      beam(dx-48,y1-105,dx,y1,4,col+'77');beam(dx-35,y1-77,dx,y1,2,'#feffdb');
    }
 }else if(['thunder','void','ice','tide','leaf','venom','petal','chain'].includes(fx)){
   ctx.rotate(k*.95);ctx.scale(r,r);
   for(let j=0;j<2;j++){
    ctx.strokeStyle=col+'ad';ctx.lineWidth=j?1:2;ctx.beginPath();ctx.arc(0,0,46+j*7,0,PI*2);ctx.stroke()
   }
   for(let i=0;i<8;i++){
    ctx.rotate(PI/4);
    if(fx==='ice'){
     ctx.fillStyle='#adeeffdd';ctx.beginPath();ctx.moveTo(0,30);ctx.lineTo(5,52);ctx.lineTo(0,76+10*sin(i*3));ctx.lineTo(-5,54);ctx.fill()
    }else if(['petal','leaf','venom'].includes(fx)){
     ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,34+k*70,4,9,i,0,PI*2);ctx.fill();
    }else{
     beam(0,-47,34,34,1.5,col);
     box(-2,-55,4,5,'#ffdd73',ctx)
    }
   }
 }else{
    ctx.scale(r,r*.61);
    for(let j=0;j<3;j++){
     const radius=16+47*k+j*12;
     ctx.strokeStyle=j===0?'#ffebcf':col;
     ctx.lineWidth=4-j;ctx.beginPath();ctx.arc(0,0,radius,-1+k*7-j*3,4+k*7-j*3);ctx.stroke()
    }
    if(['fire','cannon','quake','gear'].includes(fx))glow(ctx,0,0,124,col+'9a')
 }
 ctx.restore();
}
function bolt(x,y,u,v,col,w,t){
 const n=Math.max(3,Math.min(11,Math.ceil(Math.hypot(u-x,v-y)/25)));
 let ox=x,oy=y;
 for(let i=1;i<=n;i++){
   let ax=x+(u-x)*i/n+(i===n?0:sin(i*24.3+t)*13);
   let ay=y+(v-y)*i/n+(i===n?0:cos(i*16.7+t)*14);
   beam(ox,oy,ax,ay,6*w,col+'76');beam(ox,oy,ax,ay,1.8*w,'#e4ffff');ox=ax;oy=ay
 }
}
function deviceSkill(s){
 const t=s.age/s.life,night=s.tone,x=168,y=420;
 ctx.save();ctx.globalAlpha=min(1,1.6*(1-t));
 glow(ctx,x,y,100,night+'a3');
 if(s.key==='thunder'){
   let ex=x,ey=y;
   for(const [u,v]of s.points){
     if(!Stage.lite)bolt(ex,ey,u,v,night,1.3,floor(t*8));
     beam(u-15*(1-t),v-199*(1-t),u,v,3,night);
     glow(ctx,u,v,54,night+'bb');
     ex=u;ey=v
   }
 }else if(s.key==='ice'){
   const right=Stage.portrait?960:1435;
   const w=(right-440)*min(1,t*2.4);
   shade(ctx,419,'#90e2ff00','#8df3ff59',117);
   for(let i=0;i<w;i+=22){
    const h=(32+38*(1+sin(i*9.55))*.6)*min(1,t*5),u=i+448;
    ctx.fillStyle='#80d9fe99';ctx.beginPath();ctx.moveTo(u,548);ctx.lineTo(u+13,548-h);ctx.lineTo(u+21,548);ctx.fill();
    beam(u+2,548,u+13,548-h,2,'#c6ffff')
   }
 }else{
   glow(ctx,x,407,173,'#74ffb166');
   for(let i=0;i<14;i++){
    const u=24+i*29,v=525-(t*230+i*73)%196;
    box(u-6,v-2,12,4,night,ctx);box(u-2,v-6,4,12,night,ctx)
   }
 }
 ctx.restore()
}
function shot(s){
 const k=s.age/s.life,{x,y,o,col,id,skill}=s,fx=colors[id].fx;
 const dx=x-o.x,dy=y-o.y,ratio=min(1,k*2.55),z=skill?(s.awake?1.78:1.46):.87,a=Math.atan2(dy,dx);
 ctx.save();ctx.globalAlpha=min(1,(1-k)*2);
 if(fx==='thunder'||s.lightning){
   bolt(skill?x-86:o.x,skill?0:o.y,x,y,col,z,floor(k*6));
   for(let i=1;i<s.points.length;i++)bolt(...s.points[i-1],...s.points[i],col,.8,i+floor(k*5));
   glow(ctx,x,y,75,col+'ab')
 }else{
  const arc=fx==='cannon'?sin(ratio*PI)*134:0,X=o.x+dx*ratio,Y=o.y+dy*ratio-arc;
  ctx.translate(X,Y);ctx.rotate(a);
  if(['slash','halberd','axe','sword','quake','petal'].includes(fx)){
   for(let j=0;j<3;j++){
    ctx.beginPath();ctx.moveTo(-45,-(32+j*4)*z);ctx.quadraticCurveTo(30-j*7,0,-45,(32+j*4)*z);ctx.quadraticCurveTo(-5-j*11,0,-45,-(32+j*4)*z);
    ctx.fillStyle=[col+'55',col+'99','#fffbe4'][j];ctx.fill()
   }
   if(fx==='halberd'||fx==='sword')beam(-62,0,14,0,4,col)
  }else if(['fire','ice','cannon','void','gear','tide','leaf','venom','chain'].includes(fx)){
   beam(-68,0,-5,0,7*z,col+'67');glow(ctx,0,0,43*z,col);
   if(fx==='ice'){
    ctx.fillStyle='#e2faff';ctx.beginPath();ctx.moveTo(-26,0);ctx.lineTo(-9,-7*z);ctx.lineTo(13,0);ctx.lineTo(-9,7*z);ctx.fill()
   }else if(fx==='gear'||fx==='chain'){
    ctx.rotate(k*12);for(let j=0;j<8;j++){ctx.rotate(PI/4);box(-3,-14,6,9,'#ffca65',ctx)}
    box(-6,-6,12,12,col,ctx)
   }else{
    ctx.beginPath();ctx.arc(0,0,7*z,0,2*PI);
    ctx.fillStyle=fx==='void'?'#190928':'#fff9c1';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke()
   }
  }else{
   for(let v=skill?-2:0;v<=(skill?2:0);v++){
    beam(-85,v*8,0,v*16,5,col+'55');beam(-45,v*11,0,v*16,2,col);box(-5,v*16-2,8,4,'#fffce0',ctx)
   }
  }
 }
 ctx.restore();
 if(k>.35){
  ctx.save();ctx.globalAlpha=.92*(1-k);ctx.strokeStyle=col;ctx.lineWidth=4*(1-k);ctx.beginPath();ctx.arc(x,y,8+35*k*z,0,PI*2);ctx.stroke();
  if(['fire','cannon'].includes(fx))blast(x,y,64*z,'#ff5518');
  ctx.restore()
 }
 if(skill&&!Stage.lite)skillPattern(s)
}
function scorch(s){
 const a=max(0,(s.age-s.impact)/.2);
 ctx.save();
 if(a>0){
   if(!s.struck){s.struck=true;particles(s.x,s.y-s.size*.52,'#ff963b',6,1.1)}
   ctx.globalAlpha=(1-a)*(1-a);
   ctx.translate(s.x,s.y);
   ctx.rotate(a*.49);
   ctx.translate(-s.x,-s.y)
 }
 Sprites.draw(ctx,s.type,s.x,s.y-17*a,s.size,s.climbing?time*.4:time,0,s.id);
 if(s.age>s.impact-.1)glow(ctx,s.x,s.y-s.size*.5,s.size,'#ff9c3ce5');
 ctx.restore()
}
function meteor(s){
 const k=s.age/s.fall;
 if(k<1){
   let u=s.x+220*(1-k),v=s.y-670*(1-k);
   beam(u+47,v-150,u,v,22,'#ff450082');beam(u+37,v-112,u,v,12,'#ff9520');
   blast(u,v,39,'#ff4f06');
 }else{
   if(!s.crash){s.crash=true;particles(s.x,s.y,'#ffba49',17,1.8);quake=.14}
   const f=(s.age-s.fall)/(s.life-s.fall);
   ctx.save();ctx.globalAlpha=1-f;blast(s.x,s.y-35*f,95+60*f,'#ff4e04');ctx.restore()
 }
}
function each(a,d,fn){
 for(let i=a.length-1;i>=0;i--){
   let s=a[i];s.age+=d;if(s.age>=s.life){a.splice(i,1);continue}if(s.age>=0)fn(s);
 }
}
function marker(e,t){
 const x=round(projectX(e.x)),y=round(e.y-e.size*.58),sz=round(e.size*.56);
 for(const k of [-1,1])for(const j of [-1,1]){
   let xx=x+k*sz,yy=y+j*sz;
   line('#2b1018',xx-1,yy-1,xx-k*10-1,yy-1,5,ctx);
   line('#2b1018',xx-1,yy-1,xx-1,yy-j*10-1,5,ctx);
   line('#ffd164',xx,yy,xx-k*10,yy,3,ctx);
   line('#ffd164',xx,yy,xx,yy-j*10,3,ctx);
 }
 const a=y-sz-(e.trial?72:e.boss?45:22)+sin(t*9)*4;
 for(let i=0;i<10;i++)box(x-10+i,a+i,21-i*2,2,i<3?'#ff542c':'#ffda64',ctx)
}
function render(g,d,amb){
 const sky=g.endless?dusk:dawn;
 if(!sky.naturalWidth)return;
 if(level!==g.level)paintLayer(g);
 time+=d;const t=amb;
 ctx.save();ctx.imageSmoothingEnabled=false;
 box(0,0,1440,600,'#061324',ctx);
 if(quake>0&&!Stage.lite){ctx.translate(round(12*quake*sin(120*time)),round(quake*15*cos(99*time)));quake-=d}
 // Composite the near bank over the valley
 const start=Stage.portrait?25:262,w=Stage.portrait?1016:1180,h=Stage.portrait?572:664;
 ctx.drawImage(sky,start,42,w,h);
 ctx.save();ctx.translate(start+1,0);ctx.scale(-1,1);ctx.drawImage(sky,0,42,w,h);ctx.restore();
 shade(ctx,38,'#07152b','#07152b00',114);
 shade(ctx,380,'#0b1f2d00','#0d252fcc',152);
 ctx.drawImage(tile,0,0,1440,600);
 flags(t);flame(64,torchY,t);flame(272,torchY,t+4);heights(g);
 for(let i=0;i<43;i++){
   let x=449+((i*157.4+1030-t*8%1030)%1030),y=474+sin(i*37+t*.7)*18;
   glow(ctx,x,y,22+i%6*8,'#4fdbad14');
 }
 if(!Stage.lite&&g.mutant==='frost'){
   for(let i=0;i<92;i++){
    let x=(i*161.5+1204+sin(t+i)*23)%1440,y=(i*267+t*(37+i%35))%569;
    box(x,y,2+i%3,3,'#d7f7ffbd',ctx)
   }
 }else if(g.mutant==='mist'){
   for(let i=0;i<22;i++)glow(ctx,463+(i*43+1148-t*17%1072)%1072,407+sin(i+t*.64)*52,81+i%3*15,'#94e24126')
 }
 each(cinders,d,scorch);
 const occupied=[];
 const foes=[...g.enemies].sort((a,b)=>Number(a.elite)-Number(b.elite)||a.y-b.y);
 for(const e of foes){
   if(e.x>1490)continue;
   let x=round(projectX(e.x)),y=round(e.y),s=e.size;
   if(!e.climbing){ctx.fillStyle='#070815ac';ctx.beginPath();ctx.ellipse(x,y-1,s*.51,s*.105,0,0,PI*2);ctx.fill()}
   if(e.burn>0)glow(ctx,x,y-19,40,'#fa6b24b3');
   if(e.slow>0||e.freeze>0)glow(ctx,x,y-19,42,'#4bbefead');
   if(e.type==='witch')glow(ctx,x,y-26,44,'#b751da7a');
   let et=e.freeze>0?0:e.climbing?time*.4:g.phase==='ready'?t*.14:time;
   Sprites.draw(ctx,e.boss?['boss','queen','iron','blood'][g.plan.bossIndex]:e.type,x,y,s,et,e.climbing||e.elite&&x<=560?(1+sin(5*et+e.id))*.36:0,e.id);
   if(e.flash>0)glow(ctx,x,y-s*.58,s*.56,'#ffeabdc0');
   if(e.elite||e.hp<e.maxHp&&e.flash>0){
    let b=e.elite,w=b?130:27,h=b?8:3;
    box(x-w/2-1,y-s-11,w+2,h+2,'#0a1019',ctx);box(x-w/2,y-s-10,w*e.hp/e.maxHp,h,b?(e.trial?'#ffcb52':g.plan.boss.tone):'#e57d42',ctx);
    if(b){
       const c=e.trial?'#ffe485':g.plan.boss.tone;
       occupied.push({x,y:y-s-17,w:109,h:30});
       if(e.trial)occupied.push({x,y:y-s-46,w:65,h:26});
       stamp(e.name+'  '+compact(e.hp),x,y-s-18,c,18);
       if(e.trial)stamp(Math.ceil(e.timer)+'秒',x,y-s-42,e.timer<5?'#ff6c54':'#fff8df',18);
    }
   }
 }
 if(g.focusId){
    const target=foes.find(e=>e.id===g.focusId);
    if(target)marker(target,t);
 }
 for(let i=g.team.length-1;i>=0;i--){
   const h=g.team[i],{x,y}=heroPos(g,h.id),a=time-(action[h.id]??-1),s=(colors[h.id].role==='gear'?58:72)*(g.team.length>7?.735:g.team.length===7?.81:g.team.length===6?.92:1);
   box(x-27,y-4,56,5,'#080d19dc',ctx);
   if(h.awake)aura(x,y-1,colors[h.id].color,t,s/68);
   Sprites.draw(ctx,h.id,x,y,s*(1+(h.star-1)*.06),g.phase==='battle'?time:t,min(a/.29,1),i);
   if(h.star>1)stamp('★'.repeat(h.star),x,y-s-18,'#ffd556',15)
 }
 each(devices,d,deviceSkill);each(pulses,d,fieldPulse);each(strikes,d,shot);each(casting,d,meteor);
 each(debris,d,s=>{s.x+=d*s.dx;s.y+=d*s.dy;s.dy+=d*475;box(s.x,s.y,s.size,s.size,s.col,ctx)});
 for(let i=0;i<132;i++){
   let x=(i*1234.543+t*(6+i%11))%1440,y=593-((i*133.7+t*(10+i%26))%486);
   let c=i%4===0&&y>376?'#47ffae':i%3?'#ff7d2c':'#ffdb79';
   ctx.globalAlpha=(.57+sin(i*2.7+t*2)*.35)*(y<253?.33:1);box(x,y,i%4?2:3,i%4?2:4,c,ctx);
   if(i%3===0)glow(ctx,x,y,9,c+'68');
 }
 ctx.globalAlpha=1;
 each(hits,d,s=>{
   const k=s.age/s.life;ctx.globalAlpha=min(1,(1-k)*3);
   let y=s.y-Math.sqrt(k)*(s.skill?28:62);
   if(s.numeric){
     const initial=y;
     for(let retry=0;retry<7;retry++){
       const conflict=occupied.find(p=>abs(p.x-s.x)<p.w&&abs(p.y-y)<p.h);
       if(!conflict)break;
       y=conflict.y-conflict.h;
     }
     if(initial-y>100||y<169)return;
     occupied.push({x:s.x,y,w:s.size>=20?70:58,h:s.size+3})
   }
   stamp(s.text,s.x,y,s.c,s.size,s.skill?'Brush':'Arial','center',4);
 });
 ctx.globalAlpha=1;
 if(g.phase==='battle' && g.pile>=g.height-.1){
   const pulse=.5+.2*sin(t*8);
   ctx.globalAlpha=pulse;
   glow(ctx,448,g.top,87,'#ff3517a1');
   ctx.globalAlpha=1;
   stamp('城防告急',535,g.top-78,'#ff8454',25,'Brush');
 }
 if(flash>0){ctx.globalAlpha=Stage.lite?0:flash;box(0,0,1440,600,casting.length?'#ff991d':'#fd2c2c',ctx);flash-=d}
 ctx.restore()
}
function clear(){
 for(const a of [strikes,casting,hits,debris,pulses,devices,cinders])a.length=0;
 for(const id of Object.keys(action))delete action[id];
 time=0;flash=0;quake=0;level=-1;
}
document.fonts.ready.then(()=>{level=-1});
window.Stage={render,put,clear,heroPos,projectX};
})();


;(()=>{
/* 点将、战场与本地进度。和 panels、main 共用打包时的闭包。 */
'use strict';
const {camps,roles,U,links,relics,tactics,trials,mutations,schemes,engines}=SiegeData;
const camps4=['wei','shu','wu','qun'],pools=[...camps4,'craft'],ids=Object.keys(U),treasures=Object.keys(relics);
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const game=$('#game'),overlay=$('#overlay'),dialog=$('#dialog'),vista=$('#vista');
const txt=(s,v)=>{const e=$(s);if(e.textContent!==String(v))e.textContent=v};
const width=(s,v)=>{let e=$(s),w=Math.min(100,Math.max(0,v)).toFixed(2)+'%';if(e.style.width!==w)e.style.width=w};
const number=n=>n>=1e8?(n/1e8).toFixed(1)+'亿':n>=1e5?(n/1e4).toFixed(1)+'万':String(Math.round(n));
const timeText=n=>Math.floor(n/60)+'分'+String(Math.floor(n%60)).padStart(2,'0')+'秒';
const names=list=>list.map(id=>U[id].name).join('、');
const tacticsById=Object.fromEntries(tactics.map(t=>[t.id,t]));
const byCamp=k=>ids.filter(id=>U[id].camp===k);
const cStyle=k=>`style="--accent:${camps[k].color};--ink:${camps[k].ink}"`;
const campChip=id=>`<i class="campChip" ${cStyle(U[id].camp)}>${camps[U[id].camp].name}</i>`;
const icon=k=>`<i class="ico ico-${k}" aria-hidden="true"></i>`;
const star=n=>`<span class="starRow">${icon('star').repeat(n)}</span>`;
const coins=(n,k='coin')=>`<span class="price ${k==='soul'?'cyan':''}">${icon(k)}<b>${n}</b></span>`;
const campText=k=>`<b style="color:${camps[k].color}">${camps[k].full}</b>`;
const roleText=id=>roles[U[id].role].name;
const tag=(s,c='')=>`<span class="tag ${c}">${s}</span>`;
const styleRule=s=>document.styleSheets[0].insertRule(s,document.styleSheets[0].cssRules.length);
for(const k of ['tiles','wei','wu','qun','relics','night','eclipse'])styleRule('.atlas-'+k+'{background-image:url('+ASSETS[k]+')}');
for(const k of 'coin wall hammer fire scroll sword skull flag star shield up book chest forge soul lock open formation awakening war link record crown hero refresh unlimited engine storm snow heal'.split(' ')){
 styleRule('.ico-'+k+',[data-ico="'+k+'"]{background-image:url('+Icons.get(k)+')}')
}
const favicon=document.createElement('link');favicon.rel='icon';favicon.href=Icons.get('wall');document.head.append(favicon);
function atlas(k,i,n){
 const pos=i=>((i/(n-1)*99)+.5).toFixed(2)+'%';
 return `<span class="pic atlas-${k}" style="background-position:${pos(i%n)} ${pos(Math.floor(i/n))}"></span>`;
}
const pic=id=>atlas(U[id].atlas,U[id].cell,3);
const itemPic=k=>atlas('relics',relics[k].cell,4);
const thumb=(id,cls='')=>`<span class="thumb ${cls}" ${cStyle(U[id].camp)}>${pic(id)}</span>`;
const artifact=(k,cls='')=>`<span class="thumb relic ${cls}">${itemPic(k)}</span>`;
const btn=(act,label,cls='steel',val='',extra='')=>`<button type="button" class="btn ${cls}" data-do="${act}" data-val="${val}" ${extra}>${label}</button>`;
const buttons=(opts,active,act,cls='tabs')=>`<div class="${cls}">${Object.entries(opts).map(([k,v])=>btn(act,v,'tab '+(k===active?'sel':''),k,`aria-pressed="${k===active}"`)).join('')}</div>`;
const starsLabel=t=>t.star===3?'已满星':t.count+' / '+(t.star===2?9:3);
const shortName=id=>({nu:'连弩',huo:'火炮',bing:'冰机',niu:'木牛'}[id]||U[id].name);
const modeText=m=>m==='fort'?'虎牢守关':'无尽尸潮';
const heading=t=>`<div class="sectionTitle"><span class="swirl"></span>${t}<span class="swirl flip"></span></div>`;

// 无法写入本地存储时仍可保留本次打开期间的进度。
const prefix='shichao.qunying.2.', cache={};
let volatile=false;
function read(k,fallback=null){
 try{const raw=cache[k]??localStorage.getItem(prefix+k);return raw?JSON.parse(raw):fallback}catch{return fallback}
}
function store(k,data){
 try{const raw=JSON.stringify(data);cache[k]=raw;localStorage.setItem(prefix+k,raw)}catch{volatile=true}
}
const opt=read('settings')||{};
let speed=[1,2,3].includes(opt.speed)?opt.speed:1, muted=!!opt.muted, lite=!!opt.lite;
let pickCamp=camps4.includes(opt.camp)?opt.camp:'shu',pickMode=opt.mode==='endless'?'endless':'fort';
let g=null,home=true,stack=[],scale=1,sy=1,mobile=false,checkpoint=null,archive=read('archive')||{};
let lastRun=null,ritualTimer=0,toastTimer=0,noticeTimer=0,elapsed=0,prevFrame=0,visualClock=0,drawFrames=0;
const prefs=()=>store('settings',{speed,muted,lite,mode:pickMode,camp:pickCamp});
const slotKeys=['save','reserve2','reserve3'];
const saveSlots=slotKeys.map(key=>{
 try{
  const data=read(key);
  if(!data)return null;
  return SiegeGame.loadSlot(data).snapshot()
 }catch{return null}
});
let activeSlot=read('activeSlot',0);
if(!Number.isInteger(activeSlot)||!slotKeys[activeSlot])activeSlot=0;
checkpoint=saveSlots[activeSlot];
function chooseSlot(index){
 if(!Number.isInteger(index)||!slotKeys[index])return;
 activeSlot=index;checkpoint=saveSlots[index];store('activeSlot',index)
}
if(!archive||typeof archive!=='object'||Array.isArray(archive))archive={};
for(const [key,values]of Object.entries({met:ids,up:ids,items:treasures,combos:links.map(b=>b.id),boss:SiegeGame.bosses.map(b=>b.name),honor:camps4})){
 archive[key]=Array.isArray(archive[key])?values.filter(v=>archive[key].includes(v)):[];
}
if(!Array.isArray(archive.runs))archive.runs=[];
archive.runs=archive.runs.filter(r=>r&&camps4.includes(r.camp)&&['fort','endless'].includes(r.mode)&&typeof r.id==='string'&&['lose','win','play'].includes(r.result)&&['cleared','wave','kills','time','trial','peak'].every(k=>Number.isFinite(r[k]))).slice(0,10);
for(const k of camps4)if(!Number.isSafeInteger(archive[k]))archive[k]=0;
let bestBefore=0;
function chronicle(){
 const add=(k,v)=>{if(!archive[k].includes(v))archive[k].push(v)};
 g.recruited.forEach(id=>add('met',id));g.awakened.forEach(id=>add('up',id));
 Object.keys(g.inventory).forEach(k=>add('items',k));g.bossNames.forEach(name=>add('boss',name));
 for(const b of g.activeBonds)if(b.kind==='link')add('combos',b.key);
 if(g.cleared>=10&&g.origin==='fort')add('honor',g.camp);
 if(g.endless)archive[g.camp]=Math.max(archive[g.camp],g.cleared);
 lastRun={id:g.runId,camp:g.camp,mode:g.mode,cleared:g.cleared,wave:g.wave,kills:g.kills,time:g.time,trial:g.trialWins,peak:g.peak,result:g.ended?g.phase:'play'};
 if(g.cleared||g.ended)archive.runs=[lastRun,...archive.runs.filter(r=>r.id!==g.runId)].slice(0,10);
 store('archive',archive)
}
const drillBook={};
for(const d of SiegeDrills.cases){
 const best=read('drill.'+d.id);
 if(best&&[1,2,3].includes(best.stars)&&Number.isFinite(best.seconds)&&best.seconds>0)drillBook[d.id]=best
}
function finishDrill(){
 if(g.active||g.drill.logged)return;
 g.drill.logged=true;
 const id=g.drill.id,prev=drillBook[id],{passed,stars,seconds}=SiegeDrills.results(g);
 if(!passed)return;
 if(!prev||prev.stars<stars||prev.stars===stars&&seconds<prev.seconds){
  g.drill.improved=true;
  drillBook[id]={stars,seconds};
  store('drill.'+id,drillBook[id])
 }
}
function save(){
 if(!g||home||g.phase==='battle')return;
 if(g.drill){finishDrill();return}
 checkpoint=g.phase==='lose'?null:g.snapshot();saveSlots[activeSlot]=checkpoint;
 store(slotKeys[activeSlot],checkpoint);chronicle()
}
const hot=()=>!home&&!!g;
const current=()=>stack[stack.length-1];
const modeReady=()=>hot()&&g.active;
const canInput=()=>hot()&&g.active&&!stack.length&&$('#ritual').hidden;
const readyToAwake=t=>t.star>1&&!t.awake;
const awakenCost=id=>U[id].role==='gear'?coins(80):coins(1,'soul');
const heroPrice=id=>g.offers.includes(id)?g.buyCost:g.find(id)?g.lessonCost:75;
const schemeOf=()=>hot()?schemes.find(p=>p.id===g.scheme):null;
const tracked=id=>schemeOf()?.ids.includes(id);
const targetFlag=id=>tracked(id)?'<i class="pin">荐</i>':'';
const chooseAsset=id=>U[id].role==='gear'?'精研':'觉醒';
function resize(){
 const area=$('#safe'),innerWidth=area.clientWidth||window.innerWidth,innerHeight=area.clientHeight||window.innerHeight;
 if(innerWidth<1||innerHeight<1)return;
 mobile=innerWidth/innerHeight<.94;
 game.classList.toggle('portrait',mobile);
 Stage.portrait=mobile;
 const w=mobile?760:1440,h=mobile?1420:810;
 scale=Math.min(innerWidth/w,innerHeight/h);
 sy=Math.min(scale*(mobile?1.06:1.045),innerHeight/h);
 game.style.transform=`translate(-50%,-50%) scale(${scale},${sy})`;
}
function toast(t,ms=1850){
 const e=$('#toast');e.textContent=t;e.style.opacity=1;clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.style.opacity=0,ms)
}
function notice(t,ms=1650){
 const e=$('#notice');e.textContent=t;e.style.opacity=1;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>e.style.opacity=0,ms)
}
const speaker=m=>`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 8h5l6-5v18l-6-5H1z"/><path d="${m?'M16 9l6 6m-6 0 6-6':'M15 8q4.5 4 0 8M18 4q8.6 8 0 16'}" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>`;
let ac=null,bg={},fxGain=null,bank={},coolTimes={};
const loudness={bolt:.22,boom:.54,zap:.37,slash:.38,click:.45,coin:.52};
function bootSound(){
 if(muted)return;
 try{
   if(!ac){
    ac=new (window.AudioContext||window.webkitAudioContext)();
    fxGain=ac.createGain();fxGain.connect(ac.destination);
    for(const name of [...Object.keys(loudness),'siege','boss']){
     if(!ASSETS[name])continue;
     fetch(ASSETS[name],{cache:'force-cache'}).then(response=>{
       if(!response.ok)throw Error('audio');
       return response.arrayBuffer()
     }).then(data=>new Promise((resolve,reject)=>ac.decodeAudioData(data,resolve,reject))).then(b=>{
      bank[name]=b;
      if(name==='siege'||name==='boss'){
       const music=ac.createBufferSource(),gain=ac.createGain();
       music.buffer=b;music.loop=true;music.connect(gain);gain.gain.value=0;
       gain.connect(ac.destination);music.start();bg[name]=gain;audioState()
      }
     }).catch(()=>{})
    }
   }
   if(ac.state==='suspended'||ac.state==='interrupted')ac.resume().catch(()=>{});
 }catch{}
}
function audioState(){
 const silent=muted||document.hidden;
 const combat=hot()&&g.phase==='battle'&&g.plan.boss;
 if(fxGain)fxGain.gain.setTargetAtTime(silent?0:.91,ac.currentTime,.018);
 for(const [key,gain]of Object.entries(bg)){
  const playing=key===(combat?'boss':'siege');
  gain.gain.setTargetAtTime(silent||!playing?0:stack.length?.16:home?.3:.42,ac.currentTime,silent?.03:.28)
 }
 $$('[data-do=sound].square').forEach(e=>{e.innerHTML=speaker(muted);e.ariaLabel=muted?'开启声音':'关闭声音'})
}
function play(name){
 if(muted||!ac||!bank[name]||document.hidden)return;
 const now=ac.currentTime;
 if(now<(coolTimes[name]||0))return;
 coolTimes[name]=now+({bolt:.24,slash:.35,zap:.41,boom:.62}[name]||.08);
 const s=ac.createBufferSource(),v=ac.createGain();
 s.buffer=bank[name];v.gain.value=loudness[name];s.connect(v);v.connect(fxGain);s.start();
}

/* 点将台 */
function homeView(){
 const c=camps[pickCamp],s=checkpoint;
 txt('#slotNo',activeSlot+1);
 game.classList.toggle('onHome',home);
 $('#home').classList.toggle('endless',pickMode==='endless');
 $('#muster').innerHTML=`<div class="mast"><h1>尸潮三国</h1><i>群英<br>守关</i></div>
 <div class="plateModes">${[['fort','wall','虎牢守关','十波'],['endless','unlimited','无尽尸潮','无限']].map(([k,ico,title,more])=>
 `<button data-do="mode" data-val="${k}" class="plate ${pickMode===k?'selected':''}" aria-pressed="${pickMode===k}">${icon(ico)}${title}<small>${more}</small></button>`).join('')}</div>
 <div class="campRow">${camps4.map(k=>{
  const c=camps[k],u=U[c.leader],yes=k===pickCamp;
  return `<button class="factionCard ${yes?'chosen':''}" data-do="camp" data-val="${k}" ${cStyle(k)} aria-label="${c.full} · ${u.name}" aria-pressed="${yes}">
    <span class="painting">${pic(u.id)}</span><i class="pennant">${c.name}</i><i class="ornament"></i>
    <span class="commander">${u.name}</span><span class="doctrine"><i></i>${c.motto}<i></i></span>
    ${yes?'<i class="choiceSeal">✓</i>':''}
  </button>`
 }).join('')}</div>
 <div class="starting" ${cStyle(pickCamp)}><div class="doctrineLine"><span class="swirl"></span><strong>${c.full}</strong> ${c.intro}<span class="swirl flip"></span></div>
   <div class="kit"><span>副将 ${thumb(c.ally)}<b>${U[c.ally].name}</b></span><span>机关 ${thumb('nu')}<b>诸葛连弩</b></span><span>神器 ${artifact(c.relic)}<b>${relics[c.relic].name}</b></span></div>
 </div>
 <div class="homeCta">
 ${s?`<button class="steel resume" data-do="resume">${icon('record')}<span>继续守关<small>${camps[s.camp].full} · ${s.phase==='win'?'十波已守住':(s.mode==='endless'?'无尽':'虎牢关')+' 第 '+s.wave+' 波'}</small></span></button>`:''}
 <button class="red embark" data-do="new">${icon('sword')}率军出征</button>
 </div>
 <div class="modeNote">${pickMode==='fort'?'守住十波尸潮，通关后可携原阵容转入无尽':'每波异变轮换，每五波迎战尸王'}${pickMode==='endless'&&archive[pickCamp]?' · 本阵营纪录 '+archive[pickCamp]+' 波':''}</div>`;
 $('#vista').hidden=home;$('#deck').hidden=home;
 audioState()
}
function returnHome(){
 save();stack=[];home=true;g=null;Stage.clear();closeRitual();setOverlay();hideTip();
 $('#notice').style.opacity=0;$('#toast').style.opacity=0;
 homeView()
}
function enterGame(s=null,drill=null){
 try{g=drill?SiegeDrills.create(drill):s?SiegeGame.restore(s):new SiegeGame(pickMode,pickCamp)}
 catch{toast('未能读取存档，请重新出征');return}
 home=false;stack=[];
 if(!drill){pickMode=g.mode;pickCamp=g.camp;bestBefore=archive[g.camp]}
 $('#notice').style.opacity=0;$('#toast').style.opacity=0;
 game.classList.remove('onHome');$('#vista').hidden=false;$('#deck').hidden=false;
 Stage.clear();elapsed=0;prevFrame=0;setOverlay();Stage.render(g,0,visualClock);
 prefs();settle();refresh();save();
 if(volatile)toast('浏览器未允许本地存档，关闭页面将丢失进度',2900);
 else if(drill)notice(SiegeDrills.get(drill).name+' · 单波试炼',1300)
}
/* 守军卡片与战况仪表 */
function slot(t,action='unit',cls='',label='',val=''){
 if(!t)return `<button class="slot empty ${cls}" data-do="${action}" data-val="${val}" aria-label="${label||'空位，招募守军'}"><i></i></button>`;
 const id=t.id,u=U[id],lead=g.leader===t;
 return `<button class="slot ${cls} ${t.awake?'lit':''} ${lead?'isLeader':''}" data-do="${action}" data-val="${val||id}" ${cStyle(u.camp)}
    aria-label="${u.name}，${t.star}星${t.awake?'已觉醒':''}${lead?'，主将':''}" data-tip="${lead?'主将 · ':''}${u.name} · ${roleText(id)}　${starsLabel(t)}<br>${t.awake?u.asc:u.skill}　${t.awake?u.extra:u.desc}${t.gear?'<br>已装备 '+relics[t.gear].name:''}">
  <span class="face">${pic(id)}</span>${campChip(id)}
  ${t.gear?artifact(t.gear,'held'):''}${star(t.star)}
  ${t.awake?'<i class="awakeGlyph">觉</i>':readyToAwake(t)?'<i class="dot"></i>':''}
  <span class="name">${shortName(id)}</span>
  ${action==='unit'?`<span class="charge"><i id="charge-${id}"></i></span>`:''}
 </button>`;
}
function refresh(){
 Stage.lite=lite;
 if(home){homeView();return}
 const engine=$('#engineCore');
 engine.hidden=$('#engineLink').hidden=!g.drawings;$('#lv').hidden=!!g.drawings;
 engine.classList.toggle('new',g.available>0);
 engine.dataset.tip=g.available?'有 '+g.available+' 张图纸可用，点击改造城门机枢':'墨家机枢 · 点击查看机关等阶和发动时机';
 txt('#enginePip',g.available||'');txt('#engineLink',g.available?'机枢 +'+g.available:'机枢');
 const c=camps[g.camp];$('.city').setAttribute('style','--ink:'+c.ink);
 txt('#campFlag',c.name);
 $('.wave').classList.toggle('drilling',!!g.drill);
 txt('#waveNo',g.wave);txt('.total',g.drill?'试炼':g.endless?'∞':10);
 const cur=(g.wave-1)%10;
 $('#waveProgress').innerHTML=Array.from({length:10},(_,i)=>`<i class="${i<cur?'lit':i===cur?'now':''}"></i>`).join('');
 const cue=$('#sign');
 const tags=[];
 if(g.mutation)tags.push(`<span style="color:${g.mutation.color}">异变 · ${g.mutation.name}</span>`);
 if(g.plan.boss)tags.push(`<span style="color:${g.plan.boss.tone}">${g.plan.boss.name}</span>`);
 if(g.trial)tags.push(`<span style="color:${trials[g.trial].color}">军令 · ${trials[g.trial].name}</span>`);
 cue.hidden=!tags.length;cue.innerHTML=tags.join('<i></i>');
 if(tags.length)cue.dataset.tip=[g.mutation?.desc,g.plan.boss?.desc,g.trial&&trials[g.trial].desc].filter(Boolean).join('<br>');
 txt('#rate',speed+'×');
 txt('#cap',g.team.length+' / '+g.capacity);
 txt('#lv','Lv.'+g.level);txt('#meters',g.height+' 米');
 txt('#wallCost',g.wallCost||'满级');txt('#repairCost',g.repairCost);
 txt('#bondCount',g.activeBonds.length);
 const n=g.all.filter(readyToAwake).length;
 txt('#awakePip',n||'');$('#awakening').classList.toggle('ready',!!n);
 txt('#itemPip',Object.keys(g.inventory).filter(k=>!g.holder(k)).length||'');
 txt('#armyPip',g.bench.length||(g.expandCost&&g.wave>=g.expandWave?'+':''));
 txt('#orderPip',g.trial?'✓':'');
 $('#rail [data-do=orders]').classList.toggle('done',!!g.trial);
 const a=$('#roster');a.dataset.slots=g.capacity;a.style.setProperty('--n',g.capacity);
 a.innerHTML=Array.from({length:g.capacity},(_,i)=>g.team[i]?slot(g.team[i]):slot(null,'shop')).join('');
 const ready=g.phase==='ready',battle=g.phase==='battle';
 vista.classList.toggle('fighting',battle);
 $('#startWrap').hidden=!ready;$('#track').hidden=!battle;
 $('#focusHint').style.opacity=g.active?1:0;
 txt('#startLabel',g.drill?'迎战尸王':g.trial?'领令迎战':'迎战尸潮');
 $('#cast').classList.toggle('dim',ready);
 $('#roster').classList.toggle('battle',battle);
 hud();audioState()
}
function hud(){
 txt('#gold',number(g.gold));txt('#souls',g.souls);txt('#hp',g.hp+' / '+g.maxHp);
 txt('#toxin',Math.floor(g.toxin)+'%');
 txt('#kills',number(g.kills));txt('#dps',number(g.dps));
 width('#hpBar',100*g.hp/g.maxHp);width('#toxBar',g.toxin);
 const defense=g.shield||0;
 txt('#barrier',defense?'屏障 +'+defense:'');
 const isReady=g.phase==='ready',combat=g.phase==='battle';
 $('#fix').classList.toggle('dim',g.hp===g.maxHp&&g.toxin<=0||g.gold<g.repairCost);
 $('#raise').classList.toggle('dim',!g.wallCost||g.gold<g.wallCost);
 $('#cast').classList.toggle('active',combat&&g.cooldown<=0);
 width('#mask',100*g.cooldown/g.maxCooldown);
 txt('#cool',g.cooldown>0?Math.ceil(g.cooldown)+'s':'F');
 if(g.drawings){
    const next=Object.keys(engines).filter(k=>g.devices[k]).map(k=>g.nextEngine[k]-g._waveTime);
    txt('#gearClock',isReady?'机枢':combat&&next.length?Math.max(0,Math.ceil(Math.min(...next)))+'s':'');
 }
 let hint='';
 if(isReady){
   const target=schemeOf(),wanted=target?.ids.filter(id=>!g.find(id));
   hint=g.available?'城门机枢有 '+g.available+' 张图纸可用':g.wave===1&&g.leader.count===2?'招募同名主将，升至二星即可觉醒':g.all.some(readyToAwake)?'有守军可觉醒 · 点击下方觉醒':g.expandCost&&g.wave>=g.expandWave?'布阵中可扩军至 '+(g.capacity+1)+' 席':wanted?.length?target.name+' · 可招募'+U[wanted[0]].name:g.mutation?'点上方异变查看本波情报':g.wave<3?'布阵中可查看军师荐阵':'可在军令中接取额外挑战';
   if(g.drill)hint=SiegeDrills.get(g.drill.id).goals.map(x=>x[0]).join(' · ');
 }else if(combat){
   hint=g.focusId?'集火中 · 再点目标取消':'点击敌人集火';
   const gone=Math.round(g.total*g.progress);
   const until=58-Math.floor(g._waveTime);
   const limit=g.drill&&SiegeDrills.get(g.drill.id).limit;
   const left=limit-g.time;
   if(limit&&until>10){
     txt('#trackText',(left>0?'限时余 '+(Math.ceil(left*10)/10).toFixed(1)+'s':'限时已过')+'　'+gone+'/'+g.total)
   }else txt('#trackText',until>10?'本波击退   '+gone+' / '+g.total:until>0?'距离狂暴 '+until+' 秒　'+gone+'/'+g.total:'尸潮狂暴　'+gone+'/'+g.total);
   $('#track').classList.toggle('urgent',until<=10||!!limit&&left<=8);
   width('#trackBar',100*g.progress);
   for(const t of g.team){
    const p=g.mods.period;
    width('#charge-'+t.id,100*((t.shots%p)+Math.max(0,1-t.delay/U[t.id].delay))/p)
   }
 }
 txt('#focusHint',hint);
 const el=$('#bossTip'),target=combat&&g.elite;
 el.hidden=!target;
 if(target){
    const focused=target.id===g.focusId;
    txt('#bossTip',(focused?'正在集火  ':'集火  ')+target.name+' · '+Math.ceil(target.hp*100/target.maxHp)+'%'+(target.trial?' · '+Math.ceil(target.timer)+'秒':''));
    el.classList.toggle('focused',focused)
 }
}
function handleEvents(){
 for(const e of g.events.splice(0)){
  if(e.type==='msg'){
    if(stack.length)toast(e.text);
    else if(!e.text.includes('限时 13 秒'))notice(e.text,Math.round(1480/Math.sqrt(speed)));
    continue
  }
  if(e.type==='attack'){
    const fx=U[e.id].fx;
    if(e.skill)play(fx==='thunder'||fx==='ice'?'zap':fx==='cannon'?'boom':'slash');
    else if(fx==='bolt'||fx==='arrow'||fx==='spear')play('bolt')
  }
  if(['cast','pulse'].includes(e.type))play('boom');
  if(e.type==='awake'||e.type==='engine')play('zap');
  Stage.put(e,g)
 }
}
function settle(){
 if(g.drill&&!g.active)stack=[{key:'drillEnd'}];
 else if(g.phase==='reward')stack=[{key:'reward'}];
 else if(g.ended)stack=[{key:'end'}];
 else return;
 renderPanel()
}

/* 所有弹窗统一管理暂停、返回、焦点与滚动。 */
const panelViews={};
const locked=()=>['reward','end','drillEnd'].includes(stack[0]?.key);
function setOverlay(){
 const open=!!stack.length;
 overlay.hidden=!open;
 for(const el of [$('#home'),vista,$('#deck')])el.inert=open;
 hideTip();audioState();
 if(!open){dialog.innerHTML='';prevFrame=0}
}
function renderPanel(keepScroll=false){
 const p=current(),body=$('#panelBody'),nested=keepScroll?$('.bondsList')?.scrollTop:0;
 if(!p)return setOverlay();
 const scrolling=keepScroll&&body?body.scrollTop:p.scroll||0;
 const focus=document.activeElement;
 const marker=keepScroll&&focus?.matches('button')?{a:focus.dataset.do,v:focus.dataset.val}:null;
 setOverlay();
 let {name,content,foot='',size='',cash=modeReady(),decoration=''}=panelViews[p.key](p);
 const back=stack.length>1;
 dialog.dataset.panel=p.key;
 dialog.className='panel '+size;
 dialog.innerHTML=`<div class="panelHead">${back?btn('back','返回','backBtn'):decoration}
 <h2 id="dialogTitle"><span class="swirl"></span>${name}<span class="swirl flip"></span></h2>
 <div class="headActions">${cash?funds():''}
 ${(!locked()||back)?btn('close','×','closeBtn','','aria-label="关闭"'):''}</div></div>
 <div id="panelBody">${content}</div>${foot?'<div class="panelFoot">'+foot+'</div>':''}`;
 dialog.focus({preventScroll:true});
 if(marker)$$('#dialog button').find(e=>e.dataset.do===marker.a&&e.dataset.val===marker.v)?.focus({preventScroll:true});
 $('#panelBody').scrollTop=scrolling;
 const list=$('.bondsList');
 if(list){
   list.scrollTop=nested||0;
   const selected=list.querySelector('.sel');
   if(selected){
    const a=list.getBoundingClientRect(),b=selected.getBoundingClientRect();
    if(b.bottom>a.bottom)list.scrollTop+=(b.bottom-a.bottom)/sy;
    if(b.top<a.top)list.scrollTop-=(a.top-b.top)/sy
   }
 }
}
function show(key,options={}){
 if(!panelViews[key])return;
 const c=current();
 if(c)c.scroll=$('#panelBody')?.scrollTop||0;
 stack.push({key,...options});renderPanel()
}
function back(){
 if(stack.length===1&&locked())return;
 stack.pop();renderPanel()
}
function closePanels(){
 if(locked())stack.length=1;else stack=[];
 renderPanel()
}
function revisit(key,options={}){
 let i=stack.length-1;while(i>=0&&stack[i].key!==key)i--;
 if(i<0)return show(key,options);
 stack.length=i+1;Object.assign(current(),options);renderPanel()
}
const funds=()=>`<div class="wallet">${coins(number(g.gold))}${coins(number(g.souls),'soul')}</div>`;
const notes=s=>`<p class="note">${s}</p>`;
const bi=(left,right,cls='')=>`<div class="split ${cls}">${left}${right}</div>`;
const stat=(name,val,c='')=>`<div class="stat"><span>${name}</span><b class="${c}">${val}</b></div>`;
const readyAt=t=>!t?'未招募':g.deployed(t.id)?t===g.leader?'主将':'在阵':'后备';
const deployClass=t=>!t?'':g.deployed(t.id)?'good':'gold';
const linkNames=id=>links.filter(b=>b.ids.includes(id));
const classLabel=id=>U[id].camp==='craft'?'机关':camps[U[id].camp].name+' · '+roleText(id);
const schemeButton=()=>btn('plans',icon('flag')+(schemeOf()?.name||'军师荐阵'),'schemeBtn');
const draftLabel=id=>{
 const t=g.find(id);
 if(!t)return g.team.length<g.capacity?'招募上阵':'招入后备';
 return t.count===2?'升至二星':t.count===8?'升至三星':t.star===3?'三星已满':'同名补卡'
};
const miniButtons=(p,act='member',selected='')=>p.map(id=>`<button class="mini ${selected===id?'sel':''}" data-do="${act}" data-val="${id}" aria-label="${U[id].name}">${thumb(id)}<b>${shortName(id)}</b></button>`).join('');
function preview(id){
 const t=g.find(id);
 if(t){
   let s=t.count===2?'升二星 · 解锁'+chooseAsset(id):t.count===8?'升三星 · 伤害跃升':t.count===9?'已满星':'补卡后 '+(t.count+1)+' / '+(t.star===1?3:9);
   return {text:s,good:t.count===2||t.count===8}
 }
 const after=g.bondsFor([...g.team,{id}]);
 const plus=after.filter(b=>b.rank>g.ranks[b.key]).sort((a,b)=>(a.kind==='link'?-1:0)-(b.kind==='link'?-1:0));
 if(plus.length){
   const who=plus[0];
   return {text:(g.team.length===g.capacity?'换上可成 ':'激活 ')+who.name+(plus.length>1?' 等'+plus.length+'项':''),good:true}
 }
 const close=after.filter(b=>b.ids.includes(id)&&b.next&&b.kind!=='role').sort((a,b)=>a.next-a.count-b.next+b.count)[0];
 return {text:close?close.name+'  '+close.count+'/'+close.next:g.team.length<g.capacity?'招募后自动上阵':'上阵已满 · 转入后备',good:false}
}
panelViews.shop=()=>{
 const choices={all:'全军',wei:'魏',shu:'蜀',wu:'吴',qun:'群雄',craft:'机关',same:'同名'};
 const open=g.all.filter(readyToAwake).length;
 const filters=Object.entries(choices).map(([k,name])=>btn('roll',name+coins(g.drawCost(k)),g.filter===k?'roll sel':'roll',k)).join('');
 return {name:'招贤馆',size:'wide shopPane',content:`
  <div class="introline">${schemeButton()}<span>在阵 <b>${g.team.length}/${g.capacity}</b>　后备 <b>${g.bench.length}/4</b></span>
   <span>同名卡自动合成　<b>3 张升二星</b>　<b>9 张升三星</b></span></div>
  <div class="drafts">${g.offers.map((id,i)=>{
   if(!id)return `<div class="draft vacant">暂无可选守军</div>`;
   const u=U[id],t=g.find(id),lock=g.locks[i],effect=preview(id);
   return `<article class="draft ${effect.good?'recommended':''}" ${cStyle(u.camp)}>
    <button class="portraitBtn" data-do="member" data-val="${id}">
      <span class="art">${pic(id)}</span>${campChip(id)}${targetFlag(id)}
      <span class="draftName">${u.name}</span>
      ${t?`<i class="own">${star(t.star)} ${starsLabel(t)}</i>`:''}
    </button>
    <button class="lock ${lock?'on':''}" data-do="lock" data-val="${i}" aria-label="${lock?'解锁':'锁定'}${u.name}" aria-pressed="${lock}">${icon(lock?'lock':'open')}</button>
    <button class="draftCopy" data-do="member" data-val="${id}">
     <span>${roleText(id)} · ${u.skill}</span>
     <span class="${effect.good?'good':''}">${effect.text}</span>
    </button>
    ${btn('buy',draftLabel(id)+coins(40),'amber buy',i)}
   </article>`
  }).join('')}</div>
  <div class="filterRow"><b>${icon('refresh')} 换一批</b>${filters}</div>
  ${notes('点击卡面查看绝技和觉醒效果。锁定后换牌和换波均保留，下一波免费刷新未锁定的卡。')}`,
  foot:btn('guide',icon('book')+'点名招募','steel')+btn('formation',icon('formation')+'布阵','steel')+btn('awakening',icon('awakening')+'觉醒'+(open?' · '+open:''),open?'amber':'steel')+btn('close','完成部署','red')}
};
const costDirect=id=>btn('direct',draftLabel(id)+(g.find(id)?.star===3?'':coins(heroPrice(id))),'amber directBtn',id);
function skillRows(u,t){
 const awake=t?.awake;
 return `<div class="skillBox"><h4>${icon('sword')}${u.skill}</h4><p>${u.desc}</p></div>
 <div class="skillBox special"><h4>${icon('awakening')}${u.asc} ${tag(awake?'已'+chooseAsset(u.id):'二星'+chooseAsset(u.id),awake?'good':'gold')}</h4><p>${u.extra}</p></div>`
}
function heroFace(id){
 const u=U[id],t=hot()&&g.find(id);
 return `<div class="heroFace" ${cStyle(u.camp)}><div>${pic(id)}${campChip(id)}
 <span>${u.name}</span>${t?star(t.star):''}</div><p>${campText(u.camp)} <i>·</i> ${roleText(id)} ${t?' · '+readyAt(t):''}</p></div>`;
}
const bondButton=(b,enabled=true)=>btn('seeBond',b.name,'token '+(enabled?'live':''),b.id||b.key);
function dossier(id){
 const u=U[id],t=hot()&&g.find(id),s=t&&g.stats[id]||null;
 const relations=linkNames(id);
 const profile=`<div class="stats smallStats">${stat(s?'攻击':'基础攻击',Math.round(s?.power||u.power))}${stat('攻击间隔',(s?.delay||u.delay).toFixed(2)+' 秒')}${stat('普攻目标',s?.hits||u.hits)}${stat('绝技目标',s?.burst||u.burst)}</div>`;
 const gear=treasures.filter(k=>relics[k].owners.includes(id)).map(k=>relics[k].name);
 return `<div class="dossier">${heroFace(id)}<div class="dossierText">${profile}${skillRows(u,t)}</div></div>
 <div class="traitRow">${relations.length?'<b>典故</b>'+relations.map(b=>bondButton(b,hot()&&g.ranks[b.id])).join(''):''}
 ${gear.length?`<b>契合神器</b><span class="gold">${gear.join('、')}</span>`:''}</div>`
}
panelViews.guide=p=>{
 p.camp??=hot()?g.camp:pickCamp;
 const units=byCamp(p.camp);
 const tabs=buttons(Object.fromEntries(pools.map(k=>[k,camps[k].full+' '+byCamp(k).length])),p.camp,'guideTab');
 return {name:'群英图鉴',size:'wide catalogue',content:tabs+
 `<div class="catalogGrid">${units.map(id=>{
  const u=U[id],t=hot()&&g.find(id);
  return `<button class="catalogCard" data-do="member" data-val="${id}" ${cStyle(u.camp)}>
   <span class="catalogFace">${pic(id)}${targetFlag(id)}${t?star(t.star):''}</span>
   <span class="catalogName">${u.name}${tag(t?readyAt(t):roleText(id),t?'good':'')}</span>
   <span>${u.skill}</span>
   <span class="lastLine">${modeReady()?t?.star===3?'已满星':draftLabel(id)+coins(heroPrice(id)):archive.up.includes(id)?'已觉醒过':archive.met.includes(id)?'已招募过':'查看详情'}</span>
  </button>`
 }).join('')}</div>
 ${notes(modeReady()?'点选头像后可直接招募。招贤馆有牌时 40 文，已拥有的同名卡 55 文，其余 75 文。':'四阵营各八名武将，另有四种机关。点击头像可查阅绝技与觉醒效果。')}`,
 foot:btn('plans',icon('flag')+'军师荐阵')+btn('bonds',icon('link')+'羁绊总览')+btn('vault',icon('chest')+'神器图鉴')+(modeReady()?btn('shop','前往招贤馆','amber'):'')};
};
panelViews.member=p=>{
 const id=p.id,t=hot()&&g.find(id);
 const next=modeReady()&&t?.count!==9?preview(id):null;
 return {name:U[id].camp==='craft'?'机关图谱':'武将列传',size:'medium',content:dossier(id)+
 (next?`<div class="hintBar">${t?'已拥有 '+t.count+' 张　':''}${next.text}${!t&&g.team.length>=g.capacity?' · 上阵已满，新将先入后备':''}</div>`:''),
 foot:(t&&modeReady()?btn('unit','管理守军','steel',id):'')+(modeReady()?(t&&readyToAwake(t)?btn('ascend',chooseAsset(id)+awakenCost(id),'red',id):'')+costDirect(id):btn('back','返回','steel'))}
};
panelViews.unit=p=>{
 const t=g.find(p.id);
 if(!t)return panelViews.formation({});
 const id=t.id,u=U[id],deployed=g.deployed(id),s=g.stats[id];
 return {name:'守军详情',size:'medium unitPane',content:dossier(id)+`
 <div class="trainingLine">
   <div><b>${star(t.star)} ${t.awake?'已'+chooseAsset(id):'已持有'}　${starsLabel(t)}</b>
    <div class="shards">${Array.from({length:t.star===1?3:9},(_,i)=>`<i class="${i<t.count?'filled':''}"></i>`).join('')}</div></div>
   ${btn('vault',(t.gear?artifact(t.gear)+relics[t.gear].name+' · '+g.inventory[t.gear]+'阶':icon('chest')+'佩戴神器'),'gearJump',id)}
   ${!t.awake?btn('ascend',chooseAsset(id)+awakenCost(id),readyToAwake(t)?'red':'steel',id):tag(u.asc,'good')}
 </div>
 <div class="stats smallStats compact">${stat('绝技间隔',s?'每 '+s.period+' 击':'待上阵')}${stat('本波伤害',number(t.thisWave))}${stat('累计击杀',number(t.frags))}${stat(t.earnings?'产出铜钱':'累计伤害',number(t.earnings||t.damage))}</div>`,
 foot:btn('askSell','遣返 +'+g.refund(id),'danger',id)+btn('formation',icon('formation')+'换防','steel',id)+(deployed&&g.leader!==t?btn('promote','设为主将','steel',id):!deployed?btn('move','上阵','steel',id):'')+(t.star!==3?costDirect(id):btn('close','完成','amber'))}
};


panelViews.plans=p=>{
 const active=schemeOf();
 p.camp??=active?.camp||(hot()?g.camp:pickCamp);
 const options=schemes.filter(o=>o.camp===p.camp);
 const tabs=buttons({wei:'曹魏',shu:'蜀汉',wu:'东吴',qun:'群雄',mix:'混编'},p.camp,'planTab');
 const blocks=options.map(s=>{
    const tracked=active===s,lit=hot()?s.ids.filter(id=>g.deployed(id)):[];
    const list=SiegeCouncil.prototype.bondsFor(s.ids.map(id=>({id}))).filter(b=>b.kind==='link'&&b.active);
    return `<div class="recipe ${tracked?'following':''}"><div class="recipeTitle">
       <h3>${s.name}</h3>${hot()?tag('上阵 '+lit.length+'/8',lit.length===8?'good':''):''}
       <span>${list.map(b=>b.name).join(' · ')}</span>
       ${modeReady()?btn('follow',tracked?'取消追踪':'追踪阵容',tracked?'steel':'amber',s.id):''}</div>
       <div class="teamPreview">${s.ids.map(id=>`<button data-do="member" data-val="${id}" class="suggestion ${lit.includes(id)?'inTeam':''}">
          ${thumb(id)}<b>${shortName(id)}</b>${lit.includes(id)?'<i>✓</i>':hot()&&g.find(id)?'<i>备</i>':''}</button>`).join('')}</div>
       <p>${s.tip}</p></div>`
 }).join('');
 return {name:'军师荐阵',size:'wide planPane',content:tabs+blocks+
 notes(modeReady()?'追踪后，招贤馆和图鉴会用「荐」标出目标。点头像可直接招募，守军满员后需到布阵换防。':'点击头像了解绝技。进入战场后可在布阵或招贤馆追踪阵容。'),
 foot:btn('back','返回')+(modeReady()?btn('formation','布阵换防')+btn('shop','前往招贤馆','amber'):'')}
};
/* 布阵与觉醒 */
panelViews.formation=p=>{
 const selected=g.find(p.id);
 if(!selected)p.id='';
 const bank=(arr,n,type)=>`<div class="rankLine" style="--count:${n}">${Array.from({length:n},(_,i)=>{
  const t=arr[i];
  if(!t)return slot(null,'emptyPlace','',type==='team'?'空位，上阵':'空位，换到后备',type);
  return slot(t,'swap',selected===t?'sel':'')
 }).join('')}</div>`;
 const expand=g.expandCost?btn('expand','扩军至 '+(g.capacity+1)+' 席 '+(g.wave<g.expandWave?'· 第 '+g.expandWave+' 波':coins(g.expandCost)),g.wave>=g.expandWave?'amber':'steel'):'';
 const training=g.endless&&g.wave>=11?btn('train','练兵 '+g.training+' 级 '+coins(g.trainCost)+coins(1,'soul'),'steel','','data-tip="全军伤害提高 6%，城防上限与当前值增加 8，可叠加。"'):'';
 return {name:'布阵换防',size:'wide',content:`
  <div class="armyTitle"><h3>${icon('flag')}在阵　${g.team.length}/${g.capacity}</h3><span>首席为主将，个人伤害 +18%</span><i></i>${schemeButton()}${expand}</div>
  ${bank(g.team,g.capacity,'team')}
  <div class="armyTitle"><h3>${icon('hero')}后备　${g.bench.length}/4</h3><span>后备不攻击，不触发羁绊和装备效果</span><i></i>${training}</div>
  <div class="reserveRow">${bank(g.bench,4,'bench')}
   <div class="tactical">${selected?`<h3>${U[p.id].name}　${tag(readyAt(selected),'gold')}</h3><p>再点一名守军交换位置，或点空位换排。</p>`:`<h3>${g.activeBonds.length} 项羁绊已生效</h3><p>依次点两张卡交换位置，点首席卡可更换主将。</p>`}
   <div class="rowBtns">${selected?btn('unit','详情','steel',p.id)+btn('move',g.deployed(p.id)?'转后备':'上阵','steel',p.id)+(g.leader!==selected&&g.deployed(p.id)?btn('promote','主将','amber',p.id):btn('askSell','遣返','danger',p.id)):btn('bonds','查看羁绊')+btn('report','战斗统计')}</div>
   </div></div>
  ${notes(g.endless&&g.wave>=11?'练兵每级增加 6% 全军伤害和 8 点城防。可在布阵时反复提升。':'第 3 波、第 6 波可各扩充一席，最多同时部署 8 名守军。无尽第 11 波可练兵。')}`,
  foot:btn('shop',icon('scroll')+'招贤馆')+btn('vault',icon('chest')+'神器库')+btn('awakening',icon('awakening')+'觉醒')+btn('close','完成布阵','red')}
};
panelViews.awakening=p=>{
 const roster=g.all.slice().sort((a,b)=>Number(readyToAwake(b))-Number(readyToAwake(a))||Number(a.awake)-Number(b.awake)||b.count-a.count);
 if(!g.find(p.id))p.id=roster[0].id;
 const id=p.id,t=g.find(id),u=U[id];
 return {name:'将魂觉醒',size:'wide',content:`
 <div class="ascBox"><div class="ascList">${roster.map(t=>`<button class="ascMember ${t.id===id?'sel':''}" data-do="chooseAwake" data-val="${t.id}">
 ${thumb(t.id)}<span><b>${shortName(t.id)}</b><small class="${readyToAwake(t)?'gold':t.awake?'good':''}">${t.awake?'已'+chooseAsset(t.id):readyToAwake(t)?'可'+chooseAsset(t.id):'集卡 '+t.count+'/3'}</small></span></button>`).join('')}</div>
 <div class="evolve"><div class="evolveTop">${thumb(id)}<div><h3>${u.name} ${star(t.star)}</h3><p>${classLabel(id)}　${readyAt(t)} · ${starsLabel(t)}</p></div></div>
 ${skillRows(u,t)}<div class="hintBar">${t.awake?'已'+chooseAsset(id)+' · 伤害提高 20%，绝技已强化':'同名卡达到二星后，可强化绝技并提高 20% 伤害'}</div></div></div>
 ${notes('武将觉醒消耗 1 将魂，机关精研消耗 80 文。偶数波、尸王波、招魂军令可获得将魂。')}`,
 foot:btn('unit','查看详情','steel',id)+(t.star!==3?costDirect(id):'')+(t.awake?btn('close','完成','red'):btn('ascend',icon('awakening')+chooseAsset(id)+awakenCost(id),t.star>=2?'red':'steel',id))}
};
/* 神器库 */
const artifactOptions=k=>names(relics[k].owners);
function relicText(key,id='',level=1){
 if(hot())return g.gearText(key,id,level);
 const r=relics[key];return r.text+r.amount+r.unit
}
function bestMatch(key){
 if(!hot())return '';
 const r=relics[key];
 return r.owners.find(id=>g.deployed(id))||r.owners.find(id=>g.find(id))||'';
}
panelViews.vault=p=>{
 const owned=hot()?g.inventory:{};
 const target=hot()?g.find(p.id):null;
 let initial=target?.gear||Object.keys(owned).find(k=>!g.holder(k)&&(!target||relics[k].owners.includes(p.id)))||Object.keys(owned).find(k=>!g.holder(k))||Object.keys(owned)[0]||'jian';
 if(!treasures.includes(p.item))p.item=initial;
 const k=p.item,r=relics[k],lv=owned[k]||0,wearer=hot()&&g.holder(k);
 const id=lv?(target?.id||wearer?.id||bestMatch(k)||g.team.find(t=>!t.gear)?.id||g.leader.id):'';
 const gearButtons=treasures.map(k=>{
  const lv=owned[k],holder=lv&&g.holder(k);
  return `<button class="itemCell ${k===p.item?'sel':''} ${lv?'available':''}" data-do="selectItem" data-val="${k}" aria-pressed="${k===p.item}">
    <span class="art">${itemPic(k)}</span>
    ${lv?`<i class="tier">${lv}阶</i>${holder?thumb(holder.id,'wearer'):'<i class="dot"></i>'}`:''}
    <b>${relics[k].name}</b></button>`
 }).join('');
 const title=`<div class="artifactTitle">${artifact(k)}<div><h3>${r.name}</h3>
  <span>${lv?lv+' 阶　'+(wearer?'已装备 · '+U[wearer.id].name:'待装备'):hot()?'尚未获得':'一阶属性'}</span></div></div>`;
 const details=`<div class="itemAttributes"><b>${relicText(k,id||'',lv||1)}</b>
   ${lv&&lv<5?`<p>下阶　${relicText(k,id||'',lv+1)}</p>`:''}
   <p>契合加成 +25%　<span>${artifactOptions(k)}</span></p></div>`;
 const grid=modeReady()&&lv?`<div class="wearerList">${g.all.map(t=>`<button class="equipOption ${id===t.id?'sel':''}" data-do="wearer" data-val="${t.id}" aria-label="选择${U[t.id].name}">
  ${thumb(t.id)}${t.gear?artifact(t.gear,'currentEquip'):''}
  <b class="${r.owners.includes(t.id)?'gold':''}">${shortName(t.id)}</b>
  </button>`).join('')}</div>`:'';
 const summary=!lv?'守住第 2、5、8 波及之后每 5 波，或在军令中挑战守宝尸将。':grid?`点选佩戴者　${U[id].name}${g.deployed(id)?'':'（后备）'}${r.owners.includes(id)?' · 已含契合加成':''}`:'';
 const oldItem=modeReady()&&lv&&g.find(id)?.gear;
 const buttonText=!oldItem?'装备':oldItem===k?'已装备':wearer?'互换神器':'替换神器';
 const assign=modeReady()&&lv&&wearer?.id!==id?btn('equip',buttonText+' · '+shortName(id),'red',id):'';
 return {name:home?'神器图鉴':'神器库',size:'wide treasury',content:bi(
  `<div class="itemGrid">${gearButtons}</div>`,
  `<div class="itemSide">${title}${details}<div class="itemHint">${summary}</div>${grid}
   ${!lv?`<div class="miniGroup">${miniButtons(r.owners)}</div>`:''}</div>`,'vaultGrid')+
   notes(modeReady()?'本局神器 '+Object.keys(owned).length+'/16　每人限带一件，金色名字表示契合。锻造每阶增加初始效果的 35%。':'所有守军均可佩戴神器。契合的守军效果更强，每件神器最高可锻造至五阶。'),
  foot:modeReady()&&lv?(wearer?btn('unequip','卸下','steel',k):'')+(lv<5?btn('forge',icon('forge')+'锻造'+coins(g.forgeCost(k)),'amber',k):tag('已达五阶','gold'))+assign+btn('close','完成','steel'):btn('back','返回')+(modeReady()&&g.phase==='ready'?btn('orders','查看军令','amber'):'')}
};


/* 羁绊推演。图鉴入口可在开局前查看完整名单。 */
let emptyBonds;
function allBonds(){
 if(hot())return g.bonds;
 return emptyBonds??=SiegeCouncil.prototype.bondsFor([])
}
function bondRoster(b){
 return `<div class="bondRoster">${b.ids.map(id=>{
  const deployed=hot()&&g.deployed(id),owned=hot()&&g.find(id);
  return `<button class="mini ${deployed?'sel':owned?'reserve':home?'':'absent'}" data-do="member" data-val="${id}">
   ${thumb(id)}<b>${shortName(id)}</b>
  </button>`
 }).join('')}</div>`
}
const boonView=()=>{
 const used=tactics.filter(t=>g.boon(t.id)>0);
 const mods=g.mods;
 return `<div class="stats smallStats">${stat('全军增伤',Math.round((mods.power-1)*100)+'%')}${stat('全军攻速','+'+Math.round((mods.speed-1)*100)+'%')}${stat('暴击率',Math.round(mods.crit*100)+'%')}${stat('绝技间隔',mods.period+' 击')}</div>`+
 (used.length?`<div class="buffList">${used.map(t=>`<div>${icon(t.icon)}<div><b>${t.name} × ${g.boon(t.id)}</b><p>${t.desc}</p></div></div>`).join('')}</div>`:`<div class="unclaimed">${icon('scroll')}每波结束后，可从三项战策中选择一项。</div>`)
};
panelViews.bonds=p=>{
 p.kind??='camp';
 const tabs={camp:'阵营',role:'职业',link:'名将典故'};
 if(hot())tabs.buffs='战策';
 const list=allBonds().filter(b=>b.kind===p.kind).sort((a,b)=>Number(b.active)-Number(a.active)||b.count-a.count);
 if(!list.some(b=>b.key===p.id))p.id=list[0]?.key;
 const b=list.find(b=>b.key===p.id);
 const entries=()=>`<div class="bondsList">${list.map(t=>{
  let word=t.active?'生效':t.next===t.count+1?'差一人':'';
  return btn('bondSelect',`${t.kind==='camp'?'<i class="campChip" '+cStyle(t.key)+'>'+camps[t.key].name+'</i>':''}<b>${t.name}</b><i>${home?'':word}</i><span>${home?'':t.count+'/'+(t.next||t.thresholds[t.thresholds.length-1])}</span>`,'bondChoice '+(t.active?'live ':'')+(t.key===p.id?'sel':''),t.key)
 }).join('')}</div>`;
 const detail=()=>`<div class="bondDetail"><h3>${b.name}${tag(home?'需 '+b.thresholds[0]+' 人':b.active?'已激活':'未激活',b.active?'good':'gold')}</h3>
  ${b.steps.map((desc,i)=>`<div class="levelEffect ${b.rank>i?'on':''}"><b>${b.thresholds[i]} 人</b><span>${desc}</span></div>`).join('')}
  ${heading('羁绊成员')}${bondRoster(b)}
  </div>`;
 const content=buttons(tabs,p.kind,'bondKind')+(p.kind==='buffs'?boonView():bi(entries(),detail(),'bondSplit'))+
 notes(p.kind==='buffs'?'统计只列长期全军效果。战策列表包含已经结算的一次性奖励。':'仅计算在阵不同守军，同类取最高档。不同阵营、职业、名将典故的效果可叠加。');
 return {name:'阵容羁绊',size:'wide bondsPane',content,foot:btn('guide','群英图鉴')+(modeReady()?btn('formation','调整布阵')+btn('shop','前往招贤馆','amber'):btn('back','返回','amber'))}
};
function engineText(k,level){
 const d=engines[k],v=d.levels[level-1],b=d.bonus[level-1];
 return k==='thunder'?'杂兵最大生命的 '+v+'% · 首领 '+b+'%':k==='ice'?'冻结 '+v+' 秒 · 易伤 '+b+'%':'修复 '+v+'% 城防 · 净化 '+b+' 点'
}
panelViews.engines=()=>{
 const can=g.phase==='ready';
 const cards=Object.entries(engines).map(([k,d])=>{
  const level=g.devices[k];
  const timer=g.nextEngine[k]-g._waveTime;
  const label=can?(level>=3?'已到三阶':level?'升至 '+(level+1)+' 阶':'安装机关'):(level?timer>0?'距发动 '+Math.ceil(timer)+' 秒':'等待目标':'未安装');
  return `<div class="machineCard ${level?'built':''}" style="--accent:${d.color}">
   <span class="sigil">${icon(d.icon)}</span>
   <h3>${d.name}${star(level)}</h3><p>${d.desc}</p>
   <div class="timing">首发 ${d.first} 秒　间隔 ${d.period} 秒</div>
   <div class="deviceValues">${[1,2,3].map(n=>`<div class="${level===n?'sel':''}">${n} 阶　${engineText(k,n)}</div>`).join('')}</div>
   ${can&&level<3?btn('engineer',label,g.available?'amber':'steel',k):tag(label,level?'good':'')}
  </div>`
 }).join('');
 return {name:'墨家机枢',size:'wide machinePane',content:`
   <div class="inkInfo">${icon('scroll')}可用图纸 <b>${g.available}</b><span>累计 ${g.drawings} / 9</span>
   <i></i>机关发动 ${g.engineUses} 次　雷弩伤害 ${number(g.engineDamage)}</div>
   <div class="machines">${cards}</div>`+
  notes('无尽每守住 5 波获得 1 张图纸，上限 9 张。每升一阶消耗 1 张，三件机关可同时运行，不占上阵席位。'),
  foot:(can&&g.available<g.drawings?btn('resetEngines','重置机枢 '+coins(35)):'')+btn('close',can?'完成改造':'返回战场','red')}
};
panelViews.orders=()=>{
 const info=g.plan,can=g.phase==='ready';
 const waves=`<div class="intelLine"><b>第 ${g.wave} 波</b> <span>来袭 ${info.count} 体</span><span>普通尸兵生命 ${number(info.hp)}</span><span>${g.drill?'尸王试炼':g.endless?'无尽尸潮':'虎牢守关'}</span></div>`;
 const alarm=`<div class="foeNotes">${info.boss?`<div>${icon('skull')}<b style="color:${info.boss.tone}">${info.boss.name}</b>${info.boss.desc}</div>`:''}
 ${g.mutation?`<div>${icon('unlimited')}<b style="color:${g.mutation.color}">异变 · ${g.mutation.name}</b>${g.mutation.desc}</div>`:''}
 ${!g.mutation&&!info.boss?`<div>${icon('shield')}<b>斥候回报</b>${g.wave>=3?'留意紫袍毒师。优先集火毒师可减缓尸毒积累。':'尸兵会在城下堆叠攀爬。尸堆接近墙顶时，可用天火解围。'}</div>`:''}</div>`;
 const cards=Object.entries(trials).map(([k,a])=>{
  const on=g.trial===k;
  return `<button class="trialCard ${on?'sel':''}" data-do="command" data-val="${k}" style="--accent:${a.color}">
   <span class="sigil">${icon(a.icon)}</span>
   <span class="trialTitle">${a.name}</span><b>${a.desc}</b>
   <span class="foeDesc">${a.foe} · ${a.hp} 倍生命</span>
   <span class="accept">${on?can?'✓ 已接令 · 再点取消':({queued:'即将出现',active:'挑战中',won:'已达成',failed:'已失败'}[g.trialResult]||'已接令'):can?'接取军令':'未接令'}</span>
  </button>`
 }).join('');
 return {name:'军令与敌情',size:'medium orderPane',cash:false,content:waves+alarm+heading('额外挑战 · 三选一或不接令')+
 `<div class="trialRow">${cards}</div>`+notes('开战 3.5 秒后精英现身，需在 13 秒内击败。逾时额外扣除 15 点城防，可用屏障抵挡。'),
 foot:(can&&g.trial?btn('command','撤销军令','steel',''):'')+btn('close',can?'返回备战':'返回战场','amber')}
};
/* 战后与转入无尽 */
const wonReport=()=>{
 const r=g.waveReport;
 return `<div class="wonStrip"><b>第 ${r.wave} 波守住</b>${coins('+'+r.gold)}${r.soul?coins('+'+r.soul,'soul'):''}
 ${r.chests?tag('神器 × '+r.chests,'gold'):''}${r.bonus?tag(trials[r.bonus].name+'成功','good'):r.trial==='failed'?tag('军令失败','bad'):''}
 <i></i>${thumb(r.id)}<span>首功 <b>${U[r.id].name}</b> · ${number(r.damage)} 伤害</span></div>`
};
panelViews.reward=()=>{
 const list=g.waiting,mode=!!list;
 return {name:mode?'开启神器匣':'择取战策',size:'wide payoff',cash:true,content:wonReport()+
 `<div class="prizeRow">${(list||g.choices).map((k,i)=>{
  if(mode){
   const r=relics[k],match=bestMatch(k);
   return `<button class="prize prizeItem" data-do="loot" data-val="${k}">${artifact(k)}<b>${r.name}</b><p>${g.gearText(k,'',1)}</p>
    <span class="pref">契合 · ${artifactOptions(k)}</span>
    <span class="good">${match?'推荐 '+U[match].name+' 佩戴':'全体守军均可佩戴'}</span>
    <span class="take amber">收入神器库</span></button>`
  }
  const t=tacticsById[k],count=g.boon(k);
  return `<button class="prize" data-do="tactic" data-val="${i}"><span class="sigil">${icon(t.icon)}</span><b>${t.name}</b><p>${t.desc}</p>
    <span class="pref">${count?'已选 '+count+' 次':'首次选取'}</span>
    <span class="take amber">采用战策</span></button>`
 }).join('')}</div>`+
 notes(mode?'每匣领取一件神器。返回战场后，在神器库选择佩戴者。余 '+g.loot.length+' 匣':g.endless&&g.wave%5===0&&g.available?'本次守住尸王波。进入下一波后，点击城门齿轮使用机枢图纸。':'从三项战策中选择一项，即可前往第 '+(g.wave+1)+' 波。可用数字键 1、2、3 选择。'),
 foot:(mode?'':g.strategyReroll?tag('本波已换策'):btn('reroll',icon('refresh')+'换一批 '+coins(15)))+btn('report',icon('record')+'战报')+btn('home','返回点将')}
};
function reportStats(){
 return `<div class="stats reportStats">${stat(g.drill?'试炼波次':'守住波次',(g.drill?g.wave:g.cleared)+' 波','gold')}${stat('累计击杀',number(g.kills))}${stat('斩获尸王',g.defeatedBosses)}${stat('军令达成',g.trialWins)}${stat('最高秒伤',number(g.peak))}${stat('作战时长',timeText(g.time))}</div>`
}
function damageRows(list,key='damage'){
 const sorted=[...list].sort((a,b)=>b[key]-a[key]);
 const max=sorted[0]?.[key]||1;
 return `<div class="damageRows">${sorted.map(t=>{
   const u=U[t.id],c=camps[u.camp];
   return `<div class="damageRow" ${cStyle(u.camp)}>${thumb(t.id)}<b>${shortName(t.id)}</b>${star(t.star)}<div><i style="width:${t[key]*100/max}%"></i></div>
   <strong>${number(t[key])}</strong><span>${number(t.frags)} 击杀</span>${t.gear?artifact(t.gear):'<i></i>'}</div>`
 }).join('')}</div>`
}
panelViews.report=p=>{
 p.scope??=g.phase==='ready'&&g.cleared?'damage':'thisWave';
 return {name:'守关战报',size:'medium',cash:false,content:reportStats()+
 buttons({thisWave:'本波伤害',damage:'累计伤害'},p.scope,'reportTab')+damageRows(g.all,p.scope)+
 notes('伤害榜统计当前拥有的守军，击杀数为其累计战果。天火伤害计入秒伤。'),foot:btn('back','返回','amber')}
};
panelViews.end=()=>{
 const won=g.phase==='win',best=g.endless&&g.cleared>bestBefore,top=g.all.slice().sort((a,b)=>b.damage-a.damage)[0];
 return {name:won?'虎牢大捷':'虎牢失守',size:'medium finalPane',cash:false,content:`
 <div class="verdict ${won?'won':''}">${icon(won?'crown':'wall')}<div><h3>${won?'十波尽破，关城犹在':best?'无尽新纪录 · '+g.cleared+' 波':'第 '+g.wave+' 波城防耗尽'}</h3>
  <p>${won?'保留守军、战策与神器，转入无尽后获得 2 张机枢图纸。':g.endless?'已守住 '+g.cleared+' 波 · '+camps[g.camp].full+' 最高 '+Math.max(g.cleared,archive[g.camp])+' 波':'下次可尝试升星觉醒、激活羁绊，或留钱修复城墙。'}</p></div></div>
 ${reportStats()}${heading('功勋守军')}${damageRows(g.all.slice().sort((a,b)=>b.damage-a.damage).slice(0,3))}
 ${notes('首功 · '+U[top.id].name+'　　本局觉醒 '+g.awakened.length+' 名　　收集神器 '+Object.keys(g.inventory).length+' 件')}`,
 foot:btn('home','返回点将')+btn('report','完整战报')+(won?btn('continue',icon('unlimited')+'转入无尽','red'):btn('retry',icon('refresh')+'再战一局','red'))}
};


/* 手册、暂停与本机战绩 */
panelViews.saves=p=>{
 const incoming=p.incoming;
 const blocks=saveSlots.map((s,i)=>{
   const here=activeSlot===i;
   const top=`<h3>存档 ${i+1} ${here?tag('当前','gold'):''}</h3>`;
   const body=s?`<div class="saveData"><b>${campText(s.camp)} · ${modeText(s.mode)} · ${s.phase==='win'?'已通关':s.phase==='reward'?'第 '+s.wave+' 波结算':'第 '+s.wave+' 波备战'}</b>
       <div class="saveTroop">${s.team.map(t=>thumb(t.id)).join('')}</div>
       <p>${timeText(s.time)}　击杀 ${number(s.kills)}　神器 ${Object.keys(s.inventory).length} 件</p></div>`:
       `<div class="saveData"><b>空闲存档</b><p>选择后可另开一局</p></div>`;
   const action=incoming?btn('putSlot',s?'替换此档':'导入此档',s?'steel':'amber',i):
      btn('slotLoad',s?'继续守关':'选择此档',s?'amber':'steel',i)+(s?btn('exportSlot','导出备份','exportBtn',i):'');
   return `<div class="saveRow ${here?'selected':''}">${top}${body}<div class="saveActions">${action}</div></div>`
 }).join('');
 if(incoming)return {name:'选择导入位置',size:'medium savePane',cash:false,
   content:`<div class="backupPreview">导入 ${campText(incoming.camp)} · ${modeText(incoming.mode)} 第 ${incoming.wave} 波 · ${incoming.team.length} 人上阵</div>`+blocks,
   foot:btn('back','取消导入')};
 return {name:'行军存档',size:'medium savePane',cash:false,content:blocks+notes(volatile?'本机存储不可用，请在关闭游戏前导出备份。':'战斗中离开会回到开战前，失守后该档空出。移动游戏或更换浏览器前可导出备份。'),foot:btn('importSlot',icon('scroll')+'导入备份')+btn('back','返回点将','amber')};
};
panelViews.record=p=>{
 const titles={best:'战绩',collection:'收集',history:'最近战局'};
 p.tab??='best';
 const allTime=Math.max(...camps4.map(k=>archive[k]));
 const kinds=[['招募武将',archive.met.filter(id=>U[id].camp!=='craft').length,32,'hero'],['机关研制',archive.up.filter(id=>U[id].camp==='craft').length,4,'hammer'],['武将觉醒',archive.up.filter(id=>U[id].camp!=='craft').length,32,'awakening'],['神器入库',archive.items.length,16,'chest'],['名将典故',archive.combos.length,links.length,'link'],['击退尸王',archive.boss.length,4,'skull']];
 let part='';
 if(p.tab==='best')part=`<div class="highScore">${icon('crown')}无尽最高纪录　<strong>${allTime}</strong> 波</div>
 <div class="records">${camps4.map(k=>`<div ${cStyle(k)}>${thumb(camps[k].leader)}<h3>${camps[k].full}</h3>
  <span class="${archive.honor.includes(k)?'good':''}">${archive.honor.includes(k)?'已守住虎牢关':'虎牢关未通关'}</span><b>无尽　${archive[k]} 波</b></div>`).join('')}</div>`;
 else if(p.tab==='collection')part=`<div class="collections">${kinds.map(([name,n,max,ico])=>`<div>${icon(ico)}<b>${name}</b><span>${n} / ${max}</span><div><i style="width:${n/max*100}%"></i></div></div>`).join('')}</div>`;
 else part=archive.runs.length?`<div class="recent">${archive.runs.map(r=>`<div>${thumb(camps[r.camp].leader)}${campText(r.camp)}<b>${modeText(r.mode)}</b><span>守住 ${r.cleared} 波</span><span>击杀 ${number(r.kills)}</span><span>${timeText(r.time)}</span>${tag(r.result==='win'?'大捷':r.result==='lose'?'失守':saveSlots.some(s=>s?.runId===r.id)?'进行中':'已离阵',r.result==='win'?'good':'')}</div>`).join('')}</div>`:`<div class="unclaimed">${icon('flag')}完成第一波后，战绩会显示在这里。</div>`;
 return {name:'征战簿',size:'medium',cash:false,content:buttons(titles,p.tab,'recordTab')+part+notes('只记录本机浏览器的战局。无尽纪录按开局阵营统计，以完整守住的波次为准。'),foot:btn('guide','群英图鉴')+btn('back','返回','amber')}
};
const manual={
 basics:[
 ['scroll','先招募，再迎战','初始拥有两张主将卡。先在招贤馆买下同名主将，再消耗 1 将魂觉醒。继续招募同阵营武将，可强化羁绊。'],
 ['wall','守住虎牢关','尸群会堆叠攀墙。尸堆过半或毒师靠近时开始积毒，毒满 100 扣除 15% 城防。城防耗尽即失守。'],
 ['sword','主动集火','守军自动攻击，每 5 击施放一次绝技，军师羁绊可缩短间隔。点敌人或上方集火按钮锁定，再点取消。'],
 ['fire','天火和修墙','天火焚灭杂兵，削去首领 28% 最大生命，清除 25 尸毒。冷却跨波保留。战斗中也能修复和加高城墙。']
 ],
 squad:[
 ['hero','招贤和升星','新将自动上阵，满员转入后备。同名卡叠加提升攻击，3 张升二星，9 张升三星。锁牌可跨波保留。'],
 ['formation','布阵换防','在布阵中依次点两个头像交换位置，首席伤害 +18%。第 3、6 波各可扩一席。后备最多 4 名，只有上阵成员参与战斗。'],
 ['link','多重羁绊','魏蜀吴群雄各有 2、4、6 人档，职业羁绊按 2、3 人激活。凑齐典故组合可获独特增益。同类取最高档。'],
 ['awakening','觉醒与精研','二星武将用 1 将魂觉醒，二星机关花 80 文精研。均提升 20% 伤害并强化技能。遣返武将可收回觉醒消耗的将魂。']
 ],
 growth:[
 ['soul','战策和将魂','每波守住后选一项战策，花 15 文可换一次。每逢偶数波和尸王波各得 1 将魂，两者可以叠加。'],
 ['chest','神器锻造','第 2、5、8、10 波以及此后每 5 波获得神器匣。每人一件，支持自由互换，契合效果 +25%。每升一阶增加初始效果的 35%。'],
 ['war','额外军令','备战可领一项军令，精英在开战 3.5 秒后出现，13 秒内击败可得额外奖励。超时则承受 15 点伤害。'],
 ['unlimited','无尽尸潮','可从点将台直接进入，或守住十波后继续。第二波起轮换异变。每守住 5 波得机枢图纸，可点城门改造。第 11 波起可练兵。久战超过 58 秒尸潮会狂暴。']
 ],
 keys:[
 ['flag','战场快捷键','空格迎战或暂停，F 施放天火，D 切换 1、2、3 倍速，M 开关声音。Esc 返回上一级。'],
 ['book','快速整备','R 打开招贤馆，B 布阵，E 神器，G 图鉴，H 手册。招募和结算时，可用数字 1 至 4 选择对应卡牌。'],
 ['record','自动保存','备战和结算自动存档，中途退出战斗会回到本波开战前。点将台有三个独立存档位，可导出备份并在其他浏览器导入。'],
 ['shield','暂停与显示','打开面板会暂停战斗。战斗中离开标签页也会暂停。暂停菜单中可启用简化特效，降低闪光和飘字密度。']
 ]
};
panelViews.help=p=>{
 p.tab??='basics';
 return {name:'守关手册',size:'medium manualPane',cash:false,content:buttons({basics:'新手入门',squad:'阵容养成',growth:'挑战奖励',keys:'操作存档'},p.tab,'helpTab')+
 `<div class="manual">${manual[p.tab].map(([ico,n,d])=>`<div>${icon(ico)}<div><h4>${n}</h4><p>${d}</p></div></div>`).join('')}</div>`,
 foot:btn('guide',icon('book')+'群英图鉴')+btn('bonds','所有羁绊')+btn('back','知道了','amber')}
};
panelViews.pause=()=>({
 name:'暂歇整军',size:'compactPanel',cash:false,content:`
 <div class="pauseLine">${campText(g.camp)} · ${g.drill?SiegeDrills.get(g.drill.id).name:modeText(g.mode)} · 第 ${g.wave} 波</div>
 ${g.drill?notes(drillGoals(SiegeDrills.get(g.drill.id))):''}
 <div class="pauseGrid">
 ${btn('speed','战斗速度　'+speed+'×')}${btn('sound',speaker(muted)+(muted?'声音已关':'声音已开'))}
 ${btn('lite',icon('fire')+(lite?'简化特效':'完整特效'))}${btn('help',icon('book')+'守关手册')}
 ${btn('report',icon('record')+'战报')}${btn('record',icon('crown')+'战绩')}
 </div>
 ${notes(g.drill?'单波试炼不占存档，离开后需重新挑战。':volatile?'浏览器存储不可用，关闭页面后进度会丢失。':g.phase==='battle'?'战斗中返回点将台，继续时将从本波开战前恢复。':'当前部署已自动保存在本机。')}`,
 foot:btn('home','返回点将')+btn('close','继续守关','red')
});
panelViews.confirm=p=>({name:p.title,size:'compactPanel',cash:false,content:`<div class="confirmCopy">${p.text}</div>`,
 foot:btn('back','取消')+btn(p.yes,p.label||'确定','red',p.val||'')+(p.empty>=0?btn('newSlot','另存新局 · 存档 '+(p.empty+1),'amber',p.empty):'')});
function ritual(id){
 clearTimeout(ritualTimer);
 const el=$('#ritual'),u=U[id];
 el.hidden=false;
 el.innerHTML=`<button data-do="skip" class="ceremony" ${cStyle(u.camp)}><span class="ascHalo"></span>
   <span class="ascPortrait">${pic(id)}</span><span class="ascBanner">${u.name} · ${chooseAsset(id)}</span>
   <strong>${u.asc}</strong><span class="ascCaption">${u.extra}</span><small>点击继续</small></button>`;
 el.firstElementChild.focus({preventScroll:true});
 ritualTimer=setTimeout(closeRitual,lite?1300:2750)
}
function closeRitual(){
 clearTimeout(ritualTimer);$('#ritual').hidden=true;$('#ritual').innerHTML='';
 if(current())dialog.focus({preventScroll:true})
}


/* 尸王试炼单独记星，沿用正式模式的整备面板。 */
const drillGoals=d=>d.goals.map(x=>x[0]).join(' · ');
const drillStars=n=>`<span class="trialStars" aria-label="${n} 星">${icon('star').repeat(n)}${Array.from({length:3-n},()=>'<i class="ico ico-star void"></i>').join('')}</span>`;
const bossStamps={};
function drillStamp(d){
 if(!bossStamps[d.id]){
   const c=document.createElement('canvas');c.width=228;c.height=174;
   Sprites.draw(c.getContext('2d'),d.boss,115,163,142,.46,.25,1);
   bossStamps[d.id]=c.toDataURL();
 }
 return `<img class="bossStamp" src="${bossStamps[d.id]}" alt="">`
}
panelViews.drills=p=>{
 const all=SiegeDrills.cases,s=SiegeDrills.get(p.id)||all[0];
 const count=all.reduce((n,d)=>n+(drillBook[d.id]?.stars||0),0);
 const cards=all.map((d,i)=>{
  const boss=SiegeGame.bosses[i],best=drillBook[d.id],pick=d.id===s.id;
  return `<button class="drillCard ${pick?'active':''}" data-do="drillTab" data-val="${d.id}" aria-pressed="${pick}" style="--shade:${boss.tone}">
   <span class="dNumber">第 ${d.wave} 波</span>${drillStars(best?.stars||0)}
   <span class="dSky">${drillStamp(d)}</span>
   <b>${campText(d.camp)} · ${d.name}</b>
   <span class="dEnemy">${boss.name}${best?' · '+best.seconds.toFixed(1)+' 秒':''}</span>
   </button>`
 }).join('');
 const best=drillBook[s.id],troop=s.team.map(([id])=>thumb(id)).join('');
 return {name:'尸王试炼',size:'wide drillPane',cash:false,
  content:`<div class="drillTitle">${icon('star')} <b>${count} / 12</b><span>任选单波挑战，守住得一星。试炼不占存档。</span></div>
   <div class="drillDeck">${cards}</div>
   <div class="drillGuide"><div class="drillRoster">${troop}<i></i><span class="drillPurse">${coins(s.gold)}${coins(s.souls,'soul')}</span></div>
    <p>${s.tip}</p>
    <div class="drillFeats">${s.goals.map(([goal])=>`<span>${icon('star')}${goal}</span>`).join('')}</div>
   </div>`,
  foot:btn('back','返回点将')+btn('drillStart',icon('sword')+(best?'再战':'挑战')+s.name,'red',s.id)}
};
panelViews.drillEnd=()=>{
 const d=SiegeDrills.get(g.drill.id),score=SiegeDrills.results(g),best=drillBook[d.id];
 const title=score.passed?'试炼告捷':'城关失守';
 const report=score.goals.map(([name,met])=>`<div class="drillGoal ${met?'met':''}">${icon('star')}${name}<b>${met?'已达成':'未达成'}</b></div>`).join('');
 return {name:d.name+' · '+title,size:'medium drillVerdict',cash:false,
  content:`<div class="drillTotal">${drillStars(score.stars)}<strong>${score.seconds.toFixed(1)} 秒</strong>${g.drill.improved?tag('个人新纪录','gold'):best?tag('最佳 '+best.stars+' 星 · '+best.seconds.toFixed(1)+' 秒','good'):''}</div>
  <div class="drillStats"><span>城防 ${g.hp} / ${g.maxHp}</span><span>尸毒 ${Math.ceil(g.toxin)}%</span><span>天火 ${g.drill.casts} 次</span><span>修墙 ${g.drill.repairs} 次</span></div>
  <div class="drillGoals">${report}</div>${notes(score.stars===3?'三星达成。成绩先比星数，星数相同则用时更短者优先。':d.tip)}`,
  foot:btn('home','返回点将')+btn('report','战报')+btn('drills','选关','amber',d.id)+btn('drillStart','再战一次','red',d.id)}
};

/* 页面事件和渲染时钟 */
const update=(changes,reset=true)=>{
 Object.assign(current(),changes);
 if(reset)current().scroll=0;
 renderPanel(!reset)
};
const succeed=(result,message='',sound='',cfg={})=>{
 if(result!==true){if(result)toast(result);return false}
 if(message)toast(message);
 if(sound)play(sound);
 handleEvents();save();refresh();
 if(current()&&!cfg.noPanel)renderPanel(true);
 return true
};
function hire(id,index){
 const seen=g.find(id),oldRank={...g.ranks};
 const result=index===undefined?g.direct(id):g.buy(index);
 if(result!==true)return toast(result);
 const plus=g.activeBonds.filter(b=>b.rank>oldRank[b.key]).map(t=>t.name);
 const t=g.find(id);
 const msg=plus.length?'激活 '+plus.join(' · '):U[id].name+(seen?'　'+starsLabel(t):' 已招募');
 succeed(true,msg,'coin')
}
function startBattle(){
 if(!canInput()||g.phase!=='ready')return;
 $('#toast').style.opacity=0;save();g.start();play('slash');handleEvents();refresh();prevFrame=0;
 const waveName=g.drill?'试炼':g.endless?'无尽':'虎牢关';
 notice(`${waveName} · 第 ${g.wave} 波${g.trial?'　'+trials[g.trial].name+'军令':''}`,1150/speed**.35)
}
function pickReward(result,message){
 if(result!==true){toast(result);return}
 stack=[];setOverlay();handleEvents();save();
 if(g.phase==='ready'){Stage.clear();Stage.render(g,0,visualClock)}
 refresh();settle();play('coin');
 if(message)toast(message,1400);
}
function beginNew(){
 if(checkpoint)return show('confirm',{title:'重新出征',text:`存档 ${activeSlot+1} 正在守卫<b>${camps[checkpoint.camp].full} · ${modeText(checkpoint.mode)} 第 ${checkpoint.wave} 波</b>。<br>覆盖后无法继续这场战局，征战簿仍会保留。`,yes:'embark',label:'覆盖本档',empty:saveSlots.findIndex(s=>!s)});
 enterGame()
}
function focusAt(id){
 if(g.phase!=='battle')return;
 g.focus(id);
 const e=g.enemies.find(t=>t.id===g.focusId);
 if(!e)toast('已取消集火',650);
 else if(!e.elite)toast('集火 · '+{zombie:'尸兵',witch:'毒师',armor:'重甲尸兵',runner:'疫犬'}[e.type],700);
 hud()
}
// 单档备份只搬运局内进度。保留本机音量、其他进度和征战簿。
const backupFile=$('#backupFile');
function exportSlot(i){
 const s=saveSlots[i];
 if(!home||!s)return;
 const file=new Blob([JSON.stringify({game:'shichao.qunying',format:1,slot:s})],{type:'application/json'});
 const a=document.createElement('a'),url=URL.createObjectURL(file);
 a.href=url;
 a.download=`群英守关-存档${i+1}-${camps[s.camp].full}-${modeText(s.mode)}第${s.wave}波.json`;
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000)
}
backupFile.addEventListener('change',async()=>{
 const file=backupFile.files?.[0],origin=current();
 backupFile.value='';
 if(!file||!home||origin?.key!=='saves')return;
 try{
   if(!file.size||file.size>65536)throw Error();
   const raw=JSON.parse(await file.text());
   if(raw?.game!=='shichao.qunying'||raw.format!==1)throw Error();
   const incoming=SiegeGame.loadSlot(raw.slot).snapshot();
   if(home&&origin===current()){$('#toast').style.opacity=0;show('saves',{incoming})}
 }catch{
   if(origin===current())toast('无法读取备份，请选择本版游戏导出的 JSON 文件',2800)
 }
});
function putSlot(index,confirmed=false){
 const currentPanel=current(),s=currentPanel?.incoming,existing=saveSlots[index];
 if(!home||!s||!slotKeys[index]||!Number.isInteger(index))return;
 if(existing&&!confirmed){
   show('confirm',{title:'覆盖存档 '+(index+1),incoming:s,yes:'replaceSlot',val:String(index),label:'确认覆盖',
    text:`<b>${camps[s.camp].full} · ${modeText(s.mode)} 第 ${s.wave} 波</b><br>将替换${camps[existing.camp].full} · ${modeText(existing.mode)} 第 ${existing.wave} 波的进度。<br>覆盖后无法撤销，其他存档不受影响。`});
   return
 }
 // 若导入同局的另一份副本，为分支单独建立战绩。
 if(saveSlots.some((v,i)=>i!==index&&v?.runId===s.runId))s.runId=Date.now().toString(36)+'-'+index+'-'+s.seed.toString(36);
 saveSlots[index]=s;
 chooseSlot(index);store(slotKeys[index],s);
 stack=[];homeView();show('saves');
 toast('已导入存档 '+(index+1)+(volatile?' · 仅本次打开有效':''),2200)
}
const actions={
 exportSlot:i=>exportSlot(+i),
 importSlot:()=>backupFile.click(),
 putSlot:i=>putSlot(+i),
 replaceSlot:i=>putSlot(+i,true),
 mode:v=>{pickMode=v;prefs();homeView()},
 camp:v=>{pickCamp=v;prefs();homeView()},
 drills:id=>{
  if(!home)returnHome();
  revisit('drills',{id:id||pickCamp})
 },
 drillTab:id=>update({id},false),
 drillStart:id=>enterGame(null,id),
 saves:()=>show('saves'),
 slotLoad:i=>{chooseSlot(+i);if(checkpoint)enterGame(checkpoint);else{closePanels();homeView();toast('已选存档 '+(+i+1)+' · 请点将出征')}},
 newSlot:i=>{if(saveSlots[+i])return toast('存档位已使用');chooseSlot(+i);enterGame()},
 new:beginNew,embark:()=>enterGame(),resume:()=>enterGame(checkpoint),home:returnHome,
 retry:()=>{pickCamp=g.camp;pickMode=g.mode;enterGame()},
 start:startBattle,
 speed:()=>{speed=speed%3+1;prefs();txt('#rate',speed+'×');if(current())renderPanel(true)},
 sound:()=>{muted=!muted;bootSound();prefs();audioState();if(current())renderPanel(true)},
 lite:()=>{lite=!lite;Stage.lite=lite;game.classList.toggle('lite',lite);prefs();renderPanel(true)},
 mark:()=>{if(g.elite)focusAt(g.elite.id)},
 engines:()=>revisit('engines'),
 engineer:key=>succeed(g.engineer(key),engines[key].name+' · '+g.devices[key]+' 阶','zap'),
 resetEngines:()=>show('confirm',{title:'重置机枢',text:'花费 35 文，卸下城门机关，返还已用的全部图纸。',label:'重置',yes:'refit'}),
 refit:()=>{const result=g.refit();if(result===true)stack.pop();succeed(result,'图纸已返还','coin')},
 help:()=>revisit('help'),helpTab:tab=>update({tab}),
 record:()=>revisit('record'),recordTab:tab=>update({tab}),
 report:()=>revisit('report'),reportTab:scope=>update({scope}),
 pause:()=>{if(modeReady())show('pause')},
 close:closePanels,back,skip:closeRitual,
 wall:()=>succeed(g.wall(),'城墙增高 · 城防 +20','coin'),
 repair:()=>succeed(g.repair(),'修复城防，清除尸毒','coin'),
 cast:()=>{const r=g.cast();if(r!==true)toast(r);else{handleEvents();hud();notice('天火燎原',950)}},
 shop:()=>revisit('shop'),
 buy:v=>{const i=Number(v);if(g.offers[i])hire(g.offers[i],i)},
 direct:id=>hire(id),
 lock:v=>{const i=Number(v);succeed(g.lock(i),g.locks[i]?'已锁定 · 换波保留':'已解锁')},
 roll:v=>succeed(g.roll(v),'','bolt'),
 plans:()=>revisit('plans'),planTab:camp=>update({camp}),
 follow:key=>{
   const scheme=schemes.find(s=>s.id===key),next=g.scheme===key?'':key;
   succeed(g.track(next),next?'追踪中 · '+scheme.name:'已取消追踪','coin')
 },
 guide:()=>revisit('guide'),
 guideTab:camp=>update({camp}),
 member:id=>revisit('member',{id}),
 unit:id=>revisit('unit',{id}),
 formation:id=>revisit('formation',id?{id}:{}),
 swap:id=>{
   const p=current(),from=p.id;
   if(!from||from===id)return update({id:from?'':id},false);
   p.id='';succeed(g.switchUnit(from,id),'已交换位置','coin')
 },
 emptyPlace:zone=>{
   const p=current(),id=p.id;
   if(!id){if(zone==='team')return revisit('shop');return toast('请先选择一名在阵守军')}
   if(g.deployed(id)===(zone==='team'))return toast('请选择另一排的空位');
   p.id='';succeed(g.switchUnit(id),'换防完成','coin')
 },
 move:id=>{const on=g.deployed(id);succeed(g.switchUnit(id),U[id].name+(on?' 转入后备':' 已上阵'),'coin')},
 promote:id=>succeed(g.promote(id),U[id].name+' 出任主将','coin'),
 askSell:id=>{
   const t=g.find(id);
   if(g.deployed(id)&&g.team.length===1)return toast('需保留至少一名在阵守军');
   show('confirm',{title:'遣返守军',text:`遣返 <b>${U[id].name} · ${t.count} 张</b>，收回 ${coins(g.refund(id))}${t.awake&&U[id].role!=='gear'?coins(1,'soul'):''}。<br>${t.gear?relics[t.gear].name+' 将回到神器库。':''}再次招募从一星开始。`,yes:'sell',val:id,label:'确认遣返'})
 },
 sell:id=>{
   const r=g.sell(id);if(r!==true)return toast(r);
   stack=stack.filter(p=>!['unit','confirm','member'].includes(p.key));
   if(!current())stack=[{key:'formation'}];
   succeed(r,U[id].name+' 已遣返','coin')
 },
 expand:()=>succeed(g.expand(),'扩军至 '+g.capacity+' 席','coin'),
 train:()=>succeed(g.train(),'全军伤害 +6% · 城防 +8','coin'),
 awakening:()=>revisit('awakening'),
 chooseAwake:id=>update({id},false),
 ascend:id=>{
   if(succeed(g.awaken(id)))ritual(id)
 },
 vault:id=>revisit('vault',id?{id,item:''}:{}),
 selectItem:item=>update({item},false),
 wearer:id=>update({id},false),
 equip:id=>{
    const p=current(),key=p.item,other=g.find(id).gear,holder=g.holder(key);
    const text=other&&other!==key?holder?'已互换两件神器':relics[other].name+' 已回库':relics[key].name+' 已装备';
    succeed(g.equip(key,id),text,'coin')
 },
 unequip:key=>{current().id='';succeed(g.unequip(key),relics[key].name+' 已回库','coin')},
 forge:key=>succeed(g.forge(key),relics[key].name+' · '+g.inventory[key]+' 阶','coin'),
 bonds:()=>revisit('bonds'),
 bondKind:kind=>update({kind,id:''}),
 bondSelect:id=>update({id},false),
 seeBond:id=>revisit('bonds',{kind:'link',id,scroll:0}),
 orders:()=>revisit('orders'),
 command:key=>{
  if(g.trial===key)key='';
  succeed(g.command(key),key?'已领'+trials[key].name+'军令':'已撤销军令','coin')
 },
 loot:k=>pickReward(g.pickRelic(k),relics[k].name+' 已收入神器库'),
 tactic:i=>{const name=tacticsById[g.choices[+i]]?.name;pickReward(g.pick(+i),'获得战策 · '+name)},
 reroll:()=>succeed(g.rerollTactics(),'已更换战策','bolt'),
 continue:()=>pickReward(g.continueEndless(),'无尽尸潮已开启')
};
let tipAnchor=null,tipTimer=0;
function hideTip(){clearTimeout(tipTimer);tipAnchor=null;$('#tip').style.opacity=0}
function doAction(a,v=''){
 if(!actions[a])return;
 if(!$('#ritual').hidden&&a!=='skip')return;
 hideTip();
 if(a!=='sound')bootSound();
 if(!['cast','buy','direct','start','ascend','forge','wall','repair','loot','tactic'].includes(a))play('click');
 actions[a](v)
}
function point(e){
 const r=$('#field').getBoundingClientRect();
 return {x:(e.clientX-r.left)*1440/r.width,y:(e.clientY-r.top)*600/r.height}
}
function hitTest(e){
 const {x,y}=point(e);
 if(x<=450){
   const t=g.team.map(h=>({id:h.id,...Stage.heroPos(g,h.id)})).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
   if(t&&Math.abs(t.x-x)<43&&y>t.y-87&&y<t.y+8)return {unit:t.id}
 }
 if(g.phase==='battle'){
   let found,d=1.24;
   for(const enemy of g.enemies){
     const delta=Math.hypot(x-Stage.projectX(enemy.x),y-enemy.y+enemy.size*.55)/(enemy.size*.5+9);
     if(delta<d){found=enemy;d=delta}
   }
   if(found)return {target:found.id}
 }
 return null
}
game.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');
 if(b){doAction(b.dataset.do,b.dataset.val||'');return}
 if(e.target===overlay){if(!locked()||stack.length>1)back();return}
 if(!canInput()||!vista.contains(e.target))return;
 const obj=hitTest(e);
 if(obj?.unit)doAction('unit',obj.unit);
 else if(obj?.target)focusAt(obj.target)
});
game.addEventListener('pointermove',e=>{
 if(mobile||e.pointerType==='touch')return;
 const a=e.target.closest('[data-tip]');
 const battlefield=!a&&canInput()&&vista.contains(e.target)&&!e.target.closest('button');
 vista.style.cursor=battlefield&&hitTest(e)?'pointer':'';
 if(!a||!a.dataset.tip||!$('#ritual').hidden){if(tipAnchor)hideTip();return}
 const tip=$('#tip');
 if(a!==tipAnchor){
   hideTip();tipAnchor=a;tip.innerHTML=a.dataset.tip;
   tipTimer=setTimeout(()=>{if(tipAnchor===a)tip.style.opacity=1},430)
 }
 const r=game.getBoundingClientRect(),x=(e.clientX-r.left)/scale,y=(e.clientY-r.top)/sy;
 tip.style.left=Math.max(8,Math.min(x+19,1430-tip.offsetWidth))+'px';
 tip.style.top=(y+tip.offsetHeight+36<810?y+26:Math.max(5,y-tip.offsetHeight-18))+'px'
});
game.addEventListener('pointerleave',hideTip);
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 const k=e.key.toLowerCase(),p=current();
 if(k==='tab'&&p){
  const options=$$('#dialog button').filter(btn=>btn.offsetWidth&&!btn.disabled);
  if(options.length){
   const i=options.indexOf(document.activeElement),n=options.length;
   options[e.shiftKey?(i<=0?n-1:i-1):(i+1)%n].focus();
   e.preventDefault()
  }
  return
 }
 if(!$('#ritual').hidden){if(['escape',' ','enter'].includes(k)){e.preventDefault();closeRitual()}return}
 if(k==='enter'&&document.activeElement?.matches('button'))return;
 const use=(a,v='')=>{e.preventDefault();doAction(a,v)};
 if(k==='m')return use('sound');
 if(k==='escape'){if(p)use('back');else if(!home)use('pause');return}
 if(p){
  if(k===' '&&p.key==='pause')return use('close');
  if(/^[1-4]$/.test(k)){
   const i=Number(k)-1;
   if(p.key==='shop'&&g.offers[i])return use('buy',String(i));
   if(p.key==='reward'&&g.waiting?.[i])return use('loot',g.waiting[i]);
   if(p.key==='reward'&&!g.waiting&&g.choices[i])return use('tactic',String(i));
  }
  if(k===' ')e.preventDefault();
  return
 }
 if(k==='h')return use('help');if(k==='g')return use('guide');
 if(home){
  if(k==='enter')use('new');
  else if(k==='arrowleft'||k==='arrowright')use('camp',camps4[(camps4.indexOf(pickCamp)+(k==='arrowright'?1:3))%4]);
  return
 }
 const short={r:'shop',f:'cast',d:'speed',b:'formation',e:'vault',' ':g.phase==='ready'?'start':'pause'};
 if(short[k])use(short[k])
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&canInput()&&g.phase==='battle')show('pause');
 prevFrame=0;audioState()
});
addEventListener('pagehide',()=>{if(hot())save()});
function frame(t){
 const dt=prevFrame?Math.min(.12,(t-prevFrame)/1000):0;
 prevFrame=t;drawFrames++;
 if(!home&&!document.hidden&&!stack.length&&$('#ritual').hidden){
   visualClock+=dt;
   let delta=dt;
   if(g.phase==='battle'){
     elapsed+=dt*speed;delta=0;
     while(elapsed>=1/30&&g.phase==='battle'){
      g.tick(1/30);elapsed-=1/30;delta+=1/30
     }
     handleEvents();
     if(g.phase!=='battle'){
       elapsed=0;$('#notice').style.opacity=0;$('#toast').style.opacity=0;
       save();refresh();settle();play(g.phase==='lose'?'boom':'coin')
     }else if(drawFrames%3===0)hud()
   }
   if(g.phase!=='ready'||drawFrames%2===0)Stage.render(g,g.phase==='ready'?delta*2:delta,visualClock)
 }
 requestAnimationFrame(frame)
}
function init(){
 $('#sparks').innerHTML=Array.from({length:70},(_,i)=>`<i style="left:${i*37%100}%;animation-delay:-${(i*14.773)%17}s;animation-duration:${8+i%13}s"></i>`).join('');
 resize();addEventListener('resize',resize);
 window.visualViewport?.addEventListener('resize',resize);
 addEventListener('pageshow',()=>{resize();prevFrame=0});
 if('ResizeObserver' in window)new ResizeObserver(resize).observe($('#safe'));
 addEventListener('orientationchange',()=>setTimeout(resize,260));
 homeView();game.classList.toggle('lite',lite);
 requestAnimationFrame(frame)
}
init();

})();
window.launchReady();
