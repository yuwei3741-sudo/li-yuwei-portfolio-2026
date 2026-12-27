// 路径均相对于 index.html。替换整张 16:9 背景后按 C 校准。坐标依次为左、上、宽、高，单位 %。
const SCENE_BG='media/room.webp'
const zones={screen:[26.25,23.3,38.2,48.5],lid:[44.45,6.4,11.15,5.6],next:[68.8,36,5.7,10],prev:[68.8,49,5.7,10],shelf:[19,86.5,62,11.6]}
const posters=['Halloween','Merry Christmas','Vacation','腊八','Cocktail','小年','谷雨','Blue','Portrait','让艺术与生活产生气息 I','让艺术与生活产生气息 II'].map((name,i)=>({name,img:'media/h'+i+'.webp',note:['夜场主题海报','节日活动主视觉','假日派对招贴','传统节日招贴','酒单推广','节气特调','节气视觉','蓝色系列','人物摄影编排','艺术展招贴','艺术展招贴'][i]}))
// crop 表示素材所在的列、行、总列数和总行数。单张图片请删除 crop。
const GARMENTS=['Manta Ray','Hermit Crab','Sea Anemone','Blue Whale','Silver Whale'].map((name,i)=>({id:'top'+(i+1),name,slot:1,group:1,img:'media/Style'+(i+1)+'.webp',crop:[1,1,2,2],info:'宽松落肩短袖 · 海洋生物背印'}))
;['Baseball Cap','Bucket Hat','Sling Bag','Canvas Tote','Wide Jeans','Cargo Shorts','Coach Jacket','Sneakers'].forEach((name,i)=>GARMENTS.push({name,id:['cap1','cap2','bag1','bag2','bottom1','bottom2','coat','shoe'][i],slot:[0,0,2,2,3,3,1,4][i],group:[4,4,4,4,2,2,3,4][i],img:'media/kit.webp',crop:[i%4,i>>2,4,2],info:['弧檐棒球帽','软檐渔夫帽','斜挎包','帆布托特包','宽腿长裤','工装短裤','轻量外套','低帮运动鞋'][i]}))
// 全套键顺序 上装_下装_帽子_包_鞋。也可以只配上装_下装或上装。
const MODEL_LOOKS={}
;['top1','top2','top3','top4','top5','coat','top3_bottom2','top4_bottom1'].forEach((id,i)=>MODEL_LOOKS[id]={img:'media/models.webp',crop:[[0,1,1,2,3,3,1,2][i],0,4,1]})
// 在 pages 中放图片或 mp4/webm，cover、back、disc 可分别修改。
const channels=[
 ['海报设计','POSTER','h0.webp','从夜场演出到节气特调，11 张竖幅招贴。',[]],
 ['服装设计','FASHION','Style1.webp','水下深圳 / 大鹏半岛的海洋生物与日常穿搭。',[11,12,13,14,15,16]],
 ['品牌视觉','BRANDING','p10.webp','REDREST / 餐饮品牌识别、菜单与印刷应用。',[4,5,6,7,8,9,10]],
 ['书籍设计','EDITORIAL','s9.webp','大鹏新区个性酒店美宿指南 / 臻选酒店与美宿。',[18,19,20]],
 ['活动策划','EVENTS','a25-2.webp','河源精酿啤酒节、园区五四联谊和元宵活动。',[22,23,24]],
 ['主视觉','KEY VISUAL','a29-0.webp','V Lounge 周年庆及海底清洁设计。',[26,27]],
 ['生态展板','EXHIBITION','p34.webp','大湾区珊瑚保护与海洋科普展览。',[34,35]],
 ['空间设计','SPATIAL','a35-3.webp','REDREST 餐饮空间。',[38]]
].map(([title,en,file,desc,ids],i)=>({title,en,desc,cover:'media/'+file,disc:'media/'+file,back:i?'media/p'+ids[0]+'.webp':posters[3].img,pages:i?ids.map(n=>'media/p'+n+'.webp'):posters.map(p=>p.img)}))
const PORTFOLIO_CONFIG={SCENE_BG,zones,channels,posters,GARMENTS,MODEL_LOOKS,name:'LI YUWEI',year:'2026',bio:'李堉炜，环境艺术设计专业。我的工作从一张平面图像延伸到书籍、衣服和展览现场。',email:'2208243076@qq.com',phone:'130 7610 9410',tags:['VISUAL IDENTITY','EDITORIAL','SPATIAL DESIGN'],nav:['电视大厅','电视节目单','胶卷画廊','ABOUT ME'],labels:['全部','上装','下装','外套','配饰'],role:'Independent Designer',enter:'点击电视进入项目',flip:'翻转看封底',open:'打开光盘盒',eject:'退盘返回电视',play:'Play the project ↗',tryOn:'让模特穿上 ↗',add:'选中加入搭配',rack:'返回衣架重选'}

GARMENTS.push({...GARMENTS.find(g=>g.id==='shoe'),id:'shoe2',name:'Graphite Sneakers',filter:'grayscale(1) contrast(1.6) brightness(.74)'})

PORTFOLIO_CONFIG.archive='原版画册'
