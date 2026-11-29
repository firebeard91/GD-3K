/* ================= OFFICERS: loyalty, capture, execution and recruitment ================= */
// ranks granted by the warlord: each costs gold once, adds to the monthly stipend, raises loyalty and slightly sharpens command
const RANKS=[{n:'Officer',cost:0},{n:'Colonel',cost:150},{n:'General of the Household',cost:350},{n:'General',cost:700},{n:'Senior General',cost:1200}];
const rankSlots=(f,r)=>{const np=owned(f).length;return r<=1?99:r===2?3+Math.floor(np/4):r===3?2+Math.floor(np/9):1+Math.floor(np/24)};
const offStars=L=>clamp(Math.round((L-22)/15),1,5);
const OFFK=c=>c&&c.ok?OFF[c.ok]:null;
const isOfficer=c=>c&&c.alive&&!c.fam&&!FAC[c.f].ev;
const isCaptive=c=>!!(c&&c.cap);
const isFree=c=>!!(c&&c.free);
const loyal100=c=>Math.round((c.loyal||0)*10);
const lordAlive=f=>!!(G.fac[f]&&G.fac[f].alive);
const rulerOf=f=>G.chars.find(c=>c.f===f&&c.role==='king'&&c.alive)||null;
const seatOf=c=>commanding(c)?G.armies.find(a=>a.gid===c.id).p:c.post!=null?c.post:c.free?c.loc:(capOf(c.f)||{}).id;
// every character gets the five ratings; historical figures from the roster, everyone else rolled from their stars and management
function rateGeneric(c){if(c.L!=null)return c;const rr=rng32((c.pseed||7)+11),rv=(a,b)=>Math.round(a+rr()*(b-a));
 c.L=clamp(24+15*(c.stars||1)+rv(-6,10),15,90);c.W=rv(30,78);c.I=rv(28,76);c.P=clamp((c.mgmt||0)*20+rv(5,25),10,85);c.C=rv(25,72);return c}
function applyOff(c,o){c.ok=o.k;c.zi=o.zi;c.L=o.L;c.W=o.W;c.I=o.I;c.P=o.P;c.C=o.C;c.flag=o.flag;c.note=o.note;c.dy=o.died;c.stars=Math.max(1,offStars(o.L));c.mgmt=clamp(Math.round(o.P/22),0,4);
 c.perks=o.perks.filter(k=>PERK[k]);c.ret=o.perks.filter(k=>RET[k]);if(o.I>=88&&!c.perks.includes('scout'))c.perks.push('scout');if(o.k==='GuanYu'||o.k==='ZhangFei'||o.k==='MaTeng')c.beard='long';if(o.k==='ZhangFei'||o.k==='DianWei'||o.k==='XuChu')c.beard='full';return c}
function makeOfficer(o,f,opt={}){const age=G.year-o.born;const c=newChar(f,{first:o.first,sur:o.sur,age,role:'cmd',perks:[],loyal:o.loyal,male:true});applyOff(c,o);c.rank=opt.rank||0;if(c.flag==='kin'||c.flag==='sworn')c.loyal=10;
 if(opt.free){c.free=1;c.f='reb';c.loc=opt.loc}G.offDone=G.offDone||{};G.offDone[o.k]=1;return c}
const provByName=n=>G.p.find(p=>p.name===n);
function homeOf(o){const p=provByName(o.home);return p?p.id:Math.floor(R()*G.p.length)}
// at the start: rate the families, add the historical children, then muster every officer of 190
function initOfficers(){G.offDone={};G.capt=G.capt||[];
 for(const f of FO){const F=FAC[f],king=rulerOf(f);
  for(const [n,a,k] of F.kids||[]){if(G.chars.some(c=>c.f===f&&c.fam&&c.first===n))continue;newChar(f,{fam:true,first:n,age:a,male:k!=='dau',par:k==='son'&&king?king.id:null})}
  for(const c of G.chars.filter(x=>x.f===f&&x.fam)){const o=OFF[F.dyn+c.first];if(o&&o.flag==='fam'&&o.f===f){applyOff(c,o);c.born=o.born;c.age=G.year-o.born;G.offDone[o.k]=1}else rateGeneric(c)}
  updRoles(f)}
 for(const o of Object.values(OFF)){if(o.flag==='fam'||G.offDone[o.k]||o.appear>G.year||o.died<=G.year)continue;
  if(o.f&&G.fac[o.f]&&G.fac[o.f].alive)makeOfficer(o,o.f,{rank:o.L>=85?2:o.L>=70?1:0});else makeOfficer(o,'reb',{free:1,loc:homeOf(o)})}
 // give each army the best officer available instead of a hired captain
 for(const f of FO){for(const a of G.armies.filter(x=>x.f===f)){const g=genOf(a);if(g&&g.ok)continue;const best=idleOfficers(f).filter(c=>c.ok&&c.role!=='king')[0];if(best&&(!g||best.L>rateGeneric(g).L)){if(g&&!g.fam){g.alive=false;g.gone=1}a.gid=best.id}}
  for(const c of G.chars.filter(x=>x.f===f&&x.alive))rateGeneric(c)}}
