/* ================= TURNS ================= */
async function endTurn(){if(busy)return;UNDO=null;G.wayMode=null;busy=true;G.sel=null;G.sailing=false;picked.clear();render();const bz=$('#busy');bz.hidden=false;let i=G.order.indexOf(G.player),guard=0;
 while(guard++<80){i++;if(i>=G.order.length){bz.textContent='The month turns…';await newRound();i=0}const f=G.order[i];if(!G.fac[f]||!G.fac[f].alive)continue;
  if(isHuman(f)){G.player=f;startHumanTurn(f);break}
  {const live=G.order.filter(x=>G.fac[x]&&G.fac[x].alive),ix=live.indexOf(f)+1;bz.textContent=(f==='reb'?'Independent lords and bandits stir…':`${FAC[f].name} is on the march…`)+` (${ix}/${live.length})`}await sleep(SET.aiQuick?0:10);G._moves=[];G._ai=1;await aiTurn(f);G._ai=0;const mv=G._moves;G._moves=null;
  if(SET.anim!=='off'&&mv.length){drawMap(null);await animMoves(mv)}
  if(!G.humans.some(h=>G.fac[h].alive))break}
 bz.hidden=true;busy=false;save();
 if(G.humans.filter(h=>G.fac[h].alive).length>1)await modal(`<div style="text-align:center">${shield(G.player,70)}<h2 style="margin-top:10px">${esc(FAC[G.player].name)}</h2><p>Pass the device to Player ${G.humans.indexOf(G.player)+1}. The map is hidden until they are ready.</p></div>`,[{t:'Begin my turn',v:1}],{opaque:true});
 render();await showSummary(G.player);await pendingCaptives(G.player);await hanTurn(G.player);await offerCrusade(G.player);await siegeChoices(G.player);await runWaypoints(G.player);checkEnd();render()}
async function siegeChoices(f){for(const p of G.p){if(G.over||p.o!==f||!p.siege||p.siege.f===f)continue;const bs=armiesAt(p.id,p.siege.f);if(!bs.length)continue;
 const mine=armiesAt(p.id,f),my=mine.reduce((t,x)=>t+astr(x),0)+p.gar.reduce((t,u)=>t+ustr(u),0),them=bs.reduce((t,x)=>t+astr(x),0),left=Math.max(0,siegeLen(p)-p.siege.t),e=eqOf(p),eqs=Object.entries(e).filter(([k,v])=>v).map(([k,v])=>SWORKS[k].n+(v>1?' ×'+v:'')).join(', ')||'none yet',wk2=(p.siege.works||[]).map(w=>SWORKS[w.k].n).join(', ');
 mvCentre(p.x,p.y);const v=await modal(`<h2>${esc(p.name)} is under siege</h2><div class="vs"><div><b>${shield(f,22)} Defenders</b><p>Strength ${fmt(my)}<br>${mine.length?`${mine.length} army and `:''}${p.gar.length} garrison units<br>Food for about ${left} month${left===1?'':'s'}</p></div><div><b>${shield(p.siege.f,22)} ${esc(FAC[p.siege.f].name)}</b><p>Strength ${fmt(them)}<br>Siege engines ready: ${esc(eqs)}${wk2?`<br>Building: ${esc(wk2)}`:''}<br>Besieging for ${p.siege.t} month${p.siege.t===1?'':'s'}</p></div></div>
  <p><b>Sally out</b> to fight the besiegers in the open before they finish their engines. <b>Hold the walls</b> to wait for them to assault (walls, towers and gates favour you) or for a relief army.</p>`,[{t:'Sally out',v:'sally',cls:'war'},{t:'Hold the walls',v:'hold'}]);
 if(v==='sally')await sallyOut(p,f)}}
async function sallyOut(p,f){let a=armiesAt(p.id,f).sort((x,y)=>astr(y)-astr(x))[0],temp=false;
 if(!a){if(!p.gar.length)return;a=newArmy(f,p.id,p.gar.map(u=>({...u})),null);p.gar=[];temp=true}
 busy=true;render();await runBattle(mkBattle('sally',a,p),{cancel:true});busy=false;
 if(temp&&G.armies.includes(a)){p.gar=a.u.filter(u=>u.n>=1);G.armies=G.armies.filter(x=>x!==a)}render()}
