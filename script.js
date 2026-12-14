'use strict';
const R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,P=a=>a[R(0,a.length-1)],C=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const RANKS=['Начальный','Средний','Продвинутый','Святой','Королевский','Императорский','Божественный'],TH=[0,40,120,300,650,1100,1800];
const rank=x=>{let i=0;while(i<6&&x>=TH[i+1])i++;return i};
const REG=[
{n:'Королевство Асура',k:'Центральный континент',r:['человек','человек','человек','эльф','дварф']},
{n:'Священная страна Милис',k:'Континент Милис',r:['человек','человек','эльф','зверолюд']},
{n:'Северные земли',k:'Центральный континент',r:['человек','человек','дварф']},
{n:'Великий лес',k:'Континент Милис',r:['эльф','эльф','человек']},
{n:'Бегаритто',k:'Континент Бегаритто',r:['зверолюд','зверолюд','человек']},
{n:'Демонический континент',k:'Демонический континент',r:['демон','демон','зверолюд','человек']},
{n:'Королевство Короля-Дракона',k:'Центральный континент',r:['дварф','дварф','человек']},
{n:'Королевство Раноа',k:'Центральный континент',r:['человек','человек','эльф','дварф','зверолюд']}];
const NM={'человек':['Ларс','Грей','Мира','Тея','Оливер','Нора','Дирк','Лиана'],'эльф':['Лаэль','Эйра','Сильвиэн','Тариэль'],'дварф':['Горин','Бранна','Тордак','Хельга'],'зверолюд':['Руфус','Миа','Кай','Нэла'],'демон':['Зарк','Вилла','Дракс','Ниса']};
let USED={};
const RES=['Рудеус','Рокси','Эрис','Сильфи','Сильфиетта','Зенит','Пол','Гислена','Орстед','Руйджерд','Элинализ','Норн','Айша','Лилия','Ариэль','Кришна'];
const NMG={'человек':{
'М':['Алан','Бернард','Гаррет','Дарен','Эдвин','Фредрик','Гордон','Хьюго','Исаак','Йорк','Кайл','Леон','Мартин','Николас','Освальд','Пьер','Рэнд','Седрик','Тобиас','Уолтер','Виктор','Уильям','Ксандр','Юлиан','Захар','Артур','Брэн','Кларк','Дейл','Эрик','Фабиан','Гидеон','Генрих','Ингвар','Джаспер','Кевин','Лукас','Матиас','Натан','Оливер','Патрик','Родрик','Стефан','Тристан','Ульрик','Вальтер','Ларс','Грей','Дирк','Мортон','Рихард','Ансельм'],
'Ж':['Аделина','Беатрис','Каролина','Дейзи','Элоиза','Фиона','Грета','Хелена','Ирма','Джулия','Кира','Лидия','Мирабель','Нора','Офелия','Присцилла','Рената','Сабина','Тереза','Уна','Вероника','Хильда','Эмма','Ясмина','Зоя','Алиса','Бриджит','Селеста','Диана','Агата','Матильда','Розалинда','Тея','Эльза','Юна','Клара','Лея','Мария','Оливия','Мира','Лиана','Эвелина','Камилла','Вивиан','Росана','Милена','Жанна','Берта','Инга','Эстер']},
'эльф':{'М':['Лаэль','Тариэль','Эльдрин','Фаэлен','Ильмар','Аэрон','Сильвен','Эларий','Талион','Иллиан','Корвен','Нэйрин','Эленар','Вэйлин','Ориэн','Галадрис','Миртал','Эйдан'],
'Ж':['Эйра','Сильвиэн','Лиандра','Аэлла','Мирэль','Нимуэ','Фаэлла','Иллирия','Тэмира','Алиэль','Ниэнна','Лотэль','Эвриэль','Сэлена','Лирель','Эльнара','Файрин','Каэль']},
'дварф':{'М':['Горин','Тордак','Брандур','Дургар','Кразн','Моргрим','Балдрик','Торвальд','Харгрим','Нолгир','Рургар','Дэйн','Гимур','Борин','Траин','Орин'],
'Ж':['Бранна','Хельга','Гильда','Торди','Магда','Свэнна','Ингрид','Дагни','Фрида','Брунгильда','Ульва','Гундра','Хильдур','Торна','Бьёрна','Вельда']},
'зверолюд':{'М':['Руфус','Кай','Бору','Тико','Рэйн','Накс','Варгус','Зейн','Хаку','Бэрк','Ракан','Фэнг','Ташо','Горо'],
'Ж':['Миа','Нэла','Шара','Тика','Рика','Лэна','Кия','Мэйя','Ниа','Джина','Сэви','Зара','Лиру','Кэти']},
'демон':{'М':['Зарк','Дракс','Кербер','Мордан','Азур','Вальтар','Гроз','Нергал','Дорзан','Кразор','Малдус','Тирас','Векс','Дамиан'],
'Ж':['Вилла','Ниса','Морвена','Азира','Зелла','Лилит','Керина','Дзара','Мэйра','Нерисса','Сайра','Велиса','Мораг','Кирра']}};
const NMALL=g=>Object.values(NMG).flatMap(x=>x[g]);
const SY={'человек':[['Ал','Бер','Ген','Дар','Ил','Кор','Лен','Мар','Ней','Ол','Рик','Тал','Вил','Эд','Хор','Сев'],['ан','ед','ик','ор','ис','ен','ард','ий','ек','ольд'],['ина','ия','ена','ка','елла','ора','ана','исса','ея','ета']],
'эльф':[['Эл','Ли','Сель','Тэ','Ар','Фи','Ми','Ла','Ил','Эв'],['ион','ас','вен','нор','ар','эль','ир'],['ния','ра','ора','ена','ия','лла','ис']],
'дварф':[['Гор','Тор','Бран','Дур','Хел','Кра','Мор','Бал'],['дак','ин','гар','ум','ди','гор','рик'],['на','хильда','ра','ла','вина','ди']],
'зверолюд':[['Ру','Кай','Мэ','На','Ти','Бу','Ла','Ри','Ха'],['фус','ко','мо','ру','кс','рэн'],['я','ра','ни','ша','мия','лла']],
'демон':[['Зар','Вил','Драк','Ни','Кер','Мор','Аз','Нер'],['к','гон','зар','дон','гал','зур'],['ла','са','ра','ния','сса','ла']]};
const SU={'человек':['Грейрат','Нортон','Вайс','Хальд','Эрверн','Лайт','Бореас','Ландер','Бельмонт','Харт'],'эльф':['Лесной Ветер','Сильвер','Эльвендор'],'дварф':['Каменный Молот','Железнобород','Горнов'],'зверолюд':['Быстроног','Ночной Коготь','Серый Хвост'],'демон':['Мигурд','Черногор','Тёмный Клык']};
const SS=[['Сто','Ар','Ва','Кор','Дей','Мэй','Бро','Лин','Гран'],['нфорд','ртон','льц','ндер','рвин','сен','мор','вуд','бек']];
const genFirst=(r,g)=>{g=g||P(['М','Ж']);const o=g=='М'?'Ж':'М';let n,i=0;do{n=Math.random()<.55?P(NMG[r][g]):P(SY[r][0])+P(SY[r][g=='М'?1:2])}while(NMALL(o).includes(n)&&!NMALL(g).includes(n)&&++i<20);return n};
function newSur(r){let s,i=0;do{s=Math.random()<.45?P(SU[r]):P(SS[0])+P(SS[1]);i++}while(USED['s:'+s]&&i<30);USED['s:'+s]=1;return s}
function npcFirst(r,sn,g){let n,i=0;do{n=genFirst(r,g)}while((USED[n+' '+sn]||RES.includes(n))&&++i<40);USED[n+' '+sn]=1;return n}
const JOBS=['фермер','кузнец','торговец','охотник','писарь','плотник','повар','наёмник','портной'];
const fn=p=>p.name+(p.sn?' '+p.sn:'');
const PD={'смелый':'сильнее в бою, но чаще рискует','трусливый':'слабее в бою, зато легче сбежать','любознательный':'учится быстрее, но чаще попадает в опасность','ленивый':'быстрее устаёт, зато лучше отдыхает','трудолюбивый':'больше доходов, меньше отдыха','общительный':'легче заводит друзей, хуже переносит одиночество','замкнутый':'лучше учится, реже заводит знакомства','хитрый':'выгоднее торговля, но слава хуже','жадный':'больше дохода, но падает репутация','щедрый':'растёт репутация, но уходят деньги','осторожный':'меньше рисков, но медленнее прогресс','импульсивный':'быстрее прогресс, но выше риск'};
const PERS=Object.keys(PD),OPP=[['смелый','трусливый'],['ленивый','трудолюбивый'],['общительный','замкнутый'],['жадный','щедрый'],['осторожный','импульсивный']];
const has=(c,t)=>(c.pers||[]).includes(t);
const randPers=()=>{let r=[],i=0;while(r.length<3&&i++<30){const p=P(PERS);if(!r.includes(p)&&!OPP.some(([a,b])=>(p==a&&r.includes(b))||(p==b&&r.includes(a))))r.push(p)}return r.slice(0,2+R(0,1))};
const HAIR=['чёрные','каштановые','русые','светлые','рыжие','зелёные','голубые','красные'],EYES=['карие','голубые','зелёные','серые','золотистые','красные'];
const RB={'эльф':{magic:1.15},'дварф':{craft:1.25,trade:1.1},'зверолюд':{sg:1.1,sw:1.1,sn:1.1,med:1.05},'демон':{magic:1.1}};
const traitM=(c,k)=>{let m=(RB[c.race]||{})[k]||1;if(has(c,'любознательный'))m*=1.15;if(has(c,'импульсивный'))m*=1.08;if(has(c,'осторожный'))m*=.92;if(has(c,'замкнутый')&&k!='trade')m*=1.08;return m};
const maxMana=c=>Math.round((20+c.sk.magic*.6+c.st.int*2)*(c.traits.includes('большой запас маны')?1.3:1)*(c.race=='эльф'?1.1:c.race=='демон'?1.2:1));
const SOCB=c=>{const m={'маги':['magic',10],'воины':['sg',10],'ремесленники':['craft',8],'торговцы':['trade',8],'приключенцы':['sw',8],'дворяне':['lit',8],'влиятельные':['lit',6]}[c.social];if(m)c.sk[m[0]]+=m[1]};
function mkNPC(r,o={}){const g=o.g||P(['М','Ж']),sn=o.sn||newSur(r);let n,i=0;do{n=genFirst(r,g)}while((USED[n+' '+sn]||RES.includes(n))&&++i<40);USED[n+' '+sn]=1;
 return{name:n,sn,g,face:randFace(r,g),race:r,birth:(o.year||G.year)-(o.age!=null?o.age:R(8,40)),pers:randPers(),job:P(JOBS),lvl:o.lvl||1,cash:R(20,150),rel:o.rel||'знакомый'}}
function migrate(){USED=G.used=G.used||{};const c=G.c;G.griefQ=G.griefQ||[];G.talkQ=G.talkQ||[];c.sibs=c.sibs||[];c.par=c.par||[];c.friends=c.friends||[];c.props=c.props||[];G.bornEd=G.bornEd||null;c.rom=c.rom||[];c.raceLabel=c.raceLabel||c.race;const fixK=k=>{if(!k.raceLabel)k.raceLabel=k.race;if(k.alive===undefined)k.alive=true;k.kids=k.kids||[];k.kids.forEach(fixK)};c.kids.forEach(fixK);const walkK=(p,d)=>{if(!p||d>4)return;(p.kids||[]).forEach(k=>walkK(k,d+1));p.kids=p.kids||[]};[...c.kids].forEach(k=>walkK(k,0));c.eq=c.eq||{head:null,body:null,hands:null,legs:null,acc:null,weapon:null};c.items=c.items||[];if(c.acc2===undefined)c.acc2=null;eqSync(c);G.y0=G.y0||G.year;G.flags=G.flags||{log:[],sup:0,sup2:0};G.flags.log=G.flags.log||[];G.flags.sup=G.flags.sup||0;G.flags.sup2=G.flags.sup2||0;G.sdone=G.sdone||{};G.world.state=G.world.state||{};G.world.owner=G.world.owner||{};G.known=G.known||{};renameRegions();ensurePar();if(!Object.keys(G.known).length)seeRegion(G.c.reg);c.bank=c.bank||0;c.props=c.props||[];c.jxs=c.jxs||{};c.debt=c.debt||0;c.quals=c.quals||[];c.ed=c.ed||{at:null,yr:0,g:0,fails:0,arr:0,low:0,sch:0,hist:[]};if(c.gl===undefined)c.gl=null;for(const k in SK)if(c.sk[k]==null)c.sk[k]=0;c.kids.forEach(k=>{k.quals=k.quals||[];if(k.iq==null)k.iq=R(35,80)});G.ledger=G.ledger||[];G.world.price=G.world.price||{};if(!G.ledger.length)G.ledger.push({y:G.year,w:'Баланс при обновлении игры',a:c.money,b:c.money});[...c.friends,...(c.spouse?[c.spouse]:[])].forEach(p=>{if(p.cash==null)p.cash=R(20,150)});c.pers=c.pers||[P(PERS)];c.sn=c.sn||G.fam.name.replace('Дом ','');c.look=c.look||{hair:P(HAIR),eyes:P(EYES)};USED['s:'+c.sn]=1;fixNames();ensureFaces();
 [...c.kids,...(c.sibs||[])].forEach(p=>{p.sn=p.sn||c.sn;p.pers=p.pers||[P(PERS)];p.look=p.look||c.look;USED[fn(p)]=1});
 [...c.friends,...(c.spouse?[c.spouse]:[])].forEach(p=>{p.sn=p.sn||newSur(c.race);p.pers=p.pers||[P(PERS)];p.job=p.job||P(JOBS);p.race=p.race||c.race;p.lvl=p.lvl||1;USED[fn(p)]=1})}
function talk(w,i){const c=G.c,p=w=='f'?c.friends[i]:w=='s'?c.spouse:c.kids[i];if(p.talked==G.year)return alert('В этом году вы уже общались');p.talked=G.year;p.lvl=(p.lvl||1)+1;story+='\n💬 Ты поговорил с '+fn(p)+'. Отношения крепнут.';draw()}
const tb=i=>'<button class="'+(i==tab?'on':'')+'" onclick="tab='+i+';draw()">'+TABS[i]+'</button>';
const COIN=[['З','золотая',1000],['С','серебряная',100],['БМ','большая медная',10],['М','медная',1]];
const cop=m=>Math.max(0,Math.round(m*100));
function coins(m){let t=cop(m);return COIN.map(([s,n,v])=>{const k=Math.floor(t/v);t-=k*v;return{s,n,v,k}})}
const fmt=m=>coins(m).filter(x=>x.k).map(x=>x.k+x.s).join(' ')||'0М';
const short=m=>m>=10?Math.round(m)+'С':fmt(m);
const TIERS=['Нищета','Бедность','Скромный достаток','Средний достаток','Обеспеченность','Богатство','Дворянское богатство'],TH2=[30,150,500,1500,4000,12000];
const RPI=[1.15,1.1,.9,1,.95,.85,.9,1.05];
const PT={house:{n:'Дом',v:600,d:'не платишь за жильё'},land:{n:'Участок земли',v:400,d:'доход около 7% в год'},shop:{n:'Лавка',v:800,rq:{trade:20},d:'доход от торговли, можно нанимать'},work:{n:'Мастерская',v:500,rq:{craft:20},d:'доход от ремесла, можно нанимать'}};
const wlt=x=>['беден','скромный','средний','обеспеченный'][x<30?0:x<120?1:x<350?2:3];
const PI=c=>(RPI[c.reg]||1)*(G.world.price[REG[c.reg].n]||1);
const netw=c=>c.money+c.bank-(c.debt||0)+c.props.reduce((s,p)=>s+p.v,0);
const tier=c=>TH2.filter(x=>netw(c)>=x).length;
const PM={'Война':.15,'Голод':.25,'Урожайный год':-.1,'Нашествие монстров':.05,'Набег':.05,'Эпидемия':.08};
const bumpPrice=(rn,d)=>{const p=G.world.price;p[rn]=C((p[rn]||1)+d,.6,2)};
const SKV=(c,k)=>{const b=(c.eqS&&c.eqS[k])||0;return k=='sword'?Math.max(c.sk.sg,c.sk.sw,c.sk.sn)+b:(c.sk[k]||0)+b};
const RK=['Ученик','Работник','Мастер','Старший мастер','Глава'],TX=[0,2,6,12,20];
const PROF={};[['farm','Фермер',12,7,30,60,{},0,'craft'],['asst','Помощник кузнеца',12,6,32,55,{},0,'craft'],['smith','Кузнец',16,7,35,110,{craft:20},5,'craft'],['carp','Плотник',14,6,30,90,{craft:10},0,'craft'],['trade','Торговец',14,6,20,100,{trade:10},10,'trade'],['cook','Повар',12,6,22,70,{craft:5},0,'craft'],['lab','Рабочий',12,7,35,55,{},0,'str'],['hunt','Охотник',14,5,30,80,{sword:8},0,'sw',{risk:.08}],['tail','Портной',12,6,18,75,{craft:8},0,'craft'],['artis','Ремесленник',14,6,25,95,{craft:15},5,'craft'],['scribe','Писарь',12,6,15,80,{},20,'lit'],['mage','Маг',15,5,25,150,{magic:40},20,'magic'],['heal','Целитель',15,5,22,140,{med:25},20,'med'],['teach','Учитель',18,6,20,110,{},40,'lit'],['war','Воин',16,6,38,130,{sword:30},0,'sg',{risk:.1}],['knight','Рыцарь',18,6,35,220,{sword:120},20,'sg',{risk:.08,rep:8,tier:3}],['offic','Офицер',20,6,30,200,{sword:80},30,'sn',{risk:.06,rep:5}],['dipl','Дипломат',20,5,18,240,{},60,'cha',{rep:10,tier:3}],['stew','Управляющий',22,6,20,180,{trade:20},40,'trade'],['sch','Учёный',18,6,15,160,{},70,'lit'],['alch','Алхимик',18,5,22,210,{med:30,craft:20,magic:20},40,'med'],['adv','Приключенец',15,6,40,120,{sword:15},0,'sw',{risk:.15}]].forEach(r=>PROF[r[0]]={id:r[0],n:r[1],a:r[2],t:r[3],e:r[4],pay:r[5],rq:r[6],lit:r[7],tr:r[8],...(r[9]||{})});
const rankOf=c=>{const y=c.jxs[c.job]||0;let r=0;TX.forEach((x,i)=>{if(y>=x)r=i});return r};
const pj=()=>PROF[G.c.job]||{n:'—',t:0,e:0};
function led(w,a,bk){G.ledger.push({y:G.year,w,a,b:bk?G.c.bank:G.c.money,bk:bk?1:0});if(G.ledger.length>300)G.ledger.splice(0,G.ledger.length-300)}
let SHORT=0;
function JOBF(c){const pf=PROF[c.job];if(!pf)return'Работы нет.';const r0=rankOf(c),pay=Math.round(pf.pay*(1+.3*r0)*(.85+Math.random()*.3)*(pf.edu&&pf.edu.some(q=>c.quals.includes(q))?1.15:1)*PI(c));
 c.money+=pay;c.jxs[c.job]=(c.jxs[c.job]||0)+1;if(c.sk[pf.tr]!=null)gain(c,pf.tr,5);else if(c.st[pf.tr]!=null)c.st[pf.tr]+=.25;
 const r1=rankOf(c);let m='зарплата '+pay+' С ('+pf.n+', '+RK[r0]+')';if(r1>r0){c.rep+=1;m+='. Повышение: '+RK[r1]+'!'}return m}
function fin(c,out){const ix=PI(c);SHORT=0;
 if(c.debt>0){const r=Math.min(c.debt,Math.max(0,c.money)*.5);if(r>=.5){c.money-=r;c.debt-=r;led('Возврат долга',-r)}}
 if(c.spouse&&age(c)>=18){const x=Math.round(R(15,50)*ix);c.money+=x;led('Доход супруга(и): '+fn(c.spouse),x)}
 c.props.forEach(p=>{p.v=Math.round(PT[p.k].v*ix);const st=p.staff.length;let inc=0;
  if(p.k=='land')inc=p.v*.07;if(p.k=='shop')inc=30+c.sk.trade*.7+c.st.cha*1.5;if(p.k=='work')inc=30+c.sk.craft*.8;
  inc=Math.round(inc+st*40*ix);if(inc){c.money+=inc;led('Доход: '+p.n,inc)}
  if(st){const w=Math.round(st*25*ix);c.money-=w;led('Жалованье работникам: '+p.n,-w)}});
 const base=cost(c),kids=c.kids.filter(k=>G.year-k.birth<15).length,
 L=[['Еда',base*.45*ix],['Жильё',c.props.some(p=>p.k=='house')?0:base*.3*ix],['Одежда',base*.1*ix],['Налоги',(base*.08+c.props.length*6)*(tier(c)>=4?2:1)],['Содержание детей',kids*18*ix]];
 for(const[w,x0]of L){const x=Math.round(x0);if(!x)continue;
  if(c.money<x&&c.bank>0){const g=Math.min(c.bank,x-c.money);c.bank-=g;c.money+=g;led('Снятие со счёта на нужды',g)}
  if(c.money<x&&age(c)<40){let d=x-c.money;for(const p of(c.par||[])){if(d<=0)break;if(p.alive===false||!(p.cash>20))continue;const g=Math.min(d,Math.round(p.cash*.6));if(g>0){p.cash-=g;c.money+=g;d-=g;led('Помощь родителей: '+fn(p),g)}}}
  if(c.money<x){const d=x-c.money;SHORT=1;c.debt=(c.debt||0)+d;c.money+=d;led('Займ у знакомых (запишется в долг)',d)}
  c.money-=x;led('Расход: '+w,-x)}
 if(c.bank>0){const i=Math.round(c.bank*3)/100;c.bank+=i;led('Проценты по вкладу',i,1)}
 const pr=G.world.price;REG.forEach(r=>{const v=pr[r.n]||1;pr[r.n]=C(v+(1+(SM[(G.world.state||{})[r.n]]||0)-v)*.25+(Math.random()-.5)*.08,.6,2)});
 const t=tier(c);if(c.money<20&&t==0){c.money+=12;led('Помощь общины',12);out.push('Община помогла: +12 С.')}
 if(t==0){c.hp-=2;out.push('Нищета подрывает здоровье.')}if(t>=3)c.hp=C(c.hp+3);if(t>=5&&Math.random()<.2)c.rep+=1;if(t==0&&Math.random()<.2)c.rep-=1}
function why(c,pf){const m=[];if(age(c)<pf.a)m.push('возраст '+pf.a+'+');if(c.sk.lit<pf.lit)m.push('грамота '+pf.lit);for(const k in pf.rq)if(SKV(c,k)<pf.rq[k])m.push((SK[k]||'Меч')+' '+pf.rq[k]);if(pf.rep&&c.rep<pf.rep)m.push('репутация '+pf.rep);if(pf.edu&&!pf.edu.some(q=>c.quals.includes(q))&&!(pf.alt&&SKV(c,pf.alt[0])>=pf.alt[1]))m.push('образование: '+QL[pf.edu[0]]+(pf.alt?' или '+(SK[pf.alt[0]]||'меч')+' '+pf.alt[1]:''));if(pf.tier&&tier(c)<pf.tier)m.push(TIERS[pf.tier]);return m}
function say(t){story=t;draw();const e=document.getElementById('story');e.scrollIntoView&&e.scrollIntoView({behavior:'smooth'})}
function applyJob(id){const c=G.c,pf=PROF[id],w=why(c,pf);if(w.length)return alert('Не хватает: '+w.join(', '));
 if(c.ed.at){askConfirm('Чтобы начать работать, нужно прекратить обучение ('+INST[c.ed.at].n+'). Подтвердить?',()=>{dropout(c,1);applyJob(id)});return}
 const ok=Math.random()<.55+c.st.cha*.02+c.rep*.01+(c.jxs[id]?.2:0)+(pf.edu&&pf.edu.some(q=>c.quals.includes(q))?.15:0)+(c.quals.includes('basic')?.05:0);if(ok)c.job=id;say(ok?'Ты устроился: '+pf.n+'.':'Тебе отказали на должность «'+pf.n+'». Можно попробовать снова.')}
function buyProp(k){const c=G.c,d=PT[k];if(age(c)<18)return alert('Недвижимость покупают с 18 лет');for(const s in d.rq||{})if(c.sk[s]<d.rq[s])return alert('Нужно: '+SK[s]+' '+d.rq[s]);
 const x=Math.round(d.v*PI(c));if(c.money<x)return alert('Не хватает денег: нужно '+x+' С');c.money-=x;led('Покупка: '+d.n,-x);c.props.push({k,n:d.n,v:x,reg:c.reg,staff:[],since:G.year});say('Куплено: '+d.n+' за '+x+' С.')}
function sellProp(i){const c=G.c,p=c.props[i],x=Math.round(p.v*.9);c.money+=x;led('Продажа: '+p.n,x);c.props.splice(i,1);say('Продано: '+p.n+' за '+x+' С.')}
function hire(i){const c=G.c,p=c.props[i];if(!p||!(p.k=='shop'||p.k=='work'))return alert('Работников можно нанимать в лавку или мастерскую');if(p.staff.length>=3)return alert('Максимум 3 работника');const w=mkNPC(c.race,{rel:'работник',age:R(18,45)});w.job='работник';p.staff.push(w);say('Нанят работник: '+fn(w)+'. Жалованье около 25 С в год, приносит около 40 С.')}
function fire(i){const p=G.c.props[i];if(!p.staff.length)return;const w=p.staff.pop();say('Уволен работник: '+fn(w)+'.')}
function sellItem(n){const c=G.c,i=c.items.indexOf(n);if(i<0)return;c.items.splice(i,1);const x=Math.round((itemOf(n).price||180)*.6);c.money+=x;led('Продажа: '+n,x);draw()}
function vEco(){const c=G.c,ix=PI(c),t=tier(c),w=coins(c.money),cd=h=>'<div class="card">'+h+'</div>';
 let h='<h2>💰 Экономика</h2><div class="cards">'+cd('<b>Кошелёк</b><br>'+w.map(x=>x.s+': '+x.k).join(' · ')+'<br>Всего: '+(Math.round(c.money*100)/100)+' С = '+cop(c.money)+' М')+
 cd('<b>Банк</b> (3% в год)<br>Счёт: '+c.bank.toFixed(1)+' С'+(c.debt>0?'<br>Долг: '+Math.round(c.debt)+' С':'')+'<br><button onclick="bankDo(1)">Внести</button> <button onclick="bankDo(-1)">Снять</button>')+
 cd('<b>'+TIERS[t]+'</b><br>Имущество и счета: '+Math.round(netw(c))+' С<br>Цены в регионе «'+REG[c.reg].n+'»: ×'+ix.toFixed(2))+'</div>';
 h+='<h3>Имущество</h3><div class="cards">'+(c.props.map((p,i)=>cd('<b>'+p.n+'</b> · '+p.v+' С<br>Работников: '+p.staff.length+'<br>'+((p.k=='shop'||p.k=='work')?'<button onclick="hire('+i+')">Нанять</button> <button onclick="fire('+i+')">Уволить</button> ':'')+'<button onclick="sellProp('+i+')">Продать</button>')).join('')||cd('Пока ничего нет'))+'</div><h3>Купить</h3><div class="cards">'+Object.keys(PT).map(k=>cd('<b>'+PT[k].n+'</b> · '+Math.round(PT[k].v*ix)+' С<br><small>'+PT[k].d+'</small><br><button onclick="buyProp(\''+k+'\')">Купить</button>')).join('')+'</div>';
  h+='<h3>Журнал</h3><div class="cards">'+G.ledger.slice(-30).reverse().map(l=>cd(l.y+' · '+l.w+'<br><b>'+(l.a>0?'+':'')+(Math.round(l.a*10)/10)+' С</b> → '+(Math.round(l.b*10)/10)+' С'+(l.bk?' (счёт)':''))).join('')+'</div>';
 return h+'<p><small>Номиналы Асуры (медная, большая медная, серебряная, золотая, шаг ×10) — по Mushoku Tensei Wiki. Остальные страны и цены, зарплаты, проценты — игровая условность. 1 С = 100 М.</small></p>'}
function vWork(){const c=G.c,cur=PROF[c.job];
 let h='<h2>⚒ Работа</h2>'+pathHtml()+(c.ed.at?'<div class="card">📚 Ты учишься ('+INST[c.ed.at].n+'). Чтобы работать, нужно прекратить обучение: игра попросит подтверждение при выборе профессии.</div>':'')+(cur?'<div class="card"><b>'+cur.n+'</b> · '+RK[rankOf(c)]+'<br>Опыт: '+(c.jxs[c.job]||0)+' л. · около '+Math.round(cur.pay*(1+.3*rankOf(c))*PI(c))+' С/год<br>Времени: '+cur.t+' мес. в год<br><button onclick="G.c.job=null;draw()">Уволиться</button></div><p>Зарплата идёт, когда выбрано «Работа по профессии» в действиях года.</p>':'<p>Ты нигде не работаешь.</p>');
 const vis=Object.values(PROF).filter(pf=>age(c)>=pf.a-2&&(!pf.rep||c.rep>=pf.rep-4)&&(!pf.tier||tier(c)>=pf.tier-1));
 return h+'<div class="cards">'+(vis.map(pf=>{const w=why(c,pf);return'<div class="card"><b>'+pf.n+'</b>'+(c.job==pf.id?' ✔':'')+'<br>'+pf.pay+' С/год · '+pf.t+' мес.'+(c.jxs[pf.id]?' · опыт '+c.jxs[pf.id]+' л.':'')+'<br>'+(w.length?'<small>Нужно: '+w.join(', ')+'</small>':'<button onclick="applyJob(\''+pf.id+'\')">Устроиться</button>')+'</div>'}).join('')||'<p>Подходящих профессий пока нет — ты ещё мал.</p>')+'</div>'}
const QL={prim:'начальное',basic:'основное',mid:'среднее',art:'ремесленное училище',swd:'школа меча',mag:'магическая академия',prf:'профессиональная академия',uni:'университет'};
const VN={sg:'Бога Меча',sw:'Бога Воды',sn:'Бога Севера',war:'военное дело',trade:'торговое дело',med:'медицина'};
const INST={};[
['prim','Начальная школа',1,5,3,4,4,8,null,0,32,0,null,['prim'],{lit:7,math:4},1],
['basic','Основная школа',2,8,4,10,5,12,'prim',35,45,0,null,['basic'],{lit:5,math:5,hist:4,lang:3},1],
['mid','Средняя школа (лицей)',3,12,3,22,5,15,'basic',50,50,1,[0,1,2,7],['mid'],{lit:3,math:5,hist:5,lang:5,dip:2},1],
['art','Ремесленное училище',4,12,3,15,6,22,'prim',40,45,1,null,['art'],{craft:12,trade:3},1],
['swd','Школа меча',4,10,4,25,6,30,null,40,48,1,[0,1,2,4,7],['swd'],null,1,{sg:{sg:12,war:3},sw:{sw:12,war:3},sn:{sn:12,war:3}}],
['mag','Магическая академия Раноа',4,10,4,40,7,25,'basic',55,52,1,[7],['mag'],{magic:12,lit:2,lang:2,alch:2},1.1],
['prf','Профессиональная академия',4,15,3,35,6,25,'mid',50,50,1,[0,1,7],['prf'],null,1,{war:{war:10,sg:4,dip:3},trade:{trade:10,math:4,dip:3},med:{med:10,alch:4}}],
['uni','Университет',5,16,4,55,6,22,'mid',60,55,1,[0,1,7],['uni'],{lit:3,math:6,hist:6,lang:6,dip:5,alch:4},1.1],
['tut','Частный наставник',2,5,3,45,3,8,null,0,35,0,null,['prim','basic'],{lit:9,math:6,hist:5,lang:5},1.25],
['mentm','Личный учитель магии',2,6,3,70,3,15,null,0,35,0,null,[],{magic:16,lit:2},1.3],
['mentw','Личный учитель меча',2,8,3,60,3,20,null,0,35,0,null,[],null,1.3,{sg:{sg:16,war:2},sw:{sw:16,war:2},sn:{sn:16,war:2}}]
].forEach(r=>INST[r[0]]={id:r[0],n:r[1],lvl:r[2],age:r[3],years:r[4],cost:r[5],t:r[6],e:r[7],req:r[8],entry:r[9],pass:r[10],sch:r[11],rg:r[12],grant:r[13],qual:r[13][0],sub:r[14],q:r[15]||1,vs:r[16]});
Object.assign(PROF.mage,{edu:['mag'],alt:['magic',60]});Object.assign(PROF.heal,{edu:['uni','prf'],alt:['med',50]});Object.assign(PROF.teach,{edu:['mid','uni']});Object.assign(PROF.knight,{edu:['swd','prf'],alt:['sword',150]});Object.assign(PROF.offic,{edu:['swd','prf'],alt:['sword',110]});Object.assign(PROF.dipl,{edu:['uni'],alt:['dip',50]});Object.assign(PROF.stew,{edu:['mid','uni'],alt:['trade',40]});Object.assign(PROF.sch,{edu:['uni']});Object.assign(PROF.alch,{edu:['uni'],alt:['alch',40]});
const subj=(I,v)=>I.vs?I.vs[v]:I.sub,studyT=()=>G.c.ed&&G.c.ed.at?INST[G.c.ed.at].t:0,studyE=c=>c.ed&&c.ed.at?INST[c.ed.at].e:0;
const gr=x=>x>=85?'отлично':x>=70?'хорошо':x>=55?'удовл.':'слабо';
const eduStr=c=>['uni','prf','mag','swd','art','mid','basic','prim'].filter(q=>c.quals.includes(q)).map(q=>QL[q])[0]||'нет';
function entryScore(c,I){let x=20+c.st.int*3+(c.sk.lit+c.sk.math)*.3+R(-10,10)+(has(c,'любознательный')?4:0)+(has(c,'трудолюбивый')?3:0);
 if(I.id=='mag')x+=c.sk.magic*.5;if(I.id=='swd')x+=(c.st.str+c.st.agi)*1.2+SKV(c,'sword')*.4;if(I.id=='art')x+=c.sk.craft*.5+c.st.agi;if(I.id=='prf'||I.id=='uni')x+=(c.sk.hist+c.sk.lang+c.sk.math)*.2;return x}
function eWhy(c,I){const m=[];if(age(c)<I.age)m.push('возраст '+I.age+'+');if(I.req&&!c.quals.includes(I.req)&&!(I.req=='prim'&&c.quals.includes('basic')))m.push(QL[I.req]);if(I.rg&&!I.rg.includes(c.reg))m.push('регион: '+I.rg.map(i=>REG[i].n).join(' / '));const x=Math.round(I.cost*PI(c));if(c.money+c.bank<x&&!I.sch)m.push('деньги: '+x+' С');return m}
function enroll(id,v){const c=G.c,I=INST[id],w=eWhy(c,I);if(w.length)return alert('Не хватает: '+w.join(', '));
 if(c.ed.at)return alert('Сначала закончи или брось текущее обучение.');
 if(c.gl&&c.gl.act.length)return alert('Есть взятые задания гильдии — отмени их, чтобы учиться.');
 if(c.job){askConfirm('Чтобы учиться, нужно оставить работу «'+PROF[c.job].n+'». Подтвердить?',()=>{c.job=null;enroll(id,v)});return}
 c.job=null;let sch=0,msg='';
 if(I.entry){const k=G.year+'|'+id;if(c.ed.tried==k)return alert('В этом году ты уже сдавал этот экзамен.');c.ed.tried=k;const ex=entryScore(c,I);
  if(ex<I.entry)return say('Вступительный экзамен: '+Math.round(ex)+' из '+I.entry+' — не сдан. Можно попробовать в следующем году.');
  sch=I.sch&&ex>=I.entry+22?2:(I.sch&&tier(c)<=1&&ex>=I.entry+12?1:0);msg='Экзамен сдан ('+Math.round(ex)+'). '+(sch==2?'Бесплатное место (стипендия)! ':sch==1?'Скидка 50% (льгота). ':'')}
 c.ed.at=id;c.ed.v=v||null;c.ed.yr=0;c.ed.g=0;c.ed.fails=0;c.ed.arr=0;c.ed.low=0;c.ed.sch=sch;say(msg+'Ты поступил: '+I.n+(v?' ('+VN[v]+')':'')+'.')}
function dropout(c,silent){const I=INST[c.ed.at];if(!I)return;c.ed.hist.push({y:G.year,i:I.id,r:'бросил'});c.ed.at=null;c.ed.v=null;if(!silent)say('Ты бросил обучение: '+I.n+'.')}
function relocate(i,ok){const c=G.c;if(c.ed.at&&INST[c.ed.at].rg&&!INST[c.ed.at].rg.includes(i))return alert('Ты учишься здесь — сначала закончи или брось обучение.');if(c.gl&&c.gl.act.length)return alert('Сначала отмени взятые задания.');if(c.money<40)return alert('Нужно 40 С.');c.money-=40;led('Переезд: '+REG[i].n,-40);c.reg=i;seeRegion(i);if(c.gl)c.gl.breg=-1;say('Ты переехал: '+REG[i].n+'.')}
function eduYear(c,out){const ed=c.ed;parentsYear(c,out);
 if(ed.at){const I=INST[ed.at];
  if(I.rg&&!I.rg.includes(c.reg)){out.push('📚 Ты уехал из города и прекратил учёбу: '+I.n+'.');dropout(c,1)}
  else{const x=Math.round(I.cost*PI(c)*(ed.sch==2?0:ed.sch==1?.5:1));
   if(x){if(c.money<x&&c.bank>0){const g=Math.min(c.bank,x-c.money);c.bank-=g;c.money+=g;led('Снятие со счёта на обучение',g)}
    if(c.money>=x){c.money-=x;led('Обучение: '+I.n,-x);ed.arr=0}else{ed.arr=(ed.arr||0)+1;out.push('📚 Не удалось оплатить обучение ('+x+' С).')}}
   if(ed.arr>=2){out.push('📚 Отчислен за неуплату: '+I.n+'.');dropout(c,1)}
   else{const sc=30+c.st.int*2.4+Math.min(10,c.sk.lit/8)+R(-12,12)+(has(c,'трудолюбивый')?6:0)-(has(c,'ленивый')?8:0)+(has(c,'любознательный')?4:0)+(I.q-1)*20-(c.energy<30?8:0)-(c.ill?8:0)-(ed.arr?6:0);
    ed.g=ed.g?Math.round(ed.g*.6+sc*.4):Math.round(sc);const sub=subj(I,ed.v)||{};for(const k in sub)gain(c,k,sub[k]*Math.max(.3,sc/65)*I.q*(ed.arr?.5:1));
    if(sc>=I.pass){ed.yr++;ed.low=0;if(sc>=85&&Math.random()<.4)c.rep+=1;out.push('📚 '+I.n+': курс '+ed.yr+'/'+I.years+', успеваемость '+Math.round(sc)+' ('+gr(sc)+').');
     if(ed.yr>=I.years){I.grant.forEach(q=>{if(!c.quals.includes(q))c.quals.push(q)});const hon=ed.g>=80;c.rep+=hon?2:1;ed.hist.push({y:G.year,i:I.id,r:hon?'с отличием':'окончил'});G.log.push(G.year+': '+fn(c)+' окончил: '+I.n);out.push('🎓 Выпуск: '+I.n+(hon?' (с отличием)':'')+'!');ed.at=null;ed.v=null}}
    else{ed.fails=(ed.fails||0)+1;ed.low=sc<28?(ed.low||0)+1:0;out.push('📚 Экзамен не сдан ('+Math.round(sc)+' из '+I.pass+'). Год повторяется.');if((ed.low>=2&&I.lvl>=2)||ed.fails>=(I.lvl<=2?8:3)){out.push('📚 Отчислен за неуспеваемость: '+I.n+'.');dropout(c,1)}}}}}
 kidsEdu(c,out);c.friends.forEach(npcEdu);if(c.spouse)npcEdu(c.spouse)}
function npcEdu(f){const a=G.year-f.birth;if(a>=5&&!f.edu)f.edu='Начальное';if(a>=9&&f.edu=='Начальное'&&Math.random()<.8)f.edu='Основное';if(a>=14&&f.edu=='Основное'&&Math.random()<((f.cash||0)>100?.5:.2))f.edu='Среднее';if(a>=19&&f.edu=='Среднее'&&(f.cash||0)>150&&Math.random()<.2)f.edu='Университет'}
function kidsEdu(c,out){c.kids.forEach(k=>{if(k.iq==null)k.iq=R(35,80);k.quals=k.quals||[];if(!k.plan)return;const I=INST[k.plan],x=Math.round(I.cost*PI(c)),nm=fn(k);
 if(c.money<x){out.push('📚 Нет денег на учёбу ребёнка '+nm+': обучение прервано.');k.plan=null;return}
 c.money-=x;led('Обучение ребёнка: '+nm,-x);k.litx=(k.litx||0)+6*I.q;k.py=(k.py||0)+(k.iq+R(-20,20)+(I.q>1?8:0)>=40?1:0);
 if(k.py>=I.years){I.grant.forEach(q=>{if(!k.quals.includes(q))k.quals.push(q)});out.push('🎓 '+nm+' окончил(а): '+I.n+'.');k.plan=null;k.py=0}})}
function setPlan(i,p){const c=G.c,k=c.kids[i];if(p){const I=INST[p];if(G.year-k.birth<I.age)return alert('Возраст: '+I.age+'+');if(I.req&&!(k.quals||[]).includes(I.req))return alert('Нужно: '+QL[I.req]);if(I.grant.every(q=>(k.quals||[]).includes(q)))return alert('Уже получено.')}k.plan=p;k.py=0;say(p?fn(k)+' пойдёт учиться: '+INST[p].n+'.':fn(k)+' больше не учится.')}
function vEdu(){const c=G.c,ed=c.ed,cd=h=>'<div class="card">'+h+'</div>';let h='<h2>📚 Образование</h2>'+cdv('<b>🤖 Автообучение</b> '+(G.autoEdu?'<span class="chip good">включено</span>':'<span class="chip bad">выключено</span>')+'<br><small>Ты и дети сами поступают в лучшие доступные училища. Дети выбирают будущее по своим склонностям.</small><br><button class="big" onclick="toggleAutoEdu()">'+(G.autoEdu?'Выключить':'Включить')+'</button>');
 h+=ed.at?cd('<b>'+INST[ed.at].n+'</b>'+(ed.v?' ('+VN[ed.v]+')':'')+'<br>Курс '+(ed.yr+1)+' из '+INST[ed.at].years+' · успеваемость '+(ed.g||'—')+'<br>Занимает '+INST[ed.at].t+' мес. в год · плата '+Math.round(INST[ed.at].cost*PI(c)*(ed.sch==2?0:ed.sch==1?.5:1))+' С/год'+(ed.sch?(ed.sch==2?' (стипендия)':' (льгота)'):'')+'<br><button onclick="dropoutAsk()">Бросить обучение</button>'):cd('Сейчас ты не учишься.');
 h+=cd('<b>Квалификации:</b> '+(c.quals.map(q=>QL[q]).join(', ')||'нет')+'<br><small>Учёба и полная работа несовместимы: пока учишься, нельзя работать по профессии, торговать, вести ремесло и брать задания гильдии. Разрешена только помощь семье.</small>');
 h+='<h3>Поступить</h3><div class="cards">'+Object.values(INST).filter(I=>age(c)>=I.age-2&&!(I.grant.length&&I.grant.every(q=>c.quals.includes(q)))&&ed.at!=I.id).map(I=>{const w=eWhy(c,I),sub=subj(I,I.vs?Object.keys(I.vs)[0]:null)||{};
  return cd('<b>'+I.n+'</b><br>'+I.years+' г. · '+Math.round(I.cost*PI(c))+' С/год · '+I.t+' мес. в год'+(I.entry?' · экзамен '+I.entry:'')+(I.sch?' · стипендии':'')+'<br><small>Предметы: '+Object.keys(sub).map(k=>SK[k]).join(', ')+(I.vs?' (по выбору)':'')+'</small><br>'+(w.length?'<small>Нужно: '+w.join(', ')+'</small>'+(w.some(x=>x.indexOf('регион')==0)?'<br><button onclick="relocate('+I.rg[0]+')">Переехать: '+REG[I.rg[0]].n+' (40 С)</button>':''):(I.vs?Object.keys(I.vs).map(v=>'<button onclick="enroll(\''+I.id+'\',\''+v+'\')">'+VN[v]+'</button>').join(' '):'<button onclick="enroll(\''+I.id+'\')">Поступить</button>')))}).join('')+'</div>';
 const ks=c.kids.map((k,i)=>[k,i]).filter(([k])=>G.year-k.birth>=5);
 if(ks.length)h+='<h3>Дети</h3><div class="cards">'+ks.map(([k,i])=>cd('<b>'+fn(k)+'</b> ('+(G.year-k.birth)+' л.)<br>Образование: '+((k.quals||[]).map(q=>QL[q]).join(', ')||'нет')+'<br>'+(k.plan?'Учится: '+INST[k.plan].n+' (год '+(k.py||0)+' из '+INST[k.plan].years+')<br><button onclick="setPlan('+i+',null)">Забрать из школы</button>':['prim','basic','tut'].map(p=>'<button onclick="setPlan('+i+',\''+p+'\')">'+INST[p].n+' ('+Math.round(INST[p].cost*PI(c))+' С)</button>').join(' ')))).join('')+'</div>';
 return h+'<p><small>Учебные заведения, сроки и цены — игровая условность; в каноне есть Магический университет Раноа, его размещение в королевстве Раноа указано по памяти, без проверки. Образование NPC и детей моделируется упрощённо.</small></p>'}
const GR=['F','E','D','C','B','A','S'],GPT=[0,12,35,80,160,320,650],GLD=[0,1,2,4,5,6,7],ROLES=['воин','маг','лекарь','разведчик'],PAYQ=[20,35,60,110,200,380,700];
const LOOT=[['Шкура зверя',20],['Клык горного волка',30],['Редкая трава',25],['Магический кристалл',90],['Древний артефакт',220]],PRICE={};LOOT.forEach(l=>PRICE[l[0]]=l[1]);
const QT=[['herb','Сбор трав и ресурсов',0,1,'Собрать травы и материалы за городом.'],['hunt','Охота на животных',0,2,'Добыть дичь и шкуры для торговцев.'],['mon','Охота на монстров',1,4,'Монстры мешают торговле на тракте.'],['esc','Сопровождение торгового каравана',1,3,'Довести караван до другого региона.'],['grd','Охрана человека',2,4,'Охранять клиента в поездке.'],['mis','Поиск пропавших',1,3,'Найти пропавших людей на окраинах.'],['ruin','Исследование руин',3,5,'Осмотреть древние руины и вынести находки.'],['scout','Разведка',2,4,'Разведать путь и силы противника.'],['ext','Уничтожение опасного существа',4,6,'Опасная тварь терроризирует округу.'],['exp','Экспедиция',4,6,'Дальний поход в неизведанные земли.'],['rare','Поиск редкого предмета',2,5,'Заказчик ищет редкую вещь.']];
const party=c=>c.friends.filter(f=>f.inparty),questT=()=>G.c.gl?G.c.gl.act.reduce((s,q)=>s+q.t,0):0;
function genBoard(c){const g=c.gl,mx=Math.min(6,g.rank+1);g.board=[];g.by=G.year;g.breg=c.reg;
 for(let i=0;i<6;i++){const t=P(QT),d=C(R(t[2],t[3]),0,mx),far=t[0]=='esc'||t[0]=='exp';
  g.board.push({id:G.year+'_'+i,k:t[0],n:t[1],d,t:1+(far||t[0]=='ruin'?1:0)+(d>=5?1:0),pay:Math.round(PAYQ[d]*R(8,13)/10),rec:Math.round((.6+d*.9)*10)/10,dest:far?P(REG.map((r,j)=>j).filter(x=>x!=c.reg)):c.reg,desc:t[4],risk:6+d*4})}}
function joinGuild(){const c=G.c;if(age(c)<12)return alert('В гильдию принимают с 12 лет.');if(!GLD.includes(c.reg))return alert('Здесь нет отделения гильдии.');if(c.money<5)return alert('Взнос 5 С.');c.money-=5;led('Взнос в гильдию',-5);c.gl={rank:0,pts:0,done:0,fail:0,board:[],act:[],by:-1,breg:-1};say('Ты зарегистрирован в гильдии приключенцев: ранг F.')}
function takeQ(id){const c=G.c,g=c.gl,q=g.board.find(x=>x.id==id);if(!q)return;if(c.ed.at)return alert('Ты учишься — задания гильдии недоступны. Сначала закончи или брось обучение.');
 if(g.act.some(x=>x.id==id))return;if(timeUsed()+q.t>12)return alert('Не хватает времени в году ('+q.t+' мес.).');
 const pa=party(c),crew=pa.filter(f=>f.cour>=q.d-1),ref=pa.filter(f=>f.cour<q.d-1);g.act.push({...q,crew:crew.map(fn)});
 say('Задание взято: '+q.n+' ('+GR[q.d]+').'+(ref.length?' Отказались от опасного дела: '+ref.map(fn).join(', ')+'.':''))}
function cancelQ(id){const g=G.c.gl;g.act=g.act.filter(x=>x.id!=id);draw()}
function inviteF(i){const c=G.c,f=c.friends[i];if(party(c).length>=3)return alert('Группа полна (до 4 человек).');
 if(Math.random()<.35+(f.lvl||1)*.15+(has(f,'смелый')?.1:0)-(has(f,'трусливый')?.15:0)){f.inparty=true;f.role=f.role||P(ROLES);f.pw=f.pw||Math.round((R(5,20)/10+(f.lvl||1)*.1)*10)/10;f.cour=f.cour!=null?f.cour:R(1,5)+(has(f,'смелый')?1:0)-(has(f,'трусливый')?1:0);say(fn(f)+' вступает в твою группу ('+f.role+').')}else say(fn(f)+' отказался(лась) идти в приключения.')}
function findMate(){const c=G.c;if(party(c).length>=3)return alert('Группа полна.');const f=mkNPC(c.race,{rel:'напарник',age:R(16,34)});f.job='приключенец';f.merc=1;f.inparty=true;f.role=P(ROLES);f.pw=Math.round((R(5,20)/10+c.gl.rank*.2)*10)/10;f.cour=R(1,4)+Math.floor(c.gl.rank/2);f.lvl=2;c.friends.push(f);say('В гильдии ты нашёл напарника: '+fn(f)+' ('+f.role+', наёмник — берёт 25% награды).')}
function kick(i){const c=G.c,f=c.friends[i];if(!f)return;f.inparty=false;if(f.merc)c.friends.splice(i,1);say(fn(f)+' больше не в группе.')}
function guildYear(c,out){const g=c.gl;if(!g||!g.act.length)return 0;let en=0;const RB={mon:'воин',ext:'воин',hunt:'воин',exp:'воин',ruin:'маг',rare:'маг',herb:'лекарь',mis:'лекарь',scout:'разведчик',esc:'разведчик',grd:'разведчик'};
 for(const q of g.act){const mem=party(c).filter(f=>(q.crew||[]).includes(fn(f))),P0=pw(c)+mem.reduce((s,f)=>s+(f.pw||1)*(f.hurt==G.year?.5:1),0);
  const p=C(.45+(P0-q.rec)*.13+(c.st.luck-6)*.01+Math.max(0,g.rank-q.d)*.04+(mem.some(f=>f.role==RB[q.k])?.05:0)-(c.energy<30?.08:0),.08,.95);en+=q.t*6;G.known[q.dest]=2;
  if(q.dest!=c.reg){const y=Math.min(Math.round(8*(q.d+1)*PI(c)),c.money);c.money-=y;if(y)led('Дорога: '+REG[q.dest].n,-y)}
  if(Math.random()<p){const gross=Math.round(q.pay*R(9,12)/10*(1+.05*g.rank));c.money+=gross;led('Награда: '+q.n,gross);
   const cut=Math.round(gross*mem.reduce((s,f)=>s+(f.merc?.25:.15),0));if(cut){c.money-=cut;led('Доля напарников: '+q.n,-cut);mem.forEach(f=>f.cash=(f.cash||0)+cut/mem.length)}
   const sk=c.sk.magic>SKV(c,'sword')?'magic':['sg','sw','sn'].sort((a,b)=>c.sk[b]-c.sk[a])[0];gain(c,sk,6+q.d*3);c.rep+=1+Math.floor(q.d/2);g.pts+=(q.d+1)*3;g.done++;
   let ls='';if(Math.random()<.25+.08*q.d){const L=LOOT[Math.min(4,Math.floor(q.d/1.5)+R(0,1))];c.items.push(L[0]);ls=', трофей: '+L[0]}
   mem.forEach(f=>{if(Math.random()<.5)f.lvl=(f.lvl||1)+1});out.push('⚔ '+GR[q.d]+'-задание «'+q.n+'» выполнено: +'+(gross-cut)+' С'+ls+(mem.length?' (группа: '+mem.map(fn).join(', ')+')':'')+'.')}
  else{g.fail++;c.rep-=1;g.pts+=1;let m='⚔ «'+q.n+'» провалено.';
   if(Math.random()<.35+.1*q.d){const d=R(8,22)+q.d*6;c.hp-=d;c.injury='травма';m+=' Тяжёлая травма (−'+d+').';
    if(c.items.length&&Math.random()<.25){m+=' Потерян предмет: '+c.items.splice(R(0,c.items.length-1),1)[0]+'.'}
    const fx=Math.min(c.money,5*(q.d+1));if(fx){c.money-=fx;led('Ремонт и снаряжение: '+q.n,-fx)}
    mem.forEach(f=>{if(q.d>=2&&Math.random()<.1){m+=' ☠ Погиб '+fn(f)+'.';G.log.push(G.year+': погиб напарник '+fn(f));c.friends.splice(c.friends.indexOf(f),1)}else f.hurt=G.year})}
   else{c.hp-=R(3,10);m+=' Отступили с ранами.'}
   mem.forEach(f=>{if(c.friends.includes(f)&&Math.random()<.6){f.lvl=(f.lvl||1)-1;if(f.lvl<=0){f.inparty=false;m+=' '+fn(f)+' покидает группу.';if(f.merc)c.friends.splice(c.friends.indexOf(f),1)}}});out.push(m)}}
 g.act=[];while(g.rank<6&&g.pts>=GPT[g.rank+1]){g.rank++;c.rep+=2;out.push('🏅 Повышение в гильдии: '+GR[g.rank]+'-ранг!')}return en}
function vGuild(){const c=G.c,g=c.gl,cd=h=>'<div class="card">'+h+'</div>';let h='<h2>⚔ Гильдия</h2>';
 if(!g)return h+cd(GLD.includes(c.reg)?'В регионе «'+REG[c.reg].n+'» есть отделение гильдии. Вступить можно с 12 лет, взнос 5 С (условно).<br><button onclick="joinGuild()">Зарегистрироваться</button>':'В регионе «'+REG[c.reg].n+'» отделения гильдии нет. Ближайшие: '+GLD.map(i=>REG[i].n).join(', ')+'.')+'<p><small>Ранги F → S: низший ранг F подтверждён описанием гильдии из канона, остальные буквы (E, D, C, B, A, S) — общеизвестная схема, источником не проверена. Взнос, награды и очки — игровая условность.</small></p>';
 if(g.by!=G.year||g.breg!=c.reg)genBoard(c);
 const pa=party(c),nx=g.rank<6?GPT[g.rank+1]:0,myp=pw(c)+pa.reduce((s,f)=>s+(f.pw||1),0);
 h+=cd('<b>Ранг '+GR[g.rank]+'</b> · очки '+g.pts+(nx?' из '+nx:' (максимум)')+'<br>Выполнено '+g.done+' · провалено '+g.fail+'<br>Сила группы: '+myp.toFixed(1)+' · участников: '+(pa.length+1)+'/4'+(c.ed.at?'<br>📚 Ты учишься — задания недоступны.':''));
 h+='<h3>Группа</h3><div class="cards">'+(pa.map(f=>cd(portrait(f,'xs fl')+'<b>'+fn(f)+'</b><br>'+f.role+' · сила '+f.pw+' · смелость до '+GR[Math.min(6,Math.max(0,f.cour))]+'<br>Доля: '+(f.merc?'25% (наёмник)':'15%')+' · '+'♥'.repeat(Math.min(5,f.lvl||1))+'<br><button onclick="kick('+c.friends.indexOf(f)+')">Исключить</button>')).join('')||cd('Ты один(на).'))+'</div>';
 const inv=c.friends.map((f,i)=>[f,i]).filter(([f])=>!f.inparty&&G.year-f.birth>=14&&G.year-f.birth<=60);
 h+='<p>'+(pa.length<3?'<button onclick="findMate()">Найти напарника в гильдии</button> ':'')+inv.map(([f,i])=>pa.length<3?'<button onclick="inviteF('+i+')">Позвать: '+fn(f)+'</button>':'').join(' ')+'</p>';
 if(g.act.length)h+='<h3>Взятые задания</h3><div class="cards">'+g.act.map(q=>cd('<b>'+q.n+'</b> ('+GR[q.d]+') · '+q.t+' мес.<br>В группе: '+(q.crew.join(', ')||'ты один(на)')+'<br><button onclick="cancelQ(\''+q.id+'\')">Отменить</button>')).join('')+'</div>';
 return h+raidHtml()+'<h3>Доска заданий</h3><div class="cards">'+g.board.filter(q=>!g.act.some(a=>a.id==q.id)).map(q=>cd('<b>'+q.n+'</b> · ранг '+GR[q.d]+'<br><small>'+q.desc+'</small><br>Место: '+REG[q.dest].n+' · '+q.t+' мес. · срок: до конца года<br>Награда ~'+q.pay+' С · риск '+q.risk+'%<br>Рекомендуемая сила '+q.rec+' (у вас '+myp.toFixed(1)+')<br><button onclick="takeQ(\''+q.id+'\')">Взять</button>')).join('')+'</div>'}
const SKIN=['#f6dcc4','#efc9a6','#e0b088','#c68f64','#a06b45','#7a4a2e','#5a3420','#9fbccf','#b4a0d0','#a0cfb0'];
const HAIRC=['#1c1a1a','#5a3a22','#9a7240','#e3cd8a','#b8461f','#3f8f4a','#4a8fd0','#c0302c'];
const EYEC=['#6a4020','#4a80c0','#3f9a50','#8a9298','#d0a020','#c03030'];
const shade=(h,d)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,parseInt(h.substr(i,2),16)+d)).toString(16).padStart(2,'0')).join('');
const FLD=[['hs','Форма головы',['овальная','круглая','вытянутая','широкая']],['fw','Ширина лица',['узкое','чуть уже','среднее','чуть шире','широкое']],['jaw','Челюсть',['мягкая','квадратная','острая','массивная']],['ch','Подбородок',['округлый','острый','квадратный','раздвоенный']],['ck','Скулы',['низкие','средние','высокие']],['es','Форма глаз',['круглые','миндалевидные','узкие','большие']],['ez','Размер глаз',['маленькие','средние','крупные']],['ed','Расстояние между глазами',['близко','средне','широко']],['ec','Цвет глаз',EYES],['br','Брови',['тонкие','средние','густые']],['nz','Нос',['маленький','средний','широкий','узкий','с горбинкой']],['mt','Форма губ',['спокойные','улыбка','маленькие','пухлые']],['mz','Размер рта',['малый','средний','большой']],['mw','Ширина рта',['узкий','средний','широкий']],['hl','Длина волос',['очень короткие','короткие','средние','длинные']],['hy','Причёска',['прямые','волнистые','кудрявые','торчащие']],['hc','Цвет волос',HAIR],['sk','Цвет кожи',['бледная','светлая','тёплая','смуглая','бронзовая','тёмная','очень тёмная','синеватая','лиловая','зеленоватая']],['fr','Веснушки',['нет','есть']],['sc','Шрам',['нет','есть']],['ml','Родинка',['нет','есть']],['bd','Борода (у мужчин)',['нет','щетина','борода']],['rf','Особенность расы',['вариант 1','вариант 2','вариант 3']]];
const RFL={'зверолюд':['кошачьи уши','волчьи уши','лисьи уши'],'демон':['рога','камень на лбу','узоры на коже']};
function randFace(race,g,rng){rng=rng||Math.random;const ri=(a,b)=>a+Math.floor(rng()*(b-a+1)),pk=a=>a[ri(0,a.length-1)];
 const sk=race=='эльф'?ri(0,2):race=='дварф'?ri(0,4):race=='демон'?pk([1,2,3,4,7,8,9]):race=='зверолюд'?ri(0,5):pk([0,1,1,2,2,3,4,5,6]);
 return{sk,hs:ri(0,3),fw:ri(0,4),jaw:ri(0,3),ch:ri(0,3),ck:ri(0,2),es:ri(0,3),ez:ri(0,2),ed:ri(0,2),ec:ri(0,5),br:ri(0,2),nz:ri(0,4),mt:ri(0,3),mz:ri(0,2),mw:ri(0,2),hl:g=='М'?pk([0,1,1,2]):pk([1,2,3,3]),hy:ri(0,3),hc:ri(0,7),fr:rng()<.2?1:0,sc:rng()<.08?1:0,ml:rng()<.1?1:0,bd:g=='М'?(race=='дварф'?2:pk([0,0,1,2])):0,rf:ri(0,2)}}
const FK=['hs','fw','jaw','ch','ck','es','ez','ed','br','nz','mt','mz','mw','hy'],MV={hs:3,fw:4,jaw:3,ch:3,ck:2,es:3,ez:2,ed:2,br:2,nz:4,mt:3,mz:2,mw:2,hy:3};
function kidFace(a,b,race,g){b=b||a;const f={};FK.forEach(k=>{const r=Math.random();f[k]=r<.42?a[k]:r<.84?b[k]:C(a[k]+R(-1,1),0,MV[k])});
 f.sk=Math.random()<.5?(Math.random()<.5?a.sk:b.sk):Math.round((a.sk+b.sk)/2);f.ec=Math.random()<.8?(Math.random()<.5?a.ec:b.ec):R(0,5);f.hc=Math.random()<.75?(Math.random()<.5?a.hc:b.hc):R(0,7);f.rf=Math.random()<.5?a.rf:b.rf;
 f.hl=g=='М'?P([0,1,1,2]):P([1,2,3,3]);f.fr=Math.random()<.5?(a.fr|b.fr):0;f.sc=0;f.ml=Math.random()<.5?(a.ml|b.ml):0;f.bd=g=='М'?(race=='дварф'?2:P([a.bd||0,b.bd||0,0])):0;return f}
function faceFromLook(look,race,g){const f=randFace(race,g),hc=HAIR.indexOf(look.hair),ec=EYES.indexOf(look.eyes);if(hc>=0)f.hc=hc;if(ec>=0)f.ec=ec;return f}
function hashStr(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rngS(seed){let a=seed;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const apAge=p=>{const a=(p.died||(G?G.year:400))-p.birth,lf=(LIFE[p.race]||[60])[0];return a<=16?a:16+(a-16)*44/Math.max(30,lf-16)};
function crClosed(pts){const n=pts.length,f=v=>v.toFixed(1);let d='M'+f(pts[0][0])+' '+f(pts[0][1]);
 for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];
  const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
  d+='C'+f(c1[0])+' '+f(c1[1])+' '+f(c2[0])+' '+f(c2[1])+' '+f(p2[0])+' '+f(p2[1])}return d+'Z'}
function headPts(W,chinY,jaw,chinW){const cw=[2.8,2.4,3.4,3][chinW];
 return[[50,10.5],[50+W*.6,12.5],[50+W*.97,32],[50+W,54],[50+W*.96,64],[50+W*.74,77],[50+W*.4,86],[50+cw,chinY-1.5],[50,chinY],[50-cw,chinY-1.5],[50-W*.4,86],[50-W*.74,77],[50-W*.96,64],[50-W,54],[50-W*.97,32],[50-W*.6,12.5]]}
function eyeAt(x,y,es,ez,ec,st,clip){const sc=st<2?1.12:1,base=[[1,3.2],[.9,4],[.82,2.4],[1.02,4.3]][es],ew=(4.6+ez*.8)*sc*base[0],eh=base[1]*sc;
 const L=[x-ew,y],R2=[x+ew,y],top=`M${(x-ew).toFixed(1)} ${y}Q${x.toFixed(1)} ${(y-eh*1.5).toFixed(1)} ${(x+ew).toFixed(1)} ${y}Q${x.toFixed(1)} ${(y+eh*1.1).toFixed(1)} ${(x-ew).toFixed(1)} ${y}Z`;
 const ir=Math.min(ew*.62,eh+1.2),iris=EYEC[ec];
 return`<path d="${top}" fill="#fbf7ef" stroke="#6a4a3a" stroke-width=".5"/><g clip-path="url(#${clip})"><circle cx="${x.toFixed(1)}" cy="${y}" r="${ir.toFixed(1)}" fill="${iris}"/><circle cx="${x.toFixed(1)}" cy="${y}" r="${(ir*.5).toFixed(1)}" fill="#1a100b"/><circle cx="${(x-ir*.35).toFixed(1)}" cy="${(y-ir*.35).toFixed(1)}" r="${(ir*.26).toFixed(1)}" fill="#fff" opacity=".9"/></g><path d="M${(x-ew).toFixed(1)} ${y}Q${x.toFixed(1)} ${(y-eh*1.5).toFixed(1)} ${(x+ew).toFixed(1)} ${y}" fill="none" stroke="#3a2418" stroke-width="${(1+ez*.2).toFixed(1)}" stroke-linecap="round"/><path d="M${(x-ew*.8).toFixed(1)} ${(y+eh*.9).toFixed(1)}Q${x.toFixed(1)} ${(y+eh*1.6).toFixed(1)} ${(x+ew*.8).toFixed(1)} ${(y+eh*.9).toFixed(1)}" fill="none" stroke="#9a6a58" stroke-width=".5" opacity=".7"/>`}
function drawFace(f,race,g,st){const id='c'+hashStr(JSON.stringify(f)+race+g+st).toString(36),skin=SKIN[f.sk],hc=st==4?'#cfcdd3':HAIRC[f.hc],hd=shade(hc,-38),hl2=shade(hc,38),ink=shade(hc,-55);
 const W=(25+f.fw*1.6+(f.hs==3?1.4:f.hs==2?-1.2:0)+(race=='дварф'?1.6:race=='эльф'?-1:0))*(st==0?1.08:st==1?1.03:1),chinY=st==0?88:st==1?90:92,dk=shade(skin,-70),lineC=shade(skin,-60);
 const ey=st<2?58:57,dx=Math.min(W*.5,9+f.ed*2.6),ny=ey+11,my=ny+12+(st<2?-2:0);
 const pts=headPts(W,chinY,f.jaw,f.ch);let bk='',ears='',body='',face='',hair='',tp='';
 // back hair / length
 const L=[0,0,0,0,0].map(()=>0);const len=[0,70,88,108][f.hl];
 if(len){const ex=W+2;bk+=`<path d="M${(50-ex).toFixed(1)} 40C${(50-ex-5).toFixed(1)} 60 ${(50-ex-4).toFixed(1)} ${len-6} ${(50-ex+2).toFixed(1)} ${len}Q50 ${len+5} ${(50+ex-2).toFixed(1)} ${len}C${(50+ex+4).toFixed(1)} ${len-6} ${(50+ex+5).toFixed(1)} 60 ${(50+ex).toFixed(1)} 40Z" fill="${hd}"/>`;
  if(f.hy==1)for(let i=0;i<4;i++){const yy=len-2-i*0;bk+=`<path d="M${(50-ex+2+i*4).toFixed(1)} ${yy}q3 -4 6 0" fill="none" stroke="${hc}" stroke-width="2" stroke-linecap="round" opacity=".7"/>`}
  if(f.hy==2)for(let i=0;i<6;i++){const cx=50-ex+3+i*(2*ex-6)/5;bk+=`<circle cx="${cx.toFixed(1)}" cy="${(len-1).toFixed(1)}" r="3.4" fill="${hc}"/>`}}
 // ears
 for(const s of[1,-1]){if(race=='эльф'){const bx=50+s*(W-2);
  ears+=`<path d="M${bx.toFixed(1)} 44Q${(bx+s*8).toFixed(1)} 40 ${(bx+s*15).toFixed(1)} 30Q${(bx+s*11).toFixed(1)} 48 ${bx.toFixed(1)} 66Z" fill="${skin}" stroke="${lineC}" stroke-width=".6" stroke-linejoin="round"/>`;}}
 if(race=='зверолюд')for(const s of[1,-1]){const tx=[0,1,2][f.rf%3],cx=50+s*(W*.58),wide=[1,1.1,.9][tx],rr=[6.3,6.6,5.8][tx];
  ears+=`<ellipse cx="${cx.toFixed(1)}" cy="${(14-tx).toFixed(1)}" rx="${(rr*wide).toFixed(1)}" ry="${rr}" fill="${hc}"/><ellipse cx="${cx.toFixed(1)}" cy="${(15-tx).toFixed(1)}" rx="${(rr*wide*.55).toFixed(1)}" ry="${(rr*.58).toFixed(1)}" fill="#e8a7a0" opacity=".7"/>`}
 if(race=='демон'&&f.rf%3==0)for(const s of[1,-1])ears+=`<path d="M${(50+s*W*.55).toFixed(1)} 26Q${(50+s*(W+7)).toFixed(1)} 4 ${(50+s*(W+11)).toFixed(1)} 16Q${(50+s*(W+5)).toFixed(1)} 13 ${(50+s*W*.7).toFixed(1)} 30Z" fill="#4a3d46" stroke="#2a2030" stroke-width=".6"/>`;
 // skin
 body=`<path d="${crClosed(pts)}" fill="${skin}" stroke="${lineC}" stroke-width=".7"/><ellipse cx="46" cy="42" rx="13" ry="8" fill="#fff" opacity=".07"/>`;
 if(st<3)body+=`<ellipse cx="${(50-W*.55).toFixed(1)}" cy="${(ny-3).toFixed(1)}" rx="5.5" ry="3.4" fill="#e77f7f" opacity=".16"/><ellipse cx="${(50+W*.55).toFixed(1)}" cy="${(ny-3).toFixed(1)}" rx="5.5" ry="3.4" fill="#e77f7f" opacity=".16"/>`;
 if(f.fr)body+=[[-12,3],[-8,5],[-4,4],[4,4],[8,5],[12,3],[-9,8],[9,8]].map(([a,b])=>`<circle cx="${50+a}" cy="${ny+b-2}" r=".8" fill="#8a5a36" opacity=".45"/>`).join('');
 // beard
 if(g=='М'&&st>=3&&f.bd){const bo=f.bd==1?.35:1;body+=`<path d="M${(50-W+2).toFixed(1)} ${(ny+4).toFixed(1)}Q${(50-W-1).toFixed(1)} ${(chinY-6).toFixed(1)} 50 ${(chinY+.5).toFixed(1)}Q${(50+W+1).toFixed(1)} ${(chinY-6).toFixed(1)} ${(50+W-2).toFixed(1)} ${(ny+4).toFixed(1)}Q50 ${(my+1).toFixed(1)} ${(50-W+2).toFixed(1)} ${(ny+4).toFixed(1)}Z" fill="${hc}" opacity="${bo}"/>`;
  if(f.bd==1)body+=[[-6,my+4],[-2,my+6],[3,my+5],[7,my+3]].map(([a,b])=>`<circle cx="${50+a}" cy="${b}" r=".7" fill="${hd}"/>`).join('')}
 // eyes
 const clip='k'+id;face+=`<clipPath id="${clip}"><rect x="0" y="0" width="100" height="118"/></clipPath>`;
 const brow=(x,s)=>`<path d="M${(x-7).toFixed(1)} ${(ey-7.4).toFixed(1)}Q${x.toFixed(1)} ${(ey-10.2-f.br*.3).toFixed(1)} ${(x+7).toFixed(1)} ${(ey-7.6).toFixed(1)}" fill="none" stroke="${ink}" stroke-width="${(1.1+f.br*.55).toFixed(2)}" stroke-linecap="round"/>`;
 face+=eyeAt(50-dx,ey,f.es,f.ez,f.ec,st,clip)+eyeAt(50+dx,ey,f.es,f.ez,f.ec,st,clip)+brow(50-dx,-1)+brow(50+dx,1);
 // nose
 const nw=[1.5,2.1,2.7,1.3,1.8][f.nz];face+=`<path d="M50 ${(ny-5).toFixed(1)}Q${(50+(f.nz==4?1.2:.4)).toFixed(1)} ${(ny-1).toFixed(1)} 50 ${(ny+2).toFixed(1)}" fill="none" stroke="${lineC}" stroke-width=".8" stroke-linecap="round" opacity="${f.nz==0?.25:.45}"/>`+
  `<ellipse cx="50" cy="${(ny+3.6).toFixed(1)}" rx="${nw}" ry="1.4" fill="${shade(skin,-38)}" opacity=".5"/>`;
 if(f.nz==4)face+=`<path d="M50 ${(ny-8).toFixed(1)}q1.8 5 0 9" fill="none" stroke="${shade(skin,-45)}" stroke-width=".8" opacity=".5"/>`;
 // mouth
 const hw=4.6+f.mw*1.5,mfull=[1,1.6,.5,1.9][f.mt],mc='#b86a66',ml=f.mt==1?-1.6:0;
 face+=`<path d="M${(50-hw).toFixed(1)} ${(my+ml).toFixed(1)}Q50 ${(my-2.6*mfull).toFixed(1)} ${(50+hw).toFixed(1)} ${(my+ml).toFixed(1)}Q50 ${(my+2.4*mfull+.6).toFixed(1)} ${(50-hw).toFixed(1)} ${(my+ml).toFixed(1)}Z" fill="${mc}" opacity=".88"/>`+
  `<path d="M${(50-hw+.8).toFixed(1)} ${(my+ml).toFixed(1)}Q50 ${(my+.8).toFixed(1)} ${(50+hw-.8).toFixed(1)} ${(my+ml).toFixed(1)}" fill="none" stroke="#6a3030" stroke-width=".7" stroke-linecap="round"/>`;
 // age lines
 if(st>=4)face+=`<path d="M${(50-8).toFixed(1)} ${(ey-14).toFixed(1)}Q50 ${(ey-15.5).toFixed(1)} ${(50+8).toFixed(1)} ${(ey-14).toFixed(1)}" fill="none" stroke="${lineC}" stroke-width=".6" opacity=".35"/><path d="M${(50-dx-6).toFixed(1)} ${(ey+5).toFixed(1)}q-2 1 -2 3M${(50+dx+6).toFixed(1)} ${(ey+5).toFixed(1)}q2 1 2 3" fill="none" stroke="${lineC}" stroke-width=".6" opacity=".4"/>`;
 if(f.sc)face+=`<path d="M${(50-dx-5).toFixed(1)} ${(ey-7).toFixed(1)}Q${(50-dx+1).toFixed(1)} ${(ey+1).toFixed(1)} ${(50-dx-2).toFixed(1)} ${(ey+8).toFixed(1)}" fill="none" stroke="#c98a86" stroke-width="1" stroke-linecap="round" opacity=".8"/>`;
 if(f.ml)face+=`<circle cx="${(50+W*.5).toFixed(1)}" cy="${(my+1).toFixed(1)}" r="1" fill="#5a3420" opacity=".8"/>`;
 // hair top
 const hy0=st<2?11:10,hw0=W+1;
 const sc=(x,y)=>[50+(x-50)*1.12,54+(y-54)*1.12-2];const topP=[[50,10.5],[50+W*.6,12.5],[50+W*.97,32],[50+W,54],[50+W*1.03,64],[50-W*1.03,64],[50-W,54],[50-W*.97,32],[50-W*.6,12.5]].map(p=>sc(p[0],p[1]));
 const capStr=`<path d="${crClosed(topP)}" fill="${hc}"/>`;const chY=chinY;const cw=[2.8,2.4,3.4,3][f.ch];const forePts=[[50-W,54],[50-W*.5,42],[50,39.5],[50+W*.5,42],[50+W,54],[50+W*.96,64],[50+W*.74,77],[50+W*.4,86],[50+cw,chY-1.5],[50,chY],[50-cw,chY-1.5],[50-W*.4,86],[50-W*.74,77],[50-W*.96,64]];const fore=`<path d="${crClosed(forePts)}" fill="${skin}"/>`;
 hair='';
 const rS=rngS(hashStr(JSON.stringify(f)+race+g+st));let strands='';
 for(let i=0;i<9;i++){const t=(i/8)*2-1,x0=50+t*W*.72,y0=12+Math.abs(t)*6+rS()*4,x1=50+t*(W+1.5)+(rS()-.5)*3,y1=34+rS()*8+Math.abs(t)*3;
  const cx=50+t*W*.4+(rS()-.5)*4,cy=y0+(y1-y0)*.4;
  strands+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${i%3==0?hl2:hd}" stroke-width="${(1+rS()*.9).toFixed(2)}" stroke-linecap="round" opacity="${(.55+rS()*.3).toFixed(2)}"/>`}
 for(let i=0;i<5;i++){const x=50+(i-2)*W*.3;strands+=`<path d="M${x.toFixed(1)} ${(33+rS()*3).toFixed(1)}q${((rS()-.5)*4).toFixed(1)} ${(3+rS()*3).toFixed(1)} ${((rS()-.5)*3).toFixed(1)} ${(7+rS()*3).toFixed(1)}" fill="none" stroke="${hc}" stroke-width="2.3" stroke-linecap="round"/>`}
 hair+=strands;
 if(f.hy==1)hair+=`<path d="M${(50-hw0+3).toFixed(1)} 34Q${(50-6).toFixed(1)} 26 ${(50-2).toFixed(1)} 32M${(50+hw0-3).toFixed(1)} 34Q${(50+6).toFixed(1)} 26 ${(50+2).toFixed(1)} 32" fill="none" stroke="${hl2}" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>`;
 if(f.hy==2)for(let i=0;i<5;i++){const cx=50-hw0+2+i*(2*hw0-4)/4;hair+=`<circle cx="${cx.toFixed(1)}" cy="${(12+Math.abs(i-2)*1.4).toFixed(1)}" r="4.2" fill="${hc}"/>`}
 if(f.hy==3)for(let i=0;i<4;i++){const cx=50-hw0*.7+i*hw0*.47;hair+=`<circle cx="${cx.toFixed(1)}" cy="${(10+Math.abs(i-1.5)*.8).toFixed(1)}" r="4.6" fill="${hc}"/>`}
 hair+=`<path d="M${(50-hw0+1).toFixed(1)} 42Q50 ${(hy0+10).toFixed(1)} ${(50+hw0-1).toFixed(1)} 42" fill="none" stroke="${hd}" stroke-width=".6" opacity=".4"/>`;
 // long hair front framing
 if(f.hl>=2)hair+=`<path d="M${(50-W-1).toFixed(1)} 44Q${(50-W-3).toFixed(1)} 62 ${(50-W+1).toFixed(1)} ${len-14}" fill="none" stroke="${hd}" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>`;
 if(race=='демон'&&f.rf%3==1)tp+=`<circle cx="50" cy="28" r="2.8" fill="#4fd68a" stroke="#1f6a40" stroke-width=".8"/><circle cx="49" cy="27" r=".9" fill="#dfffe9"/>`;
 if(race=='демон'&&f.rf%3==2)tp+=`<path d="M${(50-dx-7).toFixed(1)} ${(ey-7).toFixed(1)}q4 -2 7 0M${(50+dx).toFixed(1)} ${(ey-7).toFixed(1)}q3 -2 7 0" fill="none" stroke="#8a4aa0" stroke-width="1" stroke-linecap="round" opacity=".6"/>`;
 if(race=='дварф'&&!f.bd)tp+='';
 return`<svg viewBox="0 4 100 100" xmlns="http://www.w3.org/2000/svg">${bk}${ears}${body}${capStr}${fore}${face}${tp}${hair}</svg>`}
let PC={};
function portrait(p,cls){if(!p)return'';if(!p.face)p.face=randFace(p.race||'человек',p.g||'М');const a=apAge(p),st=a<6?0:a<13?1:a<19?2:a<58?3:4,key=FLD.map(x=>p.face[x[0]]).join('')+p.race+p.g+st;let s=PC[key];if(!s){if(Object.keys(PC).length>700)PC={};s=PC[key]=drawFace(p.face,p.race||'человек',p.g||'М',st)}return'<span class="pt '+(cls||'')+'">'+s+'</span>'}
let CF=null;
function faceVals(){const o={};FLD.forEach(([k])=>{const e=document.getElementById('ff_'+k);if(e)o[k]=+e.value});return o}
function faceUpd(){const g=document.getElementById('f_g').value||'М',race=document.getElementById('f_race').value||'человек';CF=faceVals();const rl=RFL[race],lb=document.getElementById('lb_rf'),sel=document.getElementById('ff_rf');
 if(lb){lb.style.display=rl?'':'none';if(rl&&sel)[...sel.options].forEach((o,i)=>o.textContent=rl[i])}const lbb=document.getElementById('lb_bd');if(lbb)lbb.style.display=g=='М'?'':'none';
 const pv=document.getElementById('fpv');if(pv)pv.innerHTML=portrait({face:CF,race,g,birth:375},'lg')}
function rndFace(){const g=document.getElementById('f_g').value||P(['М','Ж']),race=document.getElementById('f_race').value||'человек',f=randFace(race,g);FLD.forEach(([k])=>{const e=document.getElementById('ff_'+k);if(e)e.value=f[k]});faceUpd()}
const ADJ={0:[1,2,7,3],1:[0,3,5],2:[0,7,6],3:[1,0],4:[6,5],5:[1,4,7],6:[2,7,4],7:[0,2,6,5]};
const RCOL=['#d9b26a','#e2dc9c','#b9c7cf','#97bd8f','#d0987a','#b8828a','#c2b27f','#a9b9d6'];
const POLY={0:[[410,225],[500,232],[590,240],[585,310],[540,362],[520,410],[440,380],[402,300]],2:[[430,140],[560,110],[700,125],[840,170],[868,222],[780,235],[680,245],[590,240],[500,232],[410,225]],7:[[590,240],[680,245],[705,315],[690,385],[640,420],[520,410],[540,362],[585,310]],6:[[680,245],[780,235],[868,222],[880,290],[850,350],[760,400],[640,420],[690,385],[705,315]],3:[[140,180],[250,140],[335,165],[352,250],[346,290],[300,288],[210,282],[116,262],[120,230]],1:[[116,262],[210,282],[300,288],[346,290],[340,345],[300,420],[215,442],[140,405],[110,300]],5:[[330,500],[420,470],[540,490],[660,470],[780,500],[800,570],[700,615],[560,600],[430,620],[340,585]],4:[[910,370],[960,400],[975,480],[940,560],[870,595],[820,540],[830,450]]};
const HEAVEN=[[520,40],[600,25],[670,45],[650,85],[560,90]];
const MTN=[[[590,240],[585,310],[540,362],[522,404]],[[680,245],[705,315],[690,385],[645,418]],[[500,150],[540,170],[560,130]],[[760,500],[700,520],[640,560]],[[880,420],[900,470],[880,520]]];
const RIV=[[[470,236],[455,290],[462,330],[445,378]],[[225,284],[250,340],[280,382],[300,418]],[[742,238],[760,300],[748,360]],[[600,300],[640,330],[660,395]]];
const CITY=[{n:'Роа',r:0,x:462,y:304,c:1,d:'Крупнейший город области Фиттоа королевства Асура (канон).'},{n:'Буэна',r:0,x:436,y:326,c:1,d:'Деревня в области Фиттоа (канон).'},{n:'Столица Асуры',r:0,x:524,y:286,c:0,d:'Название столицы не подтверждено, поставлено условно.'},
{n:'Миллишион',r:1,x:236,y:366,c:1,d:'Столица Священной страны Милис; здесь штаб Церкви Милис и гильдии приключенцев (канон).'},{n:'Порт Ветра',r:1,x:318,y:398,c:1,d:'Портовый город между Континентом Милис и Демоническим континентом (канон).'},{n:'Святой порт',r:1,x:290,y:426,c:1,d:'Портовый город между Континентом Милис и Демоническим континентом (канон).'},
{n:'Лесное поселение',r:3,x:230,y:208,c:0,d:'Условное поселение в Великом лесу.'},{n:'Северная крепость',r:2,x:620,y:178,c:0,d:'Условный форпост северных земель.'},
{n:'Магический университет Раноа',r:7,x:640,y:332,c:1,d:'Королевство Раноа готовит знаменитых магов (канон); место университета на карте условно.'},{n:'Столица Короля-Дракона',r:6,x:790,y:300,c:0,d:'Условная столица королевства Короля-Дракона.'},
{n:'Рикарис',r:5,x:520,y:548,c:1,d:'Многолюдный город демонов на Демоническом континенте (канон).'},{n:'Лагерь искателей',r:4,x:895,y:470,c:0,d:'Условный лагерь искателей приключений у лабиринтов.'}];
const RINFO=['Сильнейшая держава мира и одна из богатейших (канон). Здесь лежит область Фиттоа с городом Роа. Расположена в западной части Центрального континента.','Вторая по силе держава (канон): центр Церкви Милис, здесь же штаб гильдии приключенцев. Столица — Миллишион. Лежит на юге Континента Милис.','Северные земли Центрального континента: люди и другие народы. Название и состав — авторская адаптация.','Великий лес на севере Континента Милис (канон). Селения лесных народов — авторская адаптация.','Континент Бегаритто: множество лабиринтов, монстры не слабее, чем на Демоническом континенте (канон).','Демонический континент: бедные земли с сильными монстрами, правят Короли-Демоны (канон). Город Рикарис.','Королевство Короля-Дракона на Центральном континенте (канон). Расовый состав и положение — авторская адаптация.','Королевство Раноа (канон): готовит знаменитых магов. Магический университет Раноа.'];
const ctr=p=>[p.reduce((s,a)=>s+a[0],0)/p.length,p.reduce((s,a)=>s+a[1],0)/p.length];
const pip=(x,y,p)=>{let o=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])o=!o}return o};
const HH=(x,y,k)=>{const h=Math.sin(x*12.9898+y*78.233+k*37.719)*43758.5453;return h-Math.floor(h)};
function edgePts(a,b){const sw=a[0]>b[0]||(a[0]==b[0]&&a[1]>b[1]),p=sw?b:a,q=sw?a:b,dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),n=Math.max(1,Math.round(L/14)),nx=-dy/L,ny=dx/L,o=[];for(let i=1;i<n;i++){const t=i/n,k=(HH(p[0],p[1],i)+HH(q[0],q[1],i)-1)*Math.min(7,L/7);o.push([p[0]+dx*t+nx*k,p[1]+dy*t+ny*k])}return sw?o.reverse():o}
function polyPath(pts,open){let d='M'+pts[0].join(' ');const n=open?pts.length-1:pts.length;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%pts.length];edgePts(a,b).forEach(p=>d+='L'+p[0].toFixed(1)+' '+p[1].toFixed(1));d+='L'+b.join(' ')}return open?d:d+'Z'}
let PP=null,STATIC=null,PARCH=null,VB=[0,0,1000,640],MSEL=null,MCITY=null;
function parch(){if(PARCH!==null)return PARCH;PARCH='';try{if(typeof document.createElement!='function')return PARCH;const cv=document.createElement('canvas');cv.width=640;cv.height=410;const x=cv.getContext('2d');if(!x)return PARCH;const g=x.createRadialGradient(320,205,60,320,205,380);g.addColorStop(0,'#ecd9a8');g.addColorStop(.7,'#d9bf85');g.addColorStop(1,'#a8844a');x.fillStyle=g;x.fillRect(0,0,640,410);
 for(let i=0;i<14;i++){const px=Math.random()*640,py=Math.random()*410,rg=x.createRadialGradient(px,py,0,px,py,30+Math.random()*60);rg.addColorStop(0,'rgba(120,80,30,.18)');rg.addColorStop(1,'rgba(120,80,30,0)');x.fillStyle=rg;x.fillRect(0,0,640,410)}
 const id=x.getImageData(0,0,640,410),d=id.data;for(let i=0;i<d.length;i+=4){const n=(Math.random()-.5)*22;d[i]+=n;d[i+1]+=n;d[i+2]+=n*.8}x.putImageData(id,0,0);
 x.strokeStyle='rgba(90,60,20,.07)';for(let i=0;i<140;i++){x.beginPath();const a=Math.random()*640,b=Math.random()*410;x.moveTo(a,b);x.lineTo(a+Math.random()*40-20,b+Math.random()*40-20);x.stroke()}
 PARCH=cv.toDataURL('image/jpeg',.8)}catch(e){PARCH=''}return PARCH}
function staticMap(){if(STATIC)return STATIC;PP={};for(const i in POLY)PP[i]=polyPath(POLY[i]);const rng=rngS(777),o=[],all=Object.values(POLY).concat([HEAVEN]);
 for(let i=0;i<70;i++){const x=20+rng()*960,y=20+rng()*600;if(!all.some(p=>pip(x,y,p)))o.push(`<path d="M${x.toFixed(0)} ${y.toFixed(0)}q4-4 8 0t8 0" fill="none" stroke="#3f6f85" stroke-opacity=".45" stroke-width="1.2"/>`)}
 for(const i in POLY)o.push(`<path d="${PP[i]}" fill="none" stroke="#4f7f95" stroke-opacity=".16" stroke-width="14" stroke-linejoin="round"/>`);
 o.push(`<path d="${polyPath(HEAVEN)}" fill="#d9c79a" stroke="#4a2e12" stroke-width="1.6"/><text class="cn" x="590" y="64" text-anchor="middle" style="font-size:15px">Небесный континент</text>`);
 STATIC={sea:o.join(''),rng};return STATIC}
function terrain(){const rng=rngS(4242),o=[];
 MTN.forEach(l=>{for(let k=0;k<l.length-1;k++){const a=l[k],b=l[k+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/15));for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n+(rng()-.5)*8,y=a[1]+(b[1]-a[1])*i/n+(rng()-.5)*8;o.push(`<path d="M${(x-6).toFixed(0)} ${(y+5).toFixed(0)}L${x.toFixed(0)} ${(y-8).toFixed(0)}L${(x+6).toFixed(0)} ${(y+5).toFixed(0)}Z" fill="#cdb98a" stroke="#4a2e12" stroke-width="1"/><path d="M${x.toFixed(0)} ${(y-8).toFixed(0)}L${(x+2).toFixed(0)} ${(y+5).toFixed(0)}L${(x+6).toFixed(0)} ${(y+5).toFixed(0)}Z" fill="#4a2e12" opacity=".25"/>`)}}});
 let t=0;while(t<46){const x=130+rng()*230,y=140+rng()*140;if(pip(x,y,POLY[3])){t++;o.push(`<circle cx="${x.toFixed(0)}" cy="${(y-3).toFixed(0)}" r="4.2" fill="#5f8a4a" stroke="#2f4a22" stroke-width=".8"/><path d="M${x.toFixed(0)} ${(y+1).toFixed(0)}v5" stroke="#4a2e12" stroke-width="1.2"/>`)}}
 [[0,10],[4,8],[2,6],[1,8]].forEach(([ri,cnt])=>{let k=0,g=0;while(k<cnt&&g++<300){const c=ctr(POLY[ri]),x=c[0]+(rng()-.5)*150,y=c[1]+(rng()-.5)*90;if(pip(x,y,POLY[ri])){k++;o.push(`<circle cx="${x.toFixed(0)}" cy="${(y-3).toFixed(0)}" r="3.6" fill="#7a9a5a" stroke="#3a5a2a" stroke-width=".7"/><path d="M${x.toFixed(0)} ${(y+1).toFixed(0)}v4" stroke="#4a2e12" stroke-width="1"/>`)}}});
 RIV.forEach(l=>o.push(`<path d="${polyPath(l,1)}" fill="none" stroke="#4f7f95" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`));
 [[505,300,14,7],[724,182,18,8],[196,350,10,6]].forEach(([x,y,a,b])=>o.push(`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#8fb0b8" stroke="#4a2e12" stroke-width="1.1"/>`));
 const ship=(x,y)=>`<path d="M${x-9} ${y}L${x+9} ${y}L${x+6} ${y+5}L${x-6} ${y+5}Z" fill="#6b4a2a" stroke="#2a1608"/><path d="M${x} ${y}V${y-14}L${x+8} ${y-3}Z" fill="#f2e6c4" stroke="#2a1608" stroke-width=".8"/>`;
 o.push(ship(60,80),ship(560,452),ship(940,300),ship(120,540),`<path d="M690 440q6-14 12 0q6-14 12 0q6-14 12 0" fill="none" stroke="#3f6a4a" stroke-width="3" stroke-linecap="round"/><circle cx="738" cy="432" r="4" fill="#3f6a4a"/>`);
 o.push(`<text class="sl" x="520" y="452" text-anchor="middle">МОРЕ РИНГУС</text><text class="sl" x="40" y="330" transform="rotate(-90 40 330)" text-anchor="middle">ЗАПАДНЫЙ ОКЕАН</text><text class="sl" x="945" y="230" transform="rotate(90 945 230)" text-anchor="middle">ВОСТОЧНЫЙ ОКЕАН</text><text class="sl" x="300" y="95" text-anchor="middle">СЕВЕРНОЕ МОРЕ</text>`);
 return o.join('')}
const GRADE=null;
const rname=i=>REG[i].n,own=i=>G.world.owner&&G.world.owner[i]!=null?G.world.owner[i]:i;
function mapSVG(){const c=G.c,kn=G.known||{},w=G.world;staticMap();if(!STATIC.ter)STATIC.ter=terrain();const o=[];
 o.push('<defs>'+REG.map((r,i)=>`<pattern id="oc${i}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="10" fill="${RCOL[i]}"/></pattern>`).join('')+'<pattern id="hw" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="3" height="10" fill="#a02a20"/></pattern><pattern id="hu" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.8" fill="#c8741e"/></pattern></defs>');
 o.push('<rect x="-300" y="-300" width="1600" height="1250" fill="#5f8f98" opacity=".17"/>',STATIC.sea);
 for(const i in POLY){const lv=kn[i]||0,ow=own(+i),st=w.state[rname(i)]||'мир';
  o.push(`<path class="rg${MSEL==i?' sel':''}" data-r="${i}" d="${PP[i]}" fill="${lv?RCOL[ow]:'#a59a82'}" fill-opacity="${lv?.82:.6}" stroke="#4a2e12" stroke-width="1.8" stroke-linejoin="round"/>`);
  if(ow!=i&&shareOf(i)>=1)o.push(`<path d="${PP[i]}" fill="url(#oc${ow})" opacity=".6" pointer-events="none"/>`);
  if(ow!=i&&shareOf(i)<1)o.push(partialOverlay(i,ow,shareOf(i)));if(lv&&st=='война')o.push(`<path d="${PP[i]}" fill="url(#hw)" opacity=".45" pointer-events="none"/>`);
  if(lv&&st=='смута')o.push(`<path d="${PP[i]}" fill="url(#hu)" opacity=".7" pointer-events="none"/>`);
  if(lv&&st=='процветание')o.push(`<path d="${PP[i]}" fill="none" stroke="#e3b862" stroke-width="4" opacity=".8" pointer-events="none"/>`)}
 o.push(STATIC.ter);
 REG.forEach((r,i)=>{const lv=kn[i]||0,p=ctr(POLY[i]),st=w.state[r.n]||'мир',nm=lv?r.n:'?',words=nm.split(' ');let l1=words,l2=[];if(words.length>1&&nm.length>11){l1=words.slice(0,-1);l2=words.slice(-1)}
  o.push(`<text class="rl${lv==1?' dim':''}" x="${p[0].toFixed(0)}" y="${(p[1]-(l2.length?10:0)).toFixed(0)}" text-anchor="middle">${l1.join(' ')}${l2.length?`<tspan x="${p[0].toFixed(0)}" dy="21">${l2.join(' ')}</tspan>`:''}</text>`);
  if(lv>=2&&st!='мир'){const ic={'война':'⚔','смута':'❗','оккупация':'⚑','процветание':'✦'}[st];o.push(`<text x="${(p[0]+38).toFixed(0)}" y="${(p[1]+34).toFixed(0)}" font-size="22" text-anchor="middle" fill="${st=='процветание'?'#b8860b':'#a02a20'}" pointer-events="none">${ic}</text>`)}});
 CITY.forEach(x=>{if((kn[x.r]||0)<2)return;o.push(`<g data-c="${x.n}" class="ct"><circle cx="${x.x}" cy="${x.y}" r="${x.c?5:4.5}" fill="${x.c?'#8a2a1a':'#e8d6a8'}" stroke="#2a1608" stroke-width="1.4"/><text class="cl" x="${x.x}" y="${x.y+17}" text-anchor="middle">${x.n.length>16?x.n.split(' ').slice(-1)[0]:x.n}</text></g>`)});
 const mc=CITY.find(x=>x.r==c.reg)||{x:ctr(POLY[c.reg])[0],y:ctr(POLY[c.reg])[1]};
 o.push(`<g transform="translate(${mc.x} ${mc.y})" pointer-events="none"><circle r="13" fill="#e3b862" opacity=".4"/><path d="M0 0L-7-19a8 8 0 1 1 14 0Z" fill="#a02a20" stroke="#fff" stroke-width="1.5"/><circle cy="-21" r="3" fill="#fff"/></g>`);
 return o.join('')}
const MAPUI='<svg class="compass" viewBox="-64 -64 128 128"><circle r="34" fill="none" stroke="#4a2e12" stroke-width="1.4"/><circle r="26" fill="none" stroke="#4a2e12" stroke-width=".8"/><path d="M0-46L6-6 46 0 6 6 0 46-6 6-46 0-6-6Z" fill="#e6cf9a" stroke="#4a2e12" stroke-width="1.4"/><path d="M0-46L6-6-6-6Z" fill="#a02a20"/><path d="M-26-26L0-5 26-26 5 0 26 26 0 5-26 26-5 0Z" fill="none" stroke="#4a2e12" stroke-width=".8"/><g font-family="Georgia,serif" font-size="13" fill="#3a220d" text-anchor="middle" font-weight="bold"><text y="-50">С</text><text y="62">Ю</text><text x="56" y="5">В</text><text x="-56" y="5">З</text></g></svg><div class="mtitle">Атлас мира Mushoku Tensei</div>';
function setVB(){const s=document.getElementById('msvg');if(s)s.setAttribute('viewBox',VB.join(' '))}
function clampVB(){VB[0]=Math.max(-60,Math.min(1060-VB[2],VB[0]));VB[1]=Math.max(-40,Math.min(680-VB[3],VB[1]))}
function mapZoom(f,cx,cy){const w=Math.max(220,Math.min(1000,VB[2]/f)),h=w*.64;if(cx==null){cx=VB[0]+VB[2]/2;cy=VB[1]+VB[3]/2}const rx=(cx-VB[0])/VB[2],ry=(cy-VB[1])/VB[3];VB=[cx-rx*w,cy-ry*h,w,h];clampVB();setVB()}
function mapReset(){VB=[0,0,1000,640];setVB()}
function mapFocus(i){const p=ctr(POLY[i]);VB=[p[0]-225,p[1]-144,450,288];clampVB();setVB()}
function mapHint(i){const e=document.getElementById('mhint');if(!e)return;const kn=(G.known||{})[i]||0;e.textContent=kn?(kn>1?REG[i].n+' · '+(G.world.state[REG[i].n]||'мир')+' · правитель: '+(G.world.rulers[REG[i].n]||'—')+' · цены ×'+((RPI[i]||1)*(G.world.price[REG[i].n]||1)).toFixed(2):REG[i].n+' · известно по слухам'):'Неизведанные земли'}
function mapSel(i){MSEL=i;MCITY=null;const e=document.getElementById('mcard');if(e)e.innerHTML=rcard(i);document.querySelectorAll('.rg').forEach(p=>p.classList.toggle('sel',+p.dataset.r===i))}
function mapCity(n){MCITY=n;const e=document.getElementById('mcard');if(e)e.innerHTML=ccard(n)}
function ccard(n){const x=CITY.find(y=>y.n==n);if(!x)return'';return cdv('<b>'+(x.c?'●':'○')+' '+x.n+'</b> '+chip(REG[x.r].n)+(x.c?chip('канон','good'):chip('условно'))+(x.r==G.c.reg?chip('📍 здесь','gold'):'')+'<br><small>'+x.d+'</small>')}
function rcard(i){const c=G.c,kn=(G.known||{})[i]||0,r=REG[i],w=G.world;
 if(!kn)return cdv('<b>Неизведанные земли</b><br><small>Об этом крае вы ничего не знаете. Побывайте в соседних землях, чтобы узнать больше.</small>');
 if(kn==1)return cdv('<b>'+r.n+'</b><br>'+chip(r.k)+'<br><small>Известно лишь по слухам. '+RINFO[i]+'</small>'+(i==G.c.reg?'':moveBtn(i)));
 const rl=w.rulers[r.n]||'—',st=w.state[r.n]||'мир',ow=own(i),ix=(RPI[i]||1)*(w.price[r.n]||1),
 eco=st=='процветание'?'Процветает':st=='оккупация'?'Разорена оккупацией':(st=='война'||st=='смута')?'Страдает от смуты':ix>1.2?'Дорогой край':ix<.9?'Недорогой край':'Стабильная',
 g=/Королева|Княгиня/.test(rl)?'Ж':'М',rp={face:randFace(r.r[0],g,rngS(hashStr(rl))),race:r.r[0],g,birth:G.year-48},cs=CITY.filter(x=>x.r==i),ins=Object.values(INST).filter(I=>!I.rg||I.rg.includes(i)).length;
 return'<div class="card here">'+(/совет/i.test(rl)?'':portrait(rp,'sm fl'))+'<b>'+r.n+'</b><br><small>'+r.k+'</small><br>'+chip('Правитель: '+rl)+(ow!=i&&shareOf(i)<1?chip('Под властью «'+rname(ow)+'»: '+Math.round(shareOf(i)*100)+'%','bad'):'')+(ow!=i?chip('Под властью: '+rname(ow),'bad'):'')+chip(st,(st=='мир'||st=='процветание')?'good':'bad')+chip(eco)+'<br>Цены ×'+ix.toFixed(2)+' · гильдия: '+(GLD.includes(i)?'есть':'нет')+' · учебных заведений: '+ins+'<br><small>Народы: '+[...new Set(r.r)].join(', ')+'</small><br><small>'+RINFO[i]+'</small>'+(cs.length?'<br>Города: '+cs.map(x=>'<button class="lnk" onclick="mapCity(\''+x.n+'\')">'+(x.c?'●':'○')+' '+x.n+'</button>').join(' '):'')+(i==c.reg?'<br>'+chip('📍 Ты здесь','gold'):moveBtn(i))+'</div>'}
function vMap(){return'<h2>🗺 Карта мира</h2><div class="mbar"><button onclick="mapZoom(1.4)">＋ Ближе</button><button onclick="mapZoom(1/1.4)">－ Дальше</button><button onclick="mapReset()">⟲ Весь мир</button><button onclick="mapFocus(G.c.reg)">📍 Я здесь</button><button class="'+(G.moveMode?'on':'')+'" onclick="toggleMove()">🧭 Режим переезда</button></div><div id="mapw" class="mapw" style="background-image:url('+parch()+')"><svg id="msvg" viewBox="'+VB.join(' ')+'" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">'+mapSVG()+'</svg>'+MAPUI+'</div>'+(G.moveMode?'<div class="mhint lock">Режим переезда: нажми на известный регион, куда переехать.</div>':'')+'<div id="mhint" class="mhint">Наведи на регион или нажми на него. Колесо мыши или щипок — масштаб, перетаскивание — сдвиг.</div><div id="mcard">'+(MCITY?ccard(MCITY):MSEL!=null?rcard(MSEL):'')+'</div>'+warsHtml()+'<p><small>Карта — авторская адаптация: расположение материков и регионов условно. Подтверждённые каноном названия помечены ●, условные ○. Цвет и значки показывают политическое состояние; полосы — чужая власть.</small></p>'}
function initMap(){const w=document.getElementById('mapw');if(!w||!w.addEventListener||w._i)return;w._i=1;const ptr={};let moved=0,startT=null,lastD=0;const sc=()=>VB[2]/w.getBoundingClientRect().width;
 w.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;ptr[e.pointerId]={x:e.clientX,y:e.clientY};moved=0;startT=e.target;lastD=0});
 w.addEventListener('pointermove',e=>{const p=ptr[e.pointerId];if(!p){const t=e.target.closest&&e.target.closest('[data-r]');if(t)mapHint(+t.dataset.r);return}const ids=Object.keys(ptr);
  if(ids.length==1){const dx=e.clientX-p.x,dy=e.clientY-p.y;moved+=Math.abs(dx)+Math.abs(dy);if(moved>6){VB[0]-=dx*sc();VB[1]-=dy*sc();clampVB();setVB()}p.x=e.clientX;p.y=e.clientY}
  else if(ids.length==2){p.x=e.clientX;p.y=e.clientY;const a=ptr[ids[0]],b=ptr[ids[1]],d=Math.hypot(a.x-b.x,a.y-b.y);moved+=99;if(lastD){const r=w.getBoundingClientRect();mapZoom(d/lastD,VB[0]+((a.x+b.x)/2-r.left)*sc(),VB[1]+((a.y+b.y)/2-r.top)*sc())}lastD=d}});
 w.addEventListener('pointerup',e=>{const was=ptr[e.pointerId];delete ptr[e.pointerId];if(Object.keys(ptr).length<2)lastD=0;if(was&&moved<7&&startT&&startT.closest){const t=startT.closest('[data-c],[data-r]');if(t){if(t.dataset.c)mapCity(t.dataset.c);else if(G.moveMode)moveFromMap(+t.dataset.r);else mapSel(+t.dataset.r)}}startT=null});
 w.addEventListener('pointercancel',e=>{delete ptr[e.pointerId];startT=null});
 w.addEventListener('wheel',e=>{e.preventDefault();const r=w.getBoundingClientRect();mapZoom(e.deltaY<0?1.2:1/1.2,VB[0]+(e.clientX-r.left)*sc(),VB[1]+(e.clientY-r.top)*sc())},{passive:false})}
function afterDraw(){if(typeof document.querySelector!='function')return;if(tab==4&&!G.ev&&!G.heir&&!(G.c&&G.c.dead))initMap()}
function seeRegion(i){const k=G.known;k[i]=2;(ADJ[i]||[]).forEach(j=>{if(!k[j])k[j]=1})}
function worldYear(){const w=G.world;REG.forEach((r,i)=>{const s=w.state[r.n]||'мир';if((s=='война'||s=='смута')&&Math.random()<.18){w.state[r.n]='мир';w.hist.push(G.year+': в регионе «'+r.n+'» воцарился мир')}else if(s=='мир'&&Math.random()<.012){w.state[r.n]='смута';w.hist.push(G.year+': в регионе «'+r.n+'» началась смута')}else if(s=='процветание'&&Math.random()<.1)w.state[r.n]='мир';else if(s=='оккупация'&&Math.random()<.03){w.state[r.n]='смута';delete w.owner[i];w.rulers[r.n]=P(['Лорд Эйвен','Совет старейшин','Королева Мирей']);w.hist.push(G.year+': «'+r.n+'» освобождён от захватчиков')}})}
const OLD2NEW={'Северные земли Роа':'Северные земли','Королевство Бегаритто':'Бегаритто','Земли Миг':'Демонический континент','Горы Дварфов':'Королевство Короля-Дракона'};
function renameRegions(){['rulers','price','state'].forEach(k=>{const d=G.world[k];if(!d)return;for(const o in OLD2NEW)if(d[o]!==undefined){d[OLD2NEW[o]]=d[o];delete d[o]}})}
function ensureFaces(){const c=G.c;if(!c.face)c.face=faceFromLook(c.look||{},c.race,c.g);[...(c.par||[]),...c.kids,...(c.sibs||[]),...c.friends,...(c.spouse?[c.spouse]:[])].forEach(p=>{if(!p.face)p.face=(p.sn==c.sn&&p!=c.spouse)?kidFace(c.face,c.face,p.race||c.race,p.g||'М'):randFace(p.race||c.race,p.g||'М')});G.lineage.forEach(l=>{if(!l.g)l.g='М';if(!l.face)l.face=randFace(l.race||'человек',l.g)})}

const SLOTS={head:'Голова',body:'Тело',hands:'Руки',legs:'Ноги',acc:'Аксессуар',weapon:'Оружие'};
const CAT={weapon:'Оружие',armor:'Броня',acc:'Аксессуар',magic:'Магический предмет',book:'Книга',cons:'Расходник',mat:'Материал',trophy:'Трофей'};
const ITEMS_DB={
 'меч':{n:'Меч',cat:'weapon',slot:'weapon',price:300,mods:{sw:{sg:3},str:{}},stat:{str:.4,agi:.2},sk:{sg:3},req:{sg:0},d:'Обычный стальной меч. Тренировки стиля меча эффективнее.',tier:1},
 'посох':{n:'Посох',cat:'magic',slot:'weapon',price:300,mods:{},stat:{int:.5},sk:{magic:6},d:'Простой деревянный посох мага. Магия развивается быстрее.',tier:1},
 'Ученический меч':{n:'Ученический меч',cat:'weapon',slot:'weapon',price:120,stat:{str:.3},sk:{sg:2},d:'Лёгкий тренировочный клинок для начинающих.',tier:0},
 'Стальной меч':{n:'Стальной меч',cat:'weapon',slot:'weapon',price:420,stat:{str:.6,agi:.2},sk:{sg:5},d:'Качественная сталь, надёжный клинок.',tier:2},
 'Кинжал ловкача':{n:'Кинжал ловкача',cat:'weapon',slot:'weapon',price:260,stat:{agi:1.1},sk:{sw:4},d:'Короткий клинок для быстрых ударов.',tier:1},
 'Лук охотника':{n:'Лук охотника',cat:'weapon',slot:'weapon',price:330,stat:{agi:.8,luck:.2},sk:{sn:4},d:'Дальнобойное оружие следопытов.',tier:2},
 'Посох ученика':{n:'Посох ученика',cat:'magic',slot:'weapon',price:200,stat:{int:.3},sk:{magic:4},d:'Учебный посох с простым кристаллом.',tier:0},
 'Магический кристалл-фокус':{n:'Магический кристалл-фокус',cat:'magic',slot:'acc',price:420,stat:{int:.8},sk:{magic:8},mana:12,d:'Усиливает контроль маны.',tier:2},
 'Кожаный доспех':{n:'Кожаный доспех',cat:'armor',slot:'body',price:240,stat:{end:.8,agi:-.2},d:'Лёгкая защита, не мешает движениям.',tier:1},
 'Стальной нагрудник':{n:'Стальной нагрудник',cat:'armor',slot:'body',price:520,stat:{end:1.4,agi:-.6},d:'Тяжёлая броня: выдерживает удары, но медленнее.',tier:2},
 'Шлем стражника':{n:'Шлем стражника',cat:'armor',slot:'head',price:150,stat:{end:.6,per:.3},d:'Простой шлем с забралом.',tier:1},
 'Капюшон странника':{n:'Капюшон странника',cat:'armor',slot:'head',price:110,stat:{per:.7,cha:-.2},d:'Скрывает лицо и помогает замечать опасность.',tier:0},
 'Перчатки ремесленника':{n:'Перчатки ремесленника',cat:'armor',slot:'hands',price:140,stat:{craft:0},sk:{craft:5},d:'Защищают руки и помогают в ремесле.',tier:0},
 'Сапоги скорохода':{n:'Сапоги скорохода',cat:'armor',slot:'legs',price:230,stat:{agi:.9,end:.2},d:'Лёгкие сапоги для долгих дорог.',tier:1},
 'Амулет удачи':{n:'Амулет удачи',cat:'acc',slot:'acc',price:260,stat:{luck:1.2},d:'Маленький амулет, который приносит удачу.',tier:1},
 'Кольцо красноречия':{n:'Кольцо красноречия',cat:'acc',slot:'acc',price:300,stat:{cha:1},sk:{trade:3},d:'Придаёт речи убедительности.',tier:1},
 'Книга по магии':{n:'Книга по магии',cat:'book',price:150,sk:{magic:5},d:'Конспекты магических школ. Используется при изучении магии.',tier:1},
 'Учебник грамоты':{n:'Учебник грамоты',cat:'book',price:60,sk:{lit:5,math:2},d:'Буквы, цифры и первые тексты.',tier:0},
 'Зелье лечения':{n:'Зелье лечения',cat:'cons',price:70,heal:25,d:'Расходник: восстанавливает здоровье.',tier:0},
 'Шкура зверя':{n:'Шкура зверя',cat:'trophy',price:20,d:'Трофей с охоты.',tier:0},
 'Клык горного волка':{n:'Клык горного волка',cat:'trophy',price:30,d:'Трофей с горного волка.',tier:0},
 'Редкая трава':{n:'Редкая трава',cat:'mat',price:25,d:'Травы для лекарей и алхимиков.',tier:0},
 'Магический кристалл':{n:'Магический кристалл',cat:'mat',price:90,d:'Материал для магических предметов.',tier:1},
 'Древний артефакт':{n:'Древний артефакт',cat:'trophy',price:220,d:'Редкая находка из руин.',tier:2}};
const ITEMS_DB_KEYS=Object.keys(ITEMS_DB);
const itemOf=n=>ITEMS_DB[n]||{n,cat:'trophy',price:180,d:'Предмет без описания.'};
const eqPower=c=>{const t={};for(const sl in (c.eq||{})){const n=c.eq[sl];if(!n)continue;const d=itemOf(n);for(const k in (d.stat||{}))t[k]=(t[k]||0)+d.stat[k];for(const k in (d.sk||{}))t[k]=(t[k]||0)+d.sk[k]}return t};
const eqStat=(c,k)=>(c.eqS||{})[k]||0;
function eqSync(c){c.eqS=eqPower(c);c.eqM=0;for(const sl in (c.eq||{})){const n=c.eq[sl];if(n&&itemOf(n).mana)c.eqM+=itemOf(n).mana}}
function equip(c,name){const d=itemOf(name);if(!d.slot)return alert('Этот предмет нельзя надеть');if(!c.items.includes(name))return;
 if(d.req){for(const k in d.req)if(SKV(c,k)<d.req[k])return alert('Не хватает навыка для «'+d.n+'»')}
 c.eq=c.eq||{};const old=c.eq[d.slot];if(old)c.items.push(old);c.items.splice(c.items.indexOf(name),1);c.eq[d.slot]=name;eqSync(c);say('Надето: '+d.n+' ('+SLOTS[d.slot]+').')}
function unequip(c,slot){const n=(c.eq||{})[slot];if(!n)return;c.items.push(n);c.eq[slot]=null;eqSync(c);say('Снято: '+itemOf(n).n+'.')}
function useItem(c,name){const d=itemOf(name);if(!c.items.includes(name)||d.cat!='cons')return;if(d.heal){c.hp=C(c.hp+d.heal,0,100)}c.items.splice(c.items.indexOf(name),1);say('Использовано: '+d.n+'.')}
const SOC=[['приключенцы',280],['влиятельные',1500],['бедняки',20],['крестьяне',60],['ремесленники',150],['торговцы',350],['воины',250],['дворяне',900],['маги',400]];
const TRAITS=['крепкое здоровье','слабое здоровье','острый ум','сильное тело','обаяние','везучесть','большой запас маны'];
const TAL=[['magic','талант к магии'],['sword','талант к мечу'],['craft','талант к ремеслу'],['trade','торговая жилка'],['med','талант к медицине']];
const LIFE={'человек':[60,80],'эльф':[200,300],'дварф':[120,180],'зверолюд':[55,75],'демон':[400,800]};
const SK={magic:'Магия',sg:'Стиль Бога Меча',sw:'Стиль Бога Воды',sn:'Стиль Бога Севера',craft:'Ремесло',trade:'Торговля',med:'Медицина',lit:'Грамота'};
Object.assign(SK,{math:'Математика',hist:'История и география',lang:'Языки',dip:'Дипломатия',war:'Военное дело',alch:'Алхимия'});
const ST={int:'Интеллект',str:'Сила',agi:'Ловкость',end:'Выносливость',cha:'Харизма',luck:'Удача'};
const TABS=['👤 Персонаж','📅 Действия','👪 Семья','📖 Навыки','🗺 Карта','🎒 Инвентарь','📜 История','🌳 Родословная','🤝 Связи','💰 Экономика','⚒ Работа','📚 Образование','⚔ Гильдия','🛒 Лавка'];
let G=null,tab=0,sel={},story='';
const mk=(n,g,race,birth,tr,tal)=>({name:n,g,race,birth,traits:tr,talent:tal});
function stats(tr){const s={};for(const k in ST)s[k]=R(3,8);
 if(tr.includes('острый ум'))s.int+=4;if(tr.includes('сильное тело'))s.str+=4;if(tr.includes('обаяние'))s.cha+=4;if(tr.includes('везучесть'))s.luck+=4;return s}
function person(p,regIdx,social,money,parents,fam){
 const sk={};for(const k in SK)sk[k]=0;
 return {...p,sibs:p.sibs||[],par:p.par||[],rom:p.rom||[],eq:p.eq||{head:null,body:null,hands:null,legs:null,acc:null,weapon:null},reg:regIdx,social,money,parents,fam,st:stats(p.traits),sk,hp:p.traits.includes('крепкое здоровье')?100:p.traits.includes('слабое здоровье')?70:90,
 quals:[],ed:{at:null,yr:0,g:0,fails:0,arr:0,low:0,sch:0,hist:[]},gl:null,bank:0,props:[],jxs:{},debt:0,hunger:0,energy:100,rep:0,items:[],spouse:null,kids:[],friends:[],job:null,ill:null,injury:null,alive:true,life:R(...LIFE[p.race])}}
function newLife(o={}){
 USED={};
 const regIdx=o.reg>=0?+o.reg:R(0,REG.length-1),race=o.race||P(REG[regIdx].r),s=o.soc>=0?SOC[+o.soc]:P(SOC),year=R(380,420);
 const tr=[P(TRAITS)];if(Math.random()<.4)tr.push(P(TRAITS));const tal=(o.tal==='r'||o.tal==null)?(Math.random()<.6?P(TAL)[0]:null):(o.tal||null);
 const sn=o.fam||newSur(race),fam='Дом '+sn,gg=o.g||P(['М','Ж']);USED['s:'+sn]=1;
 const parents=[];
 const c=person(mk(o.name||npcFirst(race,sn,gg),gg,race,year,[...new Set(tr)],tal),regIdx,s[0],s[1]*R(5,15)/10,parents,fam);
 c.sn=sn;c.pers=o.pers&&o.pers.length?o.pers:randPers();c.face=o.face&&o.face.hc!=null?o.face:randFace(race,gg);c.look={hair:HAIR[c.face.hc],eyes:EYES[c.face.ec]};SOCB(c);USED[fn(c)]=1;c.par=[mkNPC(race,{sn,g:'М',age:R(20,40),year,rel:'отец'}),mkNPC(race,{sn,g:'Ж',age:R(20,38),year,rel:'мать'})];c.par.forEach(p=>{p.face=kidFace(c.face,c.face,race,p.g);p.reg=regIdx;p.alive=true;p.cash=Math.round(c.money*R(5,15)/10);p.lvl=R(2,4)});c.parents=c.par.map(p=>fn(p)+' ('+p.rel+')');
 G={used:USED,griefQ:[],talkQ:[],bornEd:null,ledger:[],y0:year,flags:{log:[],sup:0,sup2:0},sdone:{},year,c,lineage:[],fam:{name:fam,wealth:c.money,rep:0},log:[],world:{rulers:{},wars:[],hist:[],price:{},state:{}},gen:1};
 G.known={};G.world.owner={};seeRegion(c.reg);G.ledger.push({y:G.year,w:'Средства семьи при рождении',a:c.money,b:c.money});REG.forEach(r=>G.world.rulers[r.n]=P(['Король Ферас','Королева Ариэль','Лорд Хальд','Император Ном','Князь Эйрон']));
 G.log.push(G.year+': родился '+c.name+' ('+c.race+'), '+REG[regIdx].n+', семья: '+c.social);
 story='Ты родился в год '+G.year+'. '+REG[regIdx].k+', '+REG[regIdx].n+'. Семья — '+c.social+' ('+fam+').'}
const age=c=>G.year-c.birth,cost=c=>age(c)<15?0:Math.round(25+age(c));
function gain(c,k,x){let m=(1+c.st.int/30)*traitM(c,k);if(c.talent&&((k=='magic'&&c.talent=='magic')||(k[0]=='s'&&k.length==2&&c.talent=='sword')||c.talent==k))m*=1.5;
 if(k=='magic'&&c.traits.includes('большой запас маны'))m*=1.3;if(k=='magic'&&eqStat(c,'int')>0)m*=1+Math.min(.3,eqStat(c,'int')/10);if(k[0]=='s'&&k.length==2&&(c.eqS&&c.eqS.str||0)>0)m*=1+Math.min(.25,eqStat(c,'str')/12);
 const v=Math.round(x*m*(.7+Math.random()*.6));c.sk[k]+=v;return v}
const A=[
{id:'play',n:'Играть и познавать мир',a:0,t:6,m:0,e:5,r:.01,f:c=>{c.st.agi+=.3;return'Ты играл и исследовал дом.'}},
{id:'lit',n:'Обучение грамоте',a:3,t:4,m:5,e:10,r:0,f:c=>'Грамота +'+gain(c,'lit',6)},
{id:'magic',n:'Изучение магии',a:3,t:5,m:30,e:25,r:.04,f:c=>{let r='Магия +'+gain(c,'magic',9);c.st.int+=.2;if(Math.random()<.05){c.hp-=15;r+=' Неудачное заклинание ранило тебя.'}return r}},
{id:'sg',n:'Тренировка: Стиль Бога Меча',a:6,t:4,m:20,e:30,r:.06,f:c=>{c.st.str+=.2;return'Бог Меча +'+gain(c,'sg',9)}},
{id:'sw',n:'Тренировка: Стиль Бога Воды',a:6,t:4,m:20,e:30,r:.05,f:c=>{c.st.agi+=.2;return'Бог Воды +'+gain(c,'sw',9)}},
{id:'sn',n:'Тренировка: Стиль Бога Севера',a:6,t:4,m:20,e:30,r:.06,f:c=>{c.st.end+=.2;return'Бог Севера +'+gain(c,'sn',9)}},
{id:'phys',n:'Физическая подготовка',a:5,t:3,m:0,e:30,r:.03,f:c=>{c.st.str+=.4;c.st.end+=.4;return'Тело стало крепче.'}},
{id:'work',n:'Подёнщина (случайная работа)',a:12,t:6,m:0,e:35,r:.02,f:c=>{const x=Math.round((60+(c.st.str+eqStat(c,'str'))*3+c.sk.craft*.5+c.st.int*2)*(has(c,'трудолюбивый')?1.15:1)*(has(c,'жадный')?1.08:1));c.money+=x;c.sk.craft+=2;return'Заработано '+x+' серебра.'}},
{id:'craft',n:'Ремесло',a:10,t:4,m:5,e:20,r:.02,f:c=>{const x=Math.round(30+c.sk.craft*.6);c.money+=x;return'Ремесло +'+gain(c,'craft',7)+', доход '+x}},
{id:'trade',n:'Торговля',a:14,t:5,m:50,e:20,r:.08,f:c=>{const x=Math.round((c.sk.trade*.8+c.st.cha*4+c.st.luck*2)*(Math.random()*2.2-.5)+40+(has(c,'хитрый')?25:0));c.money+=x;gain(c,'trade',6);return'Торговля: '+(x>=0?'+':'')+(x-0)+' (сделка с исходом).'}},
{id:'med',n:'Изучение медицины',a:10,t:4,m:25,e:20,r:.01,f:c=>'Медицина +'+gain(c,'med',8)},
{id:'friends',n:'Общение с друзьями',a:4,t:2,m:5,e:5,r:0,f:c=>{if(has(c,'замкнутый')&&Math.random()<.35)return'Ты предпочёл одиночество — новых знакомств не вышло.';const f=c.friends.length&&Math.random()<(has(c,'общительный')?.45:.6)?P(c.friends):null;if(f){f.lvl+=1;return'Дружба с '+fn(f)+' крепче.'}const n=mkNPC(c.race,{rel:'друг'});c.friends.push(n);c.st.cha+=.2;return'Новый друг: '+fn(n)}},
{id:'travel',n:'Путешествие',a:15,t:5,m:80,e:35,r:.12,f:c=>{const o=REG.map((r,i)=>i).filter(i=>i!=c.reg);c.reg=P(o);c.st.luck+=.2;return'Ты переехал в '+REG[c.reg].n+'.'}},
{id:'quest',n:'Выполнение заданий гильдии',a:14,t:5,m:10,e:40,r:.15,f:c=>{const p=(c.sk.sg+c.sk.sw+c.sk.sn+c.sk.magic)/60+c.st.str*.05+c.st.luck*.03;if(Math.random()<.45+p/6){const x=R(60,180);c.money+=x;c.rep+=2;return'Задание выполнено: +'+x+' серебра, репутация растёт.'}c.hp-=R(10,30);c.rep-=1;return'Задание провалено, ты получил раны.'}},
{id:'rest',n:'Отдых',a:0,t:3,m:0,e:-40,r:0,f:c=>{c.hp=C(c.hp+10);return'Ты отдохнул.'}},
{id:'chores',n:'Помощь семье и разовые подработки',a:6,t:2,m:0,e:8,r:0,f:c=>{const x=Math.round(R(5,12)*PI(c));c.money+=x;return'Небольшая помощь по хозяйству: +'+x+' С.'}},
{id:'job',get n(){return'⚒ Работа по профессии: '+pj().n},a:12,ok:c=>!!c.job&&!(c.ed&&c.ed.at),get t(){return pj().t},m:0,get e(){return pj().e},get r(){return pj().risk||.02},f:c=>JOBF(c)},
{id:'buys',n:'Купить посох (300)',a:10,t:1,m:300,e:0,r:0,f:c=>{c.items.push('посох');return'Куплен посох: надень его во вкладке «Инвентарь».'}},
{id:'buym',n:'Купить меч (300)',a:10,t:1,m:300,e:0,r:0,f:c=>{c.items.push('меч');return'Куплен меч: надень его во вкладке «Инвентарь».'}}];
['work','craft','trade'].forEach(id=>{A.find(a=>a.id==id).ok=c=>!(c.ed&&c.ed.at)});A.find(a=>a.id=='quest').ok=()=>false;
const timeUsed=()=>Object.values(sel).reduce((s,a)=>s+a.t,0)+studyT()+questT();
function toggle(id){const a=A.find(x=>x.id==id);if(sel[id])delete sel[id];else{if(timeUsed()+a.t>12)return alert('Не хватает времени: максимум 12 месяцев.');sel[id]=a}draw()}
const POOL=[
{n:'Война',w:.05,reg:1,f:(c,r)=>{G.world.state[r]='война';if(c.sex!==0&&age(c)>=16&&Math.random()<.2){c.hp-=R(15,35);return'Война в '+r+': ты ранен в бою.'}c.money*=.8;return'Война в '+r+' разорила округу.'}},
{n:'Эпидемия',w:.05,reg:1,f:(c,r)=>{if(Math.random()<.3-c.sk.med/400){c.ill='лихорадка';c.hp-=20;return'Эпидемия в '+r+': ты заразился.'}return'Эпидемия в '+r+' обошла тебя стороной.'}},
{n:'Неурожай',w:.04,reg:1,f:(c,r)=>{c.money=Math.round(c.money*.92);return'Неурожай в '+r+': припасы подорожали, кошелёк стал легче.'}},
{n:'Смена правителя',w:.06,reg:1,f:(c,r)=>{const o=G.world.rulers[r];G.world.rulers[r]=P(['Король Дарий','Королева Мирей','Лорд Кальт','Регент Эйрон','Император Орст']);return'В '+r+' сменился правитель: '+o+' → '+G.world.rulers[r]+'.'}},
{n:'Налоги',w:.08,reg:1,f:(c,r)=>{const x=Math.round(c.money*.1);c.money-=x;return'Новые налоги: −'+x+' серебра.'}},
{n:'Урожайный год',w:.06,reg:1,f:(c,r)=>{c.money+=40;return'Урожайный год в '+r+': цены упали, +40 серебра.'}},
{n:'Встреча',w:.12,f:c=>{const n=mkNPC(c.race,{rel:'знакомый'});c.friends.push(n);return'Случайная встреча: ты подружился с '+fn(n)+'.'}},
{n:'Находка',w:.06,f:c=>{const x=R(20,150);c.money+=x;return'Ты нашёл кошелёк с '+x+' серебра.'}},
{n:'Несчастье',w:.06,f:c=>{c.hp-=R(8,25);c.injury='травма';return'Несчастный случай: ты получил травму.'}},
{n:'Набег',w:.05,f:(c,r)=>{if(Math.random()<.3+pw(c)*.08){c.rep+=2;return'Налётчики напали на '+r+', но ты помог отбить набег. Репутация +2.'}c.money*=.8;c.hp-=R(5,20);return'Налётчики разграбили '+r+': ты потерял часть денег и здоровья.'}},
{n:'Пожар',w:.04,f:c=>{const x=Math.min(c.money,R(10,60));c.money-=x;return'Пожар уничтожил часть имущества: −'+x+' серебра.'}},
{n:'Нашествие монстров',w:.04,f:(c,r)=>{if(Math.random()<.4+pw(c)*.06){c.money+=50;return'Монстры у '+r+' разбиты — ты получил награду 50 серебра.'}c.hp-=R(10,25);return'Монстры напали на окрестности '+r+', ты ранен.'}},
{n:'Кража',w:.05,f:c=>{const x=Math.round(c.money*.15);c.money-=x;return'Вор обчистил тебя на '+x+' серебра.'}},
{n:'Наставник',w:.05,f:c=>{const k=P(['magic','sg','sw','sn','craft','trade','med']);return'Странник поделился опытом: '+SK[k]+' +'+gain(c,k,8)}},
{n:'Мана-шторм',w:.02,f:c=>{c.sk.magic+=5;c.hp-=8;return'Мана-шторм: магия +5, но ты истощён.'}}];
const pw=c=>(c.sk.sg+c.sk.sw+c.sk.sn)/40+c.sk.magic/50+c.st.str/10+c.st.agi/15+eqStat(c,'str')/3+(c.eqS&&c.eqS.sg?.2:0)+(has(c,'смелый')?.6:0)-(has(c,'трусливый')?.8:0);
const hit=(c,a,b)=>{const d=R(a,b);c.hp-=d;return d};
const EVT={
bandit:{a:8,t:'🗡 На дороге тебя окружили разбойники и требуют кошелёк!',o:[
['Сражаться',c=>{if(Math.random()<.3+pw(c)*.1){const x=R(40,140);c.money+=x;c.rep+=2;gain(c,'sg',6);return'Разбойники разогнаны, добыча '+x+' серебра, репутация растёт.'}const d=hit(c,15,40);c.money*=.7;return'Разбойники одолели тебя: −'+d+' здоровья и треть денег.'}],
['Бежать',c=>Math.random()<.35+c.st.agi*.03+(has(c,'трусливый')?.15:0)?'Ты ускользнул.':(c.money*=.75,'Ты бежал, но потерял часть денег.')],
['Откупиться (100)',c=>{if(c.money>=100){c.money-=100;return'Ты отдал 100 серебра и ушёл целым.'}const d=hit(c,10,25);c.money=0;return'Денег не хватило — ограбили и избили (−'+d+').'}]]},
monster:{a:10,t:'🐺 В лесу на тебя напал монстр!',o:[
['Сражаться',c=>{if(Math.random()<.3+pw(c)*.1){c.rep+=1;c.money+=R(20,80);return'Монстр повержен, трофеи проданы.'}return'Монстр ранил тебя: −'+hit(c,15,40)}],
['Колдовать',c=>{if(Math.random()<.2+c.sk.magic/150){gain(c,'magic',8);return'Заклинание сработало, магия растёт.'}return'Заклинание не удалось: −'+hit(c,10,25)}],
['Спрятаться',c=>Math.random()<.5+c.st.luck*.03?'Монстр прошёл мимо.':'Тебя нашли: −'+hit(c,10,20)]]},
raid:{a:6,t:'🔥 Налётчики напали на твоё поселение!',o:[
['Защищать дом',c=>{if(Math.random()<.3+pw(c)*.1){c.rep+=3;return'Ты отстоял дом, соседи тебя уважают.'}c.money*=.6;return'Дом разграблен, ты ранен: −'+hit(c,10,30)}],
['Бежать с семьёй',c=>{c.money*=.8;return'Вы спаслись, но потеряли часть имущества.'}]]},
patron:{a:12,t:'👑 Знатный господин предлагает тебе службу.',o:[
['Принять',c=>{c.money+=180;c.rep+=1;return'Служба принесла 180 серебра.'}],
['Отказаться',c=>{c.rep+=1;c.st.cha+=.3;return'Ты сохранил независимость.'}]]},
tourney:{a:12,t:'🏆 В городе турнир бойцов. Взнос 30 серебра.',o:[
['Участвовать',c=>{if(c.money<30)return'Нет денег на взнос.';c.money-=30;if(Math.random()<.2+pw(c)*.1){c.money+=200;c.rep+=3;return'Победа! Приз 200 серебра и слава.'}hit(c,5,15);return'Ты проиграл, но набрался опыта.'}],
['Смотреть',c=>'Ты посмотрел бои со стороны.']]},
teacher:{a:3,t:'🧙 Странствующий маг предлагает учить тебя за 50 серебра.',o:[
['Согласиться',c=>{if(c.money<50)return'Денег не хватило.';c.money-=50;return'Магия +'+gain(c,'magic',25)}],
['Отказаться',c=>'Маг ушёл своей дорогой.']]}};
function resolveEv(i){const c=G.c,id=G.ev.id,e=evOf(id),op=evO(e)[i],b2=c.money,t0=evT(e),r2=op[1](c);
 if(Math.abs(c.money-b2)>=.01)led('Событие: '+t0.replace(/^\S+\s/,'').slice(0,30),c.money-b2);
 story+='\n\n'+t0+'\n→ '+op[0]+': '+r2;if(e.ch){G.sdone[id]=G.year;G.flags.log.push({y:G.year,n:e.n,c:op[0],r:r2})}
 G.ev=null;if(c.hp<=0)return die();autosave();draw()}
function endYear(){
 const c=G.c,acts=Object.values(sel),out=[];
 let e=100-studyE(c),hurt=0;
 for(const a of acts){if(a.ok&&!a.ok(c)){out.push('✗ «'+a.n+'»: сейчас недоступно (учёба или ограничения).');continue}if(c.money<a.m){out.push('✗ «'+a.n+'»: не хватило денег.');continue}
  c.money-=a.m;if(a.m)led('Расход: '+a.n,-a.m);e-=a.e*(has(c,'ленивый')?1.25:has(c,'трудолюбивый')?.9:1);const bad=Math.random()<a.r*(e<30?2:1)*(has(c,'осторожный')?.7:1)*(has(c,'импульсивный')||has(c,'любознательный')?1.25:1);{const b0=c.money,r0=a.f(c),d0=c.money-b0;if(Math.abs(d0)>=.01)led((d0>0?'Доход: ':'Расход: ')+a.n,d0);out.push('• '+a.n+': '+r0)}
  if(bad){c.hp-=R(5,20);hurt=1;out.push('  ⚠ риск: в ходе занятия ты пострадал.')}}
 e-=guildYear(c,out);fin(c,out);G.fam.wealth=c.money;
 if(SHORT){c.hp-=5;out.push('Денег на жизнь не хватает: часть расходов взята в долг.')}
 if(e<20){c.hp-=8;out.push('Крайняя усталость подрывает здоровье.')}
 if(c.ill&&Math.random()<.5+c.sk.med/300){c.ill=null;out.push('Болезнь прошла.')}else if(c.ill)c.hp-=10;
 if(c.injury&&Math.random()<.6){c.injury=null}
 if(!hurt&&c.hp<100)c.hp=C(c.hp+8+c.st.end/3);
 c.energy=C(e,0,100);eduYear(c,out);c.kids.forEach(k=>kidLife(k,c,out,0));
 const rn=REG[c.reg].n;
 POOL.forEach(ev=>{if(Math.random()<ev.w*stm(ev.n,rn)){const b1=c.money,t=ev.f(c,rn),d1=c.money-b1;if(Math.abs(d1)>=.01)led('Событие: '+ev.n,d1);if(PM[ev.n])bumpPrice(rn,PM[ev.n]);out.push('✦ '+t);G.world.hist.push(G.year+': '+t)}});
 if(false){const tr=[P([...c.traits,...TRAITS])];const kg=P(['М','Ж']),kid=mk(npcFirst(c.race,c.sn,kg),kg,c.race,G.year,tr,Math.random()<.4?P(TAL)[0]:null);kid.sn=c.sn;kid.pers=[Math.random()<.5&&c.pers.length?P(c.pers):P(PERS)];kid.face=kidFace(c.face,c.spouse&&c.spouse.face,c.race,kid.g);kid.look={hair:HAIR[kid.face.hc],eyes:EYES[kid.face.ec]};c.kids.push(kid);out.push('👶 Родился ребёнок: '+fn(kid)+'.');G.log.push(G.year+': у '+c.name+' родился '+fn(kid))}
 if(c.spouse&&Math.random()<.01+(G.year-c.spouse.birth)/2000){out.push('Умер(ла) твой супруг(а) '+fn(c.spouse)+'.');G.log.push(G.year+': умер(ла) супруг(а) '+c.name);c.exSp=c.spouse;c.spouse=null;killRel(c,c.exSp,c.exSp.g=='М'?'муж':'жена',causeFor(c.exSp,'взрослый'))}
 if(has(c,'жадный')&&Math.random()<.2)c.rep-=1;if(has(c,'щедрый')&&Math.random()<.25&&c.money>20){c.rep+=1;c.money-=15;led('Пожертвования (щедрость)',-15)}
 c.friends.forEach(f=>{if(f.lvl>=3&&(f.cash||0)>=60&&Math.random()<.1){f.cash-=30;c.money+=30;led('Подарок от друга: '+fn(f),30);out.push('🤝 '+fn(f)+' помог тебе деньгами: +30.')}});
 c.friends=c.friends.filter(f=>{if(Math.random()<.003+Math.max(0,G.year-f.birth-45)*.004){out.push('☠ Умер твой знакомый '+fn(f)+'.');return false}return true});
 c.friends.forEach(f=>{if(Math.random()<.05)f.job=P(JOBS);f.cash=Math.max(0,(f.cash==null?R(20,150):f.cash)+Math.round(R(-12,40)*PI(c)))});
 for(const k in ST)c.st[k]=Math.min(20,c.st[k]);seeRegion(c.reg);worldYear();G.year++;sel={};
 const a=age(c),dead=c.hp<=0||a>=c.life||Math.random()<(a<2?.04:a<14?.006:a<50?.003:.03*(a/c.life));
 out.push('— Наступил '+G.year+' год, тебе '+age(c)+'. —');
 G.log.push(G.year-1+': '+out.filter(x=>x[0]=='✦').join(' ').slice(0,200));
 story=out.join('\n');
 if(dead)return die();
 {const chn=nextChapter(c);if(chn)G.ev={id:chn};else if(Math.random()<.35){const ok=Object.keys(EVT).filter(k=>age(c)>=EVT[k].a&&(!EVT[k].need||EVT[k].need(c)));if(ok.length)G.ev={id:P(ok)}}}
 autosave();tab=0;draw();const sE=document.getElementById('story');sE.scrollIntoView&&sE.scrollIntoView({behavior:'smooth'})}
function die(){const c=G.c;c.alive=false;
 G.lineage.push({name:fn(c),g:c.g,face:c.face,race:c.race,birth:c.birth,death:G.year-1,gen:G.gen,money:Math.round(c.money),top:topSkill(c),fam:G.fam.name,rep:c.rep});
 G.log.push(G.year-1+': умер '+c.name+' в возрасте '+(G.year-1-c.birth));
 let pool=(c.kids||[]).filter(k=>k.alive!==false),kind='kids';if(!pool.length){pool=(c.sibs||[]).filter(x=>x.alive!==false).slice();kind='sibs'}if(!pool.length){pool=[distantRel(c),distantRel(c)];kind='far'}
 G.heirPool=pool;G.heirKind=kind;story+='\n☠ '+fn(c)+(kind=='kids'?' умер. Выбери наследника.':kind=='sibs'?' умер бездетным. Дело рода продолжит брат или сестра.':' умер бездетным. Прямых наследников нет, род продолжат дальние родственники.');G.heir=true;draw()}
function distantRel(c){const g=P(['М','Ж']),nm=npcFirst(c.race,c.sn,g),face=kidFace(c.face,c.face,c.race,g);return{name:nm,sn:c.sn,g,race:c.race,birth:G.year-1-R(8,24),traits:[P(TRAITS)],talent:Math.random()<.4?P(TAL)[0]:null,pers:randPers(),face,look:{hair:HAIR[face.hc],eyes:EYES[face.ec]},iq:R(35,80),quals:[],lvl:2,rel:g=='М'?'племянник':'племянница'}}
function relParents(p){return G.heirKind=='sibs'?(p.par||[]).map(x=>({...x})):[{name:p.name,sn:p.sn,g:p.g,face:p.face,race:p.race,birth:p.birth,pers:p.pers||[],job:'—',cash:0,lvl:3,alive:false,died:G.year-1,rel:p.g=='М'?'дядя':'тётя',reg:p.reg}]}
function topSkill(c){const e=Object.entries(c.sk).sort((a,b)=>b[1]-a[1])[0];return e&&e[1]>0?SK[e[0]]:'нет'}
function pickHeir(i){const p=G.c,pool=G.heirPool||p.kids,k=pool[i],n=person({...k},p.reg,p.social,Math.round(p.money*(1/Math.max(1,pool.length))*.9+p.money*.1),[fn(p)+' (родитель)'],G.fam.name);
 for(const s in p.sk)n.sk[s]=Math.round(p.sk[s]*.1);n.items=allItemsOf(p);n.rep=Math.round(p.rep/2);
 n.friends=[];n.pers=[...new Set([P(p.pers&&p.pers.length?p.pers:PERS),P(PERS)])];n.par=(G.heirKind||'kids')=='kids'?heirParents(p):relParents(p);if(!n.look)n.look={hair:HAIR[n.face.hc],eyes:EYES[n.face.ec]};n.parents=n.par.map(x=>fn(x)+' ('+x.rel+')');n.quals=[...(k.quals||[])];n.sk.lit+=Math.round(k.litx||0);n.gl=null;n.bank=Math.round((p.bank||0)/Math.max(1,pool.length)*10)/10;n.props=p.props||[];n.debt=Math.round((p.debt||0)/Math.max(1,pool.length));n.jxs={};G.c=n;G.gen++;G.ledger.push({y:G.year,w:'Наследство от '+fn(p)+(n.props.length?' (и имущество)':''),a:n.money,b:n.money});G.heir=false;G.heirPool=null;G.heirKind=null;G.c.sibs=pool.filter((_,j)=>j!=i);G.c.kids=[];
 story='Теперь ты играешь за '+n.name+', наследника дома '+G.fam.name+'. Поколение '+G.gen+'.';G.log.push(G.year+': наследник '+n.name);autosave();tab=0;draw()}
const bar=(v,k='')=>'<div class="bar"><i class="'+k+'" style="width:'+C(v)+'%"></i></div>';
const SM={'война':.2,'смута':.1,'оккупация':.25,'процветание':-.1,'мир':0};
const stm=(n,rn)=>{const s=(G.world.state||{})[rn],bad=s=='война'||s=='смута'||s=='оккупация';if(n=='Война'||n=='Набег'||n=='Нашествие монстров')return bad?2.2:s=='процветание'?.5:1;if(n=='Урожайный год')return s=='процветание'?2:1;return 1};
const evOf=id=>EVT[id]||STORY[id],evT=e=>typeof e.t=='function'?e.t():e.t,evO=e=>typeof e.o=='function'?e.o():e.o;
const setSt=(i,v)=>{G.world.state[REG[i].n]=v},FL=()=>G.flags,RN=()=>REG[FL().R!=null?FL().R:G.c.reg].n;
function endSiege(txt){const f=FL(),R0=f.R,rn=REG[R0].n;f.held=(f.sup||0)>=4;if(f.held){return txt+' Город устоял!'}G.world.rulers[rn]=P(['Захватчик Дарк','Лорд Вейнар','Генерал Ормунд']);setSt(R0,'оккупация');G.world.owner[R0]=P(ADJ[R0]);bumpPrice(rn,.3);return txt+' Город пал, власть перешла к захватчикам.'}
const STORY={
s1:{ch:1,n:'Слухи о границе',w:c=>G.year-G.y0>=8&&age(c)>=8,t:()=>'📜 Купцы шепчутся: два владыки стягивают войска к границам региона «'+REG[G.c.reg].n+'». Ополчение собирает людей, торговцы запасаются зерном, а некоторые семьи уже грузят повозки.',o:()=>[
 ['Записаться в ополчение',c=>{FL().R=c.reg;setSt(c.reg,'смута');if(age(c)<14){FL().stance='neutral';return'Тебя не взяли — слишком мал. Ты помогал носить воду.'}FL().stance='militia';FL().sup+=2;c.rep+=1;gain(c,'sg',8);return'Ты записался в ополчение: опыт и уважение земляков.'}],
 ['Закупить припасы на продажу (60 С)',c=>{FL().R=c.reg;setSt(c.reg,'смута');if(c.money<60){FL().stance='neutral';return'Денег на закупку не хватило.'}c.money-=60;FL().stance='trade';FL().sup+=1;return'Ты закупил зерно и припасы. Война может сделать их золотыми.'}],
 ['Уехать из региона (40 С)',c=>{FL().R=c.reg;setSt(c.reg,'смута');c.money-=Math.min(40,c.money);if(c.ed.at)dropout(c,1);if(c.gl)c.gl.act=[];c.reg=P(REG.map((r,i)=>i).filter(i=>i!=c.reg));if(c.gl)c.gl.breg=-1;FL().stance='flee';return'Ты уехал в '+REG[c.reg].n+'.'}],
 ['Не вмешиваться',c=>{FL().R=c.reg;setSt(c.reg,'смута');FL().stance='neutral';return'Ты решил переждать.'}]]},
s2:{ch:1,n:'Осада',w:c=>G.sdone.s1!=null&&G.year>=G.sdone.s1+3,t:()=>{const s=FL().stance;return'⚔ Враг у стен города в регионе «'+RN()+'». '+(s=='militia'?'Тебя ставят на стену рядом с ополченцами.':s=='trade'?'Караваны встали, цены на хлеб растут день ото дня.':s=='flee'?'Из безопасного места ты слышишь, что осада началась.':'Город живёт в тревоге, лавки закрыты.')},o:()=>[
 ['Встать на защиту',c=>{if(c.reg!=FL().R)return endSiege('Ты слишком далеко и ничем не помог.');if(Math.random()<.4+pw(c)*.06){FL().sup+=2;c.rep+=3;return endSiege('Ты сражался на стенах и многих спас.')}FL().sup+=1;c.hp-=R(10,30);return endSiege('Ты сражался, но был ранен.')}],
 ['Помогать раненым',c=>{FL().sup+=1+(c.sk.med>=15?1:0);c.rep+=1;gain(c,'med',6);return endSiege('Ты выхаживал раненых.')}],
 ['Вывести людей из города (−30 С)',c=>{c.rep+=1;c.money-=Math.min(30,c.money);return endSiege('Ты помог людям уйти.')}],
 ['Переждать',c=>{c.rep-=1;if(FL().stance=='trade'){c.money+=40;return endSiege('Ты нажился на дефиците (+40 С), но слава пострадала.')}return endSiege('Ты переждал осаду.')}]]},
s3:{ch:1,n:'Последствия',w:c=>G.sdone.s2!=null&&G.year>=G.sdone.s2+3,t:()=>FL().held?'🏰 Город устоял. Совет благодарит защитников и раздаёт награды.':'🏚 Город пал. Новая власть собирает дань, по ночам слышны шёпоты о сопротивлении.',o:()=>FL().held?[
 ['Принять награду города (+150 С)',c=>{c.money+=150;c.rep+=1;setSt(FL().R,'мир');return'Совет выдал тебе 150 С.'}],
 ['Попросить землю вместо денег',c=>{setSt(FL().R,'мир');if(age(c)<18){c.money+=50;return'Землю отложили до совершеннолетия, пока выдали 50 С.'}c.props.push({k:'land',n:'Участок земли',v:Math.round(400*PI(c)),reg:c.reg,staff:[],since:G.year});c.rep+=1;return'Совет передал тебе участок земли.'}],
 ['Отказаться и уйти в странствия',c=>{c.rep+=3;FL().hero=1;setSt(FL().R,'мир');return'Твой отказ добавил тебе славы.'}]]:[
 ['Примкнуть к повстанцам',c=>{FL().rebel=1;FL().sup2+=1;c.rep+=1;c.hp-=R(0,10);return'Ты связался с подпольем.'}],
 ['Сотрудничать с новой властью (+120 С)',c=>{FL().collab=1;c.money+=120;c.rep-=3;return'Тебе заплатили, но соседи отвернулись.'}],
 ['Затаиться',c=>'Ты опустил голову и пережил смутное время.']]},
s4:{ch:1,n:'Перелом',w:c=>G.sdone.s3!=null&&G.year>=G.sdone.s3+4,t:()=>FL().rebel?'🔥 Подполье готовит восстание. Ждут только твоего слова.':FL().collab?'⚖ Новая власть требует больше налогов, а люди ропщут.':FL().held?'🌾 Регион восстанавливается, но ему не хватает денег и рук.':'🌫 Жизнь тянется в страхе, но кое-кто строит планы.',o:()=>FL().rebel?[
 ['Поднять восстание',c=>{if(Math.random()<.3+FL().sup2*.1+pw(c)*.05+Math.max(0,c.rep)*.01){FL().free=1;setSt(FL().R,'мир');delete G.world.owner[FL().R];G.world.rulers[REG[FL().R].n]=P(['Освободитель Артен','Народный совет','Лорд Хэйвен']);c.rep+=4;return'Восстание победило! Захватчики изгнаны.'}c.hp-=R(15,35);setSt(FL().R,'война');FL().crushed=1;c.rep-=1;return'Восстание подавлено, ты ранен.'}],
 ['Отложить: время не пришло',c=>'Ты решил ждать.']]:FL().collab?[
 ['Войти в совет новой власти (+150 С)',c=>{c.money+=150;c.rep-=3;FL().puppet=1;return'Ты получил место и деньги, но потерял друзей.'}],
 ['Раскаяться и помогать людям (−60 С)',c=>{c.money-=Math.min(60,c.money);c.rep+=4;return'Люди простили тебя.'}]]:[
 ['Вложить в восстановление (−100 С)',c=>{if(c.money<100)return'Не хватило средств.';c.money-=100;setSt(FL().R,'процветание');c.rep+=2;return'Регион оживает.'}],
 ['Заняться своим делом',c=>'Ты занялся своими делами.']]},
s5:{ch:1,n:'Наследие',w:c=>G.sdone.s4!=null&&G.year>=G.sdone.s4+5&&age(c)>=18,t:()=>'🕯 Прошли годы. О событиях у границы говорят и дети. История рода «'+G.fam.name+'» стала частью легенды региона.',o:()=>[
 ['Основать родовую школу (−200 С)',c=>{if(c.money<200)return'Не хватило денег.';c.money-=200;FL().school=1;c.kids.forEach(k=>k.iq=Math.min(100,(k.iq||50)+10));c.rep+=3;return'Школа рода повысила способности детей.'}],
 ['Положить 150 С на семейный счёт',c=>{const x=Math.min(150,c.money);c.money-=x;c.bank+=x;FL().fund=1;return'Семейный капитал вырос.'}],
 ['Отправиться в странствия',c=>{c.rep+=2;gain(c,'sw',10);return'Ты увидел мир и вернулся другим.'}]]}};
const nextChapter=c=>{for(const id of Object.keys(STORY))if(G.sdone[id]==null&&STORY[id].w(c))return id;return null};
function heirParents(p){const me={name:p.name,sn:p.sn,g:p.g,face:p.face,race:p.race,birth:p.birth,pers:p.pers||[],job:'—',cash:0,lvl:5,alive:false,died:G.year-1,rel:p.g=='М'?'отец':'мать',reg:p.reg},o=[me];const sp=p.spouse||p.exSp;if(sp){o.push({...sp,rel:sp.g=='М'?'отец':'мать',alive:p.spouse?true:false,died:p.spouse?undefined:sp.died,reg:p.reg,lvl:sp.lvl||3})}return o}
function fixNames(){const c=G.c,all=[c,...c.kids,...(c.sibs||[]),...c.friends,...(c.spouse?[c.spouse]:[]),...(c.par||[])];all.forEach(p=>{if(!p||!p.g)return;const o=p.g=='М'?'Ж':'М';if(NMALL(o).includes(p.name)&&!NMALL(p.g).includes(p.name))p.name=npcFirst(p.race||'человек',p.sn||'',p.g)})}
function ensurePar(){const c=G.c;if(c.par)return;const ps=(c.parents||[]).map(t=>{const m=/^(.*) \((отец|мать|родитель)\)$/.exec(t);if(!m)return null;const pt=m[1].split(' ');return{name:pt[0],sn:pt.slice(1).join(' ')||c.sn,g:m[2]=='мать'?'Ж':m[2]=='отец'?'М':P(['М','Ж']),race:c.race,birth:c.birth-R(20,38),pers:randPers(),job:P(JOBS),cash:Math.round(c.money*R(5,12)/10),lvl:3,reg:c.reg,alive:true,rel:m[2]}}).filter(Boolean);ps.forEach(p=>{if(p.rel=='родитель'){p.alive=false;p.rel=p.g=='М'?'отец':'мать'}else p.alive=(G.year-p.birth)<60||Math.random()<.4;USED[fn(p)]=1});c.par=ps}



const parentsStr=c=>(c.par||[]).map(p=>fn(p)+(p.alive===false?' †':'')).join(', ')||'—';
function act(a,w,i){const c=G.c,p=w=='f'?c.friends[i]:w=='s'?c.spouse:w=='k'?c.kids[i]:c.par[i];if(!p||p.alive===false)return;if(p.ruined)return alert('Отношения испорчены навсегда');const nm=fn(p);p.did=p.did||{};
 if(p.did[a]==G.year)return alert('В этом году ты уже делал это для '+nm+'.');
 if(a=='talk'){p.did.talk=G.year;p.lvl=(p.lvl||1)+1;return say('💬 Ты поговорил с '+nm+'. Отношения крепнут.')}
 if(a=='visit'){if(c.reg!=p.reg)return alert('Родные живут в другом регионе: '+REG[p.reg].n+'. Переезд — на вкладке «Карта».');p.did.visit=G.year;p.lvl=(p.lvl||1)+1;c.energy=Math.max(0,c.energy-5);return say('🏠 Ты навестил: '+nm+'. Вы хорошо провели время.')}
 if(a=='gift'){if(c.money<20)return alert('Нужно 20 С.');c.money-=20;led('Подарок: '+nm,-20);p.did.gift=G.year;p.lvl=(p.lvl||1)+2;return say('🎁 '+nm+' рад(а) подарку.')}
 if(a=='help'){if(c.money<30)return alert('Нужно 30 С.');c.money-=30;led('Помощь: '+nm,-30);p.cash=(p.cash||0)+30;p.did.help=G.year;p.lvl=(p.lvl||1)+1;return say('🤝 Ты помог деньгами: '+nm+'.')}
 if(a=='ask'){if((p.lvl||1)<3)return alert('Вы пока недостаточно близки (нужны отношения 3+).');p.did.ask=G.year;if((p.cash||0)<60)return say(nm+' сам(а) еле сводит концы с концами.');const x=Math.min(p.cash-30,R(30,80));p.cash-=x;c.money+=x;led('Помощь от: '+nm,x);return say('🙏 '+nm+' помогает тебе: +'+x+' С.')}}
const chip=(t,k)=>'<span class="chip '+(k||'')+'">'+t+'</span>',cdv=(h,k)=>'<div class="card '+(k||'')+'">'+h+'</div>';
const feed=(a,n)=>[...a].reverse().slice(0,n).map(x=>{const m=/^(\d+): (.*)$/.exec(x);return m?'<div class="feed">'+chip(m[1])+' '+m[2]+'</div>':'<div class="feed">'+x+'</div>'}).join('')||'<div class="feed">Пока пусто.</div>';
const SHOPI=['Учебник грамоты','Книга по магии','Ученический меч','Посох ученика','Кожаный доспех','Шлем стражника','Капюшон странника','Перчатки ремесленника','Сапоги скорохода','Амулет удачи','Кольцо красноречия','Зелье лечения','Стальной меч','Кинжал ловкача','Лук охотника','Стальной нагрудник','Магический кристалл-фокус'];
function buyItem(n){const c=G.c,d=itemOf(n),x=d.price||180;if(age(c)<(d.tier||0)*6)return alert('Слишком рано для этой вещи');if(c.money<x)return alert('Не хватает денег: '+x+' С');c.money-=x;c.items.push(n);led('Покупка: '+d.n,-x);say('Куплено: '+d.n+'.')}
const ACT={play:['Дом','Играть и познавать мир: понемногу развивает ловкость.'],lit:['Учёба','Чтение и письмо: растёт «Грамота», открываются профессии.'],magic:['Учёба','Самостоятельное изучение магии. Есть риск неудачного заклинания.'],med:['Учёба','Изучение медицины: растёт навык лечения.'],sg:['Бой','Стиль Бога Меча: меч и сила.'],sw:['Бой','Стиль Бога Воды: меч и ловкость.'],sn:['Бой','Стиль Бога Севера: меч и выносливость.'],phys:['Бой','Физическая подготовка: сила и выносливость.'],work:['Деньги','Подёнщина — случайная работа без требований.'],craft:['Деньги','Ремесло: доход и рост навыка.'],trade:['Деньги','Торговля: можно заработать, а можно прогореть.'],job:['Деньги','Работа по твоей профессии: зарплата и карьера.'],chores:['Дом','Помощь семье: небольшой доход, доступна всегда.'],friends:['Люди','Общение с друзьями: новые знакомства и дружба.'],love:['Люди','Поиск спутника жизни. Шанс зависит от харизмы и репутации.'],travel:['Мир','Путешествие в другой регион (дорого, рискованно).'],rest:['Дом','Отдых: здоровье и силы.'],buys:['Покупки','Посох: магия развивается быстрее.'],buym:['Покупки','Меч: тренировки эффективнее.']};
function vChar(){const c=G.c,mx=maxMana(c),mana=Math.round(mx*c.energy/100);
 return'<h2>'+fn(c)+'</h2>'+portrait(c,'lg fl')+'<div class="hero">'+(c.g=='М'?'Мужчина':'Женщина')+', '+RNP(c)+', '+age(c)+' л.<div>'+chip('📍 '+REG[c.reg].n)+chip(G.fam.name)+chip(c.social)+chip(TIERS[tier(c)],'gold')+'</div></div>'+
 '<div class="meters"><div>❤ Здоровье <b>'+Math.round(c.hp)+'</b>'+bar(c.hp,'hp')+'</div><div>⚡ Энергия <b>'+Math.round(c.energy)+'</b>'+bar(c.energy,'en')+'</div><div>✨ Мана <b>'+mana+'/'+mx+'</b>'+bar(mana/mx*100,'mp')+'</div></div>'+
 '<div class="cards">'+cdv('<b>💰 Кошелёк</b><br>'+fmt(c.money)+'<br><small>≈ '+Math.round(c.money)+' С · счёт '+Math.round(c.bank)+' С</small>')+cdv('<b>🏅 Репутация</b><br>'+c.rep+'<br><small>Образование: '+eduStr(c)+'</small>')+cdv('<b>⚒ Занятие</b><br>'+(c.ed.at?'Учёба: '+INST[c.ed.at].n:c.job?PROF[c.job].n:'нет')+'<br><small>Гильдия: '+(c.gl?GR[c.gl.rank]+'-ранг':'нет')+'</small>')+'</div>'+
 '<h3>Облик и характер</h3>'+cdv('Волосы: '+c.look.hair+' · глаза: '+c.look.eyes+'<br>Характер: '+c.pers.map(p=>chip(traitIcon(p)+' '+p)).join('')+'<br>Наследственность: '+c.traits.join(', ')+' · талант: '+(c.talent?TAL.find(t=>t[0]==c.talent)[1]:'нет'))+
 '<h3>Состояние</h3>'+cdv('Болезнь: '+(c.ill||'нет')+' · травма: '+(c.injury||'нет')+'<br>Супруг(а): '+(c.spouse?fn(c.spouse):'нет')+' · детей: '+c.kids.length+'<br>Родители: '+parentsStr(c))}
function vAct(){const c=G.c,used=timeUsed(),cats=['Дом','Учёба','Бой','Деньги','Люди','Мир','Покупки'];
 let h='<h2>📅 Действия на год</h2>'+cdv('<b>Время: '+used+' из 12 мес.</b>'+bar(used/12*100)+(studyT()?chip('📚 учёба '+studyT()+' мес'):'')+(questT()?chip('⚔ задания '+questT()+' мес'):'')+'<br><small>Отметь занятия на год. Недоступные показаны серыми с причиной.</small><br><button class="big" onclick="endYear()">Завершить год</button>');
 cats.forEach(cat=>{const L=A.filter(a=>a.id!='quest'&&(ACT[a.id]||['Дом'])[0]==cat);if(!L.length)return;h+='<h3>'+cat+'</h3>'+L.map(a=>{const d=(ACT[a.id]||['','']) [1],lk=age(c)<a.a?'доступно с '+a.a+' лет':(a.ok&&!a.ok(c))?(a.id=='job'?(c.ed.at?'пока идёт учёба':'сначала найди работу на вкладке «Работа»'):'недоступно во время учёбы'):'';
  return'<label class="act'+(lk?' dim':'')+'"><input type="checkbox" '+(sel[a.id]?'checked ':'')+(lk?'disabled ':'')+'onchange="toggle(\''+a.id+'\')"> <b>'+a.n+'</b><div>'+chip('⏱ '+a.t+' мес')+chip('💰 '+a.m)+chip('⚡ '+a.e)+chip('⚠ '+Math.round(a.r*100)+'%')+'</div><small>'+d+'</small>'+(lk?'<small class="lock">🔒 '+lk+'</small>':'')+'</label>'}).join('')});
 return h+'<p><button class="big" onclick="endYear()">Завершить год</button></p>'}

function vSkills(){const c=G.c;let h='<h2>📖 Навыки</h2><h3>Характеристики</h3><div class="cards">'+Object.keys(ST).map(k=>cdv('<b>'+ST[k]+'</b> '+c.st[k].toFixed(1)+' / 20'+bar(c.st[k]/20*100))).join('')+'</div><h3>Навыки</h3><div class="cards">';
 for(const k in SK){const v=c.sk[k]||0,rk=['magic','sg','sw','sn'].includes(k),r=rank(v);h+=cdv('<b>'+SK[k]+'</b> '+v+(rk?'<br><small>'+RANKS[r]+' ранг</small>':'')+bar(rk?(r<6?(v-TH[r])/(TH[r+1]-TH[r])*100:100):Math.min(100,v)))}
 return h+'</div>'}
function vShop(){const c=G.c;return'<h2>🛒 Лавка</h2><p><small>Цены условные. Вещи высокого уровня доступны с возраста.</small></p><div class="cards">'+SHOPI.map(n=>{const d=itemOf(n),x=d.price||180,lock=age(c)<(d.tier||0)*6;return'<div class="card"><b>'+d.n+'</b> · '+x+' С<br><small>'+(d.d||'')+'</small><br>'+eqChips(d)+'<br>'+(lock?'<small class="lock">доступно с '+((d.tier||0)*6)+' лет</small>':'<button onclick="buyItem(\''+n+'\')">Купить</button>')+'</div>'}).join('')+'</div>'}
function vInv(){const c=G.c,cnt={};c.items.forEach(n=>cnt[n]=(cnt[n]||0)+1);
 const cd=h=>'<div class="card">'+h+'</div>',pow=Object.entries(c.eqS||{}).map(([k,v])=>chip((ST[k]||SK[k]||k)+' '+(v>0?'+':'')+(Math.round(v*10)/10))).join('');
 let h='<h2>🎒 Инвентарь</h2><h3>Экипировка</h3><div class="cards eqg">'+Object.keys(SLOTS).map(sl=>{const n=(c.eq||{})[sl];const d=n?itemOf(n):null;
  return cd('<b>'+SLOTS[sl]+'</b><br>'+(d?'<span class="chip gold">'+d.n+'</span><br><small>'+(d.d||'')+'</small><br>'+eqChips(d)+'<br><button onclick="unequip(G.c,\''+sl+'\');draw()">Снять</button>':'<small>пусто</small>'))}).join('')+'</div>';
 h+='<div class="meters"><div>Бонусы экипировки: '+(pow||'нет')+(c.eqM?' · мана +'+c.eqM:'')+'</div></div>';
 const e=Object.keys(cnt);
 if(!e.length)return h+cd('Пока пусто. Предметы можно купить в «Действиях» или получить трофеями в гильдии.');
 const grp=Object.keys(CAT).map(k=>[k,e.filter(n=>itemOf(n).cat==k)]).filter(([,a])=>a.length);
 h+=grp.map(([k,a])=>'<h3>'+CAT[k]+'</h3><div class="cards">'+a.map(n=>{const d=itemOf(n),worn=Object.values(c.eq||{}).includes(n);
  return cd('<b>'+d.n+'</b> ×'+cnt[n]+(worn?' <span class="chip good">надето</span>':'')+'<br><small>'+(d.d||'')+'</small><br>'+eqChips(d)+'<br><small>Цена продажи '+Math.round((d.price||180)*.6)+' С</small><br>'+
   (d.slot?'<button onclick="equip(G.c,\''+n+'\');draw()">Надеть</button> ':'')+(d.cat=='cons'?'<button onclick="useItem(G.c,\''+n+'\');draw()">Использовать</button> ':'')+'<button onclick="sellItem(\''+n+'\')">Продать</button>')}).join('')+'</div>').join('');
 return h}
function eqChips(d){const ch=[];for(const k in (d.stat||{}))ch.push(chip((ST[k]||k)+' '+(d.stat[k]>0?'+':'')+d.stat[k]));for(const k in (d.sk||{}))ch.push(chip((SK[k]||k)+' +'+d.sk[k]));if(d.mana)ch.push(chip('мана +'+d.mana));if(d.heal)ch.push(chip('здоровье +'+d.heal));return ch.join('')}
function vHist(){const f=G.flags;return'<h2>📜 История</h2><h3>Сюжет «Тень над границей»</h3><p><small>Авторский сюжет, не канон. Твои выборы меняют судьбу региона.</small></p>'+(f.log.length?f.log.map(x=>'<div class="feed story">'+chip(x.y)+' <b>'+x.n+'</b><br>Выбор: '+x.c+'<br><small>'+x.r+'</small></div>').join(''):'<div class="feed">Первая глава ещё впереди.</div>')+'<h3>Состояние мира</h3><div class="feed">'+REG.map(r=>chip(r.n+': '+((G.world.state||{})[r.n]||'мир'))).join('')+'</div><h3>События мира</h3>'+feed(G.world.hist,15)+'<h3>Хроника жизни</h3>'+feed(G.log,40)}
function vLine(){return'<h2>🌳 Родословная</h2>'+legendsHtml()+'<div class="cards">'+G.lineage.map(l=>cdv(portrait({...l,died:l.death},'xs fl')+'<b>'+l.gen+'. '+l.name+'</b><br>'+l.race+' · '+l.birth+'–'+l.death+'<br><small>Лучший навык: '+l.top+' · капитал '+l.money+' С</small>')).join('')+cdv(portrait(G.c,'xs fl')+'<b>'+G.gen+'. '+fn(G.c)+'</b> (живёт)<br>'+G.c.race+' · '+G.c.birth+'–','here')+'</div>'}
function cBtns(w,i,p){if(p.alive===false)return'<small>† '+(p.died||'')+'</small>';const b=(a,t)=>'<button onclick="act(\''+a+'\',\''+w+'\','+i+')">'+t+'</button>';return b('talk','💬 Поговорить')+b('gift','🎁 Подарок')+b('help','🤝 Помочь')+(w!='k'?b('ask','🙏 Попросить'):'')+(w=='p'?b('visit','🏠 Навестить'):'')}

const V=[vChar,vAct,vFam,vSkills,vMap,vInv,vHist,vLine,vConn,vEco,vWork,vEdu,vGuild,vShop];

function draw(){if(G.c&&G.c.alive!==false)fixDupNames(G.c);
 const mx=maxMana(G.c);document.getElementById('top').innerHTML='<b>'+fn(G.c)+'</b> · '+age(G.c)+' л. · '+G.year+' г.<br>💰 '+short(G.c.money)+' · ❤ '+Math.round(G.c.hp)+' · ✨ '+Math.round(mx*G.c.energy/100)+'/'+mx+' · ⚡ '+Math.round(G.c.energy);
 const MAIN=[0,1,9,2],tg=document.getElementById('tabs');tg.classList.remove('open');
 tg.innerHTML=MAIN.map(tb).join('')+'<button class="more" onclick="this.parentNode.classList.toggle(\'open\')">☰ Ещё</button><div class="sheet">'+TABS.map((t,i)=>MAIN.includes(i)?'':tb(i)).join('')+'</div>';
 let v;if(G.bornEd)v=bornView();else if(G.talkQ&&G.talkQ.length)v=talkView();else if(G.pendingBirth)v=birthView();else if(G.griefQ&&G.griefQ.length)v=griefView();else if(G.heir)v='<h2>Выбор наследника</h2>'+(G.heirPool||G.c.kids).map((k,i)=>'<p>'+portrait(k,'sm fl')+'<button onclick="pickHeir('+i+')">'+fn(k)+'</button> '+(G.year-1-k.birth)+' л., '+(k.traits||[]).join(', ')+'</p>').join('');
 else if(G.ev){const e=evOf(G.ev.id);v='<h2>'+(e.ch?'📜 Глава судьбы':'⚠ Событие')+'</h2><p class="evt">'+evT(e)+'</p>'+evO(e).map((o,i)=>'<p><button class="big" onclick="resolveEv('+i+')">'+o[0]+'</button>'+evHint(G.ev.id,i,o[0])+'</p>').join('')} else if(G.c.dead)v='<h2>Конец династии</h2><button onclick="newGame()">Новая жизнь</button>';else v=V[tab]();
 const _ov=!!(G.bornEd||(G.talkQ&&G.talkQ.length)||G.pendingBirth||(G.griefQ&&G.griefQ.length)||G.heir||G.ev);
 if(_ov){gmodalShow(v);let t='';try{t=V[tab]()}catch(e){t=''}document.getElementById('view').innerHTML=t}else{gmodalHide();document.getElementById('view').innerHTML=v}
 document.getElementById('story').textContent=story;afterDraw()}

function packG(){const seen=new Map();let id=0;const walk=(o,parent)=>{if(o===null||typeof o!=='object')return o;if(Array.isArray(o))return o.map(x=>walk(x,o));if(seen.has(o))return{__ref:seen.get(o)};seen.set(o,'p'+(id++));const r={};for(const k in o){if(o[k]===undefined)continue;r[k]=walk(o[k],o)}r.__id=seen.get(o);return r};return JSON.stringify({G:walk(G),story})}
function unpackG(txt){const o=JSON.parse(txt),byId={},fix1=x=>{if(x===null||typeof x!=='object')return x;if(Array.isArray(x)){x.forEach(fix1);return x}if(x.__id)byId[x.__id]=x;for(const k in x)fix1(x[k]);return x};
 const fix2=x=>{if(x===null||typeof x!=='object')return x;if(x.__ref!==undefined&&Object.keys(x).length===1)return byId[x.__ref]||null;if(Array.isArray(x)){for(let i=0;i<x.length;i++)x[i]=fix2(x[i]);return x}for(const k in x)x[k]=fix2(x[k]);if('__id' in x)delete x.__id;return x};
 fix1(o.G);const G2=fix2(o.G);return{G:G2,story:o.story}}
const key=n=>'mtl_slot'+n,autosave=()=>{try{localStorage.setItem('mtl_auto',packG())}catch(e){}};
function saveGame(){if(!G)return alert('Сначала создай героя');const s=document.getElementById('slot').value;localStorage.setItem(key(s),packG());alert('Сохранено в слот '+s)}
function loadGame(){const s=document.getElementById('slot').value,d=localStorage.getItem(key(s));if(!d)return alert('Слот пуст');const o=unpackG(d);G=o.G;story=o.story;migrate();sel={};tab=0;draw()}
function newGame(force){if(!force&&G&&!G.c.dead)return askConfirm('Начать новую жизнь? Несохранённый прогресс будет потерян.',()=>newGame(true));G=null;sel={};tab=0;story='';showCreate()}
function rndName(){const r=document.getElementById('f_race').value||'человек';document.getElementById('f_name').value=genFirst(r,document.getElementById('f_g').value||P(['М','Ж']))}
function showCreate(){
 document.getElementById('top').textContent='Создание героя';document.getElementById('tabs').innerHTML='';document.getElementById('story').textContent='';
 const o=(a,f)=>a.map(f).join(''),L=(t,h,id)=>'<label'+(id?' id="'+id+'"':'')+'>'+t+h+'</label>';
 document.getElementById('view').innerHTML='<h2>⚜ Создание героя</h2><div class="form">'+
 L('Имя','<span class="row"><input id="f_name" maxlength="24" placeholder="пусто — случайное"><button onclick="rndName()">🎲</button></span>')+
 L('Название рода','<input id="f_fam" maxlength="24" placeholder="случайный">')+
 L('Пол','<select id="f_g" onchange="faceUpd()"><option value="">Случайно</option><option value="М">Мужской</option><option value="Ж">Женский</option></select>')+
 L('Раса','<select id="f_race" onchange="faceUpd()"><option value="">Случайно</option>'+o(Object.keys(NM),r=>'<option>'+r+'</option>')+'</select>')+
 L('Место рождения','<select id="f_reg"><option value="-1">Случайно</option>'+o(REG,(r,i)=>'<option value="'+i+'">'+r.n+'</option>')+'</select>')+
 L('Семья','<select id="f_soc"><option value="-1">Случайно</option>'+o(SOC,(x,i)=>'<option value="'+i+'">'+x[0]+'</option>')+'</select>')+
 L('Талант','<select id="f_tal"><option value="r">Случайно</option><option value="">Без таланта</option>'+o(TAL,t=>'<option value="'+t[0]+'">'+t[1]+'</option>')+'</select>')+
 '</div><h3>Внешность</h3><div class="pcw"><span id="fpv"></span><div><button onclick="rndFace()">🎲 Случайное лицо</button><br><small>Меняй черты — лицо обновляется сразу. Рисуется только голова; внешность сохраняется на всю жизнь и передаётся детям.</small></div></div><div class="form fine">'+o(FLD,([k,l,op])=>L(l,'<select id="ff_'+k+'" onchange="faceUpd()">'+o(op,(x,i)=>'<option value="'+i+'">'+x+'</option>')+'</select>','lb_'+k))+'</div>'+
 '<h3>Черты характера (до 3, иначе случайные)</h3><div>'+o(PERS,p=>'<label class="act"><input type="checkbox" class="pc" value="'+p+'"> <b>'+traitIcon(p)+' '+p+'</b> <small>'+PD[p]+'</small></label>')+'</div><p><button class="big" onclick="startLife()">▶ Далее</button> <button onclick="startLife(1)">🎲 Всё случайно</button></p>';
 rndFace()}
function startLife(rand){const v=id=>document.getElementById(id).value,o={};
 if(!rand){o.name=v('f_name').trim();o.fam=v('f_fam').trim();o.g=v('f_g');o.race=v('f_race');o.reg=+v('f_reg');o.soc=+v('f_soc');o.tal=v('f_tal');o.face=CF?{...CF}:null;
  o.pers=[...document.querySelectorAll('.pc:checked')].map(x=>x.value);
  if(o.pers.length>3)return alert('Выбери не больше 3 черт');for(const[a,b]of OPP)if(o.pers.includes(a)&&o.pers.includes(b))return alert('Несовместимые черты: '+a+' и '+b)}
 G=null;newLife(o);sel={};tab=0;showCard()}
function showCard(){const c=G.c;document.getElementById('top').textContent='Карточка героя';document.getElementById('tabs').innerHTML='';
 document.getElementById('view').innerHTML='<h2>📜 '+fn(c)+'</h2><div class="card">'+portrait(c,'lg fl')+(c.g=='М'?'Мальчик':'Девочка')+', '+c.race+'<br>Рождение: '+G.year+' г., '+REG[c.reg].n+'<br>Род: '+G.fam.name+', семья: '+c.social+'<br>Волосы: '+c.look.hair+', глаза: '+c.look.eyes+'<br>Характер: '+c.pers.map(p=>traitIcon(p)+' '+p+' ('+PD[p]+')').join('; ')+'<br><small>Часть обстоятельств рождения остаётся неизвестной…</small></div><p><button class="big" onclick="autosave();draw()">⚔ Начать жизнь</button> <button onclick="G=null;showCreate()">↩ Изменить</button></p>'}
// ===== v8: more names, races, fertility, mixed races, grief, romance, kids life =====
const NEXT_NAMES={'человек':{М:['Аларик','Бенедикт','Корвин','Дерек','Эмиль','Флориан','Густав','Ивар','Кассиан','Лоренц','Мэддок','Нолан','Орсон','Ремус','Соломон','Тарквин','Уриэль','Виго','Элиас','Яков','Матвей','Людвиг','Себастьян','Тео'],Ж:['Анжела','Бланка','Виола','Гвендолин','Дора','Ева','Изольда','Кассандра','Лорейн','Мелисса','Нелли','Октавия','Паула','Роза','Сесилия','Ульрика','Ванда','Ядвига','Анна','Клотильда','Марта','Ребекка','Флора','Нина']},
'эльф':{М:['Аэлрод','Белиэн','Варис','Галион','Ородрин','Сэлдор','Элдар','Тиран','Лириан','Ларион'],Ж:['Аэлиза','Бриэль','Гэлия','Илиана','Лиссэль','Риэнна','Сильва','Тэриэль','Аэрин','Мириэль']},
'дварф':{М:['Бальдур','Гунар','Дюрин','Ингвар','Кейн','Ломар','Орм','Торин','Фрейр','Хаким'],Ж:['Асгерд','Брюнхильд','Ильда','Кара','Рунья','Сигрид','Эйра','Хельмина']},
'зверолюд':{М:['Арен','Бакс','Ганс','Дрейк','Зиг','Кан','Лэйк','Рок','Тайга'],Ж:['Айла','Бэтси','Ганна','Мия','Рина','Твиг','Сайра','Лейла']},
'демон':{М:['Аргос','Бельфегор','Гаал','Горт','Илмор','Кезар','Мортис','Ратх','Вордан'],Ж:['Азрель','Бэлиат','Дарна','Ксиса','Лаура','Нинэль','Раина','Шерра','Лилит']}};
for(const r in NEXT_NAMES)for(const g in NEXT_NAMES[r])NMG[r][g].push(...NEXT_NAMES[r][g].filter(n=>!NMG[r][g].includes(n)));

const FERT={человек:.22,эльф:.09,дварф:.15,зверолюд:.28,демон:.18};
const HALF={человек:'полу-человек',эльф:'полуэльф',дварф:'полудварф',зверолюд:'полузверолюд',демон:'полудемон'};
const RACES_UI=['человек','эльф','дварф','зверолюд','демон'];
const RNP=p=>(p&&(p.raceLabel||p.race))||'';
function childRaces(a,b){const ra=a.race,rb=b.race;if(ra==rb)return{race:ra,label:ra};
 if(ra=='человек'||rb=='человек'){const nh=ra=='человек'?rb:ra;
   return Math.random()<.4?{race:P([ra,rb]),label:P([ra,rb])}:{race:nh,label:HALF[nh]}}
 const dom=P([ra,rb]);return Math.random()<.5?{race:dom,label:dom}:{race:dom,label:'помесь '+ra+' и '+rb}}
const FWIN={человек:[16,45],эльф:[40,170],дварф:[20,90],зверолюд:[14,38],демон:[30,220]};
function ageNorm(p){return G.year-p.birth}
function fertOf(p){if(!p||p.alive===false)return 0;const a=G.year-p.birth,[S,E]=FWIN[p.race]||[16,45];const cur=a<S?0:a<S+5?.5:a<E*.75?1:a<E?(E-a)/(E*.25):0;return(FERT[p.race]||.2)*cur*(p.g=='Ж'?1:.9)}
function conceiveChance(a,b){if(!a||!b||a.alive===false||b.alive===false||a.g==b.g)return 0;const f=a.g=='Ж'?a:b.g=='Ж'?b:null;if(!f)return 0;const m=f===a?b:a;if(G.year-m.birth>=(FWIN[m.race]||[16,45])[1]+10)return 0;
 const mix=RNP(a)!=RNP(b)?.9:1;return fertOf(f)*mix}
function treeNames(c){const out=new Set();const walk=(p,d)=>{if(!p||d>5)return;out.add(fn(p));(p.kids||[]).forEach(k=>walk(k,d+1))};
 walk(c,0);[...(c.par||[]),...(c.sibs||[]),...(c.friends||[]),...(c.spouse?[c.spouse]:[])].forEach(p=>out.add(fn(p)));return out}
function uniqueFirst(race,sn,g,c){const taken=treeNames(c||G.c);let n,i=0;do{n=npcFirst(race,sn,g)}while(taken.has(n+' '+sn)&&++i<40);return n}
function makeChild(pa,pb,name,g,race,label){const sn=pa.sn||pb.sn||G.c.sn;const kid=mk(name,g,race,G.year,[P(TRAITS)],Math.random()<.4?P(TAL)[0]:null);
 kid.raceLabel=label;kid.sn=sn;kid.pers=inheritPers(pa,pb);
 kid.face=kidFace(pa.face||randFace(pa.race,pa.g),pb.face||randFace(pb.race,pb.g),race,g);kid.look={hair:HAIR[kid.face.hc],eyes:EYES[kid.face.ec]};
 kid.lvl=1;kid.iq=R(35,80);kid.quals=[];kid.kids=[];kid.cash=R(0,20);kid.job=null;kid.reg=pa.reg!=null?pa.reg:G.c.reg;kid.alive=true;kid.parents=[fn(pa),fn(pb)];return kid}
function tryConceive(){const c=G.c;if(!c.spouse)return alert('Сначала нужен супруг или супруга.');if(G.tryY===G.year)return alert('В этом году попытка уже была.');
 if(c.kids.filter(k=>k.alive!==false).length>=8)return alert('В этой семье уже достаточно детей.');G.tryY=G.year;
 const ch=conceiveChance(c,c.spouse);if(ch>0&&Math.random()<ch){const cr=childRaces(c,c.spouse);G.pendingBirth={race:cr.race,label:cr.label,g:P(['М','Ж'])};return draw()}
 say(ch>0?'В этом году ребёнок не появился. Шанс был около '+Math.round(ch*100)+'%.':'Завести ребёнка сейчас не получится: кто-то из супругов слишком стар или не может иметь детей.')}
function birthView(){const b=G.pendingBirth;return'<h2>👶 Родился ребёнок</h2><div class="card"><p>Порода ребёнка: '+chip(b.label,'gold')+'</p><p>Пол: <select id="bg"><option value="М"'+(b.g=='М'?' selected':'')+'>мальчик</option><option value="Ж"'+(b.g=='Ж'?' selected':'')+'>девочка</option></select></p><p><input id="bn" maxlength="24" placeholder="Имя ребёнка (пусто — случайное)"> <button onclick="rndBirthName()">🎲</button></p><p><button class="big" onclick="namePending()">Назвать и принять</button></p></div>'}
function rndBirthName(){const b=G.pendingBirth;document.getElementById('bn').value=uniqueFirst(b.race,G.c.sn,document.getElementById('bg').value||b.g,G.c)}
function namePending(){const b=G.pendingBirth,g=document.getElementById('bg').value||b.g;let nm=(document.getElementById('bn').value||'').trim();if(!nm)nm=npcFirst(b.race,G.c.sn,g);
 if(!document.getElementById('bn').value.trim()){nm=uniqueFirst(b.race,G.c.sn,g,G.c)}
 const kid=makeChild(G.c,G.c.spouse,nm,g,b.race,b.label);G.c.kids.push(kid);G.pendingBirth=null;G.log.push(G.year+': родился(ась) '+fn(kid)+' ('+b.label+')');say('Ребёнок назван: '+fn(kid)+' ('+b.label+'). Расти, '+nm+'!')}

const FAMCAUSE_BASE=[];
function causeFor(p,kind){const a=G.year-p.birth,lf=(LIFE[p.race]||[70])[0],reg=p.reg!=null?p.reg:G.c.reg,st=(G.world.state||{})[REG[reg].n]||'мир',L=[];
 if(a>=lf*.6)L.push({t:'старость',d:'Тихо угас(ла) во сне в окружении близких. Возраст взял своё.'});
 L.push({t:'болезнь',d:'Долго страдал(а) от лихорадки; лекарь в '+REG[reg].n+' не смог помочь.'});
 L.push({t:'несчастный случай',d:'Сорвался(ась) с лестницы в амбаре и разбился(ась).'});
 L.push({t:'пожар',d:'Ночью в доме начался пожар; задохнулся(ась) в дыму, пытаясь спасти вещи.'});
 L.push({t:'нападение монстров',d:'На лесной тропе в окрестностях '+REG[reg].n+' на путника напал дикий зверь.'});
 L.push({t:'разбойники',d:'Возвращаясь домой, нарвался(ась) на разбойников на дороге. Деньги отдал(а), но всё равно погиб(ла).'});
 if(st=='война'||st=='смута'||st=='оккупация')L.push({t:'война',d:'Погиб(ла) в стычке, когда в '+REG[reg].n+' вспыхнула война.'});
 if(st=='война'||st=='смута')L.push({t:'набег',d:'Налётчики напали на поселение: погиб(ла), защищая дом.'});
 if(p.g=='Ж'&&a>=16&&a<=45&&kind!='ребёнок')L.push({t:'осложнения родов',d:'Роды прошли тяжело, и помощь пришла слишком поздно.'});
 return P(L)}
function killRel(c,p,rel,cause){if(!p||p.alive===false)return;p.alive=false;p.died=G.year;p.cause=cause;p.dRel=rel;if(p.items&&p.items.length){c.items.push(...p.items);p.items=[]}const reg=p.reg!=null?p.reg:G.c.reg;
 G.griefQ=G.griefQ||[];G.griefQ.push({p,rel,cause,reg,year:G.year});G.log.push(G.year+': умер(ла) '+rel+' '+fn(p)+' — '+cause.t)}
const BURY={человек:[{id:'trad',n:'Традиционные похороны',c:40,rep:1,d:'Родные и соседи собрались у могилы. Поставили каменный памятник с именем.'},{id:'mod',n:'Скромное погребение',c:8,rep:0,d:'Тихая церемония без лишних расходов.'},{id:'crypt',n:'Семейный склеп',c:90,rep:2,d:'Тело положили в склеп рода. Дорого, зато память сохранится.',need:1},{id:'cremate',n:'Кремация',c:15,rep:-1,d:'Прах развеяли над рекой; часть соседей не одобрила обряд.'}],
эльф:[{id:'tree',n:'Погребение под деревом',c:30,rep:1,d:'Тело положили под древним деревом леса; лесной народ почтил память песней.'},{id:'mod',n:'Скромное погребение',c:5,rep:0,d:'Тихий обряд в роще.'},{id:'crypt',n:'Родовой склеп',c:90,rep:2,d:'Склеп рода в лесу.',need:1}],
дварф:[{id:'stone',n:'Каменная гробница',c:60,rep:2,d:'Гробницу высекли в скале, на стене выбили имя и даты.'},{id:'forge',n:'Прощание у горна',c:20,rep:1,d:'Кузнецы простились с ним у горна и поклялись продолжить дело.'},{id:'mod',n:'Скромное погребение',c:8,rep:0,d:'Погребли в фамильной штольне без пышности.'}],
зверолюд:[{id:'bury',n:'Погребение в лесу',c:10,rep:0,d:'Тело предали земле под старым деревом, вокруг пели.'},{id:'mound',n:'Курган',c:45,rep:2,d:'Над могилой насыпали курган, племя почтило память.'},{id:'mod',n:'Скромное погребение',c:4,rep:0,d:'Тихие проводы в родном лесу.'}],
демон:[{id:'fire',n:'Огненный обряд',c:25,rep:1,d:'Клан сжёг тело по обряду, пепел сохранили в урне.'},{id:'clan',n:'Погребение в клане',c:40,rep:2,d:'Клан проводил погибшего с почестями.'},{id:'mod',n:'Скромное погребение',c:6,rep:0,d:'Погребение без обрядов.'}]};
function griefView(){if(!G.griefQ||!G.griefQ.length)return'<p>Нет утрат.</p>';const g=G.griefQ[0],p=g.p,ix=(RPI[g.reg]||1)*(G.world.price[REG[g.reg].n]||1),lst=BURY[p.race]||BURY['человек'],hasP=G.c.props.some(x=>x.k=='house'||x.k=='land');
 let h='<h2>🕯 Утрата</h2><div class="card">'+portrait(p,'lg fl')+'<b>'+fn(p)+'</b> '+chip(g.rel)+chip('†','bad')+'<br>'+RNP(p)+', '+((p.died!=null?p.died:G.year)-p.birth)+' л. · '+(p.job||'—')+'<br><small>'+REG[g.reg].n+'</small><p><b>Обстоятельства: '+g.cause.t+'.</b> '+g.cause.d+'</p></div>';
 h+='<h3>Прощание и похороны</h3><div class="cards">'+lst.map(o=>{const cost=Math.round(o.c*ix),lock=o.need&&!hasP;return cdv('<b>'+o.n+'</b> · '+cost+' С<br><small>'+o.d+'</small><br>'+(lock?'<small class="lock">нужны дом или участок в собственности</small>':'<button class="big" onclick="burySel(\''+o.id+'\')">Выбрать</button>'))}).join('')+'</div>';
 return h+(G.griefQ.length>1?'<p><small>Ещё утрат: '+(G.griefQ.length-1)+'</small></p>':'')}
function burySel(id){const g=G.griefQ[0];if(!g)return;const p=g.p,c=G.c,ix=(RPI[g.reg]||1)*(G.world.price[REG[g.reg].n]||1),o=(BURY[p.race]||BURY['человек']).find(x=>x.id==id);if(!o)return;
 if(o.need&&!c.props.some(x=>x.k=='house'||x.k=='land'))return alert('Нужен дом или участок в собственности');
 const cost=Math.round(o.c*ix),pay=Math.min(cost,Math.max(0,c.money));c.money-=pay;if(pay)led('Похороны: '+fn(p),-pay);c.rep+=o.rep;
 G.griefQ.shift();let t='🕯 '+fn(p)+': '+g.cause.t+'. '+o.n+'.'+(pay<cost?' Денег хватило не на всё, обряд вышел скромнее.':'')+' '+o.d;
 story+='\n\n'+t;G.log.push(G.year+': '+o.n+' — '+fn(p));autosave();draw()}

function kidLife(k,c,out,depth){if(!k||k.alive===false)return;const a=G.year-k.birth;k.lvl=k.lvl||1;
 const dp=a<2?.02:a<14?.004:a>=60?.02+Math.max(0,a-60)*.004:.002;
 if(Math.random()<dp){killRel(c,k,k.g=='М'?'сын':'дочь',causeFor(k,a<14?'ребёнок':'взрослый'));return}
 if(a>=12&&!k.job&&!k.plan&&Math.random()<.25){const opts=Object.values(PROF).filter(pf=>a>=pf.a&&!Object.keys(pf.rq||{}).some(s=>((k.sk&&k.sk[s])||0)<pf.rq[s])&&!pf.rep&&!pf.tier);
  if(opts.length){const dpf=opts.find(x=>x.id==k.dream);const pf=(dpf&&Math.random()<.8)?dpf:P(opts);k.job=pf.n;k.jobId=pf.id;if(depth==0)out.push('💼 '+fn(k)+' устроился(ась) работать: '+pf.n+'.')}}
 if(k.job&&!k.plan&&PROF[k.jobId])k.cash=(k.cash||0)+Math.round(PROF[k.jobId].pay*.5*PI(c)*(.85+Math.random()*.3));
 if(a>=18&&a<=60&&Math.random()<.04){const to=P(REG.map((r,i)=>i).filter(i=>i!=k.reg));k.reg=to;if(depth==0)out.push('📦 '+fn(k)+' переехал(а) в '+REG[to].n+'.')}
 if(a>=14&&a<=62&&!k.spouse&&Math.random()<.1+((k.pers||[]).includes('общительный')?.04:0)){
  const pool=(c.friends||[]).filter(x=>x.alive!==false&&x.g!=k.g&&!x.spouse&&x.race&&G.year-x.birth>=14&&Math.abs((G.year-x.birth)-a)<=12);
  const cand=pool.length&&Math.random()<.5?P(pool):mkNPC(k.race||c.race,{age:Math.max(14,a+R(-5,5)),g:k.g=='М'?'Ж':'М',rel:'партнёр'});
  if(cand&&cand.g!=k.g&&!cand.spouse){k.spouse=cand;cand.spouse=k;if(!cand.face)cand.face=randFace(cand.race,cand.g);cand.raceLabel=cand.raceLabel||cand.race;
   out.push('💍 '+fn(k)+' нашёл(а) пару: '+fn(cand)+' ('+RNP(cand)+').');G.log.push(G.year+': '+fn(k)+' в паре с '+fn(cand))}}
 if(k.spouse&&k.spouse.alive!==false&&(k.kids||[]).filter(x=>x.alive!==false).length<6&&Math.random()<conceiveChance(k,k.spouse)){
  const cr=childRaces(k,k.spouse),kg=P(['М','Ж']),kid=makeChild(k,k.spouse,uniqueFirst(cr.race,k.sn||c.sn,kg,c),kg,cr.race,cr.label);
  (k.kids=k.kids||[]).push(kid);if(depth==0)out.push('👶 У '+fn(k)+' родился(ась) ребёнок: '+fn(kid)+' ('+cr.label+').');G.log.push(G.year+': у '+fn(k)+' родился '+fn(kid))}
 if(k.spouse&&k.spouse.alive!==false&&Math.random()<.004+Math.max(0,a-50)*.004){const sp=k.spouse;k.spouse=null;sp.spouse=null;killRel(c,sp,sp.g=='М'?'муж':'жена',causeFor(sp,'взрослый'))}
 (k.kids||[]).forEach(x=>{if(depth<3)kidLife(x,c,out,depth+1)})}

function parentsYear(c,out){fixDupNames(c);rulerYear(c,out);worldWarYear(c,out);autoEduYear(c,out);if(c.rep>=60&&!c.legendMark)markFamous(c,'слава в «'+REG[c.reg].n+'»');raidYear(c,out);traitDrift(c);if(c.rep>0)c.rep=Math.round(c.rep*.97);(c.par||[]).forEach(p=>{if(p.alive===false)return;p.cash=Math.max(0,(p.cash||0)+Math.round(R(-10,35)*PI(c)));const a=G.year-p.birth,lf=(LIFE[p.race]||[60])[0];
 if(Math.random()<Math.max(0,a-lf*.7)*.004*(70/lf)+(a>=18&&a<=80?.002:0)){const sh=Math.round((p.cash||0)*.5);p.cash=0;killRel(c,p,p.rel,causeFor(p,'взрослый'));
  if(sh>0){c.money+=sh;led('Наследство от '+p.rel+': '+fn(p),sh);out.push('Ты унаследовал '+sh+' С от '+fn(p)+'.')}}})}

function romChance(c,p,act){let ch=.35+c.st.cha*.025+Math.min(.15,c.rep*.01);if(RNP(p)==RNP(c))ch+=.08;if((p.pers||[]).includes('общительный'))ch+=.1;if((p.pers||[]).includes('замкнутый'))ch-=.1;ch+=appearBonus(c,p);if(c.legacy)ch+=.08;if(p.legacy)ch+=.05;if(act=='propose')ch*=.8;return Math.max(.05,Math.min(.9,ch))}
const ST_NAMES=['знакомство','дружба','отношения','помолвка'];
function romFind(){const c=G.c,f=G.rf||{race:'любая',g:'любой'};c.rom=c.rom||[];if(c.rom.length>=4)return alert('Не больше четырёх знакомств одновременно');if(age(c)<14)return alert('Знакомства доступны с 14 лет');
 const race=f.race=='любая'?P(RACES_UI):f.race,g=f.g=='любой'?P(['М','Ж']):f.g,a=Math.max(16,age(c)+R(-5,6));
 const p=mkNPC(race,{age:a,g,rel:'знакомый'});p.face=randFace(race,g);p.raceLabel=race;p.lvl=1;c.rom.push({p,st:0,fail:0,y:-1});say('Ты познакомился(ась) с '+fn(p)+' ('+RNP(p)+', '+a+' л.). Что дальше?')}
function romStep(i,act){const c=G.c,r=(c.rom||[])[i];if(!r)return;const p=r.p;
 if(act=='drop'){c.rom.splice(i,1);return draw()}
 if(p.alive===false){c.rom.splice(i,1);return say('Увы, '+fn(p)+' больше нет.')}
 if(r.y===G.year)return alert('В этом году ты уже сделал(а) шаг с этим человеком.');
 if(act=='propose'&&r.st<3)return alert('Сначала нужно дойти до помолвки.');
 if(act=='propose'&&c.spouse&&!G.harem)return alert('Ты уже в браке. Включи в семье «несколько браков», чтобы взять вторую жену или мужа.');
 r.y=G.year;
 if(Math.random()<romChance(c,p,act)){
  if(act=='propose'){if(c.spouse){c.wives=(c.wives||[]).concat([p])}else c.spouse=p;p.spouse=c;p.lvl=Math.max(p.lvl||1,4);c.rom.splice(i,1);c.rom.forEach(x=>{});G.log.push(G.year+': брак с '+fn(p));
    return say('💍 Вы с '+fn(p)+' поженились!'+(RNP(p)!=RNP(c)?' Брак между разными расами: дети могут унаследовать черты обоих.':''))}
  r.st+=1;r.fail=0;p.lvl=(p.lvl||1)+1;
  return say(['Разговор понравился: вы подружились.','Свидание прошло тепло.','Ты признался(ась) в чувствах, и это было услышано.'][r.st-1]+' Отношения: '+ST_NAMES[r.st]+'.')}
 r.fail+=1;if(r.fail>=3){c.rom.splice(i,1);return say(fn(p)+' решил(а) не продолжать знакомство.')}
 return say(fn(p)+' на этот раз не ответил(а) взаимностью.')}
function setRF(k,v){G.rf=G.rf||{race:'любая',g:'любой'};G.rf[k]=v;draw()}
function romSec(){const c=G.c,f=G.rf||{race:'любая',g:'любой'};
 let h='<h3>💞 Поиск пары</h3><div class="cards"><div class="card"><small>Кого ищешь — раса</small><br>'+['любая',...RACES_UI].map(r=>'<button class="lnk'+(f.race==r?' on':'')+'" onclick="setRF(\'race\',\''+r+'\')">'+r+'</button>').join(' ')+'<br><small>Пол</small><br>'+[['любой','любой'],['М','мужчина'],['Ж','женщина']].map(([g,t])=>'<button class="lnk'+(f.g==g?' on':'')+'" onclick="setRF(\'g\',\''+g+'\')">'+t+'</button>').join(' ')+'<br><button class="big" onclick="romFind()">🔎 Познакомиться</button>'+((c.rom||[]).length>=4?'<br><small>Не больше четырёх знакомств одновременно.</small>':'')+'</div>';
 (c.rom||[]).forEach((r,i)=>{const p=r.p,btn=r.st<3?'<button onclick="romStep('+i+',\'step\')">'+['Поговорить','Пригласить на свидание','Признаться в чувствах'][r.st]+'</button>':'<button class="big" onclick="romStep('+i+',\'propose\')">💍 Предложить брак</button>';
  h+=cdv(portrait(p,'sm fl')+'<b>'+fn(p)+'</b> '+chip(RNP(p))+chip(ST_NAMES[r.st],'gold')+'<br>'+(G.year-p.birth)+' л. · '+(p.job||'—')+(r.fail?'<br><small>Неудачных шагов: '+r.fail+'</small>':'')+'<br>'+(r.y===G.year?'<small>В этом году ты уже сделал(а) шаг.</small>':btn)+' <button onclick="romStep('+i+',\'drop\')">Отпустить</button>')});
 return h+'</div>'}
function vFam(){const c=G.c,ch=c.spouse?conceiveChance(c,c.spouse):0;
 let h='<h2>👪 Семья</h2><div class="cards">'+cdv('<b>'+G.fam.name+'</b><br>Состояние: '+fmt(G.fam.wealth)+'<br><small>'+TIERS[tier(c)]+' · репутация '+c.rep+'</small>')+
 cdv('<b>Супруг(а)</b><br>'+(c.spouse?portrait(c.spouse,'sm fl')+fn(c.spouse)+' <small>('+RNP(c.spouse)+', '+(G.year-c.spouse.birth)+' л.)</small>'+(c.spouse.alive===false?' †':''):'нет')+(c.spouse?'<br><small>Шанс ребёнка в этом году: '+(ch>0?Math.round(ch*100)+'%':'нет')+'</small>':''))+
 cdv('<b>Имущество</b><br>'+(c.props.map(p=>p.n).join(', ')||'нет'))+'</div>';
 if(c.spouse)h+='<p><button class="big" onclick="tryConceive()"'+(G.tryY===G.year||ch<=0?' disabled':'')+'>👶 Завести ребёнка</button>'+(G.tryY===G.year?' <small>В этом году попытка уже была.</small>':'')+'</p>';
 h+='<h3>Дети</h3><div class="cards">'+(c.kids.map(k=>cdv(portrait(k,'xs fl')+'<b>'+fn(k)+'</b>'+(k.alive===false?' †':'')+'<br>'+(G.year-k.birth)+' л. · '+(k.g=='М'?'сын':'дочь')+' · '+RNP(k)+'<br><small>'+(k.job?'Работа: '+k.job+' · ':'')+(k.reg!=null?REG[k.reg].n:'')+'</small><br><small>Образование: '+((k.quals||[]).map(q=>QL[q]).join(', ')||'нет')+'</small>')).join('')||cdv('Пока нет детей.'))+'</div>';
 return h+'<p><small>Шанс зависит от расы и возраста: чем старше, тем меньше. Смешанные дети наследуют расу одного из родителей или полурасу. Контакты с родными — на вкладке «Связи».</small></p>'}
function vConn(){const c=G.c,card=(p,rel,w,i)=>cdv(portrait(p,'sm fl')+'<b>'+fn(p)+'</b> '+chip(rel)+(p.alive===false?chip('†','bad'):'')+'<br>'+RNP(p)+', '+(G.year-p.birth)+' л. · '+(p.job||'—')+(p.reg!=null?' · '+REG[p.reg].n:'')+'<br><small>Характер: '+((p.pers||[]).map(x=>traitIcon(x)+' '+x).join(', ')||'—')+(p.cash!=null?' · достаток: '+wlt(p.cash):'')+(p.edu?' · '+p.edu:'')+'</small>'+(p.lvl?'<br>Отношения: '+'♥'.repeat(Math.min(5,p.lvl)):'')+(p.inparty?'<br>⚔ В группе ('+p.role+')':'')+(w?'<br>'+cBtns(w,i,p):''));
 const sec=(t,a)=>a.length?'<h3>'+t+'</h3><div class="cards">'+a.join('')+'</div>':'';
 return'<h2>🤝 Связи</h2>'+sec('Родители',c.par.map((p,i)=>card(p,p.rel,'p',i)))+sec('Супруг(а)',c.spouse?[card(c.spouse,'супруг(а)','s',0)]:[])+sec('Дети',c.kids.map((k,i)=>card(k,k.alive===false?'умер(ла)':(k.g=='М'?'сын':'дочь'),'k',i)))+sec('Братья и сёстры',(c.sibs||[]).map(k=>card(k,'брат/сестра')))+sec('Друзья и знакомые',c.friends.map((f,i)=>card(f,f.merc?'напарник':'друг','f',i)))+romSec()}

// ===== v9: descendants find own partners, refusals & talks, play any descendant, be born to a descendant =====
function makeChild(pa,pb,name,g,race,label){const sn=pa.sn||pb.sn||G.c.sn;const kid=mk(name,g,race,G.year,[P(TRAITS)],Math.random()<.4?P(TAL)[0]:null);
 kid.raceLabel=label;kid.sn=sn;kid.pers=inheritPers(pa,pb);
 kid.face=kidFace(pa.face||randFace(pa.race,pa.g),pb.face||randFace(pb.race,pb.g),race,g);kid.look={hair:HAIR[kid.face.hc],eyes:EYES[kid.face.ec]};
 kid.lvl=1;kid.iq=R(35,80);kid.quals=[];kid.kids=[];kid.cash=R(0,20);kid.job=null;kid.reg=pa.reg!=null?pa.reg:G.c.reg;kid.alive=true;kid.parents=[fn(pa),fn(pb)];
 kid.noPair=Math.random()<.12;kid.noKids=Math.random()<.12;kid.ruined=false;legacyKid(kid,pa,pb);kid.dream=pickDream(kid);return kid}
function queueTalk(k,kind){G.talkQ=G.talkQ||[];if(G.talkQ.some(t=>t.kid===k&&t.kind==kind)||G.talkQ.length>=2)return;G.talkQ.push({kid:k,kind,y:G.year})}
function fixDupNames(c){const list=[c,...(c.par||[]),...(c.kids||[]),...(c.sibs||[]),...(c.friends||[]),...(c.spouse?[c.spouse]:[])].filter(Boolean);const seen=new Set();
 list.forEach(p=>{if(p!==c&&seen.has(fn(p))){p.name=uniqueFirst(p.race||c.race,p.sn||c.sn,p.g||'М',c)}seen.add(fn(p))})}
function kidLife(k,c,out,depth){if(!k||k.alive===false)return;if(depth==0)fixDupNames(c);const a=G.year-k.birth;k.lvl=k.lvl||1;
 const dp=a<2?.02:a<14?.004:a>=60?.02+Math.max(0,a-60)*.004:.002;
 if(Math.random()<dp){killRel(c,k,k.g=='М'?'сын':'дочь',causeFor(k,a<14?'ребёнок':'взрослый'));return}
 if(a>=12&&!k.job&&!k.plan&&Math.random()<.25){const opts=Object.values(PROF).filter(pf=>a>=pf.a&&!Object.keys(pf.rq||{}).some(s=>((k.sk&&k.sk[s])||0)<pf.rq[s])&&!pf.rep&&!pf.tier);
  if(opts.length){const dpf=opts.find(x=>x.id==k.dream);const pf=(dpf&&Math.random()<.8)?dpf:P(opts);k.job=pf.n;k.jobId=pf.id;if(depth==0)out.push('💼 '+fn(k)+' устроился(ась) работать: '+pf.n+'.')}}
 if(k.job&&!k.plan&&PROF[k.jobId])k.cash=(k.cash||0)+Math.round(PROF[k.jobId].pay*.5*PI(c)*(.85+Math.random()*.3));
 if(a>=18&&a<=60&&Math.random()<.04){const to=P(REG.map((r,i)=>i).filter(i=>i!=k.reg));k.reg=to;if(depth==0)out.push('📦 '+fn(k)+' переехал(а) в '+REG[to].n+'.')}
 // descendants meet partners on their own (never only from friends); some refuse
 if(a>=14&&a<=62&&!k.spouse&&!k.noPair&&Math.random()<.1+((k.pers||[]).includes('общительный')?.04:0)){
  const cand=mkNPC(k.race||c.race,{age:Math.max(14,a+R(-5,5)),g:k.g=='М'?'Ж':'М',rel:'партнёр'});
  if(cand.g!=k.g){k.spouse=cand;cand.spouse=k;cand.face=randFace(cand.race,cand.g);cand.raceLabel=cand.race;out.push('💍 '+fn(k)+' нашёл(а) свою пару: '+fn(cand)+' ('+RNP(cand)+').');G.log.push(G.year+': '+fn(k)+' в паре с '+fn(cand))}}
 if(k.spouse&&k.spouse.alive!==false&&!k.noKids&&(k.kids||[]).filter(x=>x.alive!==false).length<6&&Math.random()<conceiveChance(k,k.spouse)){
  const cr=childRaces(k,k.spouse),kg=P(['М','Ж']),kid=makeChild(k,k.spouse,uniqueFirst(cr.race,k.sn||c.sn,kg,c),kg,cr.race,cr.label);
  (k.kids=k.kids||[]).push(kid);if(depth==0)out.push('👶 У '+fn(k)+' родился(ась) ребёнок: '+fn(kid)+' ('+cr.label+').');G.log.push(G.year+': у '+fn(k)+' родился '+fn(kid))}
 if(k.spouse&&k.spouse.alive!==false&&Math.random()<.004+Math.max(0,a-50)*.004){const sp=k.spouse;k.spouse=null;sp.spouse=null;killRel(c,sp,sp.g=='М'?'муж':'жена',causeFor(sp,'взрослый'))}
 // family talks: only with the hero's own children, and only sometimes
 if(depth==0&&a>=18&&a<=45&&!k.ruined&&Math.random()<.25){if(!k.spouse&&k.noPair)queueTalk(k,'pair');else if(k.spouse&&k.noKids)queueTalk(k,'kids')}
 (k.kids||[]).forEach(x=>{if(depth<3)kidLife(x,c,out,depth+1)})}
function talkView(){const t=G.talkQ[0],k=t.kid,pair=t.kind=='pair';
 const q=pair?'«Я не хочу искать пару. Пожалуйста, не давите на меня.»':'«Я не хочу детей. Не говори мне об этом больше.»';
 return'<h2>💬 Семейный разговор</h2><div class="card">'+portrait(k,'lg fl')+'<b>'+fn(k)+'</b> '+chip((G.year-k.birth)+' л.')+chip(RNP(k))+'<p>'+q+'</p><small>Отношения сейчас: '+'♥'.repeat(Math.min(5,k.lvl||1))+'</small></div>'
 +'<div class="cards">'+cdv('<b>Уважать решение</b><br><small>Ты отпускаешь разговор. Отношения немного растут.</small><br><button onclick="talkAns(\'respect\')">Уважать</button>')
 +cdv('<b>Убедить</b><br><small>Мягко поговорить. Шанс зависит от харизмы и отношений. При неудаче отношения падают.</small><br><button onclick="talkAns(\'persuade\')">Убедить</button>')
 +cdv('<b>Настоять: '+(pair?'найти пару и жениться':'родить ребёнка')+'</b><br><small>Ребёнок подчинится, но отношения будут испорчены навсегда: заботы, подарки и помощь станут недоступны.</small><br><button onclick="talkAns(\'force\')">Настоять</button>')
 +cdv('<b>Отложить</b><br><small>Разговор перенесём. Ничего не меняется.</small><br><button onclick="talkAns(\'later\')">Отложить</button>')+'</div>'}
function talkAns(ans){const t=G.talkQ&&G.talkQ[0];if(!t)return;G.talkQ.shift();const k=t.kid,pair=t.kind=='pair',c=G.c;let txt='';
 if(ans=='later'){G.talkQ.push(t);return draw()}
 if(ans=='respect'){k.lvl=Math.min(5,(k.lvl||1)+1);txt=fn(k)+' благодарен(на) за понимание.'}
 else if(ans=='persuade'){const ch=.25+c.st.cha*.03+(k.lvl||1)*.06;if(Math.random()<ch){if(pair)k.noPair=false;else k.noKids=false;k.lvl=Math.min(5,(k.lvl||1)+1);txt=fn(k)+' задумался(ась) и согласился(ась) попробовать.'}else{k.lvl=Math.max(0,(k.lvl||1)-1);txt=fn(k)+' не согласился(ась). Разговор испортил настроение.'}}
 else{k.ruined=true;k.lvl=0;
  if(pair){if(!k.spouse){const sp=mkNPC(k.race,{age:Math.max(18,G.year-k.birth+R(-4,4)),g:k.g=='М'?'Ж':'М',rel:'супруг'});sp.face=randFace(sp.race,sp.g);sp.raceLabel=sp.race;k.spouse=sp;sp.spouse=k}
   k.noPair=false;txt=fn(k)+' неохотно нашёл(а) пару: '+fn(k.spouse)+'. Отношения испорчены навсегда.'}
  else{k.noKids=false;const ch=conceiveChance(k,k.spouse);if(ch>0&&Math.random()<Math.max(.5,ch)){const cr=childRaces(k,k.spouse),kg=P(['М','Ж']),kid=makeChild(k,k.spouse,uniqueFirst(cr.race,k.sn||c.sn,kg,c),kg,cr.race,cr.label);(k.kids=k.kids||[]).push(kid);txt=fn(k)+' уступил(а) и родил(а) ребёнка: '+fn(kid)+'. Отношения испорчены навсегда.'}else txt=fn(k)+' уступил(а), но детей не получилось. Отношения испорчены навсегда.'}}
 story+='\n\n💬 '+txt;G.log.push(G.year+': семейный разговор — '+txt);autosave();draw()}
function descList(root){const out=[];const walk=(p,d)=>{if(d>4)return;(p.kids||[]).forEach(k=>{if(k.alive!==false&&d+1>=1)out.push({p:k,d:d+1,owner:p});walk(k,d+1)})};walk(root,0);return out}
function lineageNote(old,note){G.lineage.push({name:fn(old),g:old.g,face:old.face,race:old.race,birth:old.birth,death:G.year-1,gen:G.gen,money:Math.round(old.money),top:topSkill(old),fam:G.fam.name,rep:old.rep,note})}
function switchHero(t,owner){const old=G.c;if(!t||t===old||t.alive===false)return;const par=owner||old;
 lineageNote(old,'жив(а), передал(а) род');
 const nb=person({...t,pers:t.pers||[],traits:t.traits||[]},t.reg!=null?t.reg:old.reg,old.social,Math.max(0,Math.round(t.cash||0)),[],G.fam.name);
 nb.spouse=t.spouse&&t.spouse.alive!==false?t.spouse:null;nb.kids=t.kids||[];nb.par=[par,par.spouse].filter(Boolean);nb.sibs=(par.kids||[]).filter(x=>x!==t&&x.alive!==false);
 nb.items=allItemsOf(t).concat(allItemsOf(old));old.items=[];old.eq={head:null,body:null,hands:null,legs:null,acc:null,weapon:null};nb.money=(nb.money||0)+Math.round(old.money||0);old.money=0;nb.bank=(nb.bank||0)+(old.bank||0);old.bank=0;nb.props=(nb.props||[]).concat(old.props||[]);old.props=[];nb.friends=[];nb.face=t.face;nb.look=t.look||{hair:HAIR[t.face.hc],eyes:EYES[t.face.ec]};nb.raceLabel=t.raceLabel||t.race;nb.quals=t.quals||[];nb.lvl=t.lvl||1;
 G.c=nb;G.gen++;migrate();sel={};tab=0;story='Ты продолжаешь жизнь за '+fn(nb)+' ('+RNP(nb)+', '+age(nb)+' л.). Прошлый герой '+fn(old)+' остался в роду.';G.log.push(G.year+': продолжение за '+fn(nb));autosave();draw()}
function playDesc(i){const d=descList(G.c)[i];if(d)switchHero(d.p,d.owner)}
function bornTo(t){if(!t||t.alive===false)return;const pb=t.spouse&&t.spouse.alive!==false?t.spouse:{race:t.race,g:t.g=='М'?'Ж':'М',face:randFace(t.race,t.g=='М'?'Ж':'М'),pers:[],sn:t.sn,reg:t.reg,raceLabel:t.race};
 const cr=childRaces(t,pb),g=P(['М','Ж']);const kid=makeChild(t,pb,uniqueFirst(cr.race,t.sn||G.c.sn,g,G.c),g,cr.race,cr.label);kid.birth=G.year;
 G.bornEd={kid,t,pb};draw()}
function bornDesc(i){const d=descList(G.c)[i];if(d)bornTo(d.p)}
function bornView(){const b=G.bornEd,k=b.kid;
 let faces='';FLD.forEach(([f,l,op])=>{if(f=='bd'&&k.g!='М')return;faces+='<label>'+l+'<select id="ff_'+f+'">'+op.map((x,i)=>'<option value="'+i+'"'+(i==k.face[f]?' selected':'')+'>'+x+'</option>').join('')+'</select></label>'});
 return'<h2>👶 Новая жизнь</h2><div class="card"><p>Родители: '+fn(b.t)+' и '+fn(b.pb)+'. Порода: '+chip(k.raceLabel,'gold')+'</p><p><input id="bn" maxlength="24" value="'+k.name+'" placeholder="Имя"> <button onclick="rndBornName()">🎲</button></p><p>Пол: <select id="f_g" onchange="faceUpd()"><option value="М"'+(k.g=='М'?' selected':'')+'>мальчик</option><option value="Ж"'+(k.g=='Ж'?' selected':'')+'>девочка</option></select></p><input type="hidden" id="f_race" value="'+k.race+'">'+
 '<div class="pcw"><span id="fpv"></span><div><button onclick="rndBornFace()">🎲 Случайное лицо</button><br><small>Внешность можно поменять до начала жизни.</small></div></div><div class="form fine">'+faces+'</div>'+
 '<p><button class="big" onclick="finishBorn()">▶ Начать жизнь</button> <button onclick="G.bornEd=null;draw()">Отмена</button></p></div>'}
function rndBornName(){const b=G.bornEd;document.getElementById('bn').value=uniqueFirst(b.kid.race,b.kid.sn,document.getElementById('f_g').value||b.kid.g,G.c)}
function rndBornFace(){const b=G.bornEd,g=document.getElementById('f_g').value||b.kid.g,f=randFace(b.kid.race,g);FLD.forEach(([k])=>{const e=document.getElementById('ff_'+k);if(e)e.value=f[k]});faceUpd()}
function finishBorn(){const b=G.bornEd;if(!b)return;const k=b.kid;const nm=(document.getElementById('bn').value||'').trim()||uniqueFirst(k.race,k.sn,k.g,G.c);
 const g=document.getElementById('f_g').value||k.g;const f=Object.assign({},k.face,faceVals());
 k.name=nm;k.g=g;k.face=f;k.look={hair:HAIR[f.hc],eyes:EYES[f.ec]};k.birth=G.year;
 const old=G.c;lineageNote(old,'ушёл(ла) в новую жизнь, родившись в роду');
 const nb=person({...k},k.reg!=null?k.reg:old.reg,old.social,5,[],G.fam.name);
 nb.par=[b.t,b.pb];nb.items=allItemsOf(old);old.items=[];old.eq={head:null,body:null,hands:null,legs:null,acc:null,weapon:null};nb.money=(nb.money||0)+Math.round(old.money||0);old.money=0;nb.bank=(nb.bank||0)+(old.bank||0);old.bank=0;nb.props=(nb.props||[]).concat(old.props||[]);old.props=[];nb.sibs=(b.t.kids||[]).filter(x=>x!==k&&x.alive!==false);nb.spouse=null;nb.kids=[];nb.friends=[];nb.raceLabel=k.raceLabel||k.race;
 G.c=nb;G.gen++;G.bornEd=null;migrate();sel={};tab=0;story='Ты родился(ась) в год '+G.year+' у '+fn(b.t)+' и '+fn(b.pb)+'. Род: '+G.fam.name+'.';G.log.push(G.year+': родился(ась) '+fn(nb));autosave();draw()}
function vConn(){const c=G.c,card=(p,rel,w,i)=>cdv(portrait(p,'sm fl')+'<b>'+fn(p)+'</b> '+chip(rel)+(p.alive===false?chip('†','bad'):'')+(p.ruined?chip('отношения испорчены навсегда','bad'):'')+(p.legacy?chip('🏅 наследие: '+p.legacy,'gold'):'')+'<br>'+RNP(p)+', '+(G.year-p.birth)+' л. · '+(p.job||'—')+(p.reg!=null?' · '+REG[p.reg].n:'')+'<br><small>Характер: '+((p.pers||[]).map(x=>traitIcon(x)+' '+x).join(', ')||'—')+(p.cash!=null?' · достаток: '+wlt(p.cash):'')+'</small>'+(p.lvl&&!p.ruined?'<br>Отношения: '+'♥'.repeat(Math.min(5,p.lvl)):'')+(p.inparty?'<br>⚔ В группе ('+p.role+')':'')+(w?'<br>'+cBtns(w,i,p):''));
 const sec=(t,a)=>a.length?'<h3>'+t+'</h3><div class="cards">'+a.join('')+'</div>':'';
 const D=descList(c),dl=D.map((x,i)=>cdv(portrait(x.p,'xs fl')+'<b>'+fn(x.p)+'</b> '+chip(x.d==1?'ребёнок':x.d==2?'внук/внучка':'правнук/правнучка')+'<br>'+RNP(x.p)+', '+(G.year-x.p.birth)+' л. · '+(x.p.job||'—')+(x.p.reg!=null?' · '+REG[x.p.reg].n:'')+'<br><small>'+((x.p.pers||[]).map(t=>traitIcon(t)+' '+t).join(', ')||'черт пока нет')+'</small><br><button onclick="playDesc('+i+')">🎭 Играть за него</button> <button onclick="bornDesc('+i+')">👶 Родиться у него</button>'));
 return'<h2>🤝 Связи</h2>'+sec('Родители',c.par.map((p,i)=>card(p,p.rel,'p',i)))+sec('Супруг(а)',c.spouse?[card(c.spouse,'супруг(а)','s',0)]:[])+sec('Дети',c.kids.map((k,i)=>card(k,k.alive===false?'умер(ла)':(k.g=='М'?'сын':'дочь'),'k',i)))+sec('Братья и сёстры',(c.sibs||[]).map(k=>card(k,'брат/сестра')))+sec('Друзья и знакомые',c.friends.map((f,i)=>card(f,f.merc?'напарник':'друг','f',i)))+sec('Потомки: продолжить игру или родиться у них',dl)+romSec()}

// ===== v10: close-kin grief only, clear relocation, move mode =====
function isClose(c,p){return (c.par||[]).includes(p)||(c.kids||[]).includes(p)||(c.sibs||[]).includes(p)||p===c.spouse||p===c.exSp||(c.kids||[]).some(k=>(k.kids||[]).includes(p)||k.spouse===p)}
function killRel(c,p,rel,cause){if(!p||p.alive===false)return;p.alive=false;p.died=G.year;p.cause=cause;p.dRel=rel;if(p.items&&p.items.length){c.items.push(...p.items);p.items=[]}
 G.log.push(G.year+': умер(ла) '+rel+' '+fn(p)+' — '+cause.t);
 if(!isClose(c,p)){G.world.hist.push(G.year+': умер(ла) '+fn(p)+' ('+rel+'), '+cause.t);return}
 G.griefQ=G.griefQ||[];G.griefQ.push({p,rel,cause,reg:p.reg!=null?p.reg:c.reg,year:G.year})}
function moveCost(i){return Math.round(40*((ADJ[G.c.reg]||[]).includes(i)?1:2))}
function relocate(i,ok){const c=G.c;if(i==c.reg)return alert('Ты уже живёшь здесь');if(!((G.known||{})[i]))return alert('Этот край неизвестен: сначала узнай дорогу.');const cost=moveCost(i);
 if(c.money<cost)return alert('На переезд нужно '+cost+' С, а у тебя '+Math.round(c.money)+' С');
 const warn=[];if(c.ed.at)warn.push('учёба «'+INST[c.ed.at].n+'» прекратится');if(c.gl&&c.gl.act.length)warn.push('взятые задания гильдии будут отменены');
 if(warn.length&&!ok)return askConfirm('Переезд в «'+REG[i].n+'» ('+cost+' С): '+warn.join('; ')+'. Продолжить?',()=>relocate(i,true));
 if(c.ed.at)dropout(c,1);if(c.gl){c.gl.act=[];c.gl.breg=-1}
 const from=c.reg;c.money-=cost;led('Переезд: '+REG[i].n,-cost);c.reg=i;seeRegion(i);G.moveMode=false;G.log.push(G.year+': переезд из «'+REG[from].n+'» в «'+REG[i].n+'»');
 say('Ты переехал(а) из «'+REG[from].n+'» в «'+REG[i].n+'» (−'+cost+' С). Здесь цены ×'+((RPI[i]||1)*(G.world.price[REG[i].n]||1)).toFixed(2)+'.')}
function moveBtn(i){const c=G.c,kn=(G.known||{})[i]||0,cost=moveCost(i);if(!kn)return'<br><small class="lock">Этот край неизвестен: сначала узнай дорогу. Соседние земли открывают слухи.</small>';
 return'<br><button class="big" onclick="relocate('+i+')">🚶 Переехать (−'+cost+' С)</button>'+(c.money<cost?' <small class="lock">не хватает денег</small>':'')}
function toggleMove(){G.moveMode=!G.moveMode;draw()}
function moveFromMap(i){const kn=(G.known||{})[i]||0;if(!kn)return alert('Этот край неизвестен: сначала узнай дорогу.');if(i==G.c.reg){G.moveMode=false;return draw()}relocate(i);draw()}

// ===== v11: long arc "Эхо Лапласа" (about 900 years, authored, Laplace canon-aligned) =====
function arcInit(){G.arc=G.arc||{on:false,start:null,seal:100,cult:0,region:null,laplace:'sealed',outcome:null,final:null,done:false};return G.arc}
const arcY=()=>(G.arc&&G.arc.start!=null)?G.year-G.arc.start:-1;
const heroPowAll=c=>pw(c)+traitPow(c)+party(c).reduce((s,f)=>s+(f.pw||1),0);
const clampP=x=>Math.max(.06,Math.min(.93,x));
const winChance=(c,diff)=>clampP(.5+(heroPowAll(c)-(diff*.45+.3))*.22);
function battleRisk(c,diff){const w=winChance(c,diff);return Math.round(((1-w)*(.02*diff+(c.hp<=30*diff/2?.4:0)))*100)}
function battle(c,diff,label){const win=Math.random()<winChance(c,diff);
 if(win){const dmg=Math.round(R(3,10)*diff/2);if(diff>=7)markFamous(c,'победа в битве с «'+label+'»');c.hp-=dmg;c.rep+=diff>=6?3:1;const gold=Math.round(R(40,120)*diff/2);c.money+=gold;led('Добыча: '+label,gold);gain(c,'sg',diff*2);
  return{win:true,txt:'Ты одержал победу над «'+label+'»: −'+dmg+' здоровья, добыча '+gold+' С.'}}
 const dmg=Math.round(R(14,30)*diff/2);c.hp-=dmg;if(diff>=6)c.rep-=0;else c.rep-=1;
 if(Math.random()<.02*diff){c.hp=0;return{win:false,dead:true,txt:'В схватке с «'+label+'» тебя смертельно ранило.'}}
 return{win:false,txt:'«'+label+'» оказался сильнее: ты отступил с ранами (−'+dmg+' здоровья).'}}
function bOpt(c,diff,label){return label+' (риск гибели ~'+battleRisk(c,diff)+'%)'}
function setArcOutcome(v,lap){G.arc.outcome=v;if(lap)G.arc.laplace=lap}
Object.assign(STORY,{
 L1:{ch:1,n:'Знамения',w:c=>!arcInit().on&&G.year-G.y0>=12&&age(c)>=8,
  t:()=>P(['📜 В архиве королевства нашли обгоревший свиток: в нём описан «Лаплас, что спит под печатью». Писарь клянётся, что такого имени в хрониках не было.','🌙 Три ночи подряд над «'+REG[G.c.reg].n+'» светится звезда, которой раньше не было. Старики говорят: так печать даёт знать о себе.','🕯 Торговец за полцены продаёт амулет с выгравированным драконом. Он шепчет, что амулет «зовёт тех, кто помнит».']),
  o:()=>[['Изучить древние свитки',c=>{arcInit().on=true;G.arc.start=G.year;G.arc.region=c.reg;c.sk.lit+=6;G.arc.seal+=5;return'Свитки подробно описывают Войну Лапласа пятисотлетней давности. Печать, как сказано, держится на клятвах, которые кто-то должен помнить.'}],
   ['Рассказать гильдии',c=>{arcInit().on=true;G.arc.start=G.year;G.arc.region=c.reg;G.arc.cult-=5;c.rep+=2;if(c.money>=20)c.money-=20;return'Гильдия отнеслась серьёзно и выделила людей для расследования.'}],
   ['Списать на суеверия',c=>{arcInit().on=true;G.arc.start=G.year;G.arc.region=c.reg;G.arc.cult+=10;return'Ты отмахнулся. Слухи расползлись быстрее, чем ты думал.'}]]},
 L2:{ch:1,n:'Тени культа',w:c=>G.arc&&G.arc.on&&arcY()>=30,
  t:()=>'🕯 В подвалах «'+REG[G.arc.region!=null?G.arc.region:G.c.reg].n+'» собираются люди в серых плащах. Они поют на языке, который никто не знает, и говорят о «пробуждении».',
  o:()=>[[bOpt(G.c,2,'Проникнуть в общество'),c=>{const b=battle(c,2,'стражей общества');if(b.win){G.arc.cult-=15;c.money+=R(60,150);return b.txt+' Ты узнал имена, и общество ослабло.'}return b.txt}],
   ['Раскрыть властям',c=>{G.arc.cult-=10;c.rep+=2;if(Math.random()<.04){c.hp=0;return'Заговорщики подстерегли тебя ночью. Ты не выжил.'}setSt(G.arc.region!=null?G.arc.region:c.reg,'смута');return'Стража провела облавы, но часть людей ушла в глубину. Край напряжён.'}],
   ['Войти в доверие',c=>{if(Math.random()<.45+c.st.cha*.03){G.arc.cult+=5;c.st.cha+=.3;return'Тебя приняли как своего. Ты видишь, что культ обещает вернуть Лапласа любой ценой.'}G.arc.cult+=5;return'Тебе не поверили. Культ стал осторожнее.'}]]},
 L3:{ch:1,n:'Трещина печати',w:c=>G.arc&&G.arc.on&&arcY()>=90,
  t:()=>'⚡ Ночью по земле пошла трещина. Из неё тянет холодом, а маги Раноа говорят: печать ослабла. Нужно решать, идти ли туда самому.',
  o:()=>[[bOpt(G.c,3,'Идти к печати'),c=>{const b=battle(c,3,'стражи печати');if(b.win){G.arc.seal+=20;return b.txt+' Печать укреплена.'}G.arc.seal-=10;return b.txt+' Печать ослабла ещё сильнее.'}],
   ['Укрепить печать ритуалом (300 С)',c=>{if(c.money<300)return'Денег на ритуал не хватило. Трещина растёт.';c.money-=300;led('Ритуал печати',-300);G.arc.seal+=30;c.rep+=1;return'Ритуал закрыл трещину. Маги Раноа благодарят.'}],
   ['Не вмешиваться',c=>{G.arc.seal-=15;return'Ты решил не лезть. Трещина продолжает расти.'}]]},
 L4:{ch:1,n:'Возрождение',w:c=>G.arc&&G.arc.on&&arcY()>=170,
  t:()=>'🔥 Печать треснула окончательно. Над «'+REG[G.arc.region!=null?G.arc.region:G.c.reg].n+'» встал красный столб, и голос, который нельзя забыть, назвал твоё имя. Это Демон-Лаплас, сбросивший печать. Бог техник Лаплас, живой и далёкий, молчит.',
  o:()=>{const rg=G.arc.region!=null?G.arc.region:G.c.reg;return[[bOpt(G.c,6,'Сразиться с Демоном-Лапласом'),c=>{const b=battle(c,6,'Демон-Лаплас');if(b.win){setArcOutcome('defeated','sealed');G.arc.seal+=25;setSt(rg,'мир');return b.txt+' Демон снова уходит в печать, и на этот раз глубже.'}setArcOutcome('risen','risen');setSt(rg,'война');G.world.rulers[REG[rg].n]='Демон-Лаплас';if(b.dead)return b.txt+' Демон остаётся на свободе.';return b.txt+' Демон остаётся на свободе.'}],
   ['Вести переговоры',c=>{if(Math.random()<.3+c.st.cha*.025+Math.min(.1,c.rep*.01)){setArcOutcome('pact','pact');setSt(rg,'смута');return'Демон согласился на перемирие: он не тронет людей, пока жива печать клятв. Это хрупкий мир.'}setArcOutcome('risen','risen');setSt(rg,'война');G.world.rulers[REG[rg].n]='Демон-Лаплас';return'Переговоры провалились. Демон начал войну.'}],
   ['Ритуал жертвы',c=>{const it=c.items.length?c.items.splice(R(0,c.items.length-1),1)[0]:null;c.hp-=R(10,25);if(Math.random()<.06){c.hp=0;return'Ритуал обернулся против тебя. Ты погиб(ла), но печать закрылась.'}setArcOutcome('sacrificed','sealed');G.arc.seal+=40;return'Печать закрыта ценой крови'+(it?' (потеряна вещь: '+it+')':'')+'. Демон снова в клетке.'}],
   ['Обратиться к Богу техник',c=>{if(Math.random()<.4+c.st.cha*.02){for(const k in c.sk)if(SK[k]&&k!='lit')c.sk[k]+=3;setArcOutcome('technique','weakened');setSt(rg,'смута');return'Бог техник откликнулся и передал тебе часть своих знаний: навыки выросли. Демон ослаблен, но не побеждён.'}setArcOutcome('risen','risen');setSt(rg,'война');return'Бог техник не ответил. Демон ушёл в наступление.'}],
   ['Бежать',c=>{setArcOutcome('fled','risen');c.money-=Math.min(50,c.money);setSt(rg,'война');return'Ты бежал. Демон остаётся на свободе, и весь край знает, что ты ушёл.'}]]}},
 L5:{ch:1,n:'Наследие',w:c=>G.arc&&G.arc.on&&arcY()>=235&&G.arc.outcome,
  t:()=>{const o=G.arc.outcome;return o=='defeated'?'🕯 Тех, кто сражался, вспоминают в каждой деревне. Хроники рассказывают о победе, но шрамы на земле остались.':o=='sacrificed'?'🕯 Печать держится на крови тех, кто отдал жизнь. Потомки пришли к вашему дому и спрашивают, что это значит.':o=='pact'?'🕯 Перемирие держится. Но в культе зреют те, кто хочет сорвать его.':o=='technique'?'🕯 Тебе говорят, что знания Бога техник никогда не даются даром. Что ты должен взамен?':'🕯 Демон на свободе. Беженцы стекаются в столицы, и правители спорят, кто виноват.'},
  o:()=>[['Восстановить край (−120 С)',c=>{if(c.money<120)return'Денег на восстановление не хватило.';c.money-=120;led('Восстановление края',-120);setSt(G.arc.region!=null?G.arc.region:c.reg,'мир');c.rep+=2;return'Край залечивает раны. Люди помнят, кто помог.'}],
   ['Записать хронику',c=>{c.sk.lit+=8;c.rep+=1;G.arc.cult-=5;return'Ты записал всё, что видел. Хроника станет уроком для потомков.'}],
   ['Расколоть культ',c=>{if(Math.random()<.5){G.arc.cult-=25;return'Культ раскололся: часть последователей отреклась от Лапласа.'}G.arc.cult+=15;return'Раскол не удался: культ стал сильнее в подполье.'}]]},
 L6:{ch:1,n:'Вторая волна',w:c=>G.arc&&G.arc.on&&arcY()>=400,
  t:()=>G.arc.laplace=='sealed'?'🕳 Из глубин поднимается то, что осталось от культа: слуги Лапласа хотят выкупить его свободу.':'🔥 Демон снова в движении. Его армии собираются у границ, и каждый, кто помнит войну, знает, что новая битва неизбежна.',
  o:()=>G.arc.laplace=='sealed'?[[bOpt(G.c,3,'Остановить слуг культа'),c=>{const b=battle(c,3,'слуги культа');if(b.win){G.arc.cult-=20;return b.txt}return b.txt}],['Тайно уничтожить алтарь',c=>{if(Math.random()<.5+c.st.luck*.02){G.arc.cult-=30;return'Алтарь разрушен ночью. Никто не узнал, кто это сделал.'}G.arc.cult+=10;return'Тебя заметили. Культ стал осторожнее.'}]]:[[bOpt(G.c,5,'Встретить Демона в поле'),c=>{const b=battle(c,5,'армии Демона-Лапласа');if(b.win){G.arc.laplace='weakened';return b.txt+' Демон отступил, но не сдался.'}G.arc.laplace='risen';return b.txt}],['Собрать союз из трёх регионов (−200 С)',c=>{if(c.money<200)return'Не хватило денег на союз.';c.money-=200;led('Союз регионов',-200);c.rep+=3;G.arc.laplace=G.arc.laplace=='risen'?'weakened':G.arc.laplace;return'Союз собран. Демону стало труднее набирать армии.'}]]},
 L7:{ch:1,n:'Последний бой',w:c=>G.arc&&G.arc.on&&arcY()>=600&&G.arc.laplace!='sealed'&&!G.arc.done,
  t:()=>'⚔ Армии Демона-Лапласа встали у последней линии обороны. Это решающая схватка. Хроники будут писать о ней веками.',
  o:()=>[[bOpt(G.c,7,'Вступить в решающую битву'),c=>{const b=battle(c,7,'Демон-Лаплас и его армия');if(b.win){G.arc.final='victory';G.arc.laplace='defeated';return b.txt+' Демон повержен. Печать больше не нужна.'}G.arc.final=null;G.arc.laplace='risen';return b.txt+' Ты отступил. Демон жив, и последний бой впереди.'}],
   ['Предложить мир Богу техник',c=>{if(Math.random()<.35+c.st.cha*.02+Math.min(.12,c.rep*.01)){G.arc.final='peace';G.arc.laplace='pact';return'Бог техник выступил посредником. Демон принял мир на условиях, которые будут обсуждать века.'}return'Посредничество провалилось. Битва неизбежна.'}]]},
 L7b:{ch:1,n:'Тихая печать',w:c=>G.arc&&G.arc.on&&arcY()>=650&&G.arc.laplace=='sealed'&&!G.arc.done,
  t:()=>'🕯 Печать держится. Годы прошли без новых трещин. Вопрос лишь в том, кто будет её стеречь.',
  o:()=>[['Закрепить печать (150 С)',c=>{if(c.money<150){G.arc.final='sealed_quiet';return'Денег на закрепление не хватило. Печать держится по старым клятвам, но не станет вечной.'}c.money-=150;led('Закрепление печати',-150);G.arc.seal+=20;G.arc.final='sealed_quiet';return'Печать закреплена. Имя Демона-Лапласа становится легендой.'}],['Оставить как есть',c=>{G.arc.final='sealed_quiet';return'Ты оставил печать в покое. Что будет дальше, знают только потомки.'}]]},
 L8:{ch:1,n:'Окончательный выбор',w:c=>G.arc&&G.arc.on&&arcY()>=700&&G.arc.final==null&&G.arc.laplace!='sealed'&&!G.arc.done,
  t:()=>'⚡ Последний шанс. Демон-Лаплас ждёт у печати, а Бог техник выжидает. Решение теперь за тобой.',
  o:()=>[[bOpt(G.c,8,'Нанести последний удар'),c=>{const b=battle(c,8,'Демон-Лаплас');if(b.win){G.arc.final='victory';G.arc.laplace='defeated';return b.txt+' Демон повержен навсегда.'}G.arc.final='defeat';G.arc.laplace='risen';return b.txt+' Демон торжествует.'}],
   ['Запечатать навсегда (300 С)',c=>{if(c.money<300){G.arc.final='sealed_quiet';G.arc.laplace='sealed';return'Денег на вечную печать не хватило. Печать держится на старых клятвах и не станет вечной.'}c.money-=300;led('Вечная печать',-300);G.arc.seal+=60;G.arc.final='sealed_forever';G.arc.laplace='sealed';if(Math.random()<.05){c.hp=0;return'Печать забрала и твою жизнь. Больше Демон не выйдет.'}return'Печать стала вечной. Цена оказалась высокой, но мир уцелел.'}],
   ['Предложить мир',c=>{if(Math.random()<.25+c.st.cha*.02){G.arc.final='peace';G.arc.laplace='pact';return'Демон принял мир. Это соглашение будет проверено временем.'}G.arc.final='defeat';G.arc.laplace='risen';return'Переговоры провалились. Демон начал последнюю войну, и край стал полем руин.'}]]},
 L9:{ch:1,n:'Эпилог',w:c=>G.arc&&G.arc.on&&!G.arc.done&&arcY()>=900,
  t:()=>{const f=G.arc.final||'sealed_quiet';return f=='victory'?'🌅 Демон-Лаплас повержен. Хроники называют твоё имя среди тех, кто спас мир.':f=='sealed_forever'?'🕯 Печать стала вечной. Имя Демона остаётся страшной сказкой, которую рассказывают детям.':f=='peace'?'🕊 Мир заключён. Он хрупок, но люди и Демон научились жить рядом.':f=='defeat'?'🔥 Край лежит в руинах. Потомки восстанавливают то, что осталось.':'🕯 Печать держится, и никто не знает, на сколько ещё хватит.'},
  o:()=>[['Записать летопись',c=>{G.arc.final=G.arc.final||'sealed_quiet';c.sk.lit+=10;c.rep+=2;G.arc.done=true;return'Летопись записана. Её будут читать ещё сотни лет.'}],['Передать память потомкам',c=>{G.arc.final=G.arc.final||'sealed_quiet';c.rep+=1;for(const k of c.kids)k.lvl=(k.lvl||1)+1;G.arc.done=true;return'Ты рассказал историю детям. Некоторые запомнят её навсегда.'}]]}
});

// ===== v12: heirloom (особые) вещи, региональные рейды на драконов раз в 50 лет =====
Object.assign(ITEMS_DB,{
 'Клинок Утренней Зари':{n:'Клинок Утренней Зари',cat:'weapon',slot:'weapon',price:0,stat:{str:2,agi:1},sk:{sg:10},heirloom:true,tier:4,d:'Клинок, который не тускнеет. Говорят, он хранит тепло первого рассвета.'},
 'Панцирь Ауриана':{n:'Панцирь Ауриана',cat:'armor',slot:'body',price:0,stat:{end:3,cha:1.5},heirloom:true,tier:4,d:'Лёгкая броня из чешуи стража. Отражает удары, как зеркало отражает свет.'},
 'Коготь Вечной Зимы':{n:'Коготь Вечной Зимы',cat:'weapon',slot:'weapon',price:0,stat:{str:1.5,int:1},sk:{sn:9},heirloom:true,tier:4,d:'Коготь ледяного дракона. Холод остаётся в оружии навсегда.'},
 'Лист Древнего Дерева':{n:'Лист Древнего Дерева',cat:'acc',slot:'acc',price:0,stat:{int:2,luck:2},mana:20,heirloom:true,tier:4,d:'Лист, который не увядает. Укрепляет связь с магией леса.'},
 'Клинок Лабиринта':{n:'Клинок Лабиринта',cat:'weapon',slot:'weapon',price:0,stat:{agi:2,luck:1},sk:{sw:9},heirloom:true,tier:4,d:'Клинок с самого дна лабиринта. Он всегда находит слабое место.'},
 'Корона Пепла':{n:'Корона Пепла',cat:'armor',slot:'head',price:0,stat:{int:2,cha:2},sk:{magic:9},heirloom:true,tier:4,d:'Корона из пепла чёрного дракона. Гордые носят её, слабые боятся.'},
 'Чешуя Короля-Дракона':{n:'Чешуя Короля-Дракона',cat:'armor',slot:'body',price:0,stat:{end:4,str:1},heirloom:true,tier:4,d:'Доспех из чешуи древнего короля. Почти не весит, но выдерживает всё.'},
 'Посох Драконьего Пламени':{n:'Посох Драконьего Пламени',cat:'magic',slot:'weapon',price:0,stat:{int:3},sk:{magic:14},mana:25,heirloom:true,tier:4,d:'Посох, в котором горит пламя драконицы. Магия звучит громче.'}});
const RAIDS=[
{boss:'Пламенный дракон Кэриас',tag:'огненный дракон равнин',d:'Огонь выжигает поля у подножия гор. Дракон охраняет старое гнездо. (авторский рейд)',diff:5,item:'Клинок Утренней Зари'},
{boss:'Дракон-страж Ауран',tag:'небесный страж',d:'Крылатый страж обходит священные земли. Его чешуя отражает свет, как зеркало. (авторский рейд)',diff:5.3,item:'Панцирь Ауриана'},
{boss:'Ледяной дракон Вейрунд',tag:'дракон вечных снегов',d:'Дыхание ледника замораживает перевалы. Дракон спит в пещере под вершиной. (авторский рейд)',diff:5.6,item:'Коготь Вечной Зимы'},
{boss:'Древний дракон-лесник Силваэрн',tag:'хранитель леса',d:'Дракон, который когда-то был деревом. Лесные народы просят не тревожить его. (авторский рейд)',diff:5.9,item:'Лист Древнего Дерева'},
{boss:'Дракон лабиринта Кирос',tag:'охотник в подземьях',d:'Дракон, выросший в лабиринтах, знает каждый поворот. (авторский рейд)',diff:6.2,item:'Клинок Лабиринта'},
{boss:'Чёрный дракон Нокстэр',tag:'тень демонических земель',d:'Дракон, которого боятся даже демоны. Его корона из пепла видна издалека. (авторский рейд)',diff:6.5,item:'Корона Пепла'},
{boss:'Король-дракон Ардвик',tag:'последний король драконов',d:'Старый правитель, чьи подданные давно исчезли. Он ждёт достойного противника. (авторский рейд)',diff:6.8,item:'Чешуя Короля-Дракона'},
{boss:'Драконица-маг Серафель',tag:'драконья чародейка',d:'Дракон, владеющий магией лучше любого мага. Она сама выбирает противников. (авторский рейд)',diff:7.1,item:'Посох Драконьего Пламени'}];
function raidNextOf(i){G.raidNext=G.raidNext||{};if(G.raidNext[i]==null)G.raidNext[i]=(G.y0||G.year)+12+i*7;return G.raidNext[i]}
function heirloomsOf(p){return[...(p.items||[]),...Object.values(p.eq||{}).filter(Boolean)].filter((x,j,a)=>a.indexOf(x)===j&&itemOf(x).heirloom)}
function raidSign(i){const c=G.c;if(G.year!==raidNextOf(i))return alert('Запись открыта только в год рейда.');if(c.reg!=i)return alert('Рейд проходит в другом регионе. Переезжай туда, если хочешь участвовать.');
 if(!c.gl||c.gl.rank<3)return alert('В рейд берут приключенцев не ниже C-ранга.');if(c.hp<50)return alert('Для рейда нужно здоровье 50 и выше.');if(c.ed.at)return alert('Во время учёбы рейды недоступны.');
 if(G.raidSign&&G.raidSign.y==G.year)return alert('Ты уже записан(а) в этом году.');
 G.raidSign={reg:i,y:G.year};say('Ты записан(а) в рейд на «'+RAIDS[i].boss+'». Группа идёт вместе с тобой.')}
function raidYear(c,out){G.raidDone=G.raidDone||{};for(let i=0;i<REG.length;i++){const nx=raidNextOf(i);if(G.year!==nx)continue;
 const S=G.raidSign,R0=RAIDS[i];
 if(S&&S.reg==i&&S.y==G.year&&c.reg==i&&c.alive!==false&&c.hp>0){
  if(Math.random()<winChance(c,R0.diff*.85)){c.rep+=3;markFamous(c,'победа над драконом «'+R0.boss+'»');gain(c,'sg',4);const gold=Math.round(R(120,260)*(RPI[i]||1));c.money+=gold;led('Добыча рейда: '+R0.boss,gold);
   let drop=null;if(!G.raidDone[i]&&Math.random()<.4){drop=R0.item;G.raidDone[i]=true;c.items.push(drop)}
   out.push('🐉 Рейд на «'+R0.boss+'» завершён победой! Добыча: '+gold+' С'+(drop?'. Из сокровищницы дракона выпало особое оружие: «'+drop+'»! Такая вещь переходит по роду.':'.'));
   G.log.push(G.year+': рейд на «'+R0.boss+'» — победа')}
  else{const dmg=R(20,40);c.hp-=dmg;c.injury='травма';out.push('🐉 Рейд на «'+R0.boss+'» провален: дракон оказался сильнее. Ты ранен(а) (−'+dmg+' здоровья).');
   if(Math.random()<.02*R0.diff){c.hp=0;out.push('В рейде ты погиб(ла).')}G.log.push(G.year+': рейд на «'+R0.boss+'» — поражение')}
 }else{G.world.hist.push(G.year+': в «'+REG[i].n+'» прошёл рейд на «'+R0.boss+'» без участников')}
 G.raidNext[i]=nx+50}
 if(G.raidSign&&G.raidSign.y==G.year)G.raidSign=null}
function giveItem(name,idx){const c=G.c,k=(c.kids||[])[idx];if(!k||k.alive===false)return;const i=c.items.indexOf(name);if(i<0)return;c.items.splice(i,1);k.items=k.items||[];k.items.push(name);say('Ты передал(а) «'+name+'» ребёнку: '+fn(k)+'. Вещь перейдёт к нему, когда он продолжит род.')}
function raidHtml(){const c=G.c,i=c.reg,R0=RAIDS[i],nx=raidNextOf(i),left=nx-G.year,signed=G.raidSign&&G.raidSign.y==G.year&&G.raidSign.reg==i;
 const st=left>1?'<small>Следующий рейд через '+left+' лет.</small>':left==1?'<small>Рейд объявлен: будет в следующем году. Готовься.</small>':left==0?(signed?'<b>Ты записан(а) в рейд.</b>':'<button class="big" onclick="raidSign('+i+')">Записаться в рейд</button> <small>Шанс на особое оружие 40%, но только один раз на мир.</small>'):'';
 return'<h3>🐉 Рейд региона «'+REG[i].n+'»</h3><div class="cards">'+cdv('<b>'+R0.boss+'</b> — '+R0.tag+'<br><small>'+R0.d+'</small><br>Сила дракона: '+R0.diff.toFixed(1)+' · раз в 50 лет<br>Особое оружие: «'+R0.item+'»'+(G.raidDone&&G.raidDone[i]?' <span class="chip bad">уже добыто в этом мире</span>':'')+'<br>'+st)+'</div>'}
function sellItem(n){const c=G.c,i=c.items.indexOf(n);if(i<0)return;if(itemOf(n).heirloom)return alert('Особую вещь нельзя продать: она передаётся по роду.');c.items.splice(i,1);const x=Math.round((itemOf(n).price||180)*.6);c.money+=x;led('Продажа: '+n,x);draw()}
function vInv(){const c=G.c,cnt={};c.items.forEach(n=>cnt[n]=(cnt[n]||0)+1);
 const cd=h=>'<div class="card">'+h+'</div>',pow=Object.entries(c.eqS||{}).map(([k,v])=>chip((ST[k]||SK[k]||k)+' '+(v>0?'+':'')+(Math.round(v*10)/10))).join('');
 let h='<h2>🎒 Инвентарь</h2><h3>Экипировка</h3><div class="cards eqg">'+Object.keys(SLOTS).map(sl=>{const n=(c.eq||{})[sl];const d=n?itemOf(n):null;
  return cd('<b>'+SLOTS[sl]+'</b><br>'+(d?'<span class="chip gold">'+d.n+'</span>'+(d.heirloom?' <span class="chip">особое</span>':'')+'<br><small>'+(d.d||'')+'</small><br>'+eqChips(d)+'<br><button onclick="unequip(G.c,\''+sl+'\');draw()">Снять</button>':'<small>пусто</small>'))}).join('')+'</div>';
 h+='<div class="meters"><div>Бонусы экипировки: '+(pow||'нет')+(c.eqM?' · мана +'+c.eqM:'')+'</div></div>';
 const e=Object.keys(cnt);if(!e.length)return h+cd('Пока пусто. Вещи можно купить в лавке, получить в гильдии или добыть в рейде.');
 const grp=Object.keys(CAT).map(k=>[k,e.filter(n=>itemOf(n).cat==k)]).filter(([,a])=>a.length);
 const kids=(c.kids||[]).map((kk,i)=>[kk,i]).filter(([kk])=>kk.alive!==false);
 h+=grp.map(([k,a])=>'<h3>'+CAT[k]+'</h3><div class="cards">'+a.map(n=>{const d=itemOf(n),worn=Object.values(c.eq||{}).includes(n);
  return cd('<b>'+d.n+'</b> ×'+cnt[n]+(worn?' <span class="chip good">надето</span>':'')+(d.heirloom?' <span class="chip gold">особое · по роду</span>':'')+'<br><small>'+(d.d||'')+'</small><br>'+eqChips(d)+'<br>'+
   (d.slot?'<button onclick="equip(G.c,\''+n+'\');draw()">Надеть</button> ':'')+(d.cat=='cons'?'<button onclick="useItem(G.c,\''+n+'\');draw()">Использовать</button> ':'')+(d.heirloom?'':'<button onclick="sellItem(\''+n+'\')">Продать ('+Math.round((d.price||180)*.6)+' С)</button>')+
   (d.heirloom&&kids.length?'<br>'+kids.map(([kk,i])=>'<button onclick="giveItem(\''+n+'\','+i+')">Передать: '+fn(kk)+'</button>').join(' '):''))}).join('')+'</div>').join('');
 return h}

// ===== v13: наследие (выдающиеся персонажи помнятся), новые семейные события =====
function markFamous(c,why){if(!c||c.legendMark)return;c.legendMark=true;G.legends=G.legends||[];G.legends.push({n:fn(c),why,y:G.year,race:RNP(c)});
 G.log.push(G.year+': '+fn(c)+' прославился(ась): '+why);G.world.hist.push(G.year+': '+fn(c)+' прославился(ась): '+why);c.rep=(c.rep||0)+2}
function legendsHtml(){const L=G.legends||[];if(!L.length)return'<p><small>Пока никто из рода не прославился. Совершай подвиги — и потомки будут помнить это.</small></p>';
 return'<h3>🏅 Прославленные предки</h3><div class="cards">'+L.map(x=>cdv('<b>'+x.n+'</b> '+chip(x.race||'','gold')+'<br><small>'+x.why+' · '+x.y+' г.</small>')).join('')+'</div>'}
Object.assign(EVT,{
 relic:{a:16,need:c=>c.items.some(x=>itemOf(x).heirloom),t:()=>'🗡 Скупщик реликвий предлагает за твою особую вещь 900 С. Говорит, что когда-то она принадлежала его семье.',
  o:()=>[['Отказать твёрдо',c=>{c.rep+=1;return'Скупщик ушёл, пообещав вернуться. Слухи о твоей вещи расползлись.'}],
   ['Расспросить о прошлом',c=>{c.sk.lit+=4;if(Math.random()<.5){G.world.hist.push(G.year+': скупщик реликвий искал следы старого рода');return'Он назвал давно забытую семью, которая считает реликвию своей. Спор может вернуться.'}return'Он лгал, но ты многое понял о мире торговцев.'}],
   ['Припугнуть',c=>{const b=battle(c,2,'наёмники скупщика');return b.txt}]]},
 impostor:{a:18,need:c=>!!c.legendMark,t:()=>'🎭 Бродячий авантюрист называет себя твоим потомком и требует признать его. Он знает подробности твоей семьи, но имена перепутал.',
  o:()=>[['Признать и дать 100 С',c=>{if(c.money<100)return'Денег не хватило, и самозванец ушёл, злой и громкий.';c.money-=100;led('Признание самозванца',-100);c.rep-=2;return'Ты признал его. Люди смеются над тобой, но он исчез.'}],
   ['Проверить по хроникам',c=>{if(Math.random()<.4+c.sk.lit*.01){c.rep+=2;return'Ты поймал его на ошибках. Самозванец сбежал, а город помнит, как ты его разоблачил.'}c.money-=60;led('Выкуп за молчание',-60);return'Проверка не удалась, и ты заплатил, чтобы он замолчал.'}],
   ['Прогнать',c=>{c.rep-=1;return'Ты прогнал его у ворот. Он пригрозил рассказать, что ты «украл» чужое имя.'}]]},
 feast:{a:18,need:c=>c.legacy||c.legendMark,t:()=>'🍷 Знать королевства приглашает тебя на пир. Тебя хотят видеть: твоё имя или имя предков теперь звучит при дворах.',
  o:()=>[['Пойти на пир (40 С)',c=>{if(c.money<40)return'Нет даже денег, чтобы прилично одеться. Тебя не пустили.';c.money-=40;led('Пир знати',-40);if(Math.random()<.45+c.st.cha*.03){c.rep+=3;c.st.cha+=.2;return'Тебя заметили. Беседа с лордом открыла новые связи.'}c.rep-=1;return'Ты неловко молчал(а) весь вечер. Гости запомнили.'}],
   ['Отказаться',c=>{c.rep-=1;return'Ты не пришёл(ла). Знать не любит, когда ей пренебрегают.'}],
   ['Прислать подарок (60 С)',c=>{if(c.money<60)return'Подарок не на что купить.';c.money-=60;led('Подарок знати',-60);c.rep+=1;return'Подарок принят. Тебя вежливо помнят.'}]]},
 cult_recruit:{a:16,need:c=>!!(G.arc&&G.arc.on),t:()=>'🕯 Человек в сером плаще предлагает тайное знание о Лапласе. Говорит, что знает, как «вернуть то, что сломано».',
  o:()=>[['Выслушать',c=>{G.arc.cult+=8;c.sk.lit+=3;return'Ты узнал больше, чем хотел. Культ стал сильнее в твоих мыслях и в городе.'}],
   ['Донести страже',c=>{G.arc.cult-=6;c.rep+=1;return'Стража арестовала посредника. Культ потерял одного из людей.'}],
   ['Уйти',c=>'Ты ушёл, не оглядываясь.']]},
 rumor_dragon:{a:14,t:()=>'🐉 Торговцы шепчутся: над горами видели тень крыльев. Говорят, скоро снова будет рейд.',
  o:()=>[['Подготовиться (30 С)',c=>{if(c.money<30)return'Не на что готовиться.';c.money-=30;led('Подготовка к рейду',-30);gain(c,'sg',4);return'Ты укрепил снаряжение и тренировки.'}],['Не верить',c=>'Слухи — это слухи.']]}});
// legacy inheritance: famous parents make children famous-born
function legacyKid(kid,pa,pb){const f=[pa,pb].filter(p=>p&&(p.legendMark||p.legacy));if(!f.length)return;kid.legacy=f.map(p=>fn(p)).join(' и ');kid.rep=Math.max(kid.rep||0,Math.round(((pa.rep||0)+(pb.rep||0))/6))}

// ===== v14: новые черты (внешность, рост, настроение, вера, честность, мудрость), смайлики, наследование =====
const NEWPD={
 'красивый':'Привлекательная внешность: романы даются легче, в обществе больше доверия. 🥰',
 'некрасивый':'Внешность не запоминается и вызывает недоверие. Романы труднее. 😬',
 'высокий':'Высокий рост: сильнее в бою, но заметнее в толпе. 🦒',
 'карлик':'Низкий рост: меньше силы, зато тонкие руки для ремесла. 🍄',
 'среднего роста':'Обычный рост без особых преимуществ и недостатков. 🧍',
 'весёлый':'Легко сходится с людьми и поднимает настроение. 😄',
 'угрюмый':'Мрачный характер отталкивает, но серьёзность ценят. 😒',
 'набожный':'Веру уважают: репутация растёт медленно и верно. 🙏',
 'циничный':'Не верит словам, зато не обманешь. 🙄',
 'честный':'Слово держит: репутация растёт, торговля медленнее. 🤝',
 'лживый':'Легко обманывает: торговля выгоднее, репутация падает. 🎭',
 'мудрый':'Учится думать и помнит прочитанное. 🦉',
 'наивный':'Верит всему: учится быстро, но легко обмануть. 🌼'};
const PEMOJI={'смелый':'🦁','трусливый':'🐰','любознательный':'🔍','ленивый':'🦥','трудолюбивый':'🐝','общительный':'🗣','замкнутый':'🌙','хитрый':'🦊','жадный':'💰','щедрый':'🎁','осторожный':'🧐','импульсивный':'⚡'};
for(const k in NEWPD)PD[k]=NEWPD[k];
const NEWGROUPS=[['красивый','некрасивый'],['высокий','карлик','среднего роста'],['весёлый','угрюмый'],['набожный','циничный'],['честный','лживый'],['мудрый','наивный']];
for(const g of NEWGROUPS)for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++)OPP.push([g[i],g[j]]);
PERS.push(...Object.keys(NEWPD));
const TEMOJI=Object.assign({},PEMOJI,{'красивый':'🥰','некрасивый':'😬','высокий':'🦒','карлик':'🍄','среднего роста':'🧍','весёлый':'😄','угрюмый':'😒','набожный':'🙏','циничный':'🙄','честный':'🤝','лживый':'🎭','мудрый':'🦉','наивный':'🌼'});
function traitIcon(t){return TEMOJI[t]||'•'}
function confl(list,t){return list.some(x=>OPP.some(([a,b])=>(t==a&&x==b)||(t==b&&x==a)))}
function inheritPers(pa,pb){const pool=[...new Set([...(pa.pers||[]),...(pb.pers||[])])];const out=[];
 for(const t of pool){if(out.length>=3)break;if(Math.random()<.55&&!confl(out,t))out.push(t)}
 if(!out.length||Math.random()<.4){for(const t of randPers()){if(out.length>=3)break;if(!confl(out,t)&&!out.includes(t))out.push(t)}}
 if(!out.length)out.push(P(PERS));return out}
function appearBonus(c,q){const a=(q.pers||[]),b=(c.pers||[]);let v=0;if(a.includes('красивый'))v+=.12;if(a.includes('некрасивый'))v-=.1;if(a.includes('весёлый'))v+=.05;if(a.includes('угрюмый'))v-=.05;
 if(b.includes('красивый'))v+=.05;if(b.includes('некрасивый'))v-=.04;return v}
function traitDrift(c){const p=c.pers||[];if(!c.st)return;const cl=(k,d)=>{c.st[k]=Math.max(0,Math.min(20,(c.st[k]||0)+d))};
 if(p.includes('красивый'))cl('cha',.03);if(p.includes('некрасивый'))cl('cha',-.02);if(p.includes('весёлый'))cl('cha',.02);if(p.includes('угрюмый'))cl('cha',-.02);
 if(p.includes('высокий'))cl('str',.03);if(p.includes('карлик')&&c.sk)c.sk.craft=(c.sk.craft||0)+.06;
 if(p.includes('честный'))cl('luck',0);if(p.includes('набожный'))c.rep=(c.rep||0)+.02;if(p.includes('циничный'))c.rep=(c.rep||0)-.01;if(p.includes('лживый'))c.rep=(c.rep||0)-.04;
 if(p.includes('мудрый')&&c.sk)c.sk.lit=(c.sk.lit||0)+.05;if(p.includes('наивный')&&c.sk)c.sk.lit=(c.sk.lit||0)+.02}

// ===== v15: собственные окна игры вместо окон браузера =====
const GPOP={q:[]};
function gDomOK(){return typeof document!=='undefined'&&typeof document.createElement==='function'&&typeof document.body!=='undefined'&&document.body}
function gEsc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function gpopShow(){if(!gDomOK())return;let e=document.getElementById('gpop');if(!e){e=document.createElement('div');e.id='gpop';e.className='gpop';document.body.appendChild(e)}
 if(!GPOP.q.length){e.style.display='none';e.innerHTML='';return}
 const it=GPOP.q[0];e.style.display='flex';
 e.innerHTML='<div class="gbox" role="dialog"><div class="gtitle">'+gEsc(it.title||'Сообщение')+'</div><div class="gtext">'+(it.html?it.html:gEsc(it.text||''))+'</div><div class="gbtns">'+
   (it.yes?'<button class="big" id="gy">'+gEsc(it.yesLabel||'Да')+'</button><button id="gn">'+gEsc(it.noLabel||'Нет')+'</button>':'<button class="big" id="gy">Понятно</button>')+'</div></div>';
 document.getElementById('gy').onclick=()=>{const val=it.getVal?it.getVal():null;GPOP.q.shift();gpopShow();if(it.yes)it.yes(val)};
 const n=document.getElementById('gn');if(n)n.onclick=()=>{GPOP.q.shift();gpopShow();if(it.no)it.no()}}
function gpush(it){if(!gDomOK()){if(it.yes)it.yes(it.getVal?it.getVal():null);return}GPOP.q.push(it);gpopShow()}
function askConfirm(msg,yes,no){gpush({title:'Подтвердите',text:msg,yes,no,yesLabel:'Да',noLabel:'Нет'})}
function askNumber(title,def,cb){gpush({title,html:'<input id="gnum" class="ginp" type="number" min="1" step="1" value="'+def+'">',yes:cb,yesLabel:'Готово',noLabel:'Отмена',getVal:()=>{const e=document.getElementById('gnum');return e?e.value:def}})}
if(typeof window!=='undefined')window.alert=(m)=>gpush({title:'Внимание',text:String(m)});
function gmodalShow(html){if(!gDomOK())return;let e=document.getElementById('gmodal');if(!e){e=document.createElement('div');e.id='gmodal';e.className='gmodal';document.body.appendChild(e)}
 e.innerHTML='<div class="gcard">'+html+'</div>';e.style.display='flex'}
function gmodalHide(){if(!gDomOK())return;const e=document.getElementById('gmodal');if(e){e.style.display='none';e.innerHTML=''}}
function bankDo(d){const c=G.c;if(age(c)<16)return alert('Счёт открывают с 16 лет');
 askNumber(d>0?'Сколько внести в банк (С)?':'Сколько снять со счёта (С)?',10,v=>{const x=Math.round(parseFloat(String(v).replace(',','.'))*100)/100;if(!(x>0))return;
  if(d>0){if(x>c.money)return alert('В кошельке меньше');c.money-=x;c.bank+=x;led('Вклад в банк',-x)}
  else{if(x>c.bank)return alert('На счёте меньше');c.bank-=x;c.money+=x;led('Снятие со счёта',x)}draw()})}
function dropoutAsk(){askConfirm('Бросить обучение? Квалификация получена не будет.',()=>dropout(G.c))}

// ===== v16: автообучение, мечты детей, войны между регионами с долей территории, армия и путь правителя =====
const DREAM_RULES=[['смелый',['war','knight','adv']],['мудрый',['sch','teach']],['честный',['dipl','stew']],['весёлый',['cook','trade']],['трудолюбивый',['smith','carp','artis']],['красивый',['dipl','scribe']],['наивный',['adv','farm']],['хитрый',['trade','stew']],['набожный',['heal','teach']],['любознательный',['alch','sch']]];
function pickDream(k){const pool=new Set();for(const t of (k.pers||[])){const r=DREAM_RULES.find(x=>x[0]==t);if(r)r[1].forEach(j=>pool.add(j))}
 const T={magic:['mage','heal','alch'],sword:['war','knight','hunt'],craft:['smith','artis','tail'],trade:['trade','stew']};if(T[k.talent])T[k.talent].forEach(j=>pool.add(j));
 const arr=[...pool].filter(id=>PROF[id]);return arr.length?P(arr):P(Object.keys(PROF))}
function autoEduYear(c,out){if(!G.autoEdu)return;
 if(!c.ed.at&&!c.job&&age(c)>=5){const all=Object.values(INST).filter(I=>age(c)>=I.age&&!(I.grant.length&&I.grant.every(q=>c.quals.includes(q)))&&eWhy(c,I).length===0);const sch=all.filter(I=>!/^(ment|tut)/.test(I.id));const cands=sch.length?sch:all;
  if(cands.length){cands.sort((a,b)=>(b.q*2+b.lvl)-(a.q*2+a.lvl)||a.cost-b.cost);const I=cands[0];const v=I.vs?Object.keys(I.vs)[0]:null;
   if(c.money>=I.cost*Math.max(1,PI(c)))enroll(I.id,v);if(c.ed.at===I.id)out.push('🤖 Автообучение: ты поступил(а) в «'+I.n+'».')}}
 (c.kids||[]).forEach((k,i)=>{if(k.alive===false||k.plan||G.year-k.birth<5)return;const ladder=['prim','basic','mid'];
  const next=ladder.find(id=>!(INST[id].grant||[]).every(q=>(k.quals||[]).includes(q))&&G.year-k.birth>=INST[id].age);
  if(next&&c.money>=INST[next].cost*PI(c)*2){k.plan=next;k.py=0;out.push('🤖 Автообучение: '+fn(k)+' отправлен(а) в «'+INST[next].n+'».')}})}
function toggleAutoEdu(){G.autoEdu=!G.autoEdu;draw()}
// ----- армия и путь -----
function setPath(p){G.c.path=p;say(p=='army'?'Ты решил(а) идти в армию. Записывайся, когда начнётся война.':p=='ruler'?'Ты решил(а) добиваться власти. Для этого нужен военный ранг и победа в войне.':p=='guild'?'Ты выбрал(а) путь приключенца. Вступай в гильдию.':'Ты выбрал(а) мирный путь: торговля, ремесло и семья.')}
function enlistWar(W,side){const c=G.c;c.army={rank:0,xp:0,war:W.id,side};say('Ты записан(а) в армию «'+(side=='a'?REG[W.a].n:REG[W.b].n)+'». Рядовой.')}
function rankName(r){return['рядовой','сержант','командир отряда','полководец'][r]||'полководец'}
function warBattle(c,W){if(!c.army||c.army.war!==W.id||c.hp<=0)return;const side=c.army.side,sign=side=='a'?1:-1;
 const b=battle(c,2+c.army.rank*.5,'вражеский отряд');W.p=C2(W.p+sign*(b.win?.09:-.03));
 if(b.win){c.army.xp++;if(c.army.xp>=3&&c.army.rank<3){c.army.rank++;c.army.xp=0;c.rep+=2}}
 return b}
function C2(x){return Math.max(-1,Math.min(1,x))}
function worldWarYear(c,out){const w=G.world;w.occ=w.occ||{};w.share=w.share||{};G.wars=G.wars||[];
 if(G.wars.length<1&&Math.random()<.02){const a=P(REG.map((r,i)=>i));const nb=(ADJ[a]||[]).filter(j=>true);if(nb.length){const b=P(nb);
   const W={id:'w'+G.year,a,b,start:G.year,end:G.year+R(4,9),p:0};G.wars.push(W);w.hist.push(G.year+': «'+REG[a].n+'» объявил войну «'+REG[b].n+'»');
   out.push('⚔ «'+REG[a].n+'» объявил войну «'+REG[b].n+'». Война продлится несколько лет.');
   if(c.reg==a||c.reg==b){const sideNow=c.reg==a?'a':'b';if(c.path=='army'&&!c.army)askConfirm('Твоя родина в войне. Записаться в армию «'+REG[c.reg].n+'»?',()=>enlistWar(W,sideNow))}}}
 for(const W of G.wars){w.state=w.state||{};setSt(W.b,'война');
  W.p=C2(W.p+(Math.random()-.5)*.14);allyPush(W);
  if(c.army&&c.army.war===W.id){const b=warBattle(c,W);if(b&&b.txt)out.push('⚔ '+b.txt+' Ранг: '+rankName(c.army.rank)+'.');if(b&&b.dead)out.push('В бою ты погиб(ла).')}
  // occupation share of the loser's region held by the winner
  if(Math.abs(W.p)>.1){const tgt=W.p>=0?W.b:W.a,by=W.p>=0?W.a:W.b;w.owner[tgt]=by;w.share[tgt]=.5+.5*Math.min(1,Math.abs(W.p))}
  if(G.year>=W.end){const winner=W.p>=0?'a':'b',wid=winner=='a'?W.a:W.b,lost=winner=='a'?W.b:W.a;
   const share=w.share[lost]||0;
   if(share>=.5){w.rulers[REG[lost].n]='Правитель '+REG[wid].n+' (назначен)';setSt(lost,'оккупация')}else setSt(lost,'смута');
   out.push('🏳 Война окончена: «'+REG[wid].n+'» получил(а) '+Math.round(share*100)+'% земель «'+REG[lost].n+'».');
   w.hist.push(G.year+': война «'+REG[W.a].n+'» — «'+REG[W.b].n+'» окончена, контроль '+Math.round(share*100)+'%');
   if(c.army&&c.army.war===W.id&&c.army.side==winner&&c.army.rank>=2&&c.path=='ruler'&&share>=.3){askConfirm('Победа! Ты командир, и родина признаёт тебя. Стать правителем «'+REG[lost].n+'»?',()=>{w.rulers[REG[lost].n]='Правитель '+fn(c);c.rep+=5;G.log.push(G.year+': '+fn(c)+' стал(а) правителем «'+REG[lost].n+'»')})}
   G.wars=G.wars.filter(x=>x!==W);}}
 // peace: occupation slowly fades when there is no war
 for(const k of Object.keys(w.share)){if(!G.wars.some(W=>W.b==k||W.a==k)){w.share[k]=Math.max(0,w.share[k]-.02);if(w.share[k]<=0){delete w.owner[k];delete w.share[k]}}}}
function partialOverlay(i,ow,share){const xs=POLY[i].map(p=>p[0]),ys=POLY[i].map(p=>p[1]);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 return'<clipPath id="pc'+i+'"><path d="'+PP[i]+'"/></clipPath><rect x="'+x0+'" y="'+y0+'" width="'+((x1-x0)*share).toFixed(1)+'" height="'+(y1-y0)+'" clip-path="url(#pc'+i+')" fill="url(#oc'+ow+')" opacity=".75" pointer-events="none"/>'}
function shareOf(i){const s=G.world.share||{};return s[i]==null?1:s[i]}
function warsHtml(){const W=(G.wars||[]);if(!W.length)return'<p><small>Сейчас в мире нет войн.</small></p>';
 return'<h3>⚔ Войны</h3><div class="cards">'+W.map(w=>cdv('<b>«'+REG[w.a].n+'» против «'+REG[w.b].n+'»</b><br><small>Идёт с '+w.start+' года, до '+w.end+'. Перевес: '+(w.p>=0?'на стороне «'+REG[w.a].n+'»':'на стороне «'+REG[w.b].n+'»')+'</small>')).join('')+'</div>'}

function pathHtml(){const c=G.c,P0=c.path,opt=(k,t,d)=>'<button class="'+(P0==k?'big':'')+'" onclick="setPath(\''+k+'\');draw()">'+t+'</button><br><small>'+d+'</small>';
 return'<h3>🧭 Путь жизни</h3><div class="cards">'+cdv('<b>Выбор пути</b> · сейчас: '+({army:'армия',ruler:'правление',guild:'приключенец',peace:'мирный путь'}[P0]||'не выбран')+(c.army?'<br>Армия: '+rankName(c.army.rank)+' (опыт '+c.army.xp+')':'')+'<br>'+
   opt('army','⚔ Армия','Записываешься, когда начинается война. Чем больше побед, тем выше ранг.')+'<br>'+opt('ruler','👑 Правление','Нужен ранг командира и победа в войне: тогда можно занять трон захваченного края.')+'<br>'+opt('guild','🛡 Приключенец','Гильдия, рейды, задания.')+'<br>'+opt('peace','🌾 Мирный путь','Торговля, ремесло, семья, учёба.'))+'</div>'}
// ===== v17: всё имущество переходит наследнику, подсказки о последствиях, график рейдов, живой мир =====
function allItemsOf(p){return[...(p.items||[]),...Object.values(p.eq||{}).filter(Boolean)]}
const EVHINT={
 bandit:['Риск ранения, зато добыча и репутация','Шанс уйти без потерь, иначе потеряешь часть денег','Надёжно, но без славы и с деньгами'],
 monster:['Риск ранения, победа — трофеи','Колдовство: шанс вырасти в магии, иначе ранение','Шанс спрятаться без потерь'],
 raid:['Защита дома: слава или разорение','Бегство: деньги и имущество пострадают'],
 patron:['Деньги и связи со знатью','Независимость: репутация растёт'],
 tourney:['Взнос 30 С, победа даёт приз и славу','Просто смотришь: ничего не меняется'],
 teacher:['Учитель магии: магия растёт за 50 С','Отказаться, без затрат'],
 relic:['Отказ: репутация растёт','Расспросить: знания, но спор о наследстве может вернуться','Припугнуть: бой с наёмниками скупщика'],
 impostor:['Признать: дорого и унизительно','Проверить: шанс разоблачить, иначе плата','Прогнать: риск слухов'],
 feast:['Пир: шанс на связи и славу, иначе позор','Отказ: знать обидится','Подарок: тактичный вариант'],
 cult_recruit:['Выслушать: культ усилится, знание вырастет','Донести: культ ослабнет, репутация растёт','Уйти: без последствий'],
 rumor_dragon:['Подготовка: снаряжение и тренировка','Не верить: ничего не меняется'],
 refugees:['Открыть дом: репутация, но дорого','Отправить припасы: меньше денег, но помощь','Закрыть ворота: беженцы запомнят'],
 fair:['Торговля: шанс крупной прибыли и убытка','Смотреть: ничего не меняется','Долг: деньги сейчас, долг потом'],
 rebels:['Поддержать: бой и шанс свободы края','Выдать: деньги, но репутация падает','Промолчать: без последствий'],
 dispute:['Поделить поровну: честность и меньше денег','Забрать всё: деньги, но репутация падает','Компромисс: знания о праве растут, если хватит ума']};
function evHint(id,i,label){const h=(EVHINT[id]||[])[i];const m=/\((\d+)\s*С?\)/.exec(String(label));const cost=m?'💰 −'+m[1]+' С':'';
 const parts=[h||'',cost].filter(Boolean);return parts.length?'<br><small class="hint">'+parts.join(' · ')+'</small>':''}
Object.assign(EVT,{
 refugees:{a:18,need:c=>['война','смута','оккупация'].includes(G.world.state[REG[c.reg].n]),t:()=>'🏚 К воротам '+REG[G.c.reg].n+' пришли беженцы из соседнего края. Они голодны, напуганы и просят помощи.',
  o:()=>[['Открыть дом (60 С)',c=>{if(c.money<60)return'Денег на приём беженцев не хватило. Ты отослал их дальше.';c.money-=60;led('Приём беженцев',-60);c.rep+=3;return'Ты открыл дом. Люди из чужого края запомнят твою доброту.'}],
   ['Отправить припасы (30 С)',c=>{if(c.money<30)return'Припасов не на что купить.';c.money-=30;led('Припасы беженцам',-30);c.rep+=1;return'Припасы ушли к беженцам. Помощь помогла, но не всем.'}],
   ['Закрыть ворота',c=>{c.rep-=2;G.world.hist.push(G.year+': «'+REG[c.reg].n+'» закрыл ворота перед беженцами');return'Ворота закрыты. Беженцы ушли, но разговоры о тебе не прекратятся.'}]]},
 fair:{a:16,need:c=>G.world.state[REG[c.reg].n]=='процветание',t:()=>'🎪 В «'+REG[G.c.reg].n+'» большая ярмарка. Купцы со всего мира предлагают сделки, но не каждая честна.',
  o:()=>[['Торговать',c=>{const x=Math.round((c.sk.trade*.6+c.st.cha*2)*(Math.random()*2.2-.6)+30);c.money+=x;led('Ярмарка',x);return'Сделки на ярмарке принесли '+(x>=0?'прибыль ':'убыток ')+Math.abs(x)+' С.'}],
   ['Смотреть и слушать',c=>{c.sk.lit+=2;return'Ты видел(а) мир во всей его пестроте. Знания тоже ценны.'}],
   ['Занять у ростовщика (+200 С, долг 240)',c=>{c.money+=200;led('Заём у ростовщика',200);c.debt=(c.debt||0)+240;return'Деньги получены, но долг придётся вернуть с процентами.'}]]},
 rebels:{a:20,need:c=>G.world.state[REG[c.reg].n]=='оккупация',t:()=>'🔥 Подпольщики в «'+REG[G.c.reg].n+'» зовут тебя поднять восстание. Захватчики ищут смутьянов.',
  o:()=>[[bOpt(G.c,3,'Поддержать восстание'),c=>{const b=battle(c,3,'стражи захватчиков');if(b.win){setSt(c.reg,'смута');c.rep+=3;return b.txt+' Восстание набирает силу.'}return b.txt}],
   ['Выдать подпольщиков (+80 С)',c=>{c.money+=80;led('Донос',80);c.rep-=3;return'Захватчики заплатили за донос. Соседи запомнили.'}],
   ['Промолчать',c=>'Ты не стал вмешиваться. Подполье ушло в тень.']]},
 dispute:{a:30,need:c=>!!((c.sibs||[]).length&&age(c)>=30&&!c.dispute),t:()=>'⚖ Брат или сестра требует свою долю в родовом наследстве: дом и имущество, по их словам, должны быть поделены.',
  o:()=>{return[['Поделить поровну (−50 С)',c=>{c.dispute=true;c.money-=Math.min(50,c.money);led('Раздел наследства',-50);c.rep+=2;return'Вы поделили наследство честно. Родственник ушёл довольный.'}],
   ['Забрать всё себе',c=>{c.dispute=true;c.money+=100;led('Наследство (спорное)',100);c.rep-=3;return'Ты оставил всё себе. Ссора стала семейной легендой.'}],
   ['Предложить компромисс',c=>{c.dispute=true;c.sk.lit+=3;if(Math.random()<.5+c.st.cha*.02){c.rep+=2;return'Компромисс принят. Вы оба запомнили, что умеете договариваться.'}c.rep-=1;return'Компромисс не удался, и обида осталась.'}]]}}});
// подсказки на кнопках событий
function evHintBtn(id,i,label){return evHint(id,i,label)}
// график рейдов по всему миру
function raidHtml(){const c=G.c;const rows=REG.map((r,i)=>{const nx=raidNextOf(i),left=nx-G.year;const here=i==c.reg;
 let st=left>1?'ждёт':left==1?'анонс':left==0?(G.raidSign&&G.raidSign.y==G.year&&G.raidSign.reg==i?'ты записан':(here?'можно записаться':'далеко')):'прошёл';
 const done=G.raidDone&&G.raidDone[i];
 return'<tr'+(here?' class="here"':'')+'><td>'+r.n+'</td><td>'+RAIDS[i].boss+'</td><td>'+nx+'</td><td>'+(left>=0?left+' л.':'—')+'</td><td>'+st+(done?' · добыто':'')+'</td></tr>'}).join('');
 const mine=G.raidSign&&G.raidSign.y==G.year&&G.raidSign.reg==c.reg;const R0=RAIDS[c.reg],nx=raidNextOf(c.reg),left=nx-G.year;
 return'<h3>📅 График рейдов по всему миру</h3><p><small>Каждый регион раз в 50 лет получает своего дракона. Записаться можно в год рейда, если ты в этом регионе и приключенец не ниже C-ранга.</small></p><div class="tbl-wrap"><table class="raidtbl"><tr><th>Где</th><th>Дракон</th><th>Год</th><th>Осталось</th><th>Статус</th></tr>'+rows+'</table></div>'+
  '<h3>🐉 Твой регион</h3><div class="cards">'+cdv('<b>'+R0.boss+'</b> — '+R0.tag+'<br><small>'+R0.d+'</small><br>Следующий рейд: '+nx+' год'+(left>0?' (через '+left+')':left==0?' — сегодня':'')+'<br>Особое оружие: «'+R0.item+'»'+(G.raidDone&&G.raidDone[c.reg]?' <span class="chip bad">уже добыто в этом мире</span>':'')+
  (left==0&&!mine?'<br><button class="big" onclick="raidSign('+c.reg+')">Записаться в рейд</button>':(mine?'<br><b>Ты записан(а) в рейд.</b>':'')))+'</div>'}

// ===== v18: правители сами действуют, вкладка «Сюжет», новые линии сюжета =====
const RULER_TYPES=[['ag','воинственный'],['gr','жадный'],['pi','благочестивый']];
function rulerTrait(rs){if(rs.ag>.75)return'воинственный ⚔';if(rs.gr>.75)return'жадный 💰';if(rs.pi>.75)return'благочестивый 🙏';return'миролюбивый 🕊'}
function rulerYear(c,out){const w=G.world;w.rs=w.rs||{};G.wars=G.wars||[];G.alliances=G.alliances||[];
 REG.forEach((r,i)=>{if(!w.rs[i])w.rs[i]={ag:Math.random(),gr:Math.random(),pi:Math.random(),born:G.year-R(30,60),al:null};
  const rs=w.rs[i],age=G.year-rs.born;
  if(age>62&&Math.random()<(age-62)*.02){const nn=P(['Лорд','Королева','Король','Регент'])+' '+P(['Арвен','Марис','Ориок','Теодор','Ильзе','Варгас','Нора','Кейлор','Сарина','Дорван']);
   out.push('🕯 В «'+r.n+'» умер(ла) правитель '+w.rulers[r.n]+'. На трон сел(а) '+nn+'.');w.hist.push(G.year+': «'+r.n+'»: новый правитель '+nn);
   w.rulers[r.n]=nn;Object.assign(rs,{ag:Math.random(),gr:Math.random(),pi:Math.random(),born:G.year-R(25,45)});if(rs.al!=null&&w.rs[rs.al])w.rs[rs.al].al=null;rs.al=null}});
 // союзы миролюбивых соседей
 for(let i=0;i<REG.length;i++){const rs=w.rs[i];if(rs.al==null&&rs.pi>.6&&rs.ag<.6&&Math.random()<.06){const nb=(ADJ[i]||[]).filter(j=>w.rs[j]&&w.rs[j].al==null&&w.rs[j].pi>.5);
   if(nb.length){const j=P(nb);rs.al=j;w.rs[j].al=i;out.push('🤝 «'+REG[i].n+'» и «'+REG[j].n+'» заключили союз.');w.hist.push(G.year+': союз «'+REG[i].n+'» и «'+REG[j].n+'»')}}}
 // воинственный правитель сам объявляет войну слабому соседу
 if(G.wars.length<2)for(let i=0;i<REG.length;i++){const rs=w.rs[i];if(rs.ag<.8||Math.random()>.025)continue;
  if(G.wars.some(W=>W.a==i||W.b==i))continue;const nb=(ADJ[i]||[]).filter(j=>!G.wars.some(W=>W.a==j||W.b==j)&&j!=rs.al);if(!nb.length)continue;
  const j=P(nb),W={id:'r'+G.year+'_'+i,a:i,b:j,start:G.year,end:G.year+R(4,8),p:0,allyA:rs.al,allyB:w.rs[j].al};G.wars.push(W);
  out.push('⚔ '+w.rulers[REG[i].n]+' объявил(а) войну «'+REG[j].n+'»'+(W.allyA!=null?' — союзник поддержал':'')+'.');w.hist.push(G.year+': «'+REG[i].n+'» объявил войну «'+REG[j].n+'» по воле правителя');break}
 // жадный правитель поднимает цены
 REG.forEach((r,i)=>{const rs=w.rs[i];if(rs&&rs.gr>.7)w.price[r.n]=C((w.price[r.n]||1)+.01,.6,2)})}
const _wwy=worldWarYear;
// союзники вступают в войну на стороне своего правителя (вызывается из worldWarYear через p)
function allyPush(W){if(W.allyA!=null)W.p=C2(W.p+.015);if(W.allyB!=null)W.p=C2(W.p-.015)}
function rulerDesc(i){const rs=(G.world.rs||{})[i];return rs?rulerTrait(rs):'—'}
// ----- вкладка «Сюжет» -----
const STORY_TITLES={L1:'Знамения',L2:'Тени культа',L3:'Трещина печати',L4:'Возрождение Лапласа',L5:'Наследие',L6:'Вторая волна',L7:'Последний бой',L7b:'Тихая печать',L8:'Окончательный выбор',L9:'Эпилог'};
function vJournal(){const c=G.c,A=G.arc,sd=G.sdone||{};let h='<h2>📖 Сюжет</h2>';
 const y=A&&A.on?arcY():-1,pr=A&&A.on?Math.min(1,Math.max(0,y/900)):0;
 h+='<h3>🕯 Главная история: Эхо Лапласа</h3>'+cdv(A&&A.on?'<div class="bar"><i style="width:'+Math.round(pr*100)+'%"></i></div><small>Прошло '+y+' из 900 лет</small><br>'+
   Object.keys(STORY_TITLES).map(k=>{const done=!!sd[k];const cur=!done&&STORY[k]&&STORY[k].w(c);return'<div class="feed">'+(done?'✅':cur?'➡️':'⬜')+' '+STORY_TITLES[k]+(done?'':cur?' — <b>ждёт твоего решения</b>':'')+'</div>'}).join('')+
   '<small>Итог арки: '+((A&&A.final)||'ещё не решён')+'</small>':'<small>Арка ещё не началась. Она начнётся, когда в роду появятся первые знамения.</small>');
 h+='<h3>⚔ Мир и войны</h3>'+warsHtml()+'<h3>👑 Правители</h3><div class="cards">'+REG.map((r,i)=>cdv('<b>'+r.n+'</b><br>'+(G.world.rulers[r.n]||'—')+'<br><small>характер: '+rulerDesc(i)+(G.world.rs&&G.world.rs[i]&&G.world.rs[i].al!=null?' · союз с «'+REG[G.world.rs[i].al].n+'»':'')+'</small>')).join('')+'</div>';
 h+='<h3>🏅 Прославленные</h3>'+legendsHtml();
 h+='<h3>📜 Твои решения</h3>'+((G.flags&&G.flags.log||[]).slice(-8).reverse().map(x=>'<div class="feed story">'+chip(x.y)+' <b>'+x.n+'</b><br>Выбор: '+x.c+'<br><small>'+x.r+'</small></div>').join('')||'<div class="feed">Пока ничего не решено.</div>');
 h+='<h3>🗓 Хроника мира</h3>'+feed(G.world.hist,12);
 return h}
// новые линии: совет правителей и предательство союзника
Object.assign(EVT,{
 council:{a:30,need:c=>!!(c.path=='ruler'&&!c.ruler&&G.world.rulers&&!Object.values(G.world.rulers).some(x=>x&&x.includes(fn(c)))),t:()=>'👑 Королевский совет приглашает тебя на заседание. Правители соседних земель ищут того, кому можно довериться.',
  o:()=>[['Вступить в совет (шанс по репутации)',c=>{if(Math.random()<.3+Math.min(.4,c.rep*.02)){c.rep+=3;G.world.hist.push(G.year+': '+fn(c)+' вошёл(а) в королевский совет');return'Тебя приняли в совет. Голос твой теперь слышат.'}c.rep-=1;return'Совет отказал. Слухи о твоей амбиции разлетелись.'}],
   ['Организовать переворот (бой)',c=>{const b=battle(c,4,'стража правителя');if(b.win){const r=c.reg;G.world.rulers[REG[r].n]='Правитель '+fn(c);c.ruler=REG[r].n;c.rep+=5;G.log.push(G.year+': '+fn(c)+' захватил(а) власть в «'+REG[r].n+'»');return b.txt+' Ты занял(а) трон.'}return b.txt+' Переворот провалился.'}],
   ['Остаться в тени',c=>'Ты наблюдаешь за интригами со стороны.']]},
 betrayal:{a:25,need:c=>!!(G.world.rs&&G.world.rs[c.reg]&&G.world.rs[c.reg].al!=null),t:()=>'🗡 Союзник «'+REG[(G.world.rs[G.c.reg].al)].n+'» тайно договаривается с врагом. Его посланник просит тебя молчать.',
  o:()=>[['Предупредить правителя',c=>{c.rep+=2;return'Предупреждение спасло край от удара в спину. Союз укрепился.'}],['Воспользоваться (+150 С)',c=>{c.money+=150;led('Продажа секрета',150);c.rep-=3;return'Ты продал секрет и получил деньги. Об этом узнают.'}],['Промолчать',c=>'Ты промолчал(а). Что будет дальше, решат правители.']]}});

TABS.push('📖 Сюжет');V.push(vJournal);
// ===== v19: побочные линии сюжета (семья, корона, гильдия) =====
const SIDE_TITLES={K1:'Дорога Рудеуса',K2:'Тени прошлого',K3:'Союз трёх',A1:'Голос из клинка',A2:'Родовые соперники',A3:'Раскол рода',B1:'Смерть правителя',B2:'Претенденты',B3:'Корона',C1:'Пропавший караван',C2:'Заговор в гильдии',C3:'Истина о караване'};
const yrsSince=k=>G.sdone&&G.sdone[k]!=null?G.year-G.sdone[k]:-1;
Object.assign(STORY,{
 A1:{ch:1,n:'Голос из клинка',w:c=>c.items.some(x=>itemOf(x).heirloom)&&G.year-G.y0>=40,
  t:()=>'🗡 Особый клинок рода звенит ночью, хотя его никто не трогает. Голос говорит на языке предков и называет твоё имя.',
  o:()=>[['Прислушаться (+4 к учёбе)',c=>{c.sk.lit+=4;G.flags.clan='listen';return'Голос рассказал о первом владельце клинка. Ты понял(а), что род старше, чем кажется.'}],
   ['Ответить клинку (бой)',c=>{const b=battle(c,3,'дух клинка');G.flags.clan=b.win?'answered':'ignored';return b.txt+(b.win?' Голос замолчал, и ты услышал(а) имя врага рода.':'')}],
   ['Заглушить и спрятать',c=>{G.flags.clan='silence';c.rep-=1;return'Ты спрятал(а) клинок. Голос молчит, но соседи слышали ночные звуки.'}]]},
 A2:{ch:1,n:'Родовые соперники',w:c=>yrsSince('A1')>=20,
  t:()=>{const f=G.flags.clan;return f=='listen'?'⚖ Ветвь рода, которую давно считали пропавшей, называет твоих предков предателями. Они хотят суда.':f=='answered'?'⚖ Слава клинка дошла до соперников рода. Они предлагают поединок за право говорить от имени семьи.':'⚖ Родственники, которым вы ничего не сказали, собирают сходку и требуют объяснений.'},
  o:()=>[['Вызвать на суд (репутация)',c=>{if(c.rep>=10){c.rep+=3;G.flags.clan2='court';return'Суд признал твою правоту. Соперники отступили.'}G.flags.clan2='lost';return'Без доброго имени суд проиграли. Ветвь рода ушла.'}],
   ['Предложить союз (−80 С)',c=>{if(c.money<80)return'Денег на подарки не хватило. Переговоры не состоялись.';c.money-=80;led('Союз рода',-80);G.flags.clan2='union';return'Ветвь рода согласилась на союз. Родственники вернулись в дом.'}],
   ['Не реагировать',c=>{G.flags.clan2='ignored';return'Ты не ответил(а). Вражда тлеет, но пока не разгорелась.'}]]},
 A3:{ch:1,n:'Раскол рода',w:c=>yrsSince('A2')>=20,
  t:()=>'🕯 Род стоит на краю раскола. Одни требуют сохранить единство, другие хотят делить наследие и имена.',
  o:()=>[['Сохранить единство (−100 С)',c=>{c.money-=Math.min(100,c.money);led('Сохранение рода',-Math.min(100,c.money));c.rep+=5;G.flags.clan_end='united';return'Род устоял. Потомки запомнят, что ты удержал(а) семью вместе.'}],
   ['Разделить наследие',c=>{G.flags.clan_end='split';c.rep-=2;c.money=Math.round(c.money*.6);return'Наследие поделено. Ветви рода разошлись, но каждая получила своё.'}],
   ['Изгнать ветвь',c=>{G.flags.clan_end='exile';c.rep-=4;G.world.hist.push(G.year+': из рода изгнана ветвь '+fn(c));return'Ветвь изгнана. Имя рода осталось, но мир запомнит жестокость.'}]]},
 B1:{ch:1,n:'Смерть правителя',w:c=>G.year-G.y0>=60&&G.world.hist.some(x=>/новый правитель/.test(x))&&!G.sdone.B1,
  t:()=>'👑 Смерть правителя всколыхнула соседние земли. Знать спорит, кто займёт трон, и каждый ищет поддержки.',
  o:()=>[['Поддержать законного наследника',c=>{c.rep+=2;G.flags.crown='heir';return'Законный наследник благодарен тебе. Трон пока в мире.'}],
   ['Выдвинуть себя (бой)',c=>{const b=battle(c,3,'гвардия претендента');G.flags.crown=b.win?'claim':'lost';return b.txt+(b.win?' Знать поддержала тебя.':'')}],
   ['Держаться в стороне',c=>{G.flags.crown='none';return'Ты остался(ась) в стороне. Знать запомнит твоё молчание.'}]]},
 B2:{ch:1,n:'Претенденты',w:c=>yrsSince('B1')>=10,
  t:()=>'🏰 Претенденты на трон готовы схватиться. Каждый предлагает тебе союз и награду.',
  o:()=>[['Заключить союз с одним из них (+200 С, −репутация)',c=>{c.money+=200;led('Союз с претендентом',200);c.rep-=2;G.flags.crown2='bought';return'Ты получил(а) плату и обещания. Другие претенденты запомнили предательство.'}],
   ['Поддержать справедливость',c=>{c.rep+=3;G.flags.crown2='just';return'Ты потребовал(а) справедливого выбора. Голос твой уважают.'}],
   ['Подкупить стражу (200 С)',c=>{if(c.money<200)return'Денег на подкуп не хватило.';c.money-=200;led('Подкуп стражи',-200);G.flags.crown2='bribe';return'Стража пропустила тебя во дворец. Но цена подкупа известна многим.'}]]},
 B3:{ch:1,n:'Корона',w:c=>yrsSince('B2')>=10,
  t:()=>'👑 Решается судьба короны. Одни ждут нового короля, другие видят в тебе достойного.',
  o:()=>[[bOpt(G.c,5,'Занять трон'),c=>{const b=battle(c,5,'армия претендента');if(b.win){const r=c.reg;G.world.rulers[REG[r].n]='Правитель '+fn(c);c.ruler=REG[r].n;c.rep+=6;markFamous(c,'занял(а) трон «'+REG[r].n+'»');return b.txt+' Ты стал(а) правителем.'}return b.txt+' Трон остался за другими.'}],
   ['Передать корону достойному',c=>{c.rep+=4;G.world.hist.push(G.year+': '+fn(c)+' передал(а) корону достойному');return'Ты передал(а) корону тому, кого считаешь достойным. Хроники запомнят твой выбор.'}],
   ['Отказаться от власти',c=>'Ты отказался(ась) от трона. Жизнь продолжается без короны.']]},
 C1:{ch:1,n:'Пропавший караван',w:c=>!!(c.gl&&c.gl.rank>=2)&&G.year-G.y0>=50&&!G.sdone.C1,
  t:()=>'🐪 Караван гильдии пропал на тракте. Заказчик обещает крупную награду тому, кто найдёт его.',
  o:()=>[[bOpt(G.c,3,'Отправиться на поиски'),c=>{const b=battle(c,3,'разбойники тракта');if(b.win){c.money+=R(120,220);led('Награда за караван',0);c.gl.pts+=6;G.flags.caravan='found';return b.txt+' Караван найден, награда получена.'}G.flags.caravan='lost';return b.txt+' Караван так и не нашли.'}],
   ['Заявить гильдии и ждать',c=>{G.flags.caravan='waited';c.rep+=1;return'Гильдия взялась за расследование. Ты остался(ась) в стороне.'}],
   ['Не вмешиваться',c=>{G.flags.caravan='ignored';return'Караван — не твоя забота.'}]]},
 C2:{ch:1,n:'Заговор в гильдии',w:c=>yrsSince('C1')>=12&&!!c.gl,
  t:()=>'🕵 В гильдии зреет заговор: кто-то продал маршрут каравана. Тебе предлагают участвовать или выдать заговорщиков.',
  o:()=>[['Выдать заговорщиков',c=>{c.rep+=3;G.flags.plot='exposed';return'Заговорщиков арестовали. Гильдия благодарна тебе.'}],
   ['Вступить в заговор (+200 С, −4 репутации)',c=>{c.money+=200;led('Плата заговорщиков',200);c.rep-=4;G.flags.plot='joined';return'Ты получил(а) плату. Тайна теперь связывает тебя с заговором.'}],
   [bOpt(G.c,4,'Разоблачить сам(а)'),c=>{const b=battle(c,4,'главарь заговора');G.flags.plot=b.win?'broken':'escaped';return b.txt}]]},
 C3:{ch:1,n:'Истина о караване',w:c=>yrsSince('C2')>=12,
  t:()=>'📜 Правда о пропавшем караване раскрылась. Её можно опубликовать, скрыть или продолжить искать.',
  o:()=>[['Опубликовать правду',c=>{c.rep+=5;G.flags.truth='public';if(c.rep>=30)markFamous(c,'раскрыл(а) заговор в гильдии');return'Правда стала известна всей гильдии. Тебя уважают и боятся одновременно.'}],
   ['Скрыть за деньги (+100 С)',c=>{c.money+=100;led('Молчание',100);c.rep-=3;G.flags.truth='hidden';return'Ты получил(а) плату за молчание. Правда останется в тени.'}],
   ['Продолжить расследование',c=>{c.sk.lit+=6;G.flags.truth='digging';return'Ты нашёл(а) новые улики. Расследование будет долгим.'}]]}});
function vJournal(){const c=G.c,A=G.arc,sd=G.sdone||{};let h='<h2>📖 Сюжет</h2>';
 const y=A&&A.on?arcY():-1,pr=A&&A.on?Math.min(1,Math.max(0,y/900)):0;
 h+='<h3>🕯 Главная история: Эхо Лапласа</h3>'+cdv(A&&A.on?'<div class="bar"><i style="width:'+Math.round(pr*100)+'%"></i></div><small>Прошло '+y+' из 900 лет</small><br>'+
   Object.keys(STORY_TITLES).map(k=>{const done=!!sd[k];const cur=!done&&STORY[k]&&STORY[k].w(c);return'<div class="feed">'+(done?'✅':cur?'➡️':'⬜')+' '+STORY_TITLES[k]+(done?'':cur?' — <b>ждёт твоего решения</b>':'')+'</div>'}).join('')+
   '<small>Итог арки: '+((A&&A.final)||'ещё не решён')+'</small>':'<small>Арка ещё не началась. Она начнётся, когда в роду появятся первые знамения.</small>');
 const lines=[['🛤 Дорога Рудеуса',['K1','K2','K3']],['🗡 Семейный клинок',['A1','A2','A3']],['👑 Корона и претенденты',['B1','B2','B3']],['🐪 Гильдия и караван',['C1','C2','C3']]];
 h+='<h3>🧭 Побочные линии</h3>'+lines.map(([t,ks])=>{const done=ks.filter(k=>sd[k]!=null).length;return cdv('<b>'+t+'</b> · '+done+'/'+ks.length+'<div class="bar"><i style="width:'+Math.round(done/ks.length*100)+'%"></i></div>'+ks.map(k=>'<div class="feed">'+(sd[k]!=null?'✅':STORY[k]&&STORY[k].w(c)?'➡️':'⬜')+' '+SIDE_TITLES[k]+'</div>').join(''))}).join('');
 h+='<h3>⚔ Мир и войны</h3>'+warsHtml()+'<h3>👑 Правители</h3><div class="cards">'+REG.map((r,i)=>cdv('<b>'+r.n+'</b><br>'+(G.world.rulers[r.n]||'—')+'<br><small>характер: '+rulerDesc(i)+(G.world.rs&&G.world.rs[i]&&G.world.rs[i].al!=null?' · союз с «'+REG[G.world.rs[i].al].n+'»':'')+'</small>')).join('')+'</div>';
 h+='<h3>🏅 Прославленные</h3>'+legendsHtml();
 h+='<h3>📜 Твои решения</h3>'+((G.flags&&G.flags.log||[]).slice(-8).reverse().map(x=>'<div class="feed story">'+chip(x.y)+' <b>'+x.n+'</b><br>Выбор: '+x.c+'<br><small>'+x.r+'</small></div>').join('')||'<div class="feed">Пока ничего не решено.</div>');
 h+='<h3>🗓 Хроника мира</h3>'+feed(G.world.hist,12);
 return h}

V[14]=vJournal;
// ===== v20: канонические персонажи (Рудеус, Рокси, Эрис, Сильфи), семейные правила, линия «Дорога Рудеуса» =====
const CANON_FACE=(o)=>Object.assign({sk:1,hs:1,fw:2,jaw:1,ch:1,ck:1,es:0,ez:1,ed:1,ec:1,br:1,nz:1,mt:1,mz:1,mw:1,hl:1,hy:0,hc:2,fr:0,sc:0,ml:0,bd:0,rf:0},o);
const CANON={
 rudeus:{n:'Рудеус',sn:'Грейрат',g:'М',race:'человек',raceLabel:'человек',age0:17,reg:0,pers:['любознательный','трудолюбивый'],job:'учитель',face:CANON_FACE({g:'М',hc:2,ec:2,ml:1,hl:1,sk:1,nz:1,mt:1}),title:'Рудеус Грейрат — ученик без работы, которого жизнь забросила в мир магии. (по мотивам канона)'},
 roxy:{n:'Рокси',sn:'Мигурдия',g:'Ж',race:'человек',raceLabel:'мигурд',age0:24,reg:7,pers:['мудрый','осторожный'],job:'маг-учитель',face:CANON_FACE({g:'Ж',hc:6,ec:1,hl:2,hy:0,sk:2,es:0,ez:1,nz:1,mt:1,mz:0}),title:'Рокси Мигурдия — бывший учитель магии академии Раноа. (по мотивам канона)'},
 eris:{n:'Эрис',sn:'Бореас Грейрат',g:'Ж',race:'человек',raceLabel:'человек',age0:19,reg:0,pers:['смелый','импульсивный'],job:'мечница',face:CANON_FACE({g:'Ж',hc:7,ec:1,hl:2,hy:1,sk:1,nz:2,mt:0}),title:'Эрис Бореас Грейрат — знатная мечница из рода Бореас. (по мотивам канона)'},
 sylphie:{n:'Сильфи',sn:'Грейрат',g:'Ж',race:'эльф',raceLabel:'полуэльф',age0:15,reg:0,pers:['замкнутый','наивный'],job:'помощница в клинике',face:CANON_FACE({g:'Ж',hc:5,ec:2,hl:1,hy:0,sk:2,es:1,ez:1,ml:0}),title:'Сильфи — полуэльфийка из Буэны, детская подруга Рудеуса. (по мотивам канона)'}};
function ensureCanon(){G.canon=G.canon||{};for(const k in CANON){if(!G.canon[k]){const d=CANON[k];G.canon[k]={name:d.n,sn:d.sn,g:d.g,race:d.race,raceLabel:d.raceLabel,birth:G.year-d.age0,reg:d.reg,pers:[...d.pers],job:d.job,face:Object.assign({},d.face),look:{hair:HAIR[d.face.hc],eyes:EYES[d.face.ec]},lvl:1,alive:true,met:false,cash:R(40,160),title:d.title,kind:k};}}
 return G.canon}
// вторая жена или муж: правило семьи
function spousesOf(c){return[c.spouse,...(c.wives||[])].filter(x=>x&&x.alive!==false)}
function tryConceive(){const c=G.c;const sp=spousesOf(c);if(!sp.length)return alert('Сначала нужен супруг или супруга.');if(G.tryY===G.year)return alert('В этом году попытка уже была.');
 if(c.kids.filter(k=>k.alive!==false).length>=8)return alert('В этой семье уже достаточно детей.');G.tryY=G.year;
 const partner=P(sp),ch=conceiveChance(c,partner);if(ch>0&&Math.random()<ch){const cr=childRaces(c,partner);G.pendingBirth={race:cr.race,label:cr.label,g:P(['М','Ж']),partner};return draw()}
 say(ch>0?'В этом году ребёнок не появился. Шанс был около '+Math.round(ch*100)+'%.':'Завести ребёнка сейчас не получится: кто-то из супругов не может иметь детей в этом возрасте.')}
function namePending(){const b=G.pendingBirth,g=document.getElementById('bg')?document.getElementById('bg').value||b.g:b.g;let nm=(document.getElementById('bn')?document.getElementById('bn').value:'')||'';nm=nm.trim();
 if(!nm)nm=uniqueFirst(b.race,G.c.sn,g,G.c);const partner=b.partner||spousesOf(G.c)[0]||G.c;
 const kid=makeChild(G.c,partner,nm,g,b.race,b.label);G.c.kids.push(kid);G.pendingBirth=null;G.log.push(G.year+': родился(ась) '+fn(kid)+' ('+b.label+')');say('Ребёнок назван: '+fn(kid)+' ('+b.label+'). Расти, '+nm+'!')}
function vFam(){const c=G.c,ch=c.spouse?conceiveChance(c,c.spouse):0,sp=spousesOf(c);
 let h='<h2>👪 Семья</h2><div class="cards">'+cdv('<b>'+G.fam.name+'</b><br>Состояние: '+fmt(G.fam.wealth)+'<br><small>'+TIERS[tier(c)]+' · репутация '+c.rep+'</small>')+
 cdv('<b>Правила семьи</b><br>'+(G.harem?'Несколько жён и мужей разрешено.':'Одна жена или один муж.')+'<br><button onclick="G.harem=!G.harem;draw()">'+(G.harem?'Сделать как одна пара':'Разрешить несколько браков')+'</button>')+
 cdv('<b>Супруги</b><br>'+(sp.length?sp.map(x=>portrait(x,'sm fl')+fn(x)+' <small>('+RNP(x)+', '+(G.year-x.birth)+' л.)</small>').join('<br>'):'нет')+(ch>0?'<br><small>Шанс ребёнка в этом году: '+Math.round(ch*100)+'%</small>':''))+
 cdv('<b>Имущество</b><br>'+(c.props.map(p=>p.n).join(', ')||'нет'))+'</div>';
 if(sp.length)h+='<p><button class="big" onclick="tryConceive()"'+(G.tryY===G.year?' disabled':'')+'>👶 Завести ребёнка</button>'+(G.tryY===G.year?' <small>В этом году попытка уже была.</small>':'')+'</p>';
 h+='<h3>Дети</h3><div class="cards">'+(c.kids.map(k=>cdv(portrait(k,'xs fl')+'<b>'+fn(k)+'</b>'+(k.alive===false?' †':'')+'<br>'+(G.year-k.birth)+' л. · '+(k.g=='М'?'сын':'дочь')+' · '+RNP(k)+'<br><small>'+(k.job?'Работа: '+k.job+' · ':'')+(k.reg!=null?REG[k.reg].n:'')+'</small><br><small>Образование: '+((k.quals||[]).map(q=>QL[q]).join(', ')||'нет')+'</small>')).join('')||cdv('Пока нет детей.'))+'</div>';
 return h+'<p><small>Шанс зависит от расы и возраста. Смешанные дети наследуют расу одного из родителей или полурасу. Контакты с родными — на вкладке «Связи».</small></p>'}
// канонические встречи
function canonNear(k){const K=ensureCanon()[k];return K&&!K.dead}
Object.assign(EVT,{
 canon_roxy:{a:16,need:c=>!ensureCanon().roxy.met&&c.reg==7&&age(c)>=16,t:()=>'📘 В академии Раноа тебя окликает женщина с голубыми косами и шляпой мага. Это Рокси Мигурдия — бывший учитель магии. Она оценивающе смотрит на тебя.',
  o:()=>[['Попросить научить магии (+8 к магии, 60 С)',c=>{ensureCanon().roxy.met=true;if(c.money<60)return'Денег на обучение не хватило. Рокси пожала плечами.';c.money-=60;led('Уроки Рокси',-60);gain(c,'magic',8);return'Рокси разобрала твою технику по косточкам. Магия стала крепче.'}],
   ['Пригласить на свидание',c=>{const K=ensureCanon().roxy;K.met=true;if(Math.random()<.35+c.st.cha*.02+Math.min(.1,c.rep*.01)){c.rom=c.rom||[];c.rom.push({p:K,st:0,fail:0,y:-1});return'Рокси согласилась поговорить. Она любит честность.'}return'Рокси вежливо отказала: ей не нравится спешка.'}],
   ['Поклониться и уйти',c=>{ensureCanon().roxy.met=true;return'Ты поклонился(ась) и ушёл(а). Рокси долго смотрела вслед.'}]]},
 canon_eris:{a:14,need:c=>!ensureCanon().eris.met&&c.reg==0&&age(c)>=14,t:()=>'⚔ На тренировочном плацу рыжеволосая девушка вызывает тебя на поединок. Это Эрис Бореас Грейрат, знатная мечница и упрямая до предела.',
  o:()=>[['Принять вызов (бой)',c=>{ensureCanon().eris.met=true;const b=battle(c,2,'Эрис Бореас');if(b.win)gain(c,'sg',6);return b.txt+(b.win?' Эрис признала твой удар.':'')}],
   ['Пригласить вместо боя',c=>{const K=ensureCanon().eris;K.met=true;if(Math.random()<.3+c.st.cha*.02){c.rom=c.rom||[];c.rom.push({p:K,st:0,fail:0,y:-1});return'Эрис фыркнула, но согласилась поговорить.'}return'Эрис ушла, оскорблённая предложением.'}],
   ['Отступить',c=>{ensureCanon().eris.met=true;c.rep-=1;return'Ты отступил(а). Эрис запомнила трусость.'}]]},
 canon_sylphie:{a:14,need:c=>!ensureCanon().sylphie.met&&c.reg==0&&age(c)>=14,t:()=>'🌿 В Буэне девушка с короткими зелёными волосами помогает в клинике Зенит. Её дразнят дети, но она не отвечает. Это Сильфи.',
  o:()=>[['Заступиться за неё',c=>{ensureCanon().sylphie.met=true;c.rep+=2;return'Ты остановил(а) задиристых детей. Сильфи робко поблагодарила тебя.'}],
   ['Подружиться (без романтики)',c=>{ensureCanon().sylphie.met=true;c.sk.lit+=2;return'Вы подружились. Сильфи рассказала о клинике и о Рудеусе.'}],
   ['Пригласить на свидание',c=>{const K=ensureCanon().sylphie;K.met=true;if(Math.random()<.4+c.st.cha*.02){c.rom=c.rom||[];c.rom.push({p:K,st:0,fail:0,y:-1});return'Сильфи покраснела и согласилась подумать.'}return'Сильфи испугалась и ушла.'}]]},
 canon_rudeus:{a:16,need:c=>!ensureCanon().rudeus.met&&c.reg==0&&age(c)>=16,t:()=>'📖 На рынке Буэны тебя окликает мужчина с родинкой под левым глазом. Это Рудеус Грейрат, ученик и учитель в одном лице. Он говорит, что в мире много тех, кто ещё не нашёл себя.',
  o:()=>[['Попросить совета (+4 к учёбе)',c=>{ensureCanon().rudeus.met=true;c.sk.lit+=4;return'Рудеус поделился опытом: учись у всех, кого встретишь.'}],
   ['Предложить сотрудничество',c=>{const K=ensureCanon().rudeus;K.met=true;G.flags.rudeusAsk=true;return'Рудеус подумал и обещал помнить о тебе. Союз ещё не оформлен.'}],
   ['Пройти мимо',c=>{ensureCanon().rudeus.met=true;return'Ты прошёл(ла) мимо. Рудеус смотрел вслед, пока ты не скрылся(ась) в толпе.'}]]}});
// линия «Дорога Рудеуса» (три главы)
Object.assign(STORY,{
 K1:{ch:1,n:'Дорога Рудеуса',w:c=>!!(G.canon&&G.canon.rudeus&&G.canon.rudeus.met)&&G.year-G.y0>=30,
  t:()=>'🛤 Рудеус собирает людей для дальней поездки. Он говорит, что хочет понять, почему мир так жесток к тем, кто слаб в магии.',
  o:()=>[['Отправиться с ним',c=>{c.sk.magic+=5;G.flags.rudeusRoad='joined';return'Дорога сблизила вас. Рудеус назвал тебя товарищем.'}],['Остаться в Буэне',c=>{G.flags.rudeusRoad='stayed';return'Ты остался(ась) дома. Рудеус ушёл один.'}]]},
 K2:{ch:1,n:'Тени прошлого',w:c=>yrsSince('K1')>=10,
  t:()=>G.flags.rudeusRoad=='joined'?'🌙 В пути на вас напали наёмники. Рудеус прикрывает спину, а Рокси шлёт предупреждение из Раноа.':'🌙 Письмо от Рудеуса: он нашёл следы древнего заклинания, похожего на печать Лапласа, и просит помощи.',
  o:()=>[[bOpt(G.c,3,'Встретить опасность'),c=>{const b=battle(c,3,'наёмники');G.flags.rudeusHelp=b.win;return b.txt}],['Ответить письмом (3 С)',c=>{c.money=Math.max(0,c.money-3);G.flags.rudeusHelp=true;return'Ты ответил(а). Рудеус обещал вернуться, если понадобится.'}]]},
 K3:{ch:1,n:'Союз трёх',w:c=>yrsSince('K2')>=10,
  t:()=>'🤝 Рудеус, Рокси и Эрис предлагают объединиться против тех, кто хочет разбудить Лапласа. Союз трёх — шанс или ловушка.',
  o:()=>[['Вступить в союз (−100 С)',c=>{if(c.money<100)return'Не хватило денег на взнос в союз.';c.money-=100;led('Взнос в союз',-100);G.flags.rudeus=true;c.rep+=4;markFamous(c,'вступил(а) в союз трёх');return'Союз принят. Рудеус признал тебя равным.'}],['Отказаться',c=>{G.flags.rudeus=false;return'Ты отказался(ась). Союз распался без тебя.'}]]}});
// бонус союза трёх в бою с Лапласом и другими большими схватками
function traitPow(c){const p=c.pers||[];let v=0;if(p.includes('высокий'))v+=.4;if(p.includes('карлик'))v-=.2;if(p.includes('трусливый'))v-=.2;if(G.flags&&G.flags.rudeus)v+=.5;return v}

(function(){const d=localStorage.getItem('mtl_auto');if(d){try{const o=unpackG(d);G=o.G;story=o.story;migrate();draw();return}catch(e){}}newGame()})();
