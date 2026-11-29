/* ---------- unit looks: headgear h, armour a, shield s, weapon w, horse hr, plume/cape (0 = none) ---------- */
// headgear: ze (soldier's headscarf), jinY (yellow turban), dou (iron helmet), douP (officer's helmet with pheasant plumes), hu (steppe fur cap), tribal (feathered band), hood (Celestial Masters hood), yue (bare topknot and band)
// armour: cloth, leather, lamel (iron lamellar laced in the realm colour), lamelD (black lamellar), lamelR (red-lacquered), lamelY (gilded), robeD (Daoist robe), fur, rattan
// shields: dun (tall rounded-top shield), round, pavise; weapons: spear, pike, lance, ji (hooked halberd), dao, daoL, jian, nu (crossbow), bow, sling, axe, pole
const LOOK={peasant:{h:'ze',a:'cloth',w:'pole'},militia:{h:'ze',a:'cloth',w:'spear'},spear:{h:'ze',a:'leather',w:'spear'},javelin:{h:'ze',a:'cloth',w:'sling'},
 archer:{h:'ze',a:'leather',w:'bow'},hobilar:{h:'ze',a:'leather',w:'spear',hr:'pony'},sword:{h:'dou',a:'lamel',w:'dao',s:'dun'},maa:{h:'dou',a:'lamel',w:'ji'},
 xbow:{h:'dou',a:'leather',w:'nu'},sergeant:{h:'dou',a:'lamel',w:'ji',hr:'pony'},handgun:{h:'dou',a:'lamel',w:'nu'},halberd:{h:'douP',a:'lamelD',w:'ji'},
 bill:{h:'dou',a:'lamelD',w:'daoL'},pike:{h:'ze',a:'leather',w:'pike'},pavise:{h:'dou',a:'leather',s:'pavise',w:'nu'},mangonel:{h:'ze',a:'cloth',w:'none',eng:'mangonel'},
 knight:{h:'douP',a:'lamel',w:'lance',hr:'pony'},mxbow:{h:'hu',a:'leather',w:'bow',hr:'pony'},zwei:{h:'douP',a:'lamelR',w:'dao',s:'dun'},plate:{h:'douP',a:'lamelD',w:'lance',hr:'bard'},
 bombard:{h:'ze',a:'cloth',w:'none',eng:'trebuchet'},ribauld:{h:'dou',a:'leather',w:'none',eng:'ballista'},culverin:{h:'dou',a:'lamel',w:'none',eng:'ballistaL'},catapult:{h:'ze',a:'cloth',w:'none',eng:'catapult'},
 general:{h:'douP',a:'lamelR',w:'ji',hr:'bard',cape:1},
 xlcav:{h:'hu',a:'leather',w:'lance',hr:'pony'},feixiong:{h:'douP',a:'lamelD',w:'lance',hr:'bard'},qingzhou:{h:'ze',a:'cloth',w:'spear'},hubao:{h:'douP',a:'lamelD',w:'lance',hr:'bard',cape:1},pili:{h:'ze',a:'cloth',w:'none',eng:'trebuchet'},
 dadun:{h:'dou',a:'lamel',w:'spear',s:'pavise'},quyi:{h:'dou',a:'leather',w:'nu',s:'dun'},nyjia:{h:'dou',a:'lamelD',w:'ji'},zhongg:{h:'douP',a:'lamelY',w:'lance',hr:'bard',cape:1},
 jdmarine:{h:'ze',a:'leather',w:'dao',s:'dun'},jiefan:{h:'douP',a:'lamelR',w:'dao',s:'dun'},baier:{h:'douP',a:'lamel',w:'ji',plume:'#f4f0e6'},wudang:{h:'ze',a:'cloth',w:'bow'},yuanrong:{h:'dou',a:'leather',w:'nu'},
 baima:{h:'dou',a:'leather',w:'bow',hr:'white'},youlance:{h:'douP',a:'lamel',w:'lance',hr:'pony'},jingmar:{h:'ze',a:'leather',w:'spear',s:'dun'},jingxb:{h:'dou',a:'leather',w:'nu'},
 dongzhou:{h:'dou',a:'lamel',w:'spear'},shuxb:{h:'dou',a:'leather',w:'nu'},qiangr:{h:'hu',a:'fur',w:'bow',hr:'pony'},xlheavy:{h:'douP',a:'lamelD',w:'lance',hr:'bard'},
 danyang:{h:'ze',a:'leather',w:'dao',s:'dun'},xuguard:{h:'dou',a:'lamel',w:'ji',hr:'pony'},guizu:{h:'hood',a:'robeD',w:'spear'},jijiu:{h:'hood',a:'robeD',w:'jian'},
 liaocav:{h:'hu',a:'lamel',w:'lance',hr:'pony'},liaoxb:{h:'dou',a:'leather',w:'nu'},jiaoxb:{h:'yue',a:'cloth',w:'nu'},yuespear:{h:'yue',a:'cloth',w:'spear',s:'round'},
 ytb:{h:'jinY',a:'cloth',w:'pole'},ytbz:{h:'jinY',a:'cloth',w:'dao'},wuhcav:{h:'hu',a:'fur',w:'bow',hr:'pony'},xbcav:{h:'hu',a:'fur',w:'lance',hr:'pony'},xianzhen:{h:'douP',a:'lamelD',w:'dao',s:'dun'},
 lubcav:{h:'dou',a:'lamel',w:'ji',hr:'pony'},nanw:{h:'tribal',a:'cloth',w:'spear',s:'round'},teng:{h:'tribal',a:'rattan',w:'dao',s:'round'},
 buqu:{h:'ze',a:'leather',w:'dao'},ytbm:{h:'jinY',a:'cloth',w:'spear'},heishan:{h:'ze',a:'cloth',w:'axe'},taishan:{h:'ze',a:'cloth',w:'dao'},wuhm:{h:'hu',a:'fur',w:'bow',hr:'pony'},xiongnu:{h:'hu',a:'fur',w:'bow',hr:'pony'},
 qiangm:{h:'hu',a:'fur',w:'lance',hr:'pony'},banshun:{h:'tribal',a:'cloth',w:'spear',s:'dun'},nanm:{h:'tribal',a:'cloth',w:'spear'},wulingman:{h:'tribal',a:'cloth',w:'bow'},shanyue:{h:'yue',a:'cloth',w:'axe',s:'round'},
 yuebow:{h:'yue',a:'cloth',w:'bow'},qiangfoot:{h:'hu',a:'fur',w:'spear'}};