async function showSummary(f,again){let s;if(again)s=G.lastSum||[];else{s=G.summary[f]||[];G.summary[f]=[];G.lastSum=s.slice(-40);if(!SET.summary||!s.length)return}
 const v=await modal(`<h2>${G.year}: since your last turn</h2><p class="hint">Tap a place name to see it on the map. Reopen this list with the 📜 button or L.</p><ul class="sumlist">${s.slice(-40).reverse().map(x=>`<li class="${x.c}">${linkProv(x.t,'data-pick')}</li>`).join('')}</ul>`,[{t:'To work',v:-1}],{picker:true});
 if(v>=0)jumpTo(v)}
function startHumanTurn(f){collect(f);missions(f)}
function collect(f){const n=net(f);G.fac[f].lastInc=incomeParts(f).tax+incomeParts(f).trade;G.gold[f]+=n;
 for(let z=0;z<3&&G.gold[f]<0&&net(f)<0;z++){const ar=G.armies.filter(a=>a.f===f).sort((x,y)=>y.u.length-x.u.length)[0];
  if(ar){let wi=-1,wc=-1;ar.u.forEach((u,i)=>{if(!U[u.t].gen&&U[u.t].up>wc){wc=U[u.t].up;wi=i}});if(wi>=0){const u=ar.u.splice(wi,1)[0];if(isHuman(f))log(`The treasury is empty: unpaid ${U[u.t].n} desert.`,'war',[f])}}}}
