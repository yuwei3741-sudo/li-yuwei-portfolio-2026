// 各入口独立管理封面和原稿。图集按数组中的顺序阅读。
const editions = {
  brand:[
    {name:'REDREST',type:'餐饮品牌',cover:'media/original/page-10.webp',images:originalPages(4,10)},
    {name:'Surfsha',type:'鲨鱼潮玩 IP',cover:'media/shark/0.webp',images:Array.from({length:9},(_,i)=>'media/shark/'+i+'.webp')}
  ],
  kv:[
    {name:'V Lounge',type:'河源三周年庆典',cover:'media/kv/a29-0.webp',images:vcfg().kv[0].images},
    {name:'海底清洁',type:'废网重生',cover:'media/kv/clean-cover.webp',images:[pdfProjects[1].src]},

  ],
  space:[
    {name:'平面图',images:[v6Space[13],v6Space[17]]},
    {name:'渲染图',images:v6Space.slice(20,29)}
  ]
}
cfg.channels[2].title='品牌设计'
cfg.channels[2].pages=editions.brand.map(p=>p.cover)
cfg.channels[2].desc='REDREST 餐饮品牌 · Surfsha 鲨鱼潮玩 IP'
cfg.channels[5].pages=editions.kv.map(p=>p.cover)
cfg.channels[7].pages=editions.space.flatMap(p=>p.images)
cfg.channels[7].desc='REDREST 餐饮空间 · 平面图与渲染图'
function sectionMenu(key){
 const target=pp(), list=editions[key]
 target.innerHTML='<section class="ed20"><header class="edtitle"><h1>'+(key==='brand'?'品牌设计':'主视觉')+'</h1><span>'+(key==='brand'?'BRAND IDENTITY':'KEY VISUAL')+'</span></header><div class="edgrid"></div></section>'
 target.dataset.edition=key;const grid=target.querySelector('.edgrid')
 list.forEach((p,i)=>{
  const card=document.createElement('button')
  card.innerHTML='<div><img src="'+p.cover+'" alt=""></div><strong>'+p.name+'</strong><small>'+p.type+'</small><b>↗</b>'
  card.onclick=()=>{sound('tick');readEdition(key,i)}
  grid.append(card)
 })
 target.scrollTop=0
}
function readEdition(key,index){
 const target=pp(), list=editions[key], project=list[index]
 target.innerHTML='<section class="reader20"><div class="edbar"></div><div class="edpages"></div></section>'
 const bar=target.querySelector('.edbar'), stack=target.querySelector('.edpages')
 const tab=(text,click,active=false)=>{
  const el=document.createElement('button');el.textContent=text;el.onclick=click;el.classList.toggle('selected',active);bar.append(el)
 }
 if(key!=='space')tab('← 项目',()=>sectionMenu(key))
 list.forEach((project,i)=>tab(project.name,()=>readEdition(key,i),i===index))
 project.images.forEach((src,i)=>{
  const im=new Image();im.src=src;im.alt=project.name+' / '+(i+1);im.loading=i?'lazy':'eager'
  const button=document.createElement('button');button.append(im);button.onclick=()=>imageLight(src,im.alt)
  if(key==='kv'&&index===0&&i>=2)button.className='menuprint'
  stack.append(button)
 })
 target.scrollTop=0
}
redrest=()=>sectionMenu('brand')
keyVisual=()=>sectionMenu('kv')
const oldWalk20=walk
walk=function(kind,...args){if(kind==='spaces')readEdition('space',0);else oldWalk20(kind,...args)}
// 保留原印花。挂拍布料、衣钩和背印分层，单品模式可以查看原图。
const garmentIntro20=fashionIntro
fashionIntro=function(){
 garmentIntro20()
 const rack=$('.v12-rack')
 const clothes=v4Garments()
 all('.v12-garment-object').forEach((el,i)=>{
  const g=clothes[i]
  el.classList.add('cotton20')
  el.innerHTML=['face20','rear20'].map(side=>'<span class="'+side+'"><img src="media/'+(i?'black':'sand')+'20.webp" alt=""><i style="background-image:url('+g.img+')"></i></span>').join('')
  el.parentElement.style.setProperty('--side20',(i<2?49:i===2?36:-49)+'deg')
 })
 const tools=rack.querySelector('.v12-rack-tools')
 const photo=document.createElement('button')
 photo.className='original20';photo.textContent='查看原款 ↗'
 photo.onclick=()=>{const g=clothes[+rack.querySelector('.focus-shirt').dataset.i];imageLight(g.img,g.name)}
 tools.append(photo)
 rack.addEventListener('pointercancel',()=>rack.querySelector('.v13-hit-layer').onpointercancel())
}