// cultural swaps for shared unit types
const CULT={zlu:{ze:'hood'},nan:{ze:'tribal',dou:'tribal'},wuh:{ze:'hu',dou:'hu'},ytb:{ze:'jinY',dou:'jinY'}};
function lookOf(t,f){const L=Object.assign({h:'ze',a:'leather',s:0,w:'spear',hr:'pony'},LOOK[t]||{});const c=CULT[f];if(c&&c[L.h])L.h=c[L.h];return L}
const HELMC={none:'#1a1410',ze:'#2a2224',jinY:'#e8c820',dou:'#4a4a52',douP:'#3e3e46',hu:'#7a5a36',tribal:'#1a1410',hood:'#2a2a40',yue:'#1a1410'};
const ARMC={cloth:null,leather:'#7a5236',lamel:'#5c5c64',lamelD:'#2c2c32',lamelR:'#9a2a24',lamelY:'#b8902a',robeD:'#e9e3d3',fur:'#8a6a42',rattan:'#b08a4a'};
const HORSEC=['#4a3524','#6e4226','#8b8a86','#2b221a','#9a6a3c'];
// realm perk effects applied to a unit's battle stats (returns a copy)
const XBU=t=>!!(U[t]&&U[t].xb),GUNU=XBU,ASHU=new Set(['peasant','militia','spear','javelin','archer','pike','qingzhou','guizu','ytb','yuespear','jdmarine']);
function facD(d,f,t){const x=FAC[f]&&FAC[f].fx;if(!x||!d||d.c==='eng')return d;const o=Object.assign({},d);
 if(x.mor)o.mor+=x.mor/3;if(x.atk)o.atk+=x.atk;if(x.ashMor&&ASHU.has(t))o.mor+=x.ashMor/3;
 if(o.c==='cav'){if(x.cavChg)o.chg+=x.cavChg;if(x.cavSpd)o.spd*=x.cavSpd}
 if(o.c==='inf'){if(x.infDef)o.def+=x.infDef;if(x.infAtk)o.atk+=x.infAtk}
 if(o.rng&&o.c!=='art'){if(o.xb){if(x.xbRel)o.rel*=x.xbRel;if(x.xbRng)o.rng*=x.xbRng}else if(x.bowRng)o.rng*=x.bowRng}
 if(o.c==='art'&&x.artMis)o.mis*=x.artMis;return o}
const fx=(f,k,dflt=0)=>{const x=FAC[f]&&FAC[f].fx;return x&&x[k]!=null?x[k]:dflt};
