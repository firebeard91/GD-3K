/* ================= COMMANDERIES ================= */
// name, lon, lat, wealth, owner (190), walls, capital, resource, terrain, fortress, religion [orthodox, Great Peace, Five Pecks, tribal] or 0, mercenary region
const PDX=[
 // Sili, the capital region
 ['Luoyang',112.62,34.72,200,'don',3,0,'silk','plains',0,[96,3,0,1],'central'],['Hulao',113.25,34.82,45,'don',2,0,'grain','hills',1,0,'central'],['Hongnong',110.75,34.6,55,'don',2,0,'timber','hills',1,0,'central'],
 ['Chang’an',108.93,34.27,180,'don',3,1,'silk','plains',0,0,'liang'],['Fufeng',108.0,34.33,80,'don',1,0,'grain','plains',0,0,'liang'],['Chencang',107.1,34.38,40,'reb',2,0,'timber','mountains',1,0,'liang'],
 ['Pingyi',109.95,34.85,70,'don',1,0,'grain','plains',0,0,'liang'],['Hedong',111.0,35.1,85,'reb',1,0,'salt','hills',0,[88,10,0,2],'bing'],['Henei',113.1,35.12,90,'reb',1,0,'grain','plains',0,0,'central'],
 ['Shangluo',109.95,33.87,30,'reb',1,0,'timber','mountains',1,0,'central'],
 // Yu
 ['Xuchang',113.82,34.03,120,'reb',1,0,'grain','plains',0,[88,12,0,0],'central'],['Runan',114.4,33.0,130,'ysh',1,0,'grain','plains',0,[82,18,0,0],'central'],['Chen',114.88,33.73,90,'reb',2,0,'grain','plains',0,[86,14,0,0],'central'],
 ['Suiyang',115.65,34.42,80,'reb',1,0,'silk','plains',0,0,'central'],['Qiao',115.78,33.85,70,'cao',1,0,'grain','plains',0,0,'central'],['Pei',116.85,33.8,75,'reb',1,0,'grain','plains',0,0,'central'],
 ['Lu',117.0,35.6,65,'reb',1,0,'silk','hills',0,0,'qing'],
 // Yan
 ['Chenliu',114.35,34.8,95,'cao',1,1,'grain','plains',0,0,'central'],['Puyang',115.05,35.75,85,'reb',1,0,'grain','plains',0,[80,20,0,0],'central'],['Jiyin',115.5,35.25,75,'reb',1,0,'grain','plains',0,[84,16,0,0],'central'],
 ['Shanyang',116.35,35.0,75,'reb',1,0,'grain','plains',0,0,'qing'],['Taishan',117.1,36.18,50,'reb',1,0,'iron','mountains',1,[82,18,0,0],'qing'],['Jibei',116.6,36.5,60,'reb',1,0,'salt','plains',0,[78,22,0,0],'qing'],
 // Xu
 ['Donghai',118.35,34.6,85,'tao',1,1,'salt','plains',0,0,'qing'],['Langya',118.9,35.6,65,'tao',1,0,'salt','hills',0,0,'qing'],['Pengcheng',117.2,34.27,85,'tao',2,0,'grain','plains',0,0,'central'],
 ['Xiapi',118.0,33.9,80,'tao',2,0,'rice','marsh',0,0,'central'],['Guangling',119.42,32.4,75,'reb',1,0,'salt','marsh',0,0,'yang'],
 // Qing
 ['Linzi',118.35,36.85,105,'reb',1,0,'silk','plains',0,[75,25,0,0],'qing'],['Beihai',119.25,36.55,85,'reb',1,0,'salt','plains',0,[70,30,0,0],'qing'],['Donglai',120.4,37.3,55,'reb',1,0,'fish','hills',0,0,'qing'],
 ['Pingyuan',116.45,37.15,70,'liu',1,1,'grain','plains',0,[76,24,0,0],'hebei'],['Le’an',117.95,37.3,55,'reb',1,0,'salt','plains',0,[68,32,0,0],'qing'],['Jinan',117.35,36.75,75,'reb',1,0,'iron','plains',0,[76,24,0,0],'qing'],
 // Ji
 ['Ye',114.35,36.3,150,'reb',2,0,'iron','plains',0,[86,14,0,0],'hebei'],['Zhao',114.5,37.05,80,'reb',1,0,'iron','plains',0,[80,20,0,0],'hebei'],['Julu',115.1,37.22,85,'reb',1,0,'grain','plains',0,[64,36,0,0],'hebei'],
 ['Changshan',114.55,38.1,75,'reb',1,0,'grain','plains',0,0,'hebei'],['Zhongshan',115.0,38.55,85,'reb',1,0,'silk','plains',0,0,'hebei'],['Hejian',116.1,38.45,75,'yua',1,0,'grain','plains',0,0,'hebei'],
 ['Bohai',116.75,38.2,90,'yua',1,1,'salt','plains',0,0,'hebei'],['Anping',115.6,37.65,75,'reb',1,0,'grain','plains',0,[75,25,0,0],'hebei'],['Qinghe',115.75,36.95,80,'reb',1,0,'silk','plains',0,[75,25,0,0],'hebei'],
 // You
 ['Zhuo',115.97,39.48,70,'reb',1,0,'horses','plains',0,0,'you'],['Guangyang',116.4,39.9,85,'reb',2,0,'grain','plains',0,0,'you'],['Yuyang',117.0,40.38,50,'reb',1,0,'iron','hills',1,0,'you'],
 ['Youbeiping',118.3,39.95,55,'gsz',1,1,'horses','plains',0,0,'you'],['Liaoxi',121.1,41.2,45,'gsz',1,0,'horses','hills',1,[85,0,0,15],'you'],['Dai',114.55,39.85,45,'reb',1,0,'horses','mountains',1,[85,0,0,15],'bing'],
 ['Shanggu',115.6,40.45,40,'reb',1,0,'horses','mountains',1,[80,0,0,20],'you'],['Liaodong',123.17,41.27,65,'gsd',2,1,'furs','plains',0,[85,0,0,15],'you'],['Xuantu',124.05,41.85,35,'gsd',1,0,'furs','forest',1,[60,0,0,40],'you'],
 ['Lelang',125.75,39.02,50,'reb',1,0,'fish','hills',0,[55,0,0,45],'you'],
 // Bing
 ['Taiyuan',112.55,37.85,90,'reb',2,0,'iron','plains',0,0,'bing'],['Shangdang',112.95,36.2,60,'reb',1,0,'iron','mountains',1,0,'bing'],['Xihe',111.2,37.5,35,'reb',1,0,'horses','hills',0,[55,0,0,45],'bing'],
 ['Yanmen',112.75,39.1,45,'reb',1,0,'horses','hills',1,[75,0,0,25],'bing'],['Yunzhong',111.65,40.75,35,'reb',1,0,'horses','plains',1,[45,0,0,55],'bing'],['Wuyuan',109.8,40.62,30,'reb',1,0,'horses','plains',1,[40,0,0,60],'bing'],
 ['Shangjun',109.8,37.65,25,'reb',0,0,'horses','hills',0,[35,0,0,65],'bing'],['Shuofang',107.2,40.35,20,'reb',0,0,'horses','plains',1,[25,0,0,75],'bing'],
 // Liang
 ['Hanyang',105.45,34.75,65,'mat',1,1,'horses','hills',1,[80,0,0,20],'liang'],['Longxi',103.9,35.4,50,'mat',1,0,'horses','hills',1,[70,0,0,30],'liang'],['Jincheng',103.8,36.06,50,'reb',2,0,'horses','hills',1,[60,0,0,40],'liang'],
 ['Xiping',101.75,36.62,30,'reb',1,0,'horses','mountains',1,[40,0,0,60],'liang'],['Wuwei',102.65,37.93,50,'reb',1,0,'horses','plains',0,[70,0,0,30],'liang'],['Zhangye',100.45,38.93,40,'reb',1,0,'grain','plains',0,[75,0,0,25],'liang'],
 ['Jiuquan',98.5,39.73,40,'reb',1,0,'jade','plains',1,[75,0,0,25],'liang'],['Dunhuang',94.66,40.14,40,'reb',1,0,'jade','plains',1,[80,0,0,20],'liang'],['Anding',106.9,35.5,40,'reb',1,0,'horses','hills',0,[60,0,0,40],'liang'],
 ['Beidi',106.3,37.0,25,'reb',1,0,'horses','plains',1,[45,0,0,55],'liang'],['Wudu',105.4,33.55,35,'reb',1,0,'timber','mountains',1,[50,0,0,50],'liang'],
 // Yi
 ['Hanzhong',107.03,33.07,90,'zlu',2,1,'rice','hills',0,[25,0,75,0],'yi'],['Chengdu',104.06,30.66,190,'lyn',3,1,'brocade','plains',0,[90,0,8,2],'yi'],['Guanghan',104.42,31.1,100,'lyn',2,0,'rice','plains',0,[85,0,12,3],'yi'],
 ['Zitong',105.17,31.65,45,'lyn',2,0,'timber','mountains',1,[80,0,15,5],'yi'],['Jiameng',105.85,32.43,35,'reb',2,0,'timber','mountains',1,[70,0,25,5],'yi'],['Langzhong',106.0,31.55,60,'reb',1,0,'salt','hills',0,[60,0,20,20],'yi'],
 ['Jiangzhou',106.55,29.55,85,'reb',2,0,'salt','hills',0,[70,0,10,20],'yi'],['Badong',109.5,31.03,40,'reb',2,0,'salt','mountains',1,[70,0,5,25],'yi'],['Fuling',107.4,29.7,40,'reb',1,0,'salt','mountains',0,[50,0,5,45],'yi'],
 ['Qianwei',103.95,29.6,70,'lyn',1,0,'iron','hills',0,[75,0,5,20],'yi'],['Yuexi',102.25,27.9,35,'reb',1,0,'copper','mountains',1,[25,0,0,75],'nanzhong'],['Zangke',107.2,26.6,35,'reb',1,0,'timber','mountains',0,[25,0,0,75],'nanzhong'],
 ['Dian',102.7,25.05,45,'reb',1,0,'copper','hills',0,[30,0,0,70],'nanzhong'],['Yongchang',99.17,25.12,40,'reb',1,0,'gold','mountains',0,[25,0,0,75],'nanzhong'],['Zhuti',103.75,27.33,30,'reb',1,0,'copper','mountains',0,[30,0,0,70],'nanzhong'],
 ['Yinping',104.65,32.9,25,'reb',1,0,'timber','mountains',1,[40,0,10,50],'liang'],['Wenshan',103.85,31.68,30,'reb',1,0,'horses','mountains',1,[35,0,5,60],'yi'],
 // Jing
 ['Xiangyang',112.15,32.03,140,'lbi',3,1,'grain','plains',0,0,'jing'],['Jiangling',112.2,30.35,120,'lbi',2,0,'rice','marsh',0,0,'jing'],['Nanyang',112.55,33.0,170,'ysh',2,1,'iron','plains',0,0,'central'],
 ['Xinye',112.35,32.52,50,'reb',1,0,'grain','plains',0,0,'jing'],['Jiangxia',114.3,30.55,80,'lbi',2,0,'fish','marsh',0,0,'jing'],['Changsha',112.95,28.2,95,'sun',2,1,'rice','plains',0,[85,0,0,15],'jing'],
 ['Wuling',111.7,29.0,55,'reb',1,0,'lacquer','hills',0,[50,0,0,50],'jing'],['Lingling',111.6,26.2,50,'reb',1,0,'rice','hills',0,[65,0,0,35],'jing'],['Guiyang',113.0,25.8,45,'sun',1,0,'iron','hills',0,[60,0,0,40],'jing'],
 ['Shangyong',110.25,32.3,35,'reb',1,0,'timber','mountains',1,[80,0,10,10],'jing'],['Yiling',111.3,30.72,50,'reb',1,0,'timber','hills',1,[80,0,0,20],'jing'],
 // Yang
 ['Shouchun',116.78,32.57,100,'reb',2,0,'rice','plains',0,0,'yang'],['Hefei',117.27,31.86,50,'reb',2,0,'rice','plains',1,0,'yang'],['Lujiang',117.28,31.2,70,'reb',2,0,'rice','hills',0,0,'yang'],
 ['Jianye',118.8,32.05,80,'reb',1,0,'rice','hills',0,0,'yang'],['Danyang',118.75,30.95,70,'reb',1,0,'copper','hills',0,[75,0,0,25],'yang'],['Wu',120.6,31.3,100,'reb',1,0,'silk','marsh',0,0,'yang'],
 ['Kuaiji',120.58,30.0,85,'reb',1,0,'ceramics','hills',0,[80,0,0,20],'yang'],['Xin’an',118.43,29.87,30,'reb',1,0,'tea','mountains',1,[30,0,0,70],'yang'],['Yuzhang',115.9,28.68,80,'reb',1,0,'rice','plains',0,[85,0,0,15],'yang'],
 ['Luling',114.95,27.1,45,'reb',1,0,'rice','hills',0,[70,0,0,30],'yang'],['Jian’an',118.3,27.0,30,'reb',1,0,'tea','mountains',1,[30,0,0,70],'yang'],['Houguan',119.3,26.08,35,'reb',1,0,'fish','hills',0,[35,0,0,65],'yang'],
 ['Linhai',121.15,28.85,35,'reb',1,0,'fish','hills',0,[50,0,0,50],'yang'],
 // Jiao
 ['Nanhai',113.27,23.13,80,'reb',2,0,'pearls','plains',0,[70,0,0,30],'jiao'],['Cangwu',111.3,23.48,55,'reb',1,0,'timber','hills',0,[60,0,0,40],'jiao'],['Yulin',109.6,23.1,35,'reb',1,0,'timber','hills',0,[35,0,0,65],'jiao'],
 ['Hepu',109.2,21.66,45,'shx',1,0,'pearls','plains',0,[45,0,0,55],'jiao'],['Jiaozhi',106.05,21.05,110,'shx',2,1,'ivory','marsh',0,[70,0,0,30],'jiao'],['Jiuzhen',105.8,19.8,50,'shx',1,0,'rice','marsh',0,[45,0,0,55],'jiao'],
 ['Rinan',107.15,16.85,30,'reb',1,0,'ivory','hills',0,[25,0,0,75],'jiao'],['Guilin',110.3,25.28,35,'reb',1,0,'timber','mountains',1,[50,0,0,50],'jiao'],['Zhuya',110.35,19.9,20,'reb',0,0,'pearls','forest',0,[15,0,0,85],'jiao'],
 ['Gaoliang',110.9,21.95,25,'reb',0,0,'fish','hills',0,[35,0,0,65],'jiao'],['Jieyang',116.37,23.55,30,'reb',1,0,'fish','hills',0,[40,0,0,60],'jiao'],['Shixing',113.6,24.8,30,'reb',1,0,'iron','mountains',1,[55,0,0,45],'jiao']];
