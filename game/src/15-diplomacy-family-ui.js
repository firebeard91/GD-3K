/* ================= DIPLOMACY & FAMILY UI ================= */
function dipActions(f,o){const k=wk(f,o),w=atWar(f,o),a=att(f,o),ps=fstr(f),os=fstr(o),P=PERS[G.fac[o].pers]||PERS.balanced,herald=G.chars.some(c=>c.f===f&&c.alive&&has(c,'herald'))?.1:0,rel=a/200+herald+DIFF[G.diff].acc*(isHuman(o)?0:1),acts=[];
 if(FAC[o].ev&&o!=='ake')return[];
 if(w){acts.push({k:'peace',n:'Propose peace',c:.22+(ps/os-1)*.3+rel+(P.peace-1)*.3-(G.turn-G.war[k]<4?.3:0)});acts.push({k:'peaceg',n:'Offer peace and 500 gold',c:.4+(ps/os-1)*.3+rel+(P.peace-1)*.3,cost:500})}
 else{acts.push({k:'war',n:G.ally[k]?'Declare war (breaks alliance!)':'Declare war',c:1,war:1});
  acts.push(G.trade[k]?{k:'untrade',n:'End trade agreement',c:1}:{k:'trade',n:'Propose trade agreement',c:.5+rel*1.2+(P.trade-1)*.3});
  acts.push(G.ally[k]?{k:'unally',n:'Break alliance',c:1}:{k:'ally',n:'Propose alliance',c:-.1+a/80+herald});
  if(!G.access[f+'>'+o]&&!G.ally[k])acts.push({k:'access',n:'Ask for military access',c:.25+a/100+herald});
  if(G.vassal[o]!==f&&ps>os*2.5)acts.push({k:'vassal',n:'Demand they become your vassal',c:-.3+(ps/os)/12+(G.ally[k]?.1:0)});
  acts.push({k:'tribute',n:'Demand 400 gold tribute',c:-.2+(ps/os)/8});
  acts.push({k:'gift',n:'Send a gift (300 gold)',c:1,cost:300});
  const d=G.chars.find(c=>c.f===f&&c.alive&&c.fam&&!c.male&&!c.sp&&c.age>=16),s=G.chars.find(c=>c.f===o&&c.alive&&c.fam&&c.male&&!c.sp&&c.age>=16);
  if(d&&s&&!G.marr[k])acts.push({k:'marry',n:`Offer ${d.first} in marriage to ${charName(s)}`,c:.35+a/100+herald,d:d.id,s:s.id})}
 return acts.map(x=>({...x,c:clamp(x.c,.02,.98)}))}