async function newRound(){G.turn++;G.month=((G.month||0)+1)%12;const yearly=G.month===0,qtr=G.month%3===0,SE=season(),sk=seasonOf(G.month);if(yearly)G.year++;if(G.plague>0)G.plague--;
 if(G.month===2||G.month===5||G.month===8||G.month===11)log(`${SE.n} begins. ${SE.d}`,'',G.humans);
 await events();await depthRound(yearly,qtr);
 for(const a of G.armies){resetMp(a);const p=G.p[a.p],home=p.o===a.f&&!p.siege;
  if(!home&&((sk==='winter'&&!fx(a.f,'winter'))||(sk==='summer'&&p.siege&&p.siege.f===a.f))){const r=sk==='winter'?.03:.01;a.u.forEach(u=>u.n=Math.max(1,Math.round(u.n*(1-r))));if(sk==='winter'&&isHuman(a.f)&&R()<.15)log(`Your army at ${p.name} suffers in the winter cold.`,'war',[a.f])}
  if(!home)continue;const r=(.12+.04*p.b.farm)*(has(genOf(a),'drill')?1.5:1)*(G.plague||p.pl?.5:1)*(sk==='winter'?.5:1);a.u.forEach(u=>{if(!u.m)u.n=Math.min(umen(u.t),Math.round(u.n+umen(u.t)*r))});
  if(a.crus){a.crusIdle=(a.crusIdle||0)+1;if(a.crusIdle>3){a.crus=false;if(G.fac[a.f].stand!=null)G.fac[a.f].stand-=8;if(isHuman(a.f))log('Your army lingered at home and the court withdraws its edict.','war',[a.f])}}}
 for(const p of G.p){p.conq=Math.max(0,p.conq-1);p.incite=Math.max(0,p.incite-1);p.sabo=Math.max(0,p.sabo-1);if(p.moodT>0)p.moodT--;
  if(p.q.length&&!p.siege){const q=p.q[0];q.turns--;if(q.turns<=0){p.q.shift();if(q.k==='convert'){p.type=p.type==='city'?'castle':'city';p.b.market=Math.min(p.b.market,maxLvl(p,'market'));p.b.stables=Math.min(p.b.stables,maxLvl(p,'stables'));if(isHuman(p.o))log(`${p.name} is now a ${p.type}.`,'good',[p.o])}else{p.b[q.k]=Math.max(p.b[q.k]||0,q.lv);if(isHuman(p.o))log(`${BLD[q.k].n} ${q.lv} completed in ${p.name}.`,'good',[p.o])}addTrait(governor(p),'builder',.1)}}
  if(p.o!=='reb'&&!p.siege&&p.train.length){for(const t0 of p.train){if(t0.startsWith('ship:')){const k=t0.slice(5);let fl=fleetAt(p.o,p.id);if(!fl){fl={id:G.nid++,f:p.o,p:p.id,s:[],mp:0};G.fleets.push(fl)}fl.s.push({t:k,hp:100});continue}
    const [t,aid]=t0.split('@');let a=aid?G.armies.find(x=>x.id===+aid&&x.p===p.id&&x.f===p.o&&x.u.length<20):null;if(!a)a=armiesAt(p.id,p.o).find(x=>x.u.length<20);if(!a){a=newArmy(p.o,p.id,[]);resetMp(a)}a.u.push(mu(t))}p.train=[]}
  if(p.o!=='reb')for(const t of avail(p.o,p))p.pool[t]=Math.min(poolCap(p,t),(p.pool[t]||0)+poolRate(p,t)*SE.pool);
  const o=p.o==='reb'?50:order(p);p.grow=(.6+.5*p.b.farm+(p.o==='reb'?0:TAX[G.fac[p.o].tax].g)+(o>70?.3:o<35?-.6:0)-(p.siege?2:0)-(tier(p)>=3?.3:0))*(SE.grow||0);p.pop=clamp(Math.round(p.pop*(1+p.grow/100*.5)),400,45000);
  if(qtr){const rr=p.o==='reb'?(p.rel.mus>50?'mus':p.rel.pag>50?'pag':p.rel.ort>50?'ort':'cat'):relOf(p.o);let amt=.8+1.2*p.b.church+G.agents.filter(g=>g.p===p.id&&g.t==='priest'&&relOf(g.f)===rr).reduce((s,g)=>s+2+g.lvl,0);
   const gv=governor(p);if(has(gv,'chaplain'))amt+=1;const others=Object.keys(p.rel).filter(k=>k!==rr),tot=others.reduce((s,k)=>s+p.rel[k],0);if(tot>0){const take=Math.min(tot,amt);for(const k of others)p.rel[k]-=take*p.rel[k]/tot;p.rel[rr]+=take}
   if((rr==='cat'||rr==='ort')&&R()<.025*(3-p.b.church))p.her=Math.min(40,p.her+8);p.her=Math.max(0,p.her-1-p.b.church-G.agents.filter(g=>g.p===p.id&&g.t==='priest').length*5)}
  if(!p.siege){p.gar.forEach(u=>u.n=Math.min(umen(u.t),Math.round(u.n+umen(u.t)*(p.o==='reb'?.15:.1))));if(G.turn%2===0){const m=garMissing(p);if(m)p.gar.push(mu(m,.3))}}}
 for(const rg in G.merc)for(const t of MERC[rg].u)G.merc[rg][t]=Math.min(2,(G.merc[rg][t]||0)+.1);
 for(const p of G.p){if(!p.siege)continue;const bs=armiesAt(p.id,p.siege.f);if(!bs.length||!atWar(p.siege.f,p.o)){p.siege=null;continue}const S=p.siege;S.t++;S.eq=S.eq||{lad:0,ram:0,cat:0,tower:0};S.works=S.works||[];
  const crews=Math.min(3,1+Math.floor(bs.reduce((t,a)=>t+a.u.length,0)/7));for(let i=0;i<Math.min(crews,S.works.length);i++)S.works[i].left--;
  for(const w of S.works.filter(w=>w.left<=0)){S.eq[w.k]=(S.eq[w.k]||0)+1;if(isHuman(S.f))log(`${SWORKS[w.k].n} completed at the siege of ${p.name}.`,'good',[S.f])}S.works=S.works.filter(w=>w.left>0);
  if(!isHuman(S.f))aiSiegeWorks(bs[0],p);
  if(S.t>=2){const k=sk==='winter'?.88:.92,starve=u=>u.n=Math.max(0,Math.round(u.n*k));p.gar.forEach(starve);armiesAt(p.id,p.o).forEach(a=>a.u.forEach(starve));p.gar=p.gar.filter(u=>u.n>=1);
   for(const a of armiesAt(p.id,p.o)){a.u=a.u.filter(u=>u.n>=1);const g=genOf(a);if(g&&!a.u.some(u=>u.t==='general'))die(g,'starved during the siege')}G.armies=G.armies.filter(a=>a.u.length)}
  const left=p.gar.length+armiesAt(p.id,p.o).length;
  if(S.t>=siegeLen(p)||!left){const f=S.f;log(`${p.name} surrenders after a ${S.t}-month siege.`,isHuman(f)?'good':isHuman(p.o)?'war':'',[f,p.o]);for(const a of bs)addTrait(genOf(a),'patient',S.t>=4?.5:0);for(const a of armiesAt(p.id,p.o))retreat(a,p.id);await capture(p,f,bs.sort((x,y)=>astr(y)-astr(x))[0])}}
 for(const k of Object.keys(G.war)){if(k.split('|').includes('pap'))delete G.war[k]}
 for(const p of G.p){if(p.o==='reb'||p.o==='pap'||p.siege||armiesAt(p.id,p.o).length)continue;const o=order(p);
  if((o<22&&R()<(22-o)*.012)||(o<50&&R()<.004)){spawnRebels(p,o<22?'revolt':'brigands')}}
 if(yearly){for(const c of [...G.chars]){if(!c.alive)continue;c.age+=1;
  if(c.free||c.cap?(c.dy?G.year>=c.dy&&R()<.4:c.age>=60&&R()<(c.age-58)*.01):(c.dy?G.year>=c.dy&&R()<.4:c.age>=55&&R()<(c.age-53)*.004)){die(c,c.dy&&G.year>=c.dy?'has died':'has died of old age');continue}
  const a=commanding(c),gp=a&&G.p[a.p].o===c.f?G.p[a.p]:null;c.gov=gp?c.gov+1:0;if(gp){if(c.gov>=3)addTrait(c,'admin',.05);if(c.mgmt<2)addTrait(c,'corrupt',.02);addRet(c,.03)}
  if(!c.fam||!G.fac[c.f]||!G.fac[c.f].alive||c.cap||c.free)continue;
  if(c.male&&c.sp&&c.age>=18&&c.age<=56&&R()<.12){const m=R()<.55;const ch=newChar(c.f,{fam:true,male:m,age:0,par:c.id});if(isHuman(c.f))log(`A ${m?'son':'daughter'}, ${ch.first}, is born to ${charName(c)}.`,'good',[c.f])}
  if(c.male&&!c.sp&&c.age>=18&&R()<.15){c.sp=pick(FAC[pick(FO)].lady);if(isHuman(c.f))log(`${charName(c)} has married ${c.sp}.`,'',[c.f])}
  if(!c.male&&!c.sp&&c.age>=24&&R()<.15)c.sp='a foreign noble';
  if(c.male&&c.age===16&&isHuman(c.f))log(`${charName(c)} has come of age and can lead an army.`,'good',[c.f])}
  FO.forEach(f=>{if(G.fac[f].alive)updRoles(f)});officersYear();loyaltyYear();await captivesYear();for(const f of FO)if(G.fac[f].alive)aiOfficers(f);aiEntice()}
 for(const g of [...G.agents]){g.mp=3;const q=G.p[g.p];if(q.o!==g.f&&atWar(g.f,q.o)&&R()<.035-.005*g.lvl){G.agents=G.agents.filter(x=>x!==g);if(isHuman(g.f))log(`Your ${AG[g.t].n.toLowerCase()} ${g.name} was caught in ${q.name}.`,'war',[g.f])}
  if(g.t==='priest'&&relOf(g.f)==='cat'&&G.fac[g.f].stand!=null)G.fac[g.f].stand=Math.min(100,G.fac[g.f].stand+.1)}
 for(const x of G.fleets){x.mp=sk==='winter'?30:45;const p=G.p[x.p];if(p.o===x.f&&p.b.port)x.s.forEach(s=>s.hp=Math.min(100,s.hp+20))}
 if(R()<(sk==='winter'?.005:.02)){const cs=G.p.filter(p=>COAST[p.id]&&p.o!=='reb');if(cs.length){const p=pick(cs);G.fleets.push({id:G.nid++,f:'reb',p:p.id,s:[{t:'cog',hp:100},{t:'cog',hp:100}],mp:45});if(isHuman(p.o))log(`Pirates are raiding the coast of ${p.name}.`,'war',[p.o])}}
 updBlockades();if(qtr)pope();flavour();
 for(const f of realms()){const F=G.fac[f];if(F.rep!=null)F.rep+=(60-F.rep)*.02;if(F.noLine)F.noLine--}
 G.memory=G.memory.filter(m=>G.turn-m.turn<36)}