// officers free to be given a command: family and retainers not already leading an army, posted elsewhere or held prisoner
function idleOfficers(f,inclPosted=true){return G.chars.filter(c=>c.f===f&&c.alive&&!c.free&&!c.cap&&c.male&&c.age>=16&&!commanding(c)&&(inclPosted||c.post==null)).map(rateGeneric).sort((a,b)=>b.L-a.L)}
function serving(f){return G.chars.filter(c=>c.f===f&&c.alive&&!c.free&&!c.cap&&(c.male&&c.age>=16||c.role==='king')).map(rateGeneric)}
function salary(f){return G.chars.reduce((s,c)=>s+(c.f===f&&c.alive&&!c.fam&&!c.free&&!c.cap?3+6*(c.rank||0):0),0)}
function recruitBonus(f){const k=rulerOf(f);let b=(fx(f,'talent',1)-1)+((k?rateGeneric(k).C:60)-60)/150+((G.fac[f].rep||50)-50)/250;if(G.seal&&G.seal.f===f)b+=.06;if(G.han&&G.han.prot===f)b+=.05;return b}
// how likely an officer is to accept service with f
function recruitChance(c,f){const o=OFFK(c);if(c.flag==='kin'&&c.cap&&lordAlive(c.f)&&c.f!==f)return 0;
 if(c.flag==='sworn'){const lord=o&&o.f;if(lord&&lordAlive(lord)&&lord!==f)return 0}
 let p;if(c.cap){p=.05+(10-c.loyal)*.045;if(!lordAlive(c.f))p+=.3}else p=.36;p+=recruitBonus(f)*.6;
 if(c.free&&c.loc!=null&&G.p[c.loc].o===f)p+=.08;if(c.flag==='proud')p*=.2;if(c.flag==='visits')p=c.vis>=2?((rateGeneric(rulerOf(f)||{}).C||60)>=70?1:.6):0;return clamp(p,c.flag==='visits'&&c.vis<2?0:.02,.92)}
function joinFaction(c,f,why){const old=c.cap||c.free?null:c.f;c.f=f;c.free=0;c.loc=null;c.cap=null;c.post=null;c.rank=0;c.loyal=clamp(c.flag==='fickle'?4:6+recruitBonus(f)*4,3,8);c.vis=0;
 if(isHuman(f))log(`${charName(c)} (${c.zi||'no courtesy name'}) ${why||'has entered your service'}.`,'good',[f]);else if(old&&isHuman(old))log(`${charName(c)} has gone over to ${FAC[f].name}.`,'war',[old])}
// ---------- loyalty ----------
function loyaltyTarget(c){const f=c.f,F=G.fac[f],k=rulerOf(f);let t=5.6+((k?rateGeneric(k).C:60)-60)/20+(c.rank||0)*.55+((F.rep||50)-50)/25+fx(f,'loyalR',0);
 if(G.seal&&G.seal.f===f)t+=.6;if(F.emp)t+=.5;if(G.gold[f]<0)t-=1.5;if(F.excom)t-=1;if(c.flag==='fickle')t-=2.5;
 if((c.L+c.I)>=165&&(c.rank||0)<2)t-=1;if(owned(f).length<=2)t-=.8;return t}
function loyaltyYear(){for(const c of G.chars){if(!c.alive||c.fam||c.free||c.cap||!FO.includes(c.f)||!lordAlive(c.f))continue;
 if(c.flag==='kin'||c.flag==='sworn'){c.loyal=10;continue}
 c.loyal=clamp(c.loyal+(loyaltyTarget(c)-c.loyal)*.35+(R()-.5)*.8,c.flag==='proud'?6:0,10);
 if(c.loyal<1.8&&R()<.2)desert(c)}}