function diplomacy(){const f=G.player,ps=fstr(f);let open=null;
 const draw=box=>{const rows=realms().filter(o=>o!==f&&o!=='reb').map(o=>{const k=wk(f,o),w=atWar(f,o),a=att(f,o);
  const tags=[w?'<span class="tag w">War</span>':'<span class="tag p">Peace</span>',G.trade[k]?'<span class="tag t">Trade</span>':'',G.ally[k]?'<span class="tag a">Allied</span>':'',G.vassal[o]===f?'<span class="tag v">Your vassal</span>':'',hasClaim(f,o)?'<span class="tag a" title="If their main line dies out, you may inherit their domain">Your claim</span>':'',raided(f,o)?'<span class="tag w">Trade raided</span>':'',G.vassal[f]===o?'<span class="tag v">Your overlord</span>':'',G.access[f+'>'+o]?'<span class="tag n">Access</span>':'',G.marr[k]?'<span class="tag n">Married</span>':'',G.fac[o].excom?'<span class="tag w">Chōteki</span>':''].join(' ');
  const acts=open===o?`<tr><td colspan="5"><div class="dacts">${dipActions(f,o).map((x,i)=>`<button class="sm ${x.war?'war':'lite'}" data-da="${i}" data-o="${o}" ${x.cost&&G.gold[f]<x.cost||G.dipT[o+x.k]===G.turn?'disabled':''}>${esc(x.n)}${x.c<1?` · ${pct(x.c)}`:''}</button>`).join('')||'<small>They will not treat with you.</small>'}</div></td></tr>`:'';
  return`<tr><td>${shield(o,22)} <b>${esc(FAC[o].name)}</b>${isHuman(o)?' <small>(human)</small>':''}<br><small>${PERS[G.fac[o].pers]?PERS[G.fac[o].pers].n+' · ':''}${RELN[relOf(o)]} · rep ${Math.round(G.fac[o].rep??0)}</small></td><td class="n">${owned(o).length}</td><td class="n">${fmt(fstr(o))}</td><td>${tags}<br><small>${attLabel(a)} (${a})</small></td><td><button class="sm" data-open="${o}">${open===o?'Close':'Talk'}</button></td></tr>${acts}`}).join('');
  box.querySelector('#dipT').innerHTML=`<tr><th>Warlord</th><th class="n">Prov.</th><th class="n">Strength</th><th>Relations</th><th></th></tr>${rows}`};
 modal(`<h2>Diplomacy</h2><p>Your strength: <b>${fmt(ps)}</b> · reputation <b>${Math.round(G.fac[f].rep)}</b>. Trade partners: <b>${partners(f).length}</b>. Breaking alliances or recent peace treaties ruins your reputation; warlords remember. Yellow Turbans, steppe raiders and the Nanzhong rebels cannot be reasoned with.</p><div style="overflow-x:auto"><table class="dip" id="dipT"></table></div><p class="hint" id="dipM"></p>`,[{t:'Close',v:1}],{wide:true,onOpen:box=>{draw(box);
  box.onclick=async e=>{const ob=e.target.closest('[data-open]');if(ob){open=open===ob.dataset.open?null:ob.dataset.open;return draw(box)}
   const b=e.target.closest('[data-da]');if(!b)return;const o=b.dataset.o,x=dipActions(f,o)[+b.dataset.da];if(!x)return;const k=wk(f,o);G.dipT[o+x.k]=G.turn;
   let ok=x.c>=1;if(x.c<1){if(isHuman(o)){ok=!!await modal(`<h2>${shield(o,30)} ${esc(FAC[o].name)}, decide</h2><p>${esc(FAC[f].name)}: ${esc(x.n)}.</p><p class="hint">Hot-seat: hand the device to the ${esc(FAC[o].name)} player.</p>`,[{t:'Refuse',v:0,cls:'ghost'},{t:'Accept',v:1}]);setTimeout(diplomacy,0)}else ok=R()<x.c}
   let msg='';
   if(x.k==='war'){declareWar(f,o);msg='War is declared.'}
   else if(x.k==='untrade'){delete G.trade[k];msg='Trade ended.'}
   else if(x.k==='unally'){delete G.ally[k];repAdj(f,-5);memory(o,f,'broken alliance',15);msg='The alliance is broken.'}
   else if(x.k==='gift'){G.gold[f]-=300;G.gold[o]+=300;adjAtt(f,o,12);msg='They receive your gift graciously.'}
   else if(!ok){msg='They refuse.';if(x.k==='tribute'||x.k==='vassal'){adjAtt(f,o,-15);if(R()<.3&&!isHuman(o)){declareWar(o,f);msg='They refuse, and declare war!'}}}
   else{if(x.k==='peace'||x.k==='peaceg'){makePeace(f,o);if(x.cost){G.gold[f]-=x.cost;G.gold[o]+=x.cost}msg='Peace is agreed.'}
    else if(x.k==='trade'){G.trade[k]=1;msg='Trade agreement signed.'}
    else if(x.k==='ally'){G.ally[k]=1;msg='You are now allies.'}
    else if(x.k==='access'){G.access[f+'>'+o]=1;msg='Your armies may cross their lands.'}
    else if(x.k==='vassal'){G.vassal[o]=f;msg=`${FAC[o].name} bends the knee.`}
    else if(x.k==='tribute'){const t=Math.min(400,Math.max(0,G.gold[o]));G.gold[o]-=t;G.gold[f]+=t;adjAtt(f,o,-10);msg=`They pay ${t} gold.`}
    else if(x.k==='marry'){const d=G.chars.find(c=>c.id===x.d),s=G.chars.find(c=>c.id===x.s);d.sp=charName(s);s.sp=d.first+' '+FAC[f].dyn;G.marr[k]=1;addClaim(f,o);msg=`${d.first} marries ${charName(s)}.`}}
   log(`${FAC[f].name} → ${FAC[o].name}: ${x.n}. ${msg}`,ok?'good':'',[f,o]);const m=box.querySelector('#dipM');if(m)m.textContent=msg;draw(box);render()}}}).then(render)}
