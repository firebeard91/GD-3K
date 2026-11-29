/* ================= DIPLOMATIC STATE ================= */
function memory(v,by,kind,amt){G.memory.push({v,by,kind,amt,turn:G.turn})}
function repAdj(f,d){const F=G.fac[f];if(!F||F.rep==null)return;const k=G.chars.find(c=>c.f===f&&c.role==='king'&&c.alive);F.rep=clamp(F.rep+d*(d>0&&has(k,'chronicler')?1.5:1),0,100)}
function adjAtt(a,b,d){const k=wk(a,b);G.attB[k]=clamp((G.attB[k]||0)+d,-60,60)}
function att(f,o){if(o==='reb'||hostileAlways(o)||hostileAlways(f))return-100;const k=wk(f,o);let v=(G.attB[k]||0)+(G.trade[k]?15:0)+(G.ally[k]?25:0)+(G.marr[k]?20:0)+(relOf(f)===relOf(o)?10:-5)-(atWar(f,o)?40:0);
 if(owned(f).some(p=>ADJ[p.id].some(i=>G.p[i].o===o)))v-=5;for(const m of G.memory)if(m.v===f&&m.by===o)v-=m.amt*(1-(G.turn-m.turn)/12);
 v+=((G.fac[o].rep??60)-60)*.4;if(G.fac[o].excom&&relOf(f)==='cat')v-=15;return clamp(Math.round(v),-100,100)}
const attLabel=v=>v<-50?'Hostile':v<-15?'Unfriendly':v<15?'Neutral':v<50?'Friendly':'Warm';
function declareWar(f,o,silent){const k=wk(f,o);if(G.ally[k]){delete G.ally[k];repAdj(f,-25);memory(o,f,'betrayal',40)}else if(G.peaceAt[k]&&G.turn-G.peaceAt[k]<5){repAdj(f,-15);memory(o,f,'broken peace',25)}
 if(G.vassal[o]===f||G.vassal[f]===o){delete G.vassal[o];delete G.vassal[f]}
 G.war[k]=G.turn;G.warBy[k]=f;delete G.trade[k];delete G.access[f+'>'+o];delete G.access[o+'>'+f];
 log(`${FAC[f].name} declares war on ${FAC[o].name}!`,isHuman(o)||isHuman(f)?'war':'');
 if(silent)return;for(const x of realms())if(x!==f&&x!==o&&isAlly(x,o)&&!atWar(x,f)){if(isHuman(x))log(`Your ally ${FAC[o].name} has been attacked by ${FAC[f].name}.`,'war',[x]);else if(R()<.45+att(x,o)/150){declareWar(x,f,true);log(`${FAC[x].name} honours its alliance and joins the war.`)}}
 for(const [v,ov] of Object.entries(G.vassal))if(ov===o&&v!==f&&!atWar(v,f))declareWar(v,f,true)}
function makePeace(a,b){const k=wk(a,b);delete G.war[k];G.peaceAt[k]=G.turn;delete G.warBy[k]}

