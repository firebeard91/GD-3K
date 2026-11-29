/* ================= GAMEPLAY DEPTH (v6) ================= */
/* ---- named independent lords (the local house that holds an unclaimed province or rises against its lord) ---- */
const REBN={Ye:'Han Fu',Guangyang:'Liu Yu',Beihai:'Kong Rong',Puyang:'Qiao Mao',Shanyang:'Yuan Yi',Henei:'Wang Kuang',Chen:'Liu Chong, King of Chen',Wu:'Xu Gong',Kuaiji:'Wang Lang',Shouchun:'Chen Wen',Lujiang:'Lu Kang',Danyang:'Zhou Xin',Jianye:'Zhou Xin’s officers',Yuzhang:'Zhuge Xuan',Jincheng:'Han Sui',Hedong:'Bai Bo bandits',Taiyuan:'Bai Bo bandits',Changshan:'Black Mountain bandits',Zhongshan:'Black Mountain bandits',Taishan:'Taishan bandits',Jiyin:'Zhang Miao',Chenliu:'Zhang Miao',Linzi:'Jiao He',Xuchang:'Yingchuan gentry','Le’an':'Qingzhou rebels',
 Dian:'Yong clan',Zangke:'Zhu Bao',Yuexi:'Gao Ding',Yongchang:'Lü Kai',Zhuti:'Meng clan',Badong:'Ba clans',Wuwei:'Hexi magnates',Zhangye:'Hexi magnates',Jiuquan:'Hexi magnates',Dunhuang:'Dunhuang magnates',Xiping:'Qiang chieftains',Beidi:'Southern Xiongnu',Shuofang:'Southern Xiongnu',Wuyuan:'Southern Xiongnu',Yunzhong:'Southern Xiongnu',Xihe:'Southern Xiongnu',Shangjun:'Southern Xiongnu',
 Lelang:'Lelang magnates',Zhuya:'Li tribes',Rinan:'Lin people (Cham)',Jieyang:'Shanyue',Houguan:'Shanyue','Jian’an':'Shanyue','Xin’an':'Shanyue',Wuling:'Wuling Man',Guilin:'Wuhu tribes',Yulin:'Wuhu tribes',Nanhai:'Panyu magnates',Cangwu:'Cangwu magnates',Wudu:'Di chieftains',Yinping:'Di chieftains',Wenshan:'Qiang of Wenshan',Jiangzhou:'Ba gentry',Langzhong:'Banshun Man',Fuling:'Ba clans',Hulao:'Chenggao garrison',Shangluo:'Wu Pass garrison',Chencang:'Chencang garrison'};
const REBR={central:'local magnates',hebei:'Hebei magnates',qing:'Qingzhou rebels',you:'frontier magnates',bing:'Bing frontier lords',liang:'Liang rebels',yi:'Yi gentry',nanzhong:'Nanzhong clans',jing:'Jing gentry',yang:'Jiangdong clans',jiao:'southern chieftains'};
function rebName(p){return REBN[p.name]||REBR[(PDX[p.id]||[])[11]]||'independent lords'}
function ownerName(p){return p.o==='reb'?`${rebName(p)} (independent)`:FAC[p.o].name}

/* ---- local plague ---- */
function infect(p,dur){if(p.pl>0||(p.plImm||0)>G.turn)return false;p.pl=dur||5+Math.floor(R()*4);return true}
function seedPlague(names,dur){let n=0;for(const nm of names){const p=G.p.find(q=>q.name===nm);if(p&&infect(p,dur))n++}return n}
function plagueRound(){const now=G.p.filter(p=>p.pl>0);if(!now.length&&!G.armies.some(a=>a.pl))return;const spread=G.plSpread||.11,hit=[];
 for(const p of now){p.pop=Math.round(p.pop*.96);p.gar.forEach(u=>u.n=Math.max(1,Math.round(u.n*.96)));for(const a of armiesAt(p.id)){a.u.forEach(u=>u.n=Math.max(1,Math.round(u.n*.95)));a.pl=3}
  for(const j of ADJ[p.id])if(R()<spread*(G.p[j].b.port&&p.b.port?1.4:1))hit.push(G.p[j]);
  p.pl--;if(p.pl<=0){p.pl=0;p.plImm=G.turn+30;if(isHuman(p.o))log(`The epidemic in ${p.name} has passed.`,'good',[p.o])}}
 for(const a of G.armies)if(a.pl){if(R()<.4)hit.push(G.p[a.p]);a.pl--}
 for(const q of hit)if(infect(q)&&isHuman(q.o))log(`Smallpox breaks out in ${q.name}!`,'war',[q.o]);
 if(!G.p.some(p=>p.pl>0))G.plSpread=.11}

/* ---- trade routes (visible, raidable) ---- */
function routePath(f,o){const A=capOf(f),Bc=capOf(o);if(!A||!Bc)return null;const prev=new Map([[A.id,-1]]),q=[A.id];while(q.length){const c=q.shift();if(c===Bc.id)break;for(const j of ADJ[c])if(!prev.has(j)){prev.set(j,c);q.push(j)}}if(!prev.has(Bc.id))return null;const p=[];let c=Bc.id;while(c!==-1){p.unshift(c);c=prev.get(c)}return p}
function routeOf(f,o){G.routes=G.routes||{};const k=wk(f,o),r=G.routes[k];if(r&&r.turn===G.turn)return r.path;const path=routePath(f,o);G.routes[k]={path,turn:G.turn};return path}
function raidersOn(path,f,o){if(!path)return[];const out=new Set();for(const id of path.slice(1,-1))for(const a of armiesAt(id))if(a.f!==f&&a.f!==o&&(atWar(a.f,f)||atWar(a.f,o)))out.add(a.f);return[...out]}
function tradeRound(){G.raids={};for(const k of Object.keys(G.trade)){if(!G.trade[k])continue;const [f,o]=k.split('|');if(!G.fac[f]||!G.fac[o]||!G.fac[f].alive||!G.fac[o].alive)continue;const path=routeOf(f,o),rs=raidersOn(path,f,o);
  if(rs.length){G.raids[k]=rs;for(const r of rs){if(r!=='reb'&&G.gold[r]!=null)G.gold[r]+=40;if(isHuman(r))log(`Your army raids the ${FAC[f].name}–${FAC[o].name} trade road: +40 gold.`,'good',[r])}
   for(const x of [f,o])if(isHuman(x))log(`Raiders cut your trade road with ${FAC[x===f?o:f].name}! Trade income from it is lost until they are driven off.`,'war',[x])}}}