// a disloyal officer leaves: commanders may take their army to a rival or rise in revolt, others slip away
function desert(c){const f=c.f,a=commanding(c),seat=seatOf(c);
 const rivals=realms().filter(o=>o!==f&&o!=='reb'&&!FAC[o].ev&&G.fac[o].alive).map(o=>[o,recruitChance(Object.assign({},c,{cap:null,free:1,loc:null}),o)+(atWar(f,o)?.1:0)+(seat!=null&&ADJ[seat].some(i=>G.p[i].o===o)?.2:0)]).sort((x,y)=>y[1]-x[1]);
 if(a&&c.L>=55&&R()<.35){defect(c,a);return}
 if(rivals.length&&rivals[0][1]>.35){const o=rivals[0][0];c.post=null;if(a){a.f=o;if(isHuman(f))log(`${charName(c)} has defected to ${FAC[o].name} and taken his army with him!`,'war',[f]);}else if(isHuman(f))log(`${charName(c)} has left your service for ${FAC[o].name}.`,'war',[f]);joinFaction(c,o,'has defected to you from '+FAC[f].name);c.loyal=5;return}
 if(a){a.gid=null;a.u=a.u.filter(u=>u.t!=='general')}c.post=null;c.f='reb';c.free=1;c.loc=seat!=null?seat:Math.floor(R()*G.p.length);if(isHuman(f))log(`${charName(c)} has resigned his post and left your service.`,'war',[f])}
// ---------- capture ----------
async function takeCaptive(c,by,where){if(!c||!c.alive||c.cap)return;const a=commanding(c);if(a){a.gid=null;a.u=a.u.filter(u=>u.t!=='general')}
 c.cap=by;c.capT=G.turn;c.post=null;c.oldF=c.f;G.capt=G.capt||[];
 if(isHuman(c.f))log(`${charName(c)} has been taken prisoner by ${FAC[by].name}${where?' at '+where:''}.`,'war',[c.f]);
 if(c.role==='king'){/* a captured warlord: his house passes to the heir while he is held */c.role='';succession(c.f);c.role='';c.wasKing=1}
 if(isHuman(by)&&(G._ai||G._defer)){(G.pendCapt=G.pendCapt||[]).push(c.id);return}await captiveDecision(c,by)}
async function pendingCaptives(f){const l=(G.pendCapt||[]).map(id=>G.chars.find(c=>c.id===id)).filter(c=>c&&c.alive&&c.cap===f);G.pendCapt=(G.pendCapt||[]).filter(id=>{const c=G.chars.find(x=>x.id===id);return c&&c.alive&&c.cap&&c.cap!==f});for(const c of l)await captiveDecision(c,f)}
// choices: persuade, imprison, release, execute
async function captiveDecision(c,by,again){if(!c.alive||c.cap!==by)return;rateGeneric(c);const ch=recruitChance(c,by),oldAlive=lordAlive(c.f),oldN=FAC[c.f]?FAC[c.f].name:'his old lord';
 if(isHuman(by)){const o=OFFK(c);
  const v=await modal(`<h2>${portrait(c,c.f,64)}<span style="display:inline-block;vertical-align:top;margin-left:10px">A prisoner: ${esc(charName(c))}${c.zi?` <small>(${esc(c.zi)})</small>`:''}</span></h2>${ratingsRow(c)}<p>${o?esc(o.note)+'<br>':''}He served <b>${esc(oldN)}</b>${oldAlive?` with loyalty ${loyal100(c)}`:', whose house has fallen'}.${c.flag==='sworn'&&oldAlive?' He is bound by an oath to his lord and will not serve another while that lord lives.':c.flag==='proud'?' He is a proud man who would rather die than change sides.':''}</p>
   <div class="kv"><span>Chance he will serve you</span><b>${Math.round(ch*100)}%</b><span>If you release him</span><b>Reputation +3${oldAlive?`, ${esc(oldN)} grateful`:''}</b><span>If you execute him</span><b>Reputation −${Math.max(2,Math.round((c.C||50)/18))}${oldAlive?`, ${esc(oldN)} will not forget`:''}</b></div>`,
   [{t:'Execute',v:'ex',cls:'war'},{t:'Release',v:'rel',cls:'ghost'},{t:'Keep in prison',v:'keep',cls:'ghost'},...(ch>0&&!again?[{t:`Ask him to serve (${Math.round(ch*100)}%)`,v:'ask'}]:[])]);
  return applyCaptive(c,by,v,ch)}
 // AI captors
 const P=G.fac[by].pers;let v='keep';if(R()<ch)v='ask';else if((P==='aggressive'&&R()<.45)||c.flag==='proud'&&R()<.5||(rulerOf(by)&&has(rulerOf(by),'cruel')&&R()<.5))v='ex';else if(R()<.35)v='rel';return applyCaptive(c,by,v==='ask'?'askOK':v,ch)}
