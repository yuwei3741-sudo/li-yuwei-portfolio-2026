
/* V12: approved 424.webp, no pasted shelf or duplicated masking layer.
   The five photographed cases are live hit areas; two overlapping banks
   provide all eight authored projects without changing real-world geometry. */
(function(){
 const plate='media/room20.webp';
 cfg.SCENE_BG=plate;
 cfg.zones={screen:[446/1344*100,280/756*100,386/1344*100,289/756*100],lid:[584/1344*100,165/756*100,165/1344*100,31/756*100],next:[902/1344*100,279/756*100,57/1344*100,55/756*100],prev:[902/1344*100,345/756*100,57/1344*100,53/756*100],shelf:[995/1344*100,502/756*100,91/1344*100,143/756*100]};
 document.documentElement.style.setProperty('--v7-plate','url('+plate+')');
 let bank=0;
 const slots=[[998,506,18,138],[1016,513,16,131],[1032,515,16,129],[1048,518,17,126],[1065,520,19,123]];
 function shelf(){
 const s=$('#shelf');if(!s)return;
 s.className='zone shelf v7-shelf v8-shelf v9-shelf v12-shelf v13-shelf';
 const names=['海报设计','服装设计','品牌设计','书籍设计','活动策划','主视觉','生态展板','空间设计'];
 s.innerHTML=v3order.map((i,k)=>{const x=1008+k*12.6,y=517+(k%3)*.28,w=12.6,h=126-(k%2)*.35;const p=cfg.channels[i];return '<button class="v13-case" data-ch="'+i+'" style="'+v7Rect(x,y,w,h)+';--paper:'+['#c6c8c2','#c4c4ba','#c7c9c2','#d4d0c2','#bdc0ba','#d1d0c4','#bfc7c3','#c9c8bc'][k]+';--art:url('+p.cover+');z-index:'+(24-k)+'" aria-label="'+p.title+'" onclick="showCase('+i+')"><span class="v13-case-top"></span><span class="v13-case-face"><span class="v13-case-brand">PS</span><span class="v13-case-print">'+names[i]+'</span><span class="v13-case-num">'+chNumber(i)+'</span></span>'+(k===0?'<span class="v13-case-side"></span>':'')+'</button>'}).join('');
 all('.v13-case').forEach(b=>{b.onpointerenter=()=>v9HighlightDisc(+b.dataset.ch,b);b.onpointerleave=v9HideDiscHint;b.onfocus=b.onpointerenter;b.onblur=b.onpointerleave});
 v8SyncCount(ch);
 }
 function swap(d){bank=(bank+d+2)%2;shelf();sound('tick')}
 window.v12Swap=swap;v7DrawShelf=v8DrawAllDiscs=v9DrawCases=shelf;
 const oldHome=home;
 home=function(){
  oldHome();const st=$('.v9-room');if(!st)return;st.classList.add('v12-room');
  st.style.setProperty('--v7-plate','url('+plate+')');
  all('.v7-photo-patch,.v9-photo-repair,.v9-top-scrim,.v7-photo-cable,.v8-photo-detail,.v4-room .room-wall-repair,.v4-room .room-tv-edge,.v4-room .console-low,.v4-room .room-v4-shade').forEach(n=>n.remove());
  for(const k of ['screen','lid','next','prev']){const el=document.getElementById(k),r=cfg.zones[k];if(el)Object.assign(el.style,{left:r[0]+'%',top:r[1]+'%',width:r[2]+'%',height:r[3]+'%'})}
  $('.v12-bank')?.remove();
  shelf();const sb=$('#shelf');if(sb)sb.onwheel=null;
 };
 // Original PDF as-is, included locally; no extracting or republishing its private text.
 about=function(){main.innerHTML='<section class="v12-about"><div class="v12-about-intro"><h1>LI<br>YUWEI</h1><h2>李堉炜</h2></div><div class="v12-resume"><div aria-label="简历预览"><img src="media/resume/page-1.webp" alt="李堉炜的简历"></div></div></section>'};
 // The photographed T-shirts remain the original design art. All idle
 // items hang edge-on, a hovered one rotates face-on and pushes neighbours
 // apart, and clicking opens a single-product focus stage.
 let hover=-1,chosen=2,detailMode=false,backFace=false,drag=false,start=0;
 const shirts=()=>v4Garments();
 function gMarkup(g,i){return '<button class="v4-garment v12-garment" data-i="'+i+'" aria-label="'+g.name+'"><span class="v12-garment-object"><span class="hanger"><svg viewBox="0 0 100 35"><path d="M47 10q-5 -7 1 -9q8 -2 9 5q0 4 -7 8L6 32h88L50 14"/></svg></span><span class="garment-turn">'+v4ShirtMarkup(g,false)+v4ShirtMarkup(g,true)+'</span></span></button>'}
 function draw(){
  const r=$('.v12-rack'),strip=$('.v12-shirts');if(!r||!strip)return;
  r.classList.toggle('detail',detailMode);r.classList.toggle('hovered',hover>=0);const hit=$('.v13-hit-layer');if(hit)hit.hidden=detailMode;
  all('.v12-garment').forEach((b,i)=>{
   const active=detailMode?i===chosen:i===hover;
   b.classList.toggle('active',active);b.classList.toggle('focus-shirt',detailMode&&active);b.classList.toggle('back-view',detailMode&&active&&backFace);
   b.style.setProperty('--side',i<(detailMode?chosen:hover)?'73deg':'-73deg');
   b.style.setProperty('--delta',i-chosen);b.style.setProperty('--pos',(15+i*17.5+(hover>=0&&!detailMode?(i<hover?-5:i>hover?5:0):0))+'%');
   b.setAttribute('aria-pressed',detailMode&&active?'true':'false');
  });
  const controls=$('.v12-rack-tools');controls.hidden=!detailMode;
  const title=$('.v12-garment-title');title.textContent=detailMode?shirts()[chosen].name:'';
 }
 function pick(i){chosen=i;hover=i;detailMode=true;backFace=false;draw()}
 function move(d){chosen=(chosen+d+shirts().length)%shirts().length;hover=chosen;backFace=false;draw()}
 function clear(){detailMode=false;hover=-1;backFace=false;draw()}
 fashionIntro=function(){
  const pages=originalPages(11,15);
  pp().innerHTML='<section class="v4-fashion v12-fashion"><div class="original-pdf-pages fashion-intro">'+pages.map((src,i)=>'<img '+(i?'loading="lazy"':'fetchpriority="high"')+' src="'+src+'" alt="水下深圳品牌设计" onclick="imageLight(this.src,\'水下深圳品牌\')">').join('')+'</div><section class="v12-rack" tabindex="0" aria-label="鼠标滑过衣服展开，点击查看单品"><div class="v12-rail"><i></i><i></i></div><div class="v12-shirts">'+shirts().map(gMarkup).join('')+'</div><div class="v13-hit-layer">'+shirts().map((g,i)=>'<button data-i="'+i+'" aria-label="'+g.name+'"></button>').join('')+'</div><div class="v12-rack-tools" hidden><button class="v12-rack-prev" aria-label="上一件">‹</button><button class="v12-rack-next" aria-label="下一件">›</button><button class="v12-rack-back" aria-label="返回衣架">←</button><button class="v12-rack-flip" aria-label="正面与背面互换">↻</button><h2 class="v12-garment-title"></h2></div></section><div class="original-pdf-pages"><img loading="lazy" src="media/original/page-16.webp" alt="服装设计"></div></section>';
  hover=-1;chosen=2;detailMode=false;backFace=false;drag=false;draw();
  const r=$('.v12-rack'),strip=$('.v12-shirts');
  const layer=$('.v13-hit-layer');
 all('.v12-garment').forEach(b=>{const i=+b.dataset.i;b.onclick=()=>{if(detailMode&&chosen===i){backFace=!backFace;draw()}};b.tabIndex=-1});
 all('.v13-hit-layer button').forEach(b=>{const i=+b.dataset.i;b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!detailMode&&!drag){hover=i;draw()}};b.onfocus=()=>{if(!detailMode){hover=i;draw()}};b.onclick=()=>{if(!drag)pick(i)}});
 layer.onpointerleave=()=>{if(!detailMode&&!drag){hover=-1;draw()}};
 layer.onpointerdown=e=>{start=e.clientX;drag=false};
 layer.onpointermove=e=>{if(!e.buttons)return;if(Math.abs(e.clientX-start)>18)drag=true;if(Math.abs(e.clientX-start)>65){hover=(Math.max(0,hover)+(e.clientX<start?1:-1)+shirts().length)%shirts().length;draw();start=e.clientX}};
 layer.onpointerup=()=>setTimeout(()=>drag=false,220);layer.onpointercancel=()=>drag=false;
  $('.v12-rack-prev').onclick=()=>move(-1);$('.v12-rack-next').onclick=()=>move(1);$('.v12-rack-back').onclick=clear;$('.v12-rack-flip').onclick=()=>{backFace=!backFace;draw()};
  r.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}else if(e.key==='Escape'&&detailMode){e.stopPropagation();clear()}};
 };
 wardrobe=function(i=0){if(!$('.v12-rack'))fashionIntro();pick((i+5)%5);$('.v12-rack').scrollIntoView({behavior:'smooth'})};
 go(0);
})();