const PD=PDX.map(d=>{const [x,y]=PROJ.f(d[1],d[2]);return[d[0],Math.round(x),Math.round(y),d[3],d[4],d[5],d[6],d[7]]});
// the thirteen provinces (zhou) of the Han
const CIRC={Sili:['Luoyang','Hulao','Hongnong','Chang’an','Fufeng','Chencang','Pingyi','Hedong','Henei','Shangluo'],Yu:['Xuchang','Runan','Chen','Suiyang','Qiao','Pei','Lu'],Yan:['Chenliu','Puyang','Jiyin','Shanyang','Taishan','Jibei'],Xu:['Donghai','Langya','Pengcheng','Xiapi','Guangling'],Qing:['Linzi','Beihai','Donglai','Pingyuan','Le’an','Jinan'],
 Ji:['Ye','Zhao','Julu','Changshan','Zhongshan','Hejian','Bohai','Anping','Qinghe'],You:['Zhuo','Guangyang','Yuyang','Youbeiping','Liaoxi','Dai','Shanggu','Liaodong','Xuantu','Lelang'],Bing:['Taiyuan','Shangdang','Xihe','Yanmen','Yunzhong','Wuyuan','Shangjun','Shuofang'],
 Liang:['Hanyang','Longxi','Jincheng','Xiping','Wuwei','Zhangye','Jiuquan','Dunhuang','Anding','Beidi','Wudu'],Yi:['Hanzhong','Chengdu','Guanghan','Zitong','Jiameng','Langzhong','Jiangzhou','Badong','Fuling','Qianwei','Yuexi','Zangke','Dian','Yongchang','Zhuti','Yinping','Wenshan'],
 Jing:['Xiangyang','Jiangling','Nanyang','Xinye','Jiangxia','Changsha','Wuling','Lingling','Guiyang','Shangyong','Yiling'],Yang:['Shouchun','Hefei','Lujiang','Jianye','Danyang','Wu','Kuaiji','Xin’an','Yuzhang','Luling','Jian’an','Houguan','Linhai'],Jiao:['Nanhai','Cangwu','Yulin','Hepu','Jiaozhi','Jiuzhen','Rinan','Guilin','Zhuya','Gaoliang','Jieyang','Shixing']};
