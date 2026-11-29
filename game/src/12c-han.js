/* ================= THE HAN COURT, THE IMPERIAL SEAL AND THE CHRONICLE ================= */
// The emperor is a person, not a province: whoever holds the commandery he lives in is his Protector and speaks in his name.
// The Imperial Seal is lost in Luoyang at the start; whoever takes the city after the court leaves finds it. It passes with the holder's capital.
const DYNN={don:'Qin',cao:'Wei',yua:'Yan',ysh:'Zhong',sun:'Wu',liu:'Han (Shu)',gsz:'Ji',lbi:'Chu',lyn:'Shu',mat:'Liang',tao:'Xu',zlu:'Tianshi',gsd:'Yan',shx:'Nanyue',lub:'Lü'};
const DYNOPT=['Wei','Wu','Shu','Han','Jin','Chu','Qin','Zhao','Yan','Qi','Liang','Zhong','Song'];
const hanAlive=()=>!!(G&&G.han&&!G.han.fallen);
const hanProt=()=>{if(!hanAlive()||G.han.at==null)return null;const o=G.p[G.han.at].o;return FO.includes(o)||o==='lub'?(G.fac[o]&&G.fac[o].alive?o:null):null};
const facTitle=f=>G&&G.fac[f]&&G.fac[f].emp?`${FAC[f].name}, Emperor of ${G.fac[f].emp}`:FAC[f].name;
function hanInit(){const L=provByName('Luoyang');G.han={at:L?L.id:null,prot:'don',fallen:false,age:9,asked:{}};G.seal={at:L?L.id:null,f:null};
 G.papacy={pope:{n:'Emperor Xian (Liu Xie)',age:9,f:'pap',no:1},num:{},cards:{},no:1};G.pope.next=G.turn+30}
function papacy(){if(!G.papacy)G.papacy={pope:{n:'Emperor Xian (Liu Xie)',age:9,f:'pap',no:1},num:{},cards:{},no:1};return G.papacy}
function cardinals(f){const F=G.fac[f];if(!F||!F.alive||relOf(f)!=='cat'||F.stand==null||F.excom)return 0;return Math.max(0,Math.floor(owned(f).reduce((s,p)=>s+p.b.church,0)/5+F.stand/30))}
async function papalElection(){}
async function popeRound(yearly){if(!hanAlive())return;if(yearly){G.han.age=(G.han.age||9)+1;papacy().pope.age=G.han.age}
 const pr=hanProt();if(pr!==G.han.prot){G.han.prot=pr;if(pr)log(`${FAC[pr].name} now keeps the emperor at ${G.p[G.han.at].name} and issues orders in his name.`,isHuman(pr)?'good':'',null)}
 if(pr&&G.fac[pr].stand!=null&&G.month%3===0)G.fac[pr].stand=Math.min(100,G.fac[pr].stand+2);
 if(G.seal&&G.seal.f&&G.fac[G.seal.f]&&G.fac[G.seal.f].stand!=null&&G.month%3===0)G.fac[G.seal.f].stand=Math.min(100,G.fac[G.seal.f].stand+1)}
async function ceasefires(){if(!hanAlive())return;const pr=hanProt();const cats=realms().filter(f=>relOf(f)==='cat'&&G.fac[f].stand!=null&&!G.fac[f].excom&&f!==pr);const seen=new Set();
 for(const f of cats)for(const o of cats){if(f>=o||!atWar(f,o)||seen.has(f)||seen.has(o)||R()>.1)continue;seen.add(f);seen.add(o);
  const hs=[f,o].filter(isHuman);let ok=true;
  for(const h of hs){const x=h===f?o:f;const v=await modal(`<h2>${shield('pap',30)} An edict of peace</h2><p>${pr?`Speaking for the emperor, ${esc(FAC[pr].name)}`:'The emperor’s ministers'} order${pr?'s':''} ${esc(FAC[h].name)} and ${esc(FAC[x].name)} to stop fighting and serve the dynasty.</p><p>Accepting makes peace and earns favour at court. Refusing costs a great deal of standing and may see you branded rebels against the throne.</p>`,[{t:'Refuse',v:0,cls:'war'},{t:'Accept the truce',v:1}]);
   if(!v){ok=false;G.fac[h].stand=Math.max(0,G.fac[h].stand-20);log(`${FAC[h].name} refuses the edict of peace.`,'war')}}
  if(!hs.length){for(const x of [f,o])if(G.fac[x].pers!=='aggressive'||R()<.4)continue;else{ok=false;G.fac[x].stand=Math.max(0,G.fac[x].stand-15)}}
  if(ok){makePeace(f,o);for(const x of [f,o])G.fac[x].stand=Math.min(100,G.fac[x].stand+10);log(`By imperial edict, ${FAC[f].name} and ${FAC[o].name} make peace.`,'good')}}}
