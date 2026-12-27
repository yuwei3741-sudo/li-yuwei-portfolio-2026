/* V4: reference video-inspired room and art-first channels. */
cfg.SCENE_BG='media/room.webp';
cfg.zones={screen:[26.18,23.15,38.44,49.05],lid:[56.71,87.15,10.99,5.85],next:[68.7,35.4,5.75,10.5],prev:[68.7,48.7,5.75,10.5],shelf:[19.8,86.25,24.9,11.65]};
const homeV4Base=home;
home=function(){homeV4Base();const st=$('.v3-stage');st.classList.add('v4-room');st.insertAdjacentHTML('afterbegin','<div class="room-wall-repair" aria-hidden="true"></div><div class="room-tv-edge" aria-hidden="true"></div><div class="console-low" aria-hidden="true"></div><div class="room-v4-shade" aria-hidden="true"></div>');$('#screen').classList.add('v4-signal');};
const v4Display=display;
display=function(){v4Display();const osd=$('#screen .osd');if(!osd)return;osd.innerHTML='<b>PLAY ▷</b><b>SP</b><b>CH'+String(v3discIds[ch]).padStart(2,'0')+'</b><span>点击电视 / PRESS TO PLAY</span>';};
const v4nav=nav;
nav=function(){v4nav();const n=$('header .v3-nav');if(n){n.setAttribute('aria-label','频道导航');}};
function originalPages(from,to){return Array.from({length:to-from+1},(_,i)=>'media/original/page-'+String(from+i).padStart(2,'0')+'.webp')}
function flatPDF(from,to,label){pp().innerHTML='<section class="original-pdf-pages" aria-label="'+label+'">'+originalPages(from,to).map((src,i)=>'<img '+(i?'loading="lazy"':'fetchpriority="high"')+' src="'+src+'" alt="'+label+' · 原作品集第 '+(i+from)+' 页" onclick="imageLight(this.src,\'原作品集\')">').join('')+'</section>';}
redrest=function(){flatPDF(4,10,'REDREST 品牌设计')};
const v4oldWalk=walk;
walk=function(kind,r=0,s=0){if(kind==='events'){flatPDF(22,24,'活动策划');return}v4oldWalk(kind,r,s)};
const v4BookMarkup=bookMarkup;
bookMarkup=function(i){return v4BookMarkup(i).replace(/<div class="book-rings">.*?<\/div>/,'')};
const v4Poster=poster;
poster=function(){v4Poster();};
let railSelected=2,railExpanded=false,railBack=false,railMoving=false;
const v4Garments=()=>cfg.GARMENTS.filter(g=>/^top[1-5]$/.test(g.id));
function v4ShirtMarkup(g,back){return '<span class="v4-shirt '+(back?'rear':'front')+'" style="--shirt:url('+g.img+')"></span>';}
fashionIntro=function(){
 const pages=originalPages(11,15);pp().innerHTML='<section class="v4-fashion"><div class="original-pdf-pages fashion-intro">'+pages.map((src,i)=>'<img '+(i?'loading="lazy"':'fetchpriority="high"')+' src="'+src+'" alt="水下深圳品牌介绍 · '+(i+1)+'" onclick="imageLight(this.src,\'水下深圳品牌\')">').join('')+'</div><section class="rail-shop"><div class="rail-shop-top"><div>SHUIXIA<br>SHENZHEN</div><small>MARINE SERIES / 2026</small><span>COLLECTION 01</span></div><div class="rail-scene" tabindex="0" aria-label="左右移动选择衣服，点击查看单品"><div class="hanger-bar"></div><div class="rail-clothes"></div><div class="rail-instructions">←　拖动衣架 / BROWSE　→</div></div><div class="rail-shop-foot"><button class="rail-step" aria-label="上一件" onclick="railShift(-1)">‹</button><span class="rail-number"></span><button class="rail-step" aria-label="下一件" onclick="railShift(1)">›</button></div></section><div class="original-pdf-pages"><img loading="lazy" src="media/original/page-16.webp" alt="MARINE SERIES 服装设计"></div></section>';
 railSelected=2;railExpanded=false;railBack=false;renderRail();bindRail();
};
function railShift(d){const l=v4Garments();railSelected=(railSelected+d+l.length)%l.length;railBack=false;renderRail();}
function renderRail(){
 const l=v4Garments(),s=$('.rail-clothes');if(!s)return;
 if(!s.children.length){s.innerHTML=l.map((g,i)=>'<button class="v4-garment" data-i="'+i+'" aria-label="'+g.name+'"><span class="hanger"><svg viewBox="0 0 100 35" aria-hidden="true"><path d="M47 10q-5 -7 1 -9q8 -2 9 5q0 4 -7 8L6 32h88L50 14"/></svg></span><span class="garment-turn">'+v4ShirtMarkup(g,false)+v4ShirtMarkup(g,true)+'</span><small>'+String(i+1).padStart(2,'0')+'</small></button>').join('');all('.v4-garment').forEach(b=>{const i=+b.dataset.i;b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!railExpanded&&!railMoving&&railSelected!==i){railSelected=i;railBack=false;renderRail()}};b.onclick=()=>{if(railMoving)return;if(railExpanded&&railSelected===i){railBack=!railBack;renderRail();return}railSelected=i;railExpanded=true;railBack=false;renderRail()}})}
 s.classList.toggle('expanded',railExpanded);
 all('.v4-garment').forEach((el,i)=>{const off=i-railSelected;el.style.setProperty('--offset',off);el.style.setProperty('--angle',off===0?0:(off<0?58:-58)+'deg');el.classList.toggle('focused',off===0);el.classList.toggle('back-view',off===0&&railBack);el.setAttribute('aria-pressed',off===0&&railExpanded?'true':'false')});
 $('.rail-number').innerHTML='<b>'+l[railSelected].name+'</b><small>'+String(railSelected+1).padStart(2,'0')+' / 05</small>';
 $('.rail-instructions').innerHTML=railExpanded?'<button onclick="railExpanded=false;railBack=false;renderRail()">← 返回衣架</button><button onclick="railBack=!railBack;renderRail()">正面 / 背面 ↻</button>':'←　拖动衣架 / 点击查看　→';
}
function bindRail(){const el=$('.rail-scene');let down=false,start=0,last=0;el.addEventListener('pointerdown',e=>{down=true;start=last=e.clientX;railMoving=false});el.addEventListener('pointermove',e=>{if(!down)return;if(Math.abs(e.clientX-start)>12)railMoving=true;if(Math.abs(e.clientX-last)>60){railExpanded=false;railShift(e.clientX<last?1:-1);last=e.clientX}});const end=()=>{down=false;setTimeout(()=>railMoving=false,140)};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('pointerleave',end);let stamp=0;el.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();if(performance.now()-stamp>150){railShift(e.deltaX>0?1:-1);stamp=performance.now()}}},{passive:false});el.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();railShift(e.key==='ArrowLeft'?-1:1)}else if(e.key==='Enter'){railExpanded=!railExpanded;renderRail()}};}
wardrobe=function(i=0){if(!$('.rail-clothes'))fashionIntro();railSelected=(i+5)%5;renderRail();$('.rail-shop').scrollIntoView({behavior:'smooth'})};
boards=function(){const a=vcfg().boards;pp().innerHTML='<section class="v4-exhibit"><div class="exhibit-heading"><div><small>EXHIBITION / 07</small><h2>大湾区超级珊瑚</h2></div></div><div class="exhibit-rail" tabindex="0" aria-label="左右滚动浏览展板">'+a.map((src,i)=>'<button class="exhibit-item" onclick="if(!exhibitDragging)imageLight(\''+src+'\',\'展板 '+(i+1)+'\')"><img src="'+src+'" alt="展板 '+(i+1)+'"><span>'+String(i+1).padStart(2,'0')+'</span></button>').join('')+'</div><div class="exhibit-footer"><button aria-label="上一组" onclick="exhibitMove(-1)">←</button><div><div class="exhibit-progress"><i></i></div><small id="exhibit-count">01 — 12</small></div><button aria-label="下一组" onclick="exhibitMove(1)">→</button></div></section>';const r=$('.exhibit-rail');let start=0,sl=0,down=false;exhibitDragging=false;r.onpointerdown=e=>{down=true;start=e.clientX;sl=r.scrollLeft;exhibitDragging=false};r.onpointermove=e=>{if(!down)return;if(Math.abs(e.clientX-start)>6){exhibitDragging=true;r.scrollLeft=sl+start-e.clientX}};r.onpointerup=r.onpointercancel=r.onpointerleave=()=>{down=false;setTimeout(()=>exhibitDragging=false,150)};r.onscroll=()=>{const max=r.scrollWidth-r.clientWidth,pct=max?r.scrollLeft/max:0;$('.exhibit-progress i').style.transform='translateX('+pct*300+'%)';const first=Math.max(1,Math.round(r.scrollLeft/(r.firstElementChild.offsetWidth+parseFloat(getComputedStyle(r).gap)))+1);$('#exhibit-count').textContent=String(first).padStart(2,'0')+' / 12'};r.onwheel=e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();r.scrollLeft+=e.deltaY} };r.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();exhibitMove(e.key==='ArrowLeft'?-1:1)}};};
let exhibitDragging=false;
function exhibitMove(d){const r=$('.exhibit-rail');if(r)r.scrollBy({left:d*r.clientWidth*.74,behavior:'smooth'})}
go(0);