function flavour(){for(const [y,t] of FLAV_DATED)if(G.year>=y&&G.year<y+3&&!G.flav[y]){G.flav[y]=1;log('Chronicle: '+t,'flav',G.humans)}
 for(const h of G.humans){if(!G.fac[h].alive||R()>.07)continue;const ps=owned(h);if(!ps.length)continue;const p=pick(ps),k=G.chars.find(c=>c.f===h&&c.role==='king'&&c.alive),gs=G.chars.filter(c=>c.f===h&&c.alive&&c.male&&commanding(c)),g=gs.length?pick(gs):k;
  const [txt,fx]=pick(FLAV_RANDOM);if(/tuna/.test(txt)&&!COAST[p.id])continue;const t=txt.replace(/{p}/g,p.name).replace(/{g}/g,g?charName(g):'a local lord').replace(/{k}/g,k?charName(k):'the ruler');
  if(fx==='mood'){p.mood=4;p.moodT=6}else if(fx==='gold')G.gold[h]+=40;else if(fx==='cost')G.gold[h]-=50;else if(fx==='cheese'){G.gold[h]-=20;p.mood=3;p.moodT=4}else if(fx==='pope'&&G.fac[h].stand!=null)G.fac[h].stand=Math.max(0,G.fac[h].stand-1);
  log('Chronicle: '+t,'flav',[h])}}