async function applyCaptive(c,by,v,ch){const old=c.f,oldN=FAC[old]?FAC[old].name:'';c.tried=G.year;
 if(v==='ask'||v==='askOK'){if(v==='askOK'||R()<ch){if(c.wasKing){c.wasKing=0}joinFaction(c,by,`has agreed to serve you${oldN?', leaving '+oldN:''}`);if(isHuman(old))log(`${charName(c)}, your captured officer, now serves ${FAC[by].name}.`,'war',[old]);return 'joined'}
  if(isHuman(by)){log(`${charName(c)} refuses to serve you. He stays in prison.`,'',[by]);toast(`${charName(c)} refuses.`)}return 'refused'}
 if(v==='ex'){const k=rulerOf(by);die(c,`has been executed by ${FAC[by].name}`);c.cap=null;repAdj(by,-Math.max(2,Math.round((c.C||50)/18)));if(lordAlive(old)&&old!==by&&!FAC[old].ev)adjAtt(old,by,c.fam?-60:-25);addTrait(k,'cruel',.25);
  for(const o of G.chars)if(o.alive&&o.f===by&&!o.fam&&o.oldF===old)o.loyal=Math.max(0,o.loyal-.8);if(isHuman(old))log(`${FAC[by].name} executed ${charName(c)}.`,'war',[old]);return 'executed'}
 if(v==='rel'){c.cap=null;repAdj(by,3);addTrait(rulerOf(by),'merciful',.2);if(lordAlive(old)&&!FAC[old].ev){adjAtt(old,by,15);if(c.wasKing){c.wasKing=0;const k=rulerOf(old);if(k){k.role='';c.role='king'}updRoles(old)}if(isHuman(old))log(`${FAC[by].name} has released ${charName(c)}, who returns to you.`,'good',[old])}else{c.f='reb';c.free=1;c.loc=homeOfChar(c)}return 'released'}
 return 'kept'}
const homeOfChar=c=>{const o=OFFK(c);return o?homeOf(o):Math.floor(R()*G.p.length)};
// after a battle: a general whose bodyguard is cut down dies or is taken; a beaten general may be run down in the rout
async function battleCaptures(b,res,fallen){const win=res.win==='att'?b.att:b.def,lose=res.win==='att'?b.def:b.att,wf=win.f;if(!wf||wf==='reb'&&!G.fac.reb)return;
 for(const {c,side} of fallen){if(!c.alive)continue;if(side===win){die(c,'has fallen in battle');continue}
  if(FAC[wf].ev||wf==='reb'||R()<.55){die(c,'has fallen in battle');continue}await takeCaptive(c,wf,b.prov.name)}
 for(const a of lose.armies){const g=genOf(a);if(!g||!g.alive||FAC[wf].ev||wf==='reb')continue;const wiped=!a.u.some(u=>u.n>=1&&!U[u.t].gen),r=res.ratio||1;
  const p=clamp(.08+(wiped?.3:0)+(r>2?.1:0)-((g.W||50)-50)/300+(b.kind==='assault'&&res.win==='att'?.12:0),.02,.6);if(R()<p)await takeCaptive(g,wf,b.prov.name)}}
// when a city falls: its governor, and the officers at court if it is a capital
async function cityCaptures(q,f,old){if(!FO.includes(old)||FAC[f].ev||f==='reb')return;const capital=G.fac[old]&&G.fac[old].cap===q.id;
 for(const c of G.chars.filter(x=>x.alive&&x.f===old&&x.male&&x.age>=16&&!x.cap&&!x.free&&!commanding(x))){const here=c.post===q.id||(capital&&c.post==null);if(!here)continue;
  if(R()<(c.post===q.id?.55:.35)&&!(c.role==='king'&&R()<.6))await takeCaptive(c,f,q.name);else if(c.post===q.id)c.post=null}}