function familyTree(f){const roots=G.chars.filter(c=>c.f===f&&c.fam&&c.par==null);
 const node=c=>{const kids=G.chars.filter(x=>x.par===c.id).sort((a,b)=>b.age-a.age);const a=commanding(c);
  return`<li><span class="fm ${c.alive?'':'dead'}">${portrait(c,f,34)}<b>${esc(c.male?charName(c):c.first)}</b> ${c.alive?`· ${c.age}`:`· d. ${c.died}`}${c.role==='king'&&c.alive?' · <span class="tag t">Ruler</span>':c.role==='heir'&&c.alive?' · <span class="tag p">Heir</span>':''}${c.sp?` <small>⚭ ${esc(c.sp)}</small>`:''}${a?` <small>· commands at ${esc(G.p[a.p].name)}</small>`:''}${c.male&&c.alive&&(c.perks.length||c.ret.length)?perkTags(c):''}${!c.male&&c.alive&&!c.sp&&c.age>=16&&f===G.player?` <button class="sm lite" data-wed="${c.id}">Marry to a general</button>`:''}</span>${kids.length?`<ul>${kids.map(node).join('')}</ul>`:''}</li>`};
 const idle=idleFamily(f),cap=capOf(f);
 modal(`<h2>The House of ${esc(FAC[f].dyn)}</h2><p class="hint">Family members age a year every twelve turns, marry, have children, and come of age at 16 to lead armies. Daughters can be married to loyal generals or to the heirs of other houses through Diplomacy. When the ruler dies the heir succeeds; if the line fails, order suffers.</p><ul class="tree">${roots.map(node).join('')}</ul>
 ${idle.length&&cap&&f===G.player?`<h3 style="margin-top:14px">Ready to command</h3>${idle.map(c=>`<div class="row"><span class="nm">${esc(charName(c))}, ${c.age}</span><button class="sm" data-raise="${c.id}">Raise army at ${esc(cap.name)}</button></div>`).join('')}`:''}`,[{t:'Close',v:1}],{wide:true}).then(render);
 $('.mbox').onclick=async e=>{const b=e.target.closest('[data-raise]');if(b){const c=G.chars.find(x=>x.id===+b.dataset.raise);placeCommander(c,cap.id);b.outerHTML='<span class="tag p">Army raised</span>';return}
  const w=e.target.closest('[data-wed]');if(w){const d=G.chars.find(x=>x.id===+w.dataset.wed),gs=G.chars.filter(c=>c.f===f&&c.alive&&!c.fam&&c.male&&!c.sp);if(!gs.length){w.outerHTML='<small>No unmarried generals.</small>';return}
   const g=gs.sort((a,b)=>a.loyal-b.loyal)[0];d.sp=charName(g);g.sp=d.first+' '+FAC[f].dyn;g.loyal=10;g.inlaw=1;w.outerHTML=`<span class="tag p">Married to ${esc(charName(g))}; his loyalty is now 10</span>`;log(`${d.first} marries ${charName(g)}.`,'good',[f])}}}