function spawnRebels(p,kind){const n=kind==='revolt'?7:4+Math.floor(R()*3),pool=['militia','spear','spear','archer','hobilar','sword','xbow'];
 const a=newArmy('reb',p.id,Array.from({length:n},()=>mu(pick(pool),.8+R()*.2)));a.mp=0;
 if(!p.gar.length){const old=p.o;p.o='reb';p.gar=garTpl(p).map(t=>mu(t,.5));log(`${p.name} has fallen to ${kind==='revolt'?'the '+rebName(p):'bandits'}!`,isHuman(old)?'war':'',[old]);G.armies=G.armies.filter(x=>x!==a);if(!owned(old).length)eliminate(old);else if(G.fac[old].cap===p.id)G.fac[old].cap=owned(old)[0].id}
 else{p.siege={f:'reb',t:0,eq:{lad:0,ram:0,cat:0,tower:0},works:[]};log(`${kind==='revolt'?'The '+rebName(p)+' rise in revolt':'Bandits appear'} in ${p.name} and besiege the town!`,isHuman(p.o)?'war':'',[p.o])}}
function defect(c,a){const old=c.f;a.f='reb';c.f='reb';const p=G.p[a.p];log(`${charName(c)} has turned traitor and raised the banner of revolt at ${p.name}!`,isHuman(old)?'war':'',[old]);
 if(p.o===old&&!p.siege)p.siege={f:'reb',t:0,eq:{lad:0,ram:0,cat:0,tower:0},works:[]}}