// prisoners escape, AI captors try again, lords whose houses have fallen are freed into the world
async function captivesYear(){for(const c of G.chars.filter(x=>x.alive&&x.cap)){const by=c.cap;if(!lordAlive(by)){c.cap=null;if(lordAlive(c.f))continue;c.f='reb';c.free=1;c.loc=homeOfChar(c);continue}
  c.loyal=Math.max(0,c.loyal-.8);if(R()<.08&&lordAlive(c.f)){c.cap=null;if(isHuman(by))log(`${charName(c)} has escaped from prison.`,'war',[by]);if(isHuman(c.f))log(`${charName(c)} has escaped from prison and returns to you.`,'good',[c.f]);continue}
  if(!isHuman(by)&&R()<recruitChance(c,by))joinFaction(c,by)}}
// ---------- appearances, wandering talent, deaths ----------
function officersYear(){G.offDone=G.offDone||{};
 for(const o of Object.values(OFF)){if(o.flag==='fam'||G.offDone[o.k]||o.appear>G.year||o.died<=G.year)continue;
  const par=o.par&&G.chars.find(c=>c.ok===o.par&&c.alive&&!c.free&&!c.cap&&FO.includes(c.f));let c;
  if(par&&lordAlive(par.f)){c=makeOfficer(o,par.f);c.loyal=Math.min(10,par.loyal+1);if(isHuman(par.f))log(`${charName(c)}, son of ${charName(par)}, has come of age and joins your service.`,'good',[par.f])}
  else{c=makeOfficer(o,'reb',{free:1,loc:homeOf(o)});const p=G.p[c.loc];if(G.humans.some(h=>p.o===h))log(`A man of talent has appeared in ${p.name}: ${charName(c)}.`,'good',G.humans.filter(h=>p.o===h))}}
 for(const c of G.chars.filter(x=>x.alive&&x.free)){
  if(R()<.15){const n=pick(ADJ[c.loc]||[c.loc]);if(n!=null)c.loc=n}
  const o=G.p[c.loc].o;if(FO.includes(o)&&!isHuman(o)&&lordAlive(o)&&c.flag!=='visits'&&R()<recruitChance(c,o)*.55)joinFaction(c,o);
  else if(c.flag==='visits'&&FO.includes(o)&&!isHuman(o)&&R()<.12)joinFaction(c,o)}}
// ---------- AI management of its officers ----------
function aiOfficers(f){if(isHuman(f))return;const sv=serving(f).filter(c=>!c.fam);
 for(const c of sv.filter(c=>c.loyal<4&&c.flag!=='kin').slice(0,2))if(G.gold[f]>1500){G.gold[f]-=250;c.loyal=Math.min(10,c.loyal+1.6)}
 for(const c of sv.sort((a,b)=>(b.L+b.I)-(a.L+a.I))){const r=(c.rank||0)+1;if(r<RANKS.length&&G.gold[f]>RANKS[r].cost+1200&&G.chars.filter(x=>x.alive&&x.f===f&&(x.rank||0)>=r).length<rankSlots(f,r)&&R()<.5){G.gold[f]-=RANKS[r].cost;c.rank=r;c.loyal=Math.min(10,c.loyal+1.2)}}
 // post idle administrators as governors of the richest commanderies without one
 const idle=idleOfficers(f).filter(c=>!c.fam&&c.post==null&&c.P>=55&&c.L<70);for(const p of owned(f).sort((a,b)=>b.w-a.w)){if(!idle.length)break;if(G.chars.some(c=>c.alive&&c.f===f&&c.post===p.id))continue;idle.shift().post=p.id}}