function popeHtml(f){const pr=hanProt();if(!hanAlive())return`<p class="hint">The Han has ended. ${realms().filter(o=>G.fac[o].emp).map(o=>esc(facTitle(o))).join('; ')||'No one has yet claimed the throne.'}</p>`;
 return`<div class="kv"><span>The emperor</span><b>Emperor Xian, ${G.han.age} · at ${esc(G.p[G.han.at].name)}</b><span>Protector</span><b>${pr?esc(FAC[pr].name):'none: the emperor is at large'}</b><span>Imperial Seal</span><b>${G.seal&&G.seal.f?esc(FAC[G.seal.f].name):'lost'}</b></div>`}
// ---------- seal and emperor changing hands when cities fall ----------
function sealLost(f){if(!G.seal||G.seal.f!==f)return;const c=G.fac[f]&&G.fac[f].cap!=null?G.fac[f].cap:null;G.seal.f=null;G.seal.at=c;log(`The Imperial Seal of ${FAC[f].name} is lost in the fall of the house.`,'war')}
function hanCapture(q,f,old){if(!G.seal)return;
 if(G.seal.f==null&&G.seal.at===q.id&&(FO.includes(f)||f==='lub')&&!(f==='don'&&G.ev.burn)){G.seal.f=f;G.seal.at=null;G.fac[f].stand!=null&&(G.fac[f].stand=Math.min(100,G.fac[f].stand+10));
  log(`In the ruins of ${q.name}, soldiers of ${FAC[f].name} pull a jade seal from a well: the Imperial Seal of the Han, carved with “Having received the Mandate from Heaven, may the reign be long and prosperous”.`,'good');if(isHuman(f))modal(`<h2>The Imperial Seal</h2><p>Your soldiers have found the Seal of the Realm in a well in ${esc(q.name)}, lost when the eunuchs fled the palace. Its holder gains court standing every season, officers join and stay more readily, and he may proclaim a new dynasty with fewer commanderies.</p><p class="hint">Keep it safe: it passes to whoever takes your capital, and spies may try to steal it.</p>`,[{t:'Guard it well',v:1}]);return}
 if(G.seal.f===old&&G.fac[old]&&G.fac[old].cap===q.id&&(FO.includes(f)||f==='lub')){G.seal.f=f;log(`${FAC[f].name} seizes the Imperial Seal from ${FAC[old].name} at ${q.name}.`,isHuman(f)?'good':isHuman(old)?'war':'');}
 if(hanAlive()&&G.han.at===q.id&&old!==f){if(FO.includes(f)||f==='lub'){log(`${FAC[f].name} now holds the emperor at ${q.name}.`,isHuman(f)?'good':'war');if(G.fac[f].stand!=null)G.fac[f].stand=Math.min(100,G.fac[f].stand+8)}}}
// ---------- receiving a wandering emperor ----------
function canReceive(f){if(!hanAlive()||G.han.at==null)return false;const at=G.han.at,o=G.p[at].o;if(FO.includes(o)||o==='lub')return false;if(!G.fac[f]||!G.fac[f].alive||G.fac[f].emp)return false;
 return ADJ[at].some(i=>G.p[i].o===f)||G.armies.some(a=>a.f===f&&(a.p===at||ADJ[at].includes(a.p)))}
function receiveEmperor(f){const c=capOf(f);if(!c)return;G.han.at=c.id;G.han.prot=f;G.gold[f]-=500;if(G.fac[f].stand!=null)G.fac[f].stand=Math.min(100,G.fac[f].stand+20);repAdj(f,8);
 log(`${FAC[f].name} escorts the emperor to ${c.name}. From now on its orders come with the imperial seal of office.`,'good')}