const raided=(f,o)=>!!(G.raids&&G.raids[wk(f,o)]);
function routesSvg(f){let s='';const keys=Object.keys(G.trade).filter(k=>G.trade[k]);for(const k of keys){const [a,b]=k.split('|');if(!G.fac[a]||!G.fac[b]||!G.fac[a].alive||!G.fac[b].alive)continue;const mine=a===f||b===f;if(!mine&&MAPMODE!=='trade')continue;
  const path=routeOf(a,b);if(!path||path.length<2)continue;const pts=path.map(i=>G.p[i]),d='M'+pts.map(p=>p.x+' '+p.y).join('L'),rd=raided(a,b);
  s+=`<path d="${d}" fill="none" stroke="${rd?'#c8392b':'#f2c84b'}" stroke-width="${mine?2.6:1.6}" stroke-dasharray="${rd?'3 5':'8 6'}" opacity="${mine?.9:.55}" pointer-events="none"/>`;
  if(!rd&&mine)s+=`<circle r="3.6" fill="#f2c84b" stroke="#2b2115" pointer-events="none"><animateMotion dur="${4+path.length*1.2}s" repeatCount="indefinite" path="${d}"/></circle>`;
  if(rd){const m=pts[Math.floor(pts.length/2)];s+=`<text x="${m.x}" y="${m.y-26}" text-anchor="middle" font-size="16" pointer-events="none">⚔</text>`}}
 return s}
function provTrade(p){if(p.o==='reb'||p.o==='pap')return 0;return ptrade(p)}

/* ---- dynastic claims and inheritance ---- */
function addClaim(onRealm,by){if(!onRealm||!by||onRealm===by)return;G.claims=G.claims||{};const l=G.claims[onRealm]=G.claims[onRealm]||[];if(!l.includes(by))l.push(by)}
const hasClaim=(by,on)=>!!(G.claims&&G.claims[on]&&G.claims[on].includes(by));
function inherit(heir,f){for(const p of G.p)if(p.o===f){p.o=heir;p.conq=2}for(const a of G.armies)if(a.f===f)a.f=heir;for(const x of G.fleets)if(x.f===f)x.f=heir;for(const g of G.agents)if(g.f===f)g.f=heir;
 for(const c of G.chars)if(c.f===f&&c.alive){c.f=heir;c.fam=false;if(c.role==='king'||c.role==='heir')c.role='';c.loyal=Math.min(c.loyal||5,5)}
 G.gold[heir]+=Math.max(0,G.gold[f]||0);G.fac[f].alive=false;for(const k of Object.keys(G.war))if(k.split('|').includes(f))delete G.war[k];for(const k of Object.keys(G.trade))if(k.split('|').includes(f))delete G.trade[k];
 if(G.claims)delete G.claims[f];log(`The main line of the ${FAC[f].dyn} has died out. Bound by marriage, the house of ${FAC[f].name} passes to ${FAC[heir].name}!`,'good');
 if(G.humans.includes(heir))modal(`<h2>${shield(f,30)} Lands by marriage</h2><p>The main line of the ${esc(FAC[f].dyn)} has died out. Bound to your house by marriage, its officers accept your heir: the lands, armies and treasury of <b>${esc(FAC[f].name)}</b> are now yours.</p>`,[{t:'So be it',v:1}])}
function tryInherit(f){if(isHuman(f)||!G.claims||!G.claims[f])return false;const hs=G.claims[f].filter(o=>G.fac[o]&&G.fac[o].alive&&o!==f&&!atWar(o,f));if(!hs.length||R()>.6)return false;inherit(hs.sort((a,b)=>owned(b).length-owned(a).length)[0],f);return true}
function aiMarriages(){const rs=realms().filter(f=>f!=='reb'&&!FAC[f].ev&&f!=='pap'&&!isHuman(f));for(let i=0;i<2;i++){const f=pick(rs),o=pick(rs);if(!f||!o||f===o||G.marr[wk(f,o)]||atWar(f,o)||att(f,o)<20)continue;
  const d=G.chars.find(c=>c.f===f&&c.alive&&c.fam&&!c.male&&!c.sp&&c.age>=16),s=G.chars.find(c=>c.f===o&&c.alive&&c.fam&&c.male&&!c.sp&&c.age>=16);if(!d||!s)continue;d.sp=charName(s);s.sp=d.first+' of the '+FAC[f].name;G.marr[wk(f,o)]=1;addClaim(f,o);log(`${d.first} of the ${FAC[f].name} marries ${charName(s)} of the ${FAC[o].name}.`)}}

/* ---- round hook ---- */
async function depthRound(yearly,qtr){await depthEvents(G.year);plagueRound();tradeRound();await popeRound(yearly);if(qtr&&G.month%6===0)await ceasefires();if(yearly)aiMarriages()}