// a captured or seated governor: posted officers count as governors of their commandery
function postedAt(p){return G.chars.filter(c=>c.alive&&c.post===p.id&&c.f===p.o&&!c.cap&&!c.free&&!commanding(c)).map(rateGeneric).sort((a,b)=>b.mgmt-a.mgmt)[0]||null}
// ---------- UI ----------
const RCOL=v=>v>=85?'#2f7a2a':v>=70?'#5b7a1f':v>=50?'#6b5a2a':'#8a3a2a';
function ratingsRow(c){rateGeneric(c);return`<div class="rat">${[['Command','L'],['War','W'],['Intelligence','I'],['Politics','P'],['Charisma','C']].map(([n,k])=>`<span title="${n}"><small>${n}</small><b style="color:${RCOL(c[k])}">${c[k]}</b></span>`).join('')}</div>`}
function loyBar(c){if(c.fam)return'<span class="loy fam">Family</span>';if(c.flag==='kin'||c.flag==='sworn')return`<span class="loy fam">${c.flag==='kin'?'Kinsman':'Sworn'}</span>`;const v=loyal100(c);return`<span class="loy" title="Loyalty ${v}"><i style="width:${v}%;background:${v<30?'#b23a2a':v<55?'#d0902a':'#4f9a3a'}"></i><b>${v}</b></span>`}
function postText(c){const a=commanding(c);if(c.role==='king')return'Ruler';if(a)return`Commands an army at ${G.p[a.p].name}`;if(c.post!=null)return`Governor of ${G.p[c.post].name}`;return'At court'}
async function officersScreen(tab='serve'){const f=G.player;let t=tab;tut('off');
 const draw=box=>{const sv=serving(f).sort((a,b)=>(b.role==='king')-(a.role==='king')||(b.rank||0)-(a.rank||0)||b.L-a.L),caps=G.chars.filter(c=>c.alive&&c.cap===f),mine=G.chars.filter(c=>c.alive&&c.cap&&c.f===f),tal=G.chars.filter(c=>c.alive&&c.free),own=new Set(owned(f).map(p=>p.id));
  box.querySelector('#offT').innerHTML=[['serve',`Serving (${sv.length})`],['capt',`Prisoners (${caps.length})`],['tal',`Talent (${tal.filter(c=>own.has(c.loc)).length})`],['lost',`Held by others (${mine.length})`]].map(([k,n])=>`<button class="sm ${t===k?'on':''}" data-ot="${k}">${n}</button>`).join('');
  let h='';
  if(t==='serve'){h=`<p class="hint">Stipends cost ${salary(f)} gold a month. Ranks: ${RANKS.slice(1).map((r,i)=>`${r.n} ${G.chars.filter(x=>x.alive&&x.f===f&&(x.rank||0)===i+1).length}/${rankSlots(f,i+1)>50?'∞':rankSlots(f,i+1)}`).join(' · ')}.</p>`+sv.map(c=>{const r=(c.rank||0)+1,canP=!c.fam&&r<RANKS.length&&G.gold[f]>=RANKS[r].cost&&G.chars.filter(x=>x.alive&&x.f===f&&(x.rank||0)>=r).length<rankSlots(f,r);
   return`<div class="ofr">${portrait(c,f,48)}<div class="ofm"><b>${esc(charName(c))}</b>${c.zi?` <small>${esc(c.zi)}</small>`:''} <small>· age ${c.age} · ${c.fam?c.role==='king'?'ruler':c.role==='heir'?'heir':'family':RANKS[c.rank||0].n}</small><br><small>${esc(postText(c))}</small>${ratingsRow(c)}</div><div class="ofa">${loyBar(c)}
   ${!c.fam&&c.flag!=='kin'&&c.flag!=='sworn'?`<button class="sm ghost" data-oa="gift" data-c="${c.id}" ${G.gold[f]<200?'disabled':''} title="+1.5 loyalty">Reward · 200</button>`:''}${canP?`<button class="sm ghost" data-oa="prom" data-c="${c.id}" title="Raise to ${RANKS[r].n}">Promote · ${RANKS[r].cost}</button>`:''}
   ${!commanding(c)&&c.role!=='king'?`<button class="sm ghost" data-oa="post" data-c="${c.id}">${c.post!=null?'Move post':'Post as governor'}</button>`:''}${c.post!=null?`<button class="sm ghost" data-oa="recall" data-c="${c.id}">Recall</button>`:''}${!c.fam&&!commanding(c)?`<button class="sm ghost war" data-oa="dism" data-c="${c.id}">Dismiss</button>`:''}</div></div>`}).join('')}
  else if(t==='capt')h=caps.length?caps.map(c=>`<div class="ofr">${portrait(c,c.f,48)}<div class="ofm"><b>${esc(charName(c))}</b>${c.zi?` <small>${esc(c.zi)}</small>`:''} <small>· formerly ${esc(FAC[c.f].name)} · held since ${G.year-Math.floor((G.turn-c.capT)/12)}</small>${ratingsRow(c)}</div><div class="ofa"><button class="sm" data-oa="capt" data-c="${c.id}">Decide…</button></div></div>`).join(''):'<p class="hint">You hold no prisoners. Generals can be taken when their army is routed or their bodyguard is cut down, and officers when their city falls.</p>';
  else if(t==='tal'){const l=tal.sort((a,b)=>own.has(b.loc)-own.has(a.loc)||b.L+b.I-a.L-a.I);h=`<p class="hint">Men of talent without a master. You can invite those living in your own commanderies (100 gold); an envoy agent can reach others. Some need to be asked more than once.</p>`+(l.map(c=>{const ok=own.has(c.loc),ch=recruitChance(c,f);return`<div class="ofr">${portrait(c,'reb',48)}<div class="ofm"><b>${esc(charName(c))}</b>${c.zi?` <small>${esc(c.zi)}</small>`:''} <small>· age ${c.age} · living in <a class="pl" data-jump="${c.loc}">${esc(G.p[c.loc].name)}</a></small>${ratingsRow(c)}${OFFK(c)?`<small>${esc(OFFK(c).note)}</small>`:''}</div><div class="ofa">${ok?`<button class="sm" data-oa="inv" data-c="${c.id}" ${G.gold[f]<100||c.visT===G.turn?'disabled':''}>${c.flag==='visits'?`Visit (${(c.vis||0)+1} of 3)`:`Invite · ${Math.round(ch*100)}%`}</button>`:'<small>Not in your lands</small>'}</div></div>`}).join('')||'<p class="hint">No known talent is wandering at present. New men appear every year.</p>')}
  else h=mine.length?mine.map(c=>`<div class="ofr">${portrait(c,f,48)}<div class="ofm"><b>${esc(charName(c))}</b> <small>· prisoner of ${esc(FAC[c.cap].name)}</small>${ratingsRow(c)}</div></div>`).join(''):'<p class="hint">None of your officers is a prisoner.</p>';
  box.querySelector('#offL').innerHTML=h};
 await modal(`<h2>Officers of ${esc(FAC[f].name)}</h2><div class="seg pseg" id="offT"></div><div id="offL" class="offl"></div>`,[{t:'Close',v:1}],{wide:true,onOpen:(box,done)=>{draw(box);
  box.addEventListener('click',async e=>{const j=e.target.closest('[data-jump]');if(j){done(1);jumpTo(+j.dataset.jump);return}const tb=e.target.closest('[data-ot]');if(tb){t=tb.dataset.ot;draw(box);return}const b=e.target.closest('[data-oa]');if(!b)return;const c=G.chars.find(x=>x.id===+b.dataset.c);if(!c)return;AU.sfx('click');const k=b.dataset.oa;
   if(k==='gift'&&G.gold[f]>=200){G.gold[f]-=200;c.loyal=Math.min(10,c.loyal+1.5);toast(`${charName(c)} is grateful.`)}
   else if(k==='prom'){const r=(c.rank||0)+1;if(G.gold[f]>=RANKS[r].cost){G.gold[f]-=RANKS[r].cost;c.rank=r;c.loyal=Math.min(10,c.loyal+1.5);log(`${charName(c)} is raised to ${RANKS[r].n}.`,'good',[f])}}
   else if(k==='recall'){c.post=null}
   else if(k==='dism'){c.post=null;c.f='reb';c.free=1;c.loc=seatOf(c)??homeOfChar(c);if(c.loc==null)c.loc=homeOfChar(c);log(`${charName(c)} has been dismissed.`,'',[f])}
   else if(k==='post'){done(1);await postGovernor(c);return}
   else if(k==='capt'){done(1);await captiveDecision(c,f,c.tried===G.year);render();return}
   else if(k==='inv'){G.gold[f]-=100;c.visT=G.turn;if(c.flag==='visits'){c.vis=(c.vis||0)+1;if(c.vis<3){toast(`${charName(c)} is not at home. You leave a message (${c.vis} of 3 visits).`);draw(box);return}}
    if(R()<recruitChance(c,f)||c.flag==='visits'&&c.vis>=3&&R()<recruitChance(c,f)+.4)joinFaction(c,f,'has accepted your invitation');else toast(`${charName(c)} politely declines.`)}
   renderBar();draw(box)})}});render()}