// ---------- edicts and proclamations ----------
function brandRebels(by,o){excommunicate(o,`by imperial edict issued at ${G.p[G.han.at].name}`);G.han.edictT=G.turn;if(G.fac[by].stand!=null)G.fac[by].stand=Math.max(0,G.fac[by].stand-15);for(const x of realms())if(x!==o&&x!==by&&relOf(x)==='cat'&&!isHuman(x))adjAtt(x,o,-15)}
function provNeed(f,legit){return hanAlive()&&!legit?(G.seal&&G.seal.f===f?10:15):(G.seal&&G.seal.f===f?6:9)}
function canProclaim(f,legit){return G.fac[f]&&G.fac[f].alive&&!G.fac[f].emp&&FO.includes(f)&&owned(f).length>=provNeed(f,legit)}
function proclaim(f,dyn,legit){const F=G.fac[f];F.emp=dyn;const k=rulerOf(f);repAdj(f,legit?6:-6);
 if(hanAlive()&&!legit){excommunicate(f,'for claiming the throne while the Han still reigns');for(const o of realms())if(o!==f&&relOf(o)==='cat'&&!isHuman(o)){adjAtt(o,f,-30);if(G.fac[o].pers!=='cautious'&&R()<.35&&!atWar(o,f)&&o!=='reb')declareWar(o,f)}}
 for(const o of realms())if(o!==f&&G.fac[o].emp)adjAtt(o,f,-15);
 log(`${k&&charName(k)!==FAC[f].name?`${charName(k)}, head of ${FAC[f].name},`:FAC[f].name} ${legit?'accepts the abdication of the Han and ':''}proclaims himself Emperor of ${dyn}!`,isHuman(f)?'good':'war');AU.sfx&&AU.sfx('cheer')}
function declareWar(a,b){if(atWar(a,b))return;G.war[wk(a,b)]=G.turn;G.warBy[wk(a,b)]=a;delete G.trade[wk(a,b)];delete G.ally[wk(a,b)]}
function endHan(f,dyn){G.han.fallen=true;G.han.prot=null;if(G.fac.pap)G.fac.pap.alive=false;G.pope.crus=null;G.armies.forEach(a=>a.crus=false);for(const o of realms())if(G.fac[o].excom&&G.fac[o].stand!=null){G.fac[o].excom=false}
 if(f)proclaim(f,dyn,true);else log('The last Han emperor gives up a throne no one will protect. The Han is ended.','war')}
// ---------- the human player's court ----------
async function courtScreen(){const f=G.player,pr=hanProt(),F=G.fac[f];
 const acts=[];if(canReceive(f))acts.push({t:'Receive the emperor (500 gold)',v:'recv',dis:G.gold[f]<500});
 if(pr===f&&hanAlive()&&(G.han.edictT||-99)<G.turn-24){const tg=realms().filter(o=>o!==f&&o!=='reb'&&!FAC[o].ev&&atWar(f,o)&&relOf(o)==='cat'&&!G.fac[o].excom);for(const o of tg.slice(0,4))acts.push({t:`Brand ${FAC[o].name} rebels against the throne`,v:'brand:'+o})}
 if(pr===f&&hanAlive()&&!G.pope.crus){const t=G.p.filter(p=>p.o!==f&&p.o!=='pap'&&(p.o==='reb'||atWar(f,p.o))&&ADJ[p.id].some(i=>G.p[i].o===f)).sort((a,b)=>b.w-a.w)[0];if(t&&F.stand>=30)acts.push({t:`Issue an edict to punish ${t.name} (−20 standing)`,v:'edict:'+t.id})}
 if(pr===f&&hanAlive()&&canProclaim(f,true)&&G.year>=215)acts.push({t:'Accept the abdication of the Han',v:'abd'});
 else if(canProclaim(f,false))acts.push({t:hanAlive()?'Proclaim a new dynasty (usurpation!)':'Proclaim yourself emperor',v:'proc',cls:hanAlive()?'war':''});
 const sealTxt=G.seal&&G.seal.f?(G.seal.f===f?'<b>You hold the Imperial Seal.</b> It gives court standing every season, makes officers join and stay more readily, and lowers the commanderies needed to proclaim a dynasty.':`The Imperial Seal is held by ${esc(FAC[G.seal.f].name)}.`):'The Imperial Seal was lost in the chaos of 189. Rumour says it lies somewhere in Luoyang.';
 const html=`<h2>${shield('pap',30)} The court</h2>${popeHtml(f)}<p>${hanAlive()?(pr===f?'You keep the emperor. His edicts are yours to write: you can brand an enemy a rebel, order a punitive edict against a neighbour, and in time accept his abdication.':pr?`${esc(FAC[pr].name)} keeps the emperor and issues edicts in his name.`:'The emperor is wandering without a protector. Any warlord with an army in or next to his commandery can receive him.'):'The Han has ended.'}</p><p>${sealTxt}</p>${F.emp?`<p><b>You reign as Emperor of ${esc(F.emp)}.</b> +5 public order everywhere, +10% tax, and your officers are prouder to serve.</p>`:`<p class="hint">To proclaim a dynasty you need ${provNeed(f,false)} commanderies while the Han reigns (and every loyal lord will turn on you), or ${provNeed(f,true)} once it has fallen${pr===f?' or by accepting the abdication from 215':''}.</p>`}`;
 const v=await modal(html,[{t:'Close',v:null,cls:'ghost'},...acts.map(a=>({t:a.t,v:a.v,cls:a.cls||''}))]);if(!v)return;
 if(v==='recv'&&G.gold[f]>=500)receiveEmperor(f);
 else if(v.startsWith('brand:'))brandRebels(f,v.slice(6));
 else if(v.startsWith('edict:')){const t=+v.slice(6);G.pope.crus={target:t,endT:G.turn+36,ends:G.year+3,start:G.turn};G.fac[f].stand-=20;log(`An imperial edict orders the punishment of ${G.p[t].name}.`,'good')}
 else if(v==='abd'){const d=await pickDyn(f);if(d)endHan(f,d)}
 else if(v==='proc'){const d=await pickDyn(f);if(d)proclaim(f,d,!hanAlive())}
 render()}