/* ---------- the Han court, imperial edicts, missions ---------- */
function pope(){const cats=realms().filter(f=>relOf(f)==='cat'&&G.fac[f].stand!=null),P=G.pope;
 for(const f of realms()){const F=G.fac[f];if(F.excom&&F.stand==null&&F.excomT!=null&&G.turn>=F.excomT&&!F.emp){F.excom=false;F.excomT=null;log(`The court pardons ${FAC[f].name}.`,isHuman(f)?'good':'')}}
 for(const f of cats){const F=G.fac[f];let d=Math.min(3,owned(f).reduce((s,p)=>s+p.b.church,0)*.15)+(50-F.stand)*.03;
  for(const o of cats)if(o!==f&&atWar(f,o)&&G.warBy[wk(f,o)]===f)d-=3;F.stand=clamp(F.stand+d,0,100);
  if(!hanAlive()){if(F.excom&&!F.emp)F.excom=false;continue}if(!F.excom&&F.stand<10){F.excom=true;log(`The court brands ${FAC[f].name} a rebel against the throne!`,isHuman(f)?'war':'')}else if(F.excom&&F.stand>35&&!F.emp){F.excom=false;log(`The court pardons ${FAC[f].name}.`,isHuman(f)?'good':'')}}
 if(P.crus){if(G.turn>=P.crus.endT){log(`The imperial edict against ${G.p[P.crus.target].name} has lapsed.`);G.armies.forEach(a=>a.crus=false);P.crus=null}}
 else if(G.turn>=P.next&&cats.length&&hanAlive()&&hanProt()){const cand=G.p.filter(p=>{const r=p.o==='reb'?(p.rel.mus>50?'mus':p.rel.pag>50?'pag':p.rel.ort>50?'ort':null):relOf(p.o);return(r==='mus'||r==='pag'||r==='ort'||(p.o!=='reb'&&G.fac[p.o].excom))&&ADJ[p.id].some(i=>cats.includes(G.p[i].o))});
  if(cand.length){const t=pick(cand);P.crus={target:t.id,endT:G.turn+36,ends:G.year+3,start:G.turn};P.next=G.turn+40;log(`An imperial edict orders the lords of the realm to punish ${t.name}!`,'good');
   for(const f of cats)if(!isHuman(f)&&!G.fac[f].excom&&R()<(G.fac[f].pers==='pious'?1:.5)){const a=G.armies.filter(x=>x.f===f&&genOf(x)&&x.u.length>=6&&G.p[x.p].o===f).sort((x,y)=>astr(y)-astr(x))[0];if(a){a.crus=true;a.crusIdle=0;G.fac[f].stand+=5}}}else P.next=G.turn+4}}
async function offerCrusade(f){const cr=G.pope.crus;if(!cr||relOf(f)!=='cat'||G.fac[f].excom||cr.asked&&cr.asked[f]||G.armies.some(a=>a.f===f&&a.crus))return;cr.asked=cr.asked||{};cr.asked[f]=1;
 const v=await modal(`<h2>An imperial edict</h2><p>${hanProt()?esc(FAC[hanProt()].name)+', speaking for the emperor,':'The emperor'} calls on loyal lords to punish <b>${esc(G.p[cr.target].name)}</b> by ${cr.ends}. An army marching under the edict moves 3 further each turn, costs half upkeep, fights harder, and may cross the lands of other loyal lords. Taking the commandery earns 1,000 gold and great favour at court.</p>`,[{t:'Not now',v:0,cls:'ghost'},{t:'March under the edict',v:1}]);
 if(v)await joinCrusade(f)}
async function joinCrusade(f){const ar=G.armies.filter(a=>a.f===f&&genOf(a)&&G.p[a.p].o===f);if(!ar.length){await modal('<h2>No army ready</h2><p>The edict needs an army led by a general, standing in your own lands.</p>',[{t:'OK',v:1}]);return}
 const v=await modal(`<h2>Choose the army to march under the edict</h2><div class="cands">${ar.map((a,i)=>`<button class="cand" data-pick="${i}"><b>${esc(charName(genOf(a)))}</b> at ${esc(G.p[a.p].name)} · ${a.u.length} units</button>`).join('')}</div>`,[{t:'Cancel',v:-1,cls:'ghost'}],{picker:true});
 if(v>=0){ar[v].crus=true;ar[v].crusIdle=0;G.fac[f].stand=Math.min(100,G.fac[f].stand+5);log(`${charName(genOf(ar[v]))} marches under the imperial edict.`,'good',[f]);render()}}