async function postGovernor(c){const f=G.player,ps=owned(f).sort((a,b)=>b.w-a.w);
 const v=await modal(`<h2>Post ${esc(charName(c))} as governor</h2><p>A governor adds his politics to public order and income where he is posted (management ${rateGeneric(c).mgmt}). An army general in the city outranks him.</p><div class="cands">${ps.map((p,i)=>{const g=postedAt(p);return`<button class="cand" data-pick="${i}"><b>${esc(p.name)}</b> · wealth ${p.w} · order ${order(p)}${g?` · now ${esc(charName(g))}`:''}</button>`}).join('')}</div>`,[{t:'Cancel',v:-1,cls:'ghost'}],{picker:true});
 if(v>=0){const p=ps[v];for(const o of G.chars)if(o.alive&&o.f===f&&o.post===p.id)o.post=null;c.post=p.id;log(`${charName(c)} takes up the post of governor of ${p.name}.`,'',[f])}render()}
// choose any idle officer (family or retainer) to lead an army
async function appointFamily(pid){const f=G.player,list=idleOfficers(f).filter(c=>c.role!=='king'||true);
 const v=await modal(`<h2>Appoint a commander</h2><p>Command decides how well his army fights; war, his own bodyguard; intelligence, how far he sees; politics, how well he governs where he stands. Retainers stay only as long as they are loyal.</p><div class="cands">${list.map((c,i)=>`<button class="cand" data-pick="${i}">${portrait(c,f,54)}<span><b>${esc(charName(c))}</b>${c.zi?` <small>${esc(c.zi)}</small>`:''} · age ${c.age} · ${c.fam?(c.role==='king'?'ruler':c.role==='heir'?'heir':'family'):`loyalty ${loyal100(c)}`}${c.post!=null?` · governor of ${esc(G.p[c.post].name)}`:''}${ratingsRow(c)}<small>${perkList(c)}</small></span></button>`).join('')||'<p class="hint">No officer is free.</p>'}</div>`,[{t:'Cancel',v:-1,cls:'ghost'}],{picker:true,wide:true});
 if(v>=0){list[v].post=null;placeCommander(list[v],pid)}}
