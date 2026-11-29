/* ================= BATTLE AI ================= */
const sideStr=s=>B.units.filter(u=>u.side===s&&fighting(u)).reduce((t,u)=>t+u.n*(u.d.gen?350:u.d.cost||300)/u.d.men,0);
function aiThink(side){const mine=B.units.filter(u=>u.side===side&&u.ctl==='ai'&&active(u));if(!mine.length||B.phase!=='battle')return;
 if(B.t>60&&!mine.some(u=>u.deleg)&&mine.every(u=>u.ctl==='ai')&&B.units.filter(u=>u.side===side&&fighting(u)).every(u=>u.ctl==='ai')&&sideStr(side)<sideStr(1-side)*.22){for(const u of mine)if(u.d.c!=='eng')rout(u);say(`${FAC[B.facs[side]].name} sounds the retreat!`);return}
 const all=B.units.filter(u=>u.side===side&&fighting(u)&&u.state!=='off'),foesAll=B.units.filter(u=>u.side!==side&&fighting(u)&&u.state!=='off'),foes=foesAll.filter(u=>u.vis);
 const dif=isHuman(B.facs[side])?1:G.diff,ai=B.ai[side],att=isAtt(side),fw=side===0?-1:1;
 if(!foes.length){if(ai.stance==='attack'&&foesAll.length){const c=cen(B.wx==='night'?foesAll.map(rough):foesAll);for(const u of mine)if(!u.ord&&!u.mv&&!u.d.gen&&u.d.c!=='eng')u.mv={x:c.x+(R()-.5)*200,y:c.y}}if(B.siege&&att)siegeAttack(mine,[],dif);return}
 const fc=cen(foes),mc=cen(all.length?all:mine);
 if(ai.stance==='hold'){const close=Math.hypot(fc.x-mc.x,fc.y-mc.y)<300*B.s,ammo=mine.some(u=>u.d.rng&&u.ammo>0),sDef=B.siege&&side===B.defSide;if(!sDef&&(close||!ammo||B.t>150))ai.stance='attack'}
 if(B.siege&&att){siegeAttack(mine,foes,dif);return}if(B.siege&&!att){siegeDefend(mine,foes,dif);return}
 const hold=ai.stance==='hold',eng=foes.filter(f=>f.foe),routers=B.units.filter(u=>u.side!==side&&u.state==='rout'),enemyCav=foes.filter(f=>f.d.c==='cav'),myRout=B.units.some(u=>u.side===side&&u.state==='rout');
 const gen=all.find(u=>u.d.gen);if(gen&&gen.ctl==='ai'){if(dif>=1&&B.units.filter(u=>u.side===side&&u.state==='rout'&&dist(u,gen)<260*B.s).length)useAbility('rally',[gen]);if(dif>=1&&mine.filter(u=>u.foe).length>=3)useAbility('cry',[gen])}
 if(!ai.lineSet){ai.lineSet=1;ai.anchor={x:mc.x,y:mc.y};mine.forEach(u=>{u.off={x:u.x-mc.x,y:u.y-mc.y}});if(dif>=1)mine.filter(u=>u.d.stakes&&hold).forEach(u=>useAbility('stakes',[u]))}
 const line=mine.filter(u=>u.d.c==='inf'&&!ai.reserve.has(u.id)),slow=line.length?Math.min(...line.map(u=>u.d.spd*30)):30;
 if(!hold&&line.length&&dif>=1){const a=ai.anchor,d=Math.hypot(fc.x-a.x,fc.y-a.y);if(d>260*B.s){const st=Math.min(slow*.6,d-250*B.s);a.x+=(fc.x-a.x)/d*st;a.y+=(fc.y-a.y)/d*st}}
 for(const u of mine){
  if(dif>=1&&u.d.anti&&!u.foe){const near=enemyCav.some(c=>dist(c,u)<200*B.s&&!c.foe);if(near&&!u.brace){u.brace=true;u.mv=u.ord=null}else if(!near&&u.brace)u.brace=false}
  if(dif>=2&&u.d.sh&&!u.foe&&!u.brace){const fire=foes.filter(f=>f.d.rng&&f.ammo>0&&dist(f,u)<range(f)).length,melee=foes.some(f=>!f.d.rng&&dist(f,u)<250*B.s);u.shw=fire>=2&&!melee}
  if(dif>=2&&u.d.c==='cav'&&!u.d.gen&&u.form!=='wedge'&&!u.d.rng){u.form='wedge';geo(u)}
  if(dif>=1&&u.d.fire)u.firea=foes.some(f=>f.d.c==='eng');
  if(u.foe){const losing=u.mor<u.mor0*.3&&u.foe.state!=='rout'&&mass(u.foe)>mass(u);
   if(dif>=2&&(losing&&!u.d.gen&&(ai.reserve.size||line.length>2)||u.d.c==='cav'&&!u.d.gen&&u.meleeT>7&&u.chg===0&&u.foe.state!=='rout'&&!u.foe.foe)){const a=Math.atan2(u.y-u.foe.y,u.x-u.foe.x);u.foe=null;u.disen=1.5;u.ord=null;u.mv={x:clamp(u.x+Math.cos(a)*200*B.s,20,BW-20),y:clamp(u.y+Math.sin(a)*200*B.s,20,BH-20)};u.meleeT=0;u.mor-=4}continue}
  if(u.mv&&!u.ord&&u.skT<=0&&dist(u,u.mv)>20&&!u.line)continue;
  const near=nearest(u,foes);u.runm=!!(u.ord&&dist(u,u.ord)<220*B.s)||(u.d.c==='cav'&&!!u.ord);u.line=false;
  if(ai.reserve.has(u.id)){const trig=myRout||foes.some(f=>dist(f,u)<160*B.s)||B.t>200;if(!trig){u.ord=null;u.mv={x:ai.anchor.x+(u.off?u.off.x:0),y:ai.anchor.y-fw*170*B.s};u.line=true;continue}ai.reserve.delete(u.id)}
  if(u.d.rng&&u.ammo>0&&u.d.c!=='cav'){const thr=foes.find(f=>!f.d.rng&&dist(f,u)<170*B.s);
   if(thr&&dif>=1){const sh=nearest(u,mine.filter(m=>m.d.c==='inf'&&!m.foe));if(sh){u.ord=null;u.mv={x:sh.x,y:sh.y-fw*70*B.s};continue}}
   if(hold||u.d.c==='art'){u.ord=null;continue}
   u.ord=dif>=2?(foes.filter(f=>dist(f,u)<range(u)*1.3).sort((a,b)=>a.d.def-b.d.def)[0]||near):near;continue}
  if(u.d.c==='art'){u.ord=null;continue}
  if(u.d.gen){const th=foes.find(f=>dist(f,u)<130*B.s);if(th){u.ord=th;continue}if(dif===0&&!hold){u.ord=near;continue}if(routers.length&&dif>=1){u.ord=nearest(u,routers);continue}
   if(line.length){const c=cen(line);u.ord=null;if(Math.hypot(c.x-u.x,c.y+fw*90-u.y)>40)u.mv={x:c.x,y:clamp(c.y-fw*100*B.s,20,BH-20)}}continue}
  if(hold){const th=foes.find(f=>dist(f,u)<130*B.s);u.ord=th||null;continue}
  if(u.d.c==='cav'){if(dif===0){u.ord=near;continue}
   if(routers.length&&(!u.ord||u.ord.state==='rout')&&R()<.6){u.ord=nearest(u,routers);continue}
   let pri=foes.filter(f=>(f.d.c==='rng'||f.d.c==='art')&&!f.foe);if(!pri.length)pri=eng.slice();if(!pri.length)pri=foes.filter(f=>!f.d.anti||f.form==='loose');
   if(dif>=2&&!eng.length&&B.t<70&&!foes.some(f=>f.d.c==='rng'||f.d.c==='art')){u.ord=null;const flank=u.x<mc.x?-1:1;u.mv={x:clamp(mc.x+flank*BW*.32,40,BW-40),y:mc.y};continue}
   const t=nearest(u,pri.length?pri:foes);
   if(t&&u.ord!==t){u.ord=t;if(dist(u,t)>220*B.s&&flankOf(u,t)===0){const sd=Math.sign((u.x-t.x)*-Math.sin(t.dir)+(u.y-t.y)*Math.cos(t.dir))||1;u.wp={x:clamp(t.x-Math.sin(t.dir)*190*sd-Math.cos(t.dir)*90,30,BW-30),y:clamp(t.y+Math.cos(t.dir)*190*sd-Math.sin(t.dir)*90,30,BH-30)}}}continue}
  let t=null;if(u.d.anti){const c3=enemyCav.filter(f=>dist(f,u)<260*B.s);if(c3.length)t=nearest(u,c3)}
  if(!t&&dif>=1){const e2=eng.filter(f=>dist(f,u)<230*B.s);if(e2.length)t=nearest(u,e2)}
  if(!t&&dif>=1&&u.off&&dist(near,u)>180*B.s){u.ord=null;u.mv={x:ai.anchor.x+u.off.x,y:ai.anchor.y+u.off.y};u.line=true;continue}
  t=t||near;if(u.ord!==t){u.ord=t;u.wp=null}}}