async function pickDyn(f){const opts=[DYNN[f],...DYNOPT.filter(d=>d!==DYNN[f])].slice(0,8);const v=await modal(`<h2>Name your dynasty</h2><p>Choose the name of the house that will rule all under Heaven.</p>`,[{t:'Cancel',v:null,cls:'ghost'},...opts.map(d=>({t:d,v:d}))]);return v}
// at the start of a human turn: offers that cannot wait
async function hanTurn(f){if(!G.han)return;
 if(hanAlive()&&hanProt()===f&&G.year>=220&&canProclaim(f,true)&&!G.han.asked[f]){G.han.asked[f]=1;const v=await modal(`<h2>${shield('pap',30)} The emperor offers to abdicate</h2><p>Emperor Xian sends his ministers with the seal of office: the Mandate of Heaven has passed from the Han, and he asks you to accept the throne. In history, Cao Pi accepted in the tenth month of 220 and founded the Wei.</p>`,[{t:'Remain a loyal minister',v:0,cls:'ghost'},{t:'Accept the throne',v:1}]);
  if(v){const d=await pickDyn(f);if(d)endHan(f,d)}else if(G.fac[f].stand!=null)G.fac[f].stand=Math.min(100,G.fac[f].stand+10)}
 if(canReceive(f)&&!G.han.told){G.han.told=G.turn;log('The emperor is at large near your lands. Open the Court to receive him.','good',[f])}}
// AI: receive a wandering emperor, use the edicts, proclaim dynasties
function aiHan(){if(!G.han)return;
 if(hanAlive()){for(const f of realms()){if(isHuman(f)||FAC[f].ev&&f!=='lub'||!canReceive(f)||G.gold[f]<500)continue;if(R()<(f==='cao'?.4:.12)){receiveEmperor(f);break}}
  const pr=hanProt();if(pr&&!isHuman(pr)&&G.month===6&&(G.han.edictT||-99)<G.turn-24&&R()<.3){const o=realms().filter(x=>x!==pr&&x!=='reb'&&!FAC[x].ev&&atWar(pr,x)&&relOf(x)==='cat'&&!G.fac[x].excom).sort((a,b)=>fstr(b)-fstr(a))[0];if(o)brandRebels(pr,o)}
  if(pr&&!isHuman(pr)&&G.year>=220&&canProclaim(pr,true)&&G.month===9&&R()<.5){endHan(pr,DYNN[pr]||'Wei');return}
  if(G.month===0)for(const f of realms()){if(isHuman(f)||!FO.includes(f)||G.fac[f].emp)continue;const seal=G.seal&&G.seal.f===f;if(canProclaim(f,false)&&f!=='liu'&&(seal&&(G.fac[f].pers==='aggressive'||f==='ysh')&&R()<.25||G.fac[f].pers==='aggressive'&&owned(f).length>=20&&R()<.06))proclaim(f,DYNN[f]||'Zhong',false)}}
 else if(G.month===0)for(const f of realms()){if(isHuman(f)||!FO.includes(f)||G.fac[f].emp)continue;if(canProclaim(f,true)&&R()<.3)proclaim(f,DYNN[f]||'Wei',true)}}