// envoy action: tempt an enemy officer standing in the same commandery
function enticeTargets(ag){const q=G.p[ag.p],f=ag.f;return G.chars.filter(c=>c.alive&&!c.fam&&!c.free&&!c.cap&&c.f!==f&&FO.includes(c.f)&&c.flag!=='kin'&&c.flag!=='sworn'&&seatOf(c)===q.id)}
function enticeChance(c,f,lvl){return clamp((10-c.loyal)*.07+recruitBonus(f)+(lvl||1)*.04-.1,.02,.85)*(c.flag==='proud'?.2:1)}
async function entice(ag,c){const f=ag.f,ch=enticeChance(c,f,ag.lvl);G.gold[f]-=300;ag.mp=0;const old=c.f;
 if(R()<ch){const a=commanding(c);if(a){a.gid=null;a.u=a.u.filter(u=>u.t!=='general')}c.post=null;joinFaction(c,f,`has been won over by your envoy and slips away from ${FAC[old].name}`);if(isHuman(old))log(`${charName(c)} has been tempted away by ${FAC[f].name}.`,'war',[old]);adjAtt(old,f,-15);return true}
 if(isHuman(f))toast(`${charName(c)} sends your envoy away.`);if(R()<.3){G.agents=G.agents.filter(x=>x!==ag);if(isHuman(f))log(`Your envoy was arrested trying to win over ${charName(c)}.`,'war',[f])}return false}
// AI envoys go after disloyal human officers now and then
function aiEntice(){for(const h of G.humans){if(!lordAlive(h))continue;const weak=G.chars.filter(c=>c.alive&&c.f===h&&!c.fam&&!c.cap&&!c.free&&c.flag!=='kin'&&c.flag!=='sworn'&&c.loyal<4.5);if(!weak.length||R()>.5)continue;
  const c=pick(weak),seat=seatOf(c);const o=realms().filter(x=>x!==h&&x!=='reb'&&!FAC[x].ev&&G.fac[x].alive&&seat!=null&&(ADJ[seat].some(i=>G.p[i].o===x)||atWar(x,h))).sort(()=>R()-.5)[0];if(!o)continue;
  if(R()<enticeChance(c,o,1)*.8){const a=commanding(c);if(a){a.gid=null;a.u=a.u.filter(u=>u.t!=='general')}c.post=null;joinFaction(c,o);log(`${charName(c)} has been tempted away by ${FAC[o].name}’s envoys.`,'war',[h])}}}
// officers present in a commandery (for the province panel)
function talentHere(p){return G.chars.filter(c=>c.alive&&c.free&&c.loc===p.id)}