function siegeAttack(mine,foes,dif){const ai=B.ai[mine[0].side],front=B.sec.filter(s=>s.ring===0),gates=front.filter(s=>s.gate&&s.hp>0).sort((a,b)=>Math.abs(b.ny)-Math.abs(a.ny)),gate=front.find(s=>s.gate&&s.ny!==0)||gates[0],out=B.defSide===1?1:-1;
 const open=B.sec.some(s=>s.ring===0&&(s.hp<=0||s.dock)),stage=B.wallY+out*300*B.s;
 let ri=0;const fn=gate?gate.ny:out;for(const u of mine.filter(u=>u.d.c==='eng')){if(u.u.t==='ram'&&gates.length){const g2=gates[ri++%gates.length],m=secMid(g2);let tx=m.x+g2.nx*(u.hd+6),ty=m.y+g2.ny*(u.hd+6);
   if(g2.nx!==0){const inX=u.x>B.town.x0-20&&u.x<B.town.x1+20,front=Math.sign(u.y-B.wallY)===Math.sign(fn);if(inX&&front){tx=m.x+g2.nx*90*B.s;ty=B.wallY+fn*90*B.s}}u.mv={x:tx,y:ty}}
  if(u.u.t==='tower'&&!u.docked){const cand=front.filter(s=>!s.gate&&!s.dock&&s.ny!==0&&s.hp>0).sort((a,b)=>Math.abs(secMid(a).x-u.x)-Math.abs(secMid(b).x-u.x));const s=cand[0];if(s){const m=secMid(s);u.mv={x:m.x,y:m.y+out*(u.hd+6)}}}}
 const go=open||B.lad&&(B.t>40||dif===0)||B.t>90;
 for(const u of mine){if(u.d.c==='eng'||u.foe)continue;
  if(u.d.c==='art'){u.ordWall=gate&&gate.hp>0?gate:null;continue}
  if(u.d.rng&&u.ammo>0){const t=foes.filter(f=>dist(f,u)<range(u)*1.2).sort((a,b)=>a.d.def-b.d.def)[0];if(t)u.ord=t;else{u.ord=null;u.mv={x:u.x,y:B.wallY+out*170*B.s}}continue}
  if(!go){u.ord=null;if(Math.abs(u.y-stage)>40)u.mv={x:u.x,y:stage};continue}
  const t=nearest(u,foes);if(t){u.ord=t;u.runm=dist(u,t)<240*B.s}else{u.ord=null;u.mv={x:B.plaza.x+(R()-.5)*120,y:B.plaza.y}}}}
function siegeDefend(mine,foes,dif){const inside=u=>u.y<B.wallY===(B.defSide===1);const brk=B.sec.filter(s=>s.ring===0&&(s.hp<=0||s.dock)).map(s=>s.dock||secMid(s));
 for(const u of mine){if(u.foe)continue;if(u.d.rng&&u.ammo>0){const t=foes.filter(f=>dist(f,u)<range(u)).sort((a,b)=>(b.d.c==='eng')-(a.d.c==='eng')||a.d.def-b.d.def)[0];u.ord=t||null;u.firea=dif>=1&&!!t&&t.d.c==='eng';continue}
  if(u.d.gen){const th=foes.find(f=>dist(f,u)<150*B.s&&inside(f));u.ord=th||null;if(!th&&dist(u,B.plaza)>120)u.mv={x:B.plaza.x,y:B.plaza.y};continue}
  const ins=foes.filter(inside);if(ins.length){u.ord=nearest(u,ins);continue}
  if(brk.length){const b=nearest(u,brk);if(b&&dist(u,b)<500*B.s){const s=B.defSide===1?-1:1;u.ord=null;u.mv={x:b.x,y:b.y+s*40*B.s};continue}}
  u.ord=null}}