function endCrusade(f){const cr=G.pope.crus;const joined=G.armies.some(a=>a.f===f&&a.crus);log(`${FAC[f].name} has taken ${G.p[cr.target].name}. The imperial edict is fulfilled!`,'good');
 if(joined&&G.fac[f].stand!=null){G.fac[f].stand=Math.min(100,G.fac[f].stand+25);G.gold[f]+=1000}G.armies.forEach(a=>a.crus=false);G.pope.crus=null}
function excommunicate(f,why){const F=G.fac[f];if(!F)return;const r=relOf(f);if(r!=='cat'&&r!=='ort')return false;F.excom=true;if(F.stand!=null)F.stand=0;else F.excomT=G.turn+36;log(`The court brands ${FAC[f].name} a rebel against the throne ${why}!`,'war');return true}
function missions(f){const ms=G.missions[f]=G.missions[f]||[];
 for(const m of [...ms]){let ok=false;if(m.k==='take')ok=G.p[m.p].o===f;else if(m.k==='build')ok=G.p[m.p].o===f&&G.p[m.p].b[m.b]>=m.lv;else if(m.k==='trade')ok=!!G.trade[wk(f,m.o)];else if(m.k==='church')ok=G.p[m.p].o===f&&G.p[m.p].b.church>=m.lv;else if(m.k==='peace')ok=!atWar(f,m.o);else if(m.k==='merchant')ok=G.agents.some(g=>g.f===f&&g.t==='merchant'&&G.p[g.p].o!==f);
  if(ok){ms.splice(ms.indexOf(m),1);if(m.gold)G.gold[f]+=m.gold;if(m.stand&&G.fac[f].stand!=null)G.fac[f].stand=Math.min(100,G.fac[f].stand+m.stand);log(`Mission complete: ${m.txt}. Reward: ${m.rew}.`,'good',[f])}
  else if(G.turn>m.exp){ms.splice(ms.indexOf(m),1);if(m.pen&&G.fac[f].stand!=null){G.fac[f].stand-=m.pen;log(`You ignored the court: ${m.txt}. Court standing falls.`,'war',[f])}else log(`Mission expired: ${m.txt}.`,'',[f])}}
 if(ms.length>=3||R()>.45)return;const own=owned(f),cat=relOf(f)==='cat'&&G.fac[f].stand!=null,opts=[];
 const tg=G.p.filter(p=>p.o!==f&&atWar(f,p.o)&&ADJ[p.id].some(i=>G.p[i].o===f));if(tg.length){const p=pick(tg);opts.push({k:'take',p:p.id,txt:`Capture ${p.name}`,from:'Your council',gold:600,rew:'600 gold',exp:G.turn+9})}
 const bp=pick(own);if(bp){const b=pick(['market','farm','church','walls','barracks'].filter(k=>bp.b[k]<maxLvl(bp,k)));if(b)opts.push({k:'build',p:bp.id,b,lv:bp.b[b]+1,txt:`Build ${BLD[b].n} ${bp.b[b]+1} in ${bp.name}`,from:'Your council',gold:300,rew:'300 gold',exp:G.turn+9})}
 const tr=realms().filter(o=>o!==f&&o!=='reb'&&!FAC[o].ev&&!atWar(f,o)&&!G.trade[wk(f,o)]);if(tr.length){const o=pick(tr);opts.push({k:'trade',o,txt:`Sign a trade agreement with ${FAC[o].name}`,from:'The merchants',gold:400,rew:'400 gold',exp:G.turn+9})}
 if(!G.agents.some(g=>g.f===f&&g.t==='merchant'))opts.push({k:'merchant',txt:'Have a merchant trading in foreign lands',from:'The merchants',gold:400,rew:'400 gold',exp:G.turn+12});
 if(cat&&hanAlive()){const cp=own.find(p=>p.b.church<maxLvl(p,'church'));if(cp)opts.push({k:'church',p:cp.id,lv:cp.b.church+1,txt:`Build an academy in ${cp.name}`,from:'the court',stand:10,rew:'+10 court standing',exp:G.turn+9});
  const cw=realms().filter(o=>o!==f&&relOf(o)==='cat'&&atWar(f,o)&&o!=='reb'&&!FAC[o].ev);if(cw.length){const o=pick(cw);opts.push({k:'peace',o,txt:`Make peace with ${FAC[o].name}`,from:'the emperor',stand:15,pen:15,rew:'+15 court standing (−15 if ignored)',exp:G.turn+3})}}
 const m=pick(opts.filter(o=>!ms.some(x=>x.txt===o.txt)));if(m){m.until=G.year+(m.exp-G.turn)*2;ms.push(m);m.until=`${MONTHS[(G.month+(m.exp-G.turn))%12]} ${G.year+Math.floor((G.month+(m.exp-G.turn))/12)}`;log(`New mission from ${m.from}: ${m.txt}.`,'',[f])}}