// spies can try to steal the seal from the holder's capital
function sealTheft(ag){if(!G.seal||!G.seal.f||G.seal.f===ag.f)return null;const c=capOf(G.seal.f);if(!c||c.id!==ag.p)return null;return{k:'seal',n:'Steal the Imperial Seal',c:.08+.04*ag.lvl}}
// ---------- renamed houses (Li Jue after Dong Zhuo) ----------
function applyRenames(){for(const [f,r] of Object.entries(G.ren||{})){Object.assign(FAC[f],r)}}
// ---------- the chronicle: events of the age ----------
async function events(){const E=G.ev,y=G.year,byName=provByName,alive=f=>G.fac[f]&&G.fac[f].alive,king=rulerOf,okc=k=>G.chars.find(c=>c.ok===k&&c.alive),
 tell=async(t,body,who)=>{log(t,'war');if(G.humans.some(h=>G.fac[h].alive&&(!who||who.includes(h))))await modal(`<h2>${esc(t)}</h2><p>${body}</p>`,[{t:'Continue',v:1}])};
 aiHan();
 // 191: Dong Zhuo burns Luoyang and drags the court west to Chang'an
 if(!E.burn&&(y>190||G.month>=4)&&alive('don')){const L=byName('Luoyang'),C=byName('Chang’an');E.burn=1;
  if(L&&C&&L.o==='don'&&C.o==='don'&&G.han.at===L.id){let go=true;if(isHuman('don'))go=await modal(`<h2>Move the court west?</h2><p>The eastern alliance is closing on Luoyang. Your advisers urge you to march the emperor and the people west to Chang’an, behind the passes, and burn the capital behind you.</p><p>Luoyang would lose most of its people and wealth and be left to whoever wants it; the emperor would be safe in Chang’an.</p>`,[{t:'Hold Luoyang',v:false,cls:'ghost'},{t:'Burn Luoyang and go west',v:true,cls:'war'}]);
   if(go){G.han.at=C.id;L.w=Math.round(L.w*.45);L.pop=Math.round(L.pop*.3);L.b.market=0;L.b.farm=0;L.b.church=0;for(const a of armiesAt(L.id,'don'))a.p=byName('Hongnong')?byName('Hongnong').id:C.id;L.o='reb';L.gar=garTpl(L).slice(0,4).map(t=>mu(t,.5));L.siege=null;
    await tell('Luoyang burns','Dong Zhuo marches the emperor and the people of Luoyang to Chang’an and sets fire to the palaces, temples and tombs behind him. The ruins are left to the wolves and to the alliance. Somewhere among them lies the lost Imperial Seal.')}}}
 // 191: Han Fu, too frightened to resist, hands Ji province to Yuan Shao
 if(!E.jizhou&&y>=191&&G.month>=6&&alive('yua')){E.jizhou=1;const ps=['Ye','Zhao','Anping','Julu'].map(byName).filter(p=>p&&p.o==='reb'&&!p.siege);if(ps.length){for(const p of ps){p.o='yua';p.conq=2;p.gar=garTpl(p).map(t=>mu(t,.6))}const hf=byName('Ye');if(ps.includes(hf)){G.fac.yua.cap=hf.id}await tell('Yuan Shao takes Ji','Frightened by Gongsun Zan in the north and Yuan Shao at his gates, Han Fu hands his seals of office as Governor of Ji to Yuan Shao. Ye, the richest city of the north, becomes Yuan Shao’s capital.')}}
 // 192: Cao Cao is invited to govern Yan after the Yellow Turbans kill Liu Dai
 if(!E.yanzhou&&y>=192&&G.month>=5&&alive('cao')){E.yanzhou=1;const ps=['Puyang','Jiyin','Shanyang'].map(byName).filter(p=>p&&p.o==='reb'&&!p.siege);if(ps.length){for(const p of ps){p.o='cao';p.conq=2;p.gar=garTpl(p).map(t=>mu(t,.6))}await tell('Cao Cao, Governor of Yan','The Yellow Turbans have killed Liu Dai, Inspector of Yan. Bao Xin and the officials of the province invite Cao Cao to take his place. '+ps.map(p=>p.name).join(', ')+' accept his rule.')}}
 // 191-193: the Qingzhou Yellow Turbans pour into Bohai and Yan
 if(!E.ytb&&y>=191&&G.month>=4){E.ytb=1;const ps=['Le’an','Beihai','Jibei'].map(byName).filter(p=>p&&p.o==='reb');if(ps.length){addFaction('ytb',ps[0].id,'aggressive');for(const p of ps)seize(p,'ytb');for(let i=0;i<3;i++)horde('ytb',ps[i%ps.length].id,12,['ytb','ytb','ytbz','ytb','archer']);
  await tell('The Yellow Turbans of Qingzhou','A hundred thousand Yellow Turbans, with their families and carts, pour out of Qingzhou towards Bohai and Yan. They are at war with everyone. In history Cao Cao beat them and enrolled the best as the Qingzhou army.')}}
 if(E.ytb&&!E.ytbGone&&y>=205&&alive('ytb')){E.ytbGone=1;for(const p of owned('ytb'))p.o='reb';G.armies=G.armies.filter(a=>a.f!=='ytb');G.fac.ytb.alive=false;log('The last Yellow Turban bands disperse into the hills.','good')}
 // 192: Wang Yun and Lü Bu murder Dong Zhuo
 if(!E.dong&&y>=192&&G.month>=3&&alive('don')){const dz=okc('DongZhuo'),lb=okc('LüBu');E.dong=1;
  if(dz&&dz.f==='don'&&dz.role==='king'&&(!isHuman('don')||lb&&lb.f==='don'&&lb.loyal<5)){die(dz,'is murdered by Lü Bu at the gate of the palace, on the orders of Wang Yun');
   for(const k of ['DongMin','DongHuang']){const c=okc(k);if(c)die(c,'is executed with all the Dong clan')}
   if(lb&&lb.f==='don'&&!lb.cap){const base=[...ADJ[(byName('Chang’an')||{}).id]||[]].map(i=>G.p[i]).find(p=>p.o==='reb')||byName('Hongnong');const a=commanding(lb);if(a){a.gid=null;a.u=a.u.filter(u=>u.t!=='general')}
    lb.f='lub';lb.fam=true;lb.role='king';lb.sur='Lü';lb.loyal=10;lb.post=null;addFaction('lub',base.id,'aggressive');seize(base,'lub');horde('lub',base.id,10,['lubcav','lubcav','xianzhen','spear','xbow','sergeant']);const h=G.armies.filter(x=>x.f==='lub').pop();if(h){const g=genOf(h);if(g){g.alive=false;g.gone=1}h.gid=lb.id}
    for(const k of ['GaoShun','ZhangLiao','HouCheng','SongXian','WeiXu']){const c=okc(k);if(c&&c.f==='don'&&!c.cap){const a2=commanding(c);if(a2){a2.gid=null;a2.u=a2.u.filter(u=>u.t!=='general')}c.f='lub';c.post=null;c.loyal=k==='GaoShun'?9:5}}
    const cg=okc('ChenGong');if(cg&&cg.f==='cao'&&cg.loyal<5&&!isHuman('cao')&&!commanding(cg)){cg.f='lub';cg.loyal=7}
    G.war[wk('lub','don')]=G.turn;G.warBy[wk('lub','don')]='lub'}
   if(!isHuman('don')){const lj=okc('LiJue');if(lj&&lj.f==='don'&&!lj.cap){for(const c of G.chars)if(c.f==='don'&&c.role==='king')c.role='';lj.fam=true;lj.role='king';lj.loyal=10;G.ren=G.ren||{};G.ren.don={name:'Li Jue & Guo Si',ch:'李',dyn:'Li'};applyRenames();updRoles('don')}}
   await tell('Dong Zhuo is dead','Dong Zhuo has been cut down by his adopted son Lü Bu. In Chang’an the people dance in the streets and sell their clothes to buy wine. '+(G.fac.lub&&G.fac.lub.alive?'Lü Bu has broken away with his Bingzhou cavalry and his own banner.':'')+(G.ren&&G.ren.don?' Dong Zhuo’s generals Li Jue and Guo Si seize Chang’an and the emperor.':''))}}
 // 194: Tao Qian dies and leaves Xu to Liu Bei
 if(!E.xu&&y>=194&&alive('tao')&&alive('liu')&&!okc('TaoQian')&&!isHuman('tao')){E.xu=1;let ok=true;if(isHuman('liu'))ok=await modal(`<h2>The will of Tao Qian</h2><p>On his deathbed the old governor of Xu asks that Liu Bei, and no one else, take his province. Mi Zhu and Chen Deng bring you the seals of office.</p>`,[{t:'Decline',v:false,cls:'ghost'},{t:'Accept Xu',v:true}]);else ok=R()<.7;
  if(ok){bequeath('liu','tao');log('Tao Qian’s officers hand Xu to Liu Bei, as their lord asked.','good')}}
 // 195: the emperor escapes from Chang'an
 if(!E.flee&&y>=195&&hanAlive()){E.flee=1;const pr=hanProt(),L=byName('Luoyang');if(pr==='don'&&!isHuman('don')&&L&&G.han.at!==L.id){G.han.at=L.id;G.han.prot=hanProt();await tell('The emperor escapes','In the confusion of a battle between Li Jue and Guo Si, Emperor Xian slips out of Chang’an with a handful of officials and makes his way east to the ruins of Luoyang, eating jujubes from the roadside. He waits there for a protector.')}}
 // 197: Yuan Shu calls himself emperor
 if(!E.zhong&&y>=197&&alive('ysh')&&!isHuman('ysh')&&!G.fac.ysh.emp&&hanAlive()){E.zhong=1;if(G.seal&&G.seal.f==='ysh'||R()<.5){proclaim('ysh','Zhong',false);await tell('The Zhong dynasty','Yuan Shu has proclaimed himself emperor of a new dynasty, the Zhong. His officers are appalled and his neighbours delighted: every loyal lord now has a reason to attack him.')}}
 // 199-200: Guandu
 if(!E.guandu&&y>=199&&alive('cao')&&alive('yua')&&!atWar('cao','yua')&&!(isHuman('cao')&&isHuman('yua'))&&owned('cao').length>=5&&owned('yua').length>=5){E.guandu=1;declareWar('yua','cao');await tell('The road to Guandu','Yuan Shao, master of the north, marches south with a hundred thousand men against Cao Cao. The two old friends are at war.')}
 // epidemics: the fever in the camps at Red Cliffs (208) and the great pestilence of 217
 if(!E.fever&&y>=208&&G.month>=9){E.fever=1;seedPlague(['Jiangling','Jiangxia','Xiangyang'],6);log('Fever breaks out in the camps along the Yangtze.','war')}
 if(!E.pest&&y>=217){E.pest=1;G.plSpread=.25;seedPlague(['Ye','Xuchang','Luoyang','Jianye','Chengdu','Shouchun'],8);await tell('The great pestilence','A terrible pestilence sweeps the empire. In some households every member dies; Wang Can and four other famous poets are among the dead. Infected commanderies lose people, order and income, and armies carry it with them.')}
 // 223: the Nanzhong clans rise
 if(!E.nan&&y>=223&&R()<.4){const ps=['Dian','Zangke','Yuexi','Yongchang','Zhuti'].map(byName).filter(p=>p&&!isHuman(p.o)&&p.o!=='reb');if(ps.length>=2){E.nan=1;const vic=ps[0].o;addFaction('nan',ps[0].id,'aggressive');for(const p of ps)seize(p,'nan');for(let i=0;i<2;i++)horde('nan',ps[i%ps.length].id,10,['nanw','teng','nanw']);
  await tell('Nanzhong rises','Yong Kai, Zhu Bao, Gao Ding and the chieftain Meng Huo have risen against '+esc(FAC[vic]?FAC[vic].name:'their governors')+' across the southern plateau.')}}
 // raids across the Wall
 if(G.month===9&&R()<.18){const fr=['Liaoxi','Yuyang','Shanggu','Dai','Yanmen','Yunzhong','Wuyuan','Shuofang','Beidi','Wuwei','Zhangye','Xuantu'].map(byName).filter(Boolean);const p=pick(fr);if(p){const a=newArmy('reb',p.id,Array.from({length:5+Math.floor(R()*4)},(_,i)=>mu(['wuhcav','xbcav','wuhcav'][i%3])));resetMp(a);if(isHuman(p.o))log(`Wuhuan and Xianbei riders have crossed the Wall at ${p.name}.`,'war',[p.o])}}
 // a little history, whatever the player does
 if(!E.han&&y>=234&&hanAlive()){E.han=1;endHan(null)}}