// the old name or the famous city of a commandery, shown in italics when zoomed in
const KUNI={Luoyang:'Henan',Hulao:'Chenggao',Hongnong:'Hangu Pass','Chang’an':'Jingzhao',Fufeng:'Youfufeng',Chencang:'San Pass',Pingyi:'Zuopingyi',Shangluo:'Wu Pass',Xuchang:'Yingchuan',Suiyang:'Liang',Puyang:'Dong',Linzi:'Qi',Ye:'Wei',Guangyang:'Ji',Hanyang:'Tianshui',Longxi:'Didao',Hanzhong:'Nanzheng',Chengdu:'Shu',Zitong:'Jiange',Jiangzhou:'Ba',Badong:'Baidi',Dian:'Yizhou',Langzhong:'Baxi',Nanyang:'Wan',Jiangling:'Nan',Jiangxia:'Xiakou',Yiling:'Yidu',Shouchun:'Jiujiang',Jianye:'Moling',Wu:'Wu',Yuzhang:'Nanchang',Nanhai:'Panyu',Cangwu:'Guangxin',Jiaozhi:'Longbian',Jiuzhen:'Xupu',Zhuya:'Hainan',Guilin:'Shi’an',Shixing:'Qujiang'};
const REGION=Object.fromEntries(Object.entries(CIRC).flatMap(([c,ns])=>ns.map(n=>[n,c])));
const LINKS=[];
const TERRMAP=Object.fromEntries(PDX.map(d=>[d[0],d[8]]));
const CASTLES=PDX.filter(d=>d[9]).map(d=>d[0]);
const BRIDGES=['Luoyang','Chang’an','Xiangyang','Jiangxia','Chengdu','Hedong','Pingyi','Puyang','Henei','Hulao','Jincheng','Shouchun','Jiangling','Jianye','Guangling','Pengcheng'];
const PASSES=[['Hongnong','Pingyi'],['Luoyang','Hongnong'],['Luoyang','Hulao'],['Chang’an','Shangluo'],['Shangluo','Nanyang'],['Hanzhong','Chencang'],['Hanzhong','Fufeng'],['Zitong','Jiameng'],['Jiameng','Hanzhong'],['Badong','Yiling'],['Taiyuan','Shangdang'],['Dai','Shanggu'],['Henei','Shangdang'],['Guilin','Lingling'],['Shixing','Guiyang'],['Wudu','Hanyang'],['Hanyang','Chencang'],['Liaoxi','Youbeiping'],['Yinping','Zitong'],['Shangyong','Hanzhong'],['Taiyuan','Yanmen'],['Changshan','Taiyuan']];
function rel0(n){const d=PDX.find(x=>x[0]===n),m=d&&d[10]||[94,4,1,1];return{cat:m[0],ort:m[1],mus:m[2],pag:m[3]}}
// named places drawn on the map for context: [text, lon, lat, size, kind]
const GEO_NAMES=[['THE STEPPE',109.5,42.7,24,'land'],['XIANBEI',117.5,42.7,16,'land'],['WUHUAN',121.8,42.8,14,'land'],['GOGURYEO',126.4,41.7,15,'land'],['SAMHAN',127.0,36.4,15,'land'],['QIANG LANDS',97.0,35.8,18,'land'],['TIBETAN PLATEAU',96.5,31.8,18,'land'],['LINYI',107.9,16.45,13,'land'],['YIZHOU ISLAND',121.0,23.7,12,'land'],['GOBI',103.5,41.8,16,'land'],['ORDOS',108.6,39.2,13,'land'],['YELLOW SEA',123.4,35.6,22,'sea'],['BO SEA',119.7,38.7,15,'sea'],['EAST CHINA SEA',124.5,29.0,22,'sea'],['SOUTH CHINA SEA',115.2,19.6,22,'sea'],['GULF OF TONKIN',107.7,19.9,13,'sea']];