function addFaction(f,cap,pers){if(!G.fac[f])G.fac[f]={alive:true,tax:1,cap,rel:FAC[f].rel,stand:null,rep:30,pers};G.fac[f].alive=true;G.fac[f].cap=cap;if(!G.order.includes(f))G.order.splice(G.order.length-1,0,f);if(G.gold[f]==null)G.gold[f]=2000;
 if(!G.chars.some(c=>c.f===f&&c.role==='king'))newChar(f,{fam:true,role:'king',age:40,sp:pick(FAC[f].lady)})}
function horde(f,pid,n,mix){const g=newChar(f,{fam:true,age:28+Math.floor(R()*15),perks:['fierce','horse',pick(['inspire','tactic','archer'])]});const a=newArmy(f,pid,Array.from({length:n},(_,i)=>mu(mix[i%mix.length])),g.id);resetMp(a);return a}
function seize(p,f){const old=p.o;for(const x of G.armies.filter(x=>x.p===p.id&&x.f!==f))retreat(x,p.id);p.o=f;p.siege=null;p.q=[];p.train=[];p.gar=garTpl(p).map(t=>mu(t,.5));if(old!=='reb'&&!owned(old).length)eliminate(old)}
function checkEnd(){if(!G)return;
 for(const h of G.humans){if(G.fac[h].alive&&!owned(h).length)eliminate(h)}
 if(!G.humans.some(h=>G.fac[h].alive)){try{localStorage.removeItem('sk_save1')}catch(e){}modal(`<h2>Your house has fallen</h2><p>No human warlord survives in ${G.year}. The historians will remember you, briefly.</p>`,[{t:'Return to menu',v:1}]).then(showMenu);return}
 if(!G.fac[G.player].alive&&!busy){endTurn();return}
 for(const h of G.humans){if(!G.fac[h].alive||G.won[h])continue;const np=owned(h).length,rivals=FO.filter(f=>f!==h&&G.fac[f].alive).length,gs=goalState(h);
  if((np>=G.target&&gs.every(g=>g.ok))||!rivals){G.won[h]=1;AU.sfx('cheer');modal(`<h2>Victory for ${esc(FAC[h].name)}!</h2><p>By ${G.year} the house of ${esc(FAC[h].name)} holds ${np} commanderies, including every one it set out to win. All under Heaven is reunited.</p>`,[{t:'Keep playing',v:1}]);return}}
 if(G.year>280&&!G.over){G.over=1;const rank=FO.filter(f=>G.fac[f].alive).map(f=>[f,owned(f).length]).sort((x,y)=>y[1]-x[1]);
  modal(`<h2>The year 280</h2><p>In history, this is the year the Jin took Jianye and the empire was one again. Final standing by commanderies:</p><ol>${rank.map(([f,n])=>`<li>${esc(FAC[f].name)}${isHuman(f)?' (human)':''}: ${n}</li>`).join('')}</ol>`,[{t:'Keep playing',v:1}])}}
function save(){try{localStorage.setItem('sk_save1',JSON.stringify(G))}catch(e){}if(!busy)autoSlot()}
function loadSave(){try{const s=localStorage.getItem('sk_save1');const g=s?JSON.parse(s):null;return g&&g.p&&g.p.length===PD.length?g:null}catch(e){return null}}