// a province left by will (Tao Qian to Liu Bei)
function bequeath(heir,f){for(const p of G.p)if(p.o===f){p.o=heir;p.conq=2}for(const a of G.armies)if(a.f===f)a.f=heir;for(const x of G.fleets)if(x.f===f)x.f=heir;for(const g of G.agents)if(g.f===f)g.f=heir;
 for(const c of G.chars)if(c.f===f&&c.alive&&!c.cap){c.f=heir;c.fam=false;if(c.role==='king'||c.role==='heir')c.role='';c.loyal=Math.min(Math.max(c.loyal||5,5),7)}
 G.gold[heir]+=Math.max(0,G.gold[f]||0);G.fac[f].alive=false;for(const k of Object.keys(G.war))if(k.split('|').includes(f))delete G.war[k];for(const k of Object.keys(G.trade))if(k.split('|').includes(f))delete G.trade[k];for(const k of Object.keys(G.ally))if(k.split('|').includes(f))delete G.ally[k];if(G.seal&&G.seal.f===f)G.seal.f=heir}
async function depthEvents(y){}
// ---------- help ----------
function help(){return modal(`<h2>How to play</h2>
 <p><b>The map.</b> Han China at the end of the second century: 125 commanderies in the thirteen provinces of the empire, from Dunhuang to Lelang and from the Wall to Rinan. The province (zhou) shows in small type in the province panel; the old commandery or city name appears in italics when you zoom in. Drag the map or use WASD / arrow keys to move; wheel, pinch or + and − to zoom; ⤢ shows the whole map. Land beyond the frontier (the steppe, the Tibetan plateau, Korea, Taiwan) is drawn for context only.</p>
 <p><b>Campaign.</b> Each turn is one month. Seasons matter: armies march further in summer and freeze in enemy land in winter; spring refills troop pools; autumn brings the harvest. Left-click selects an army, fleet, agent or province; right-click orders the selected army there (a box asks you to confirm; turn it off in Settings). Gold stripes show where an army can march, red where it can attack. On touch screens tap to select, then tap a destination.</p>
 <p><b>Warlords.</b> Fourteen warlords can be played, from Dong Zhuo in the capital to Liu Bei with one county and two sworn brothers. Each has a perk and units only it can raise. You win by holding the commanderies you need, including your eleven goals.</p>
 <p><b>Officers.</b> This is a game about people. Every historical officer of the age is here with five ratings: <i>command</i> (how well his army fights), <i>war</i> (his own prowess), <i>intelligence</i> (stratagems and how far he sees), <i>politics</i> (how well he governs) and <i>charisma</i> (for rulers, how loyal men are to him). Open <b>Officers</b> (O) to see them. Officers who are not family have a <i>loyalty</i>: it drifts with your ruler’s charisma, your reputation, their rank, your treasury and whether you hold the Seal or the throne. Reward them with gold, promote them (ranks have limited places and cost a stipend), and post the able ones as governors. A disloyal officer may resign, defect to a rival with his army, or rise in revolt. Envoys can tempt enemy officers who stand in the same commandery, and rivals will try the same on yours.</p>
 <p><b>Capture and execution.</b> When an army is routed its general may be run down and taken; when a general’s bodyguard is destroyed he may be killed or captured; when a city falls its governor, and the court of a capital, may be taken. You then decide: ask him to serve you (the chance depends on his loyalty to his old lord, your reputation and your ruler’s charisma), keep him in prison and ask again next year, release him (reputation and gratitude), or execute him (fear, and a grudge from his lord). Sworn brothers like Guan Yu will not serve another while their lord lives, and proud men would rather die.</p>
 <p><b>Talent.</b> New men come of age every year, appearing in their home commandery, and lords whose houses fall leave their officers wandering. Invite those living in your lands from the Talent tab or the province panel; send an envoy for those elsewhere. Some, like Zhuge Liang, must be visited three times.</p>
 <p><b>The emperor and the Seal.</b> Emperor Xian is a boy in the hands of Dong Zhuo. Whoever holds the commandery he lives in is his Protector: they gain court standing and can brand enemies rebels or order punitive edicts. If he escapes and wanders, any warlord with an army nearby can receive him from the <b>Court</b>. The Imperial Seal was lost in Luoyang; whoever takes the city after the court leaves may find it. Its holder gains standing and loyalty and may proclaim a dynasty with fewer commanderies. Proclaiming while the Han reigns makes you a usurper; after the emperor abdicates (to his Protector, from 220) any great lord may take the title.</p>
 <p><b>Building, recruiting and armies.</b> Queue up to three buildings per commandery. Garrisons grow with size, walls and barracks. Armies with a commander recruit straight into their ranks; mercenaries (Wuhuan cavalry, Qiang horsemen, Banshun Man, Shanyue hillmen, Black Mountain bandits) can be hired instantly in their region. Merge, split, refill and exchange units from the army panel. Taking a city, you can occupy, loot or sack it.</p>
 <p><b>Sieges and battles.</b> Laying siege opens the siege works: cloud ladders, rams, traction trebuchets and well-towers. In battle, press <b>P</b> to pause and give orders; hold <b>Space</b> to see everyone’s plans; drag to select, right-click to move or attack, right-drag to draw a line. Groups (G or Ctrl+1–9), formations, AI command of your units, night battles, weather, replays and the battle timeline all work as in the other Grand Dominion games.</p>
 <p><b>Trade, epidemics and marriages.</b> Trade roads can be raided by enemy armies. Epidemics spread with armies. Daughters married into other houses give your family a claim to inherit.</p>
 <p><b>Custom battles.</b> From the start screen, set up any field battle, river crossing or siege between any two warlords.</p>`,[{t:'Got it',v:1}],{wide:true})}
