/* V6: photographic scene plate + dimensional jewel-case library.
   This is the static, art-first edition; no WebGL dependency. */
const v6Space=Array.from({length:30},(_,i)=>'media/redrest-space/page-'+String(i+1).padStart(2,'0')+'.webp');
Object.assign(cfg.channels[7],{title:'空间设计',en:'SPATIAL',desc:'RED REST · 广州 T.I.T 创意园餐饮空间毕业设计',cover:'media/redrest-space/cover.webp',disc:'media/redrest-space/disc.webp',back:v6Space[0],pages:v6Space});
previewSources[7]='media/redrest-space/preview.webp'; vcfg().spaces=[{title:'RED REST 餐饮空间',en:'RED REST INTERIOR',images:v6Space,stops:['前言','项目分析','设计要素','方案设计','渲染图']}];
cfg.SCENE_BG='media/room.webp';
cfg.zones={screen:[26.15,23.1,38.45,49.55],lid:[44.77,86.30,10.99,5.65],next:[68.46,35.8,5.35,10],prev:[68.46,48.5,5.35,10.5],shelf:[12.4,83.0,76.3,15.1]};
const v6OriginalClose=closeCase,v6OriginalShow=showCase,v6OriginalOpen=openCase,v6OriginalInsert=insert,v6OriginalGuide=guide,v6OriginalDetail=detail,v6OriginalWalk=walk;
let v6FirstBoot=true,v6MenuOpen=false,v6LastRack=0,v6Drag=false,v6SuppressClick=false,v6Hover=-1;
function v6HUDText(){return view===0?'SELECT A DISC TO PLAY':view===2?'BROWSE THE DISC ARCHIVE':view===1?'SELECT A CHANNEL':view===3?'PERSONAL ARCHIVE':'ESC · EJECT & BACK'}
nav=function(){
 header.classList.add('v6-hud');
 header.innerHTML='<div class="v6-hud-left"><button class="v6-hud-box v6-logo" onclick="go(0)" aria-label="返回大厅"><span>△</span> LI YUWEI // PORTFOLIO</button><small>SYS.V06 / 2026</small></div><button class="v6-hud-box v6-hud-mid" onclick="'+(view===4?'back()':view===0?'go(2)':'go(0)')+'" aria-label="'+v6HUDText()+'">[ '+v6HUDText()+' ]</button><div class="v6-hud-right"><div class="v6-hud-controls"><button class="v6-hud-box" onclick="go(3)">⌁ CONTACTS</button><button class="v6-hud-box" aria-label="音效开关" onclick="mute()">[ AUDIO: '+(muted?'OFF':'ON')+' ]</button></div><button class="v6-menu-toggle" onclick="v6ToggleMenu()" aria-expanded="'+v6MenuOpen+'">MENU ≡</button><div class="v6-menu '+(v6MenuOpen?'show':'')+'">'+[[0,'01 / TV ROOM'],[2,'02 / DISC LIBRARY'],[1,'03 / CHANNEL GUIDE'],[3,'04 / CONTACTS']].map(([i,n])=>'<button class="'+(view===i?'selected':'')+'" onclick="v6MenuOpen=false;go('+i+')">'+n+'</button>').join('')+'</div></div>';
};
function v6ToggleMenu(){v6MenuOpen=!v6MenuOpen;$('.v6-menu').classList.toggle('show',v6MenuOpen);$('.v6-menu-toggle').setAttribute('aria-expanded',String(v6MenuOpen));sound('tick')}
function v6Box(p,side='front'){
 return '<span class="v6-jewel-solid '+(side==='disc'?'disc-side':'cover-side')+'"><span class="v6-jewel-back"></span><span class="v6-jewel-spine"></span><span class="v6-jewel-front"><span class="v6-jewel-paper"><img src="'+p.cover+'" alt="" draggable="false"></span><span class="v6-jewel-tray"><span class="v6-disc-rim"><img src="'+p.disc+'" alt="" draggable="false"></span></span><span class="v6-jewel-hinge"></span><span class="v6-jewel-bevel"></span><span class="v6-jewel-glass"></span></span></span>';
}
home=function(){
 homeV4Base();
 const st=$('.v3-stage');st.classList.add('v5-room','v6-room');
 all('.shelf-cover,.ps-cover-preview').forEach(n=>n.remove());
 st.insertAdjacentHTML('afterbegin','<div class="room-wall-repair v6-wall-repair"></div><div class="room-tv-edge v6-tv-edge"></div><div class="console-low v6-console-low"></div><div class="v6-photographic-light"></div>');
 const shelf=$('#shelf');shelf.classList.add('v6-desk-library');shelf.innerHTML=v3order.map((i,j)=>'<button class="v6-table-case" data-ch="'+i+'" data-hint="Check Case" aria-label="光盘 '+chNumber(i)+' '+cfg.channels[i].title+'" style="--n:'+j+';--angle:'+[-13,-8,-3,3,-3,5,9,15][j]+'deg;--tilt:'+[-3,2,-1,1,-1,2,-2,3][j]+'deg" onclick="showCase('+i+')">'+v6Box(cfg.channels[i])+'<span class="v6-shelf-label">DISC '+chNumber(i)+'</span></button>').join('');
 for(const el of all('.v6-table-case')){el.onpointerenter=()=>v6Counter(+el.dataset.ch);el.onfocus=()=>v6Counter(+el.dataset.ch)}
 $('#screen').dataset.hint='Focus Screen';$('#lid').dataset.hint='Check Case';$('#next').dataset.hint='Next Channel';$('#prev').dataset.hint='Previous Channel';
 st.insertAdjacentHTML('beforeend','<div class="v6-room-footer"><button class="v6-footer-press" onclick="go(2)">Press start to explore.</button><div class="v6-counter"><span id="v6-count">'+chNumber(ch)+' / 08 DISCS</span><div><i id="v6-count-line" style="width:'+((v3order.indexOf(ch)+1)*12.5)+'%"></i></div></div></div>');
 display();if(v6FirstBoot){v6FirstBoot=false;bootV5($('#screen'))}
};
function v6Counter(i){const label=$('#v6-count');if(label){label.textContent=chNumber(i)+' / 08 DISCS';$('#v6-count-line').style.width=(v3order.indexOf(i)+1)*12.5+'%'}}
display=function(){
 clearInterval(carousel);const s=$('#screen');if(!s)return;s.querySelector('.signal')?.remove();
 const selected=current();
 const standby='<div class="v6-standby"><div class="v6-av">AV-1</div><svg class="v6-target" viewBox="0 0 240 170"><circle cx="120" cy="85" r="55"/><path d="M8 84h45m134 0h45M120 20v26m0 78v26M73 42h94v86H73zM61 58h118v54H61zM113 85h14m-7-7v14"/><path class="v6-tiny-mark" d="M137 97h21m-16 4h20m-21 4h14"/></svg><div class="v6-screen-small">NO DISC　·　STANDBY</div></div>';
 s.insertAdjacentHTML('beforeend','<div class="signal">'+(playing?'<div class="program v5-preview-image"><img src="'+previewSources[ch]+'" alt="'+selected.title+'"></div><div class="v6-play-osd"><span>PLAY ▷</span><span>CH '+chNumber(ch)+'</span></div>':standby)+'<div class="v5-scan"></div></div>');
 s.setAttribute('aria-label',playing?'进入 '+selected.title:'点击电视进入当前频道');v6Counter(ch)
};
showCase=function(i){
 if(busy||overlay.childElementCount)return;
 const origin=($('.v6-table-case[data-ch="'+i+'"]')||$('.v6-arc-case[data-ch="'+i+'"]'))?.getBoundingClientRect();
 v6OriginalShow(i);const c=$('.ps-case');if(!c)return;$('.ps-shade').classList.add('v6-shade');
 if(view===2){document.querySelector('.v6-album')?.classList.add('isolating');document.querySelector('.ps-shade').classList.add('v6-vault-shade')} c.getAnimations().forEach(x=>x.cancel());const r=c.getBoundingClientRect();
 c.animate([{transform:'translate('+(origin?origin.x+origin.width/2-r.x-r.width/2:0)+'px,'+(origin?origin.y+origin.height/2-r.y-r.height/2:100)+'px) rotateY(-30deg) rotateX(12deg) scale(.23)',opacity:.45},{transform:'none',opacity:1}],{duration:660,easing:'cubic-bezier(.18,.72,.18,1)'});
 $('.ps-leaf').dataset.hint='Open Case';$('.ps-disc').dataset.hint='Insert Disc';
 $('.ps-front').insertAdjacentHTML('beforeend','<span class="v6-case-catch"></span>');$('.ps-tray').insertAdjacentHTML('beforeend','<span class="v6-tray-lugs"></span>');
 $('.ps-action').textContent='[ OPEN CASE ]';
 v6Counter(i);
};
closeCase=function(){v6OriginalClose();if(!busy){document.querySelector('.v6-album')?.classList.remove('isolating');document.body.dataset.open=''}}; openCase=function(){v6OriginalOpen();const c=$('.ps-case');if(c){$('.ps-action').textContent=c.classList.contains('opened')?'[ INSERT DISC ]':'[ OPEN CASE ]';$('.ps-leaf').dataset.hint=c.classList.contains('opened')?'Close Case':'Open Case'}};
insert=async function(){
 if(view===2||view===1){if(busy)return;const i=ch;if(!$('.ps-case')?.classList.contains('opened')){openCase();await sleep(620);if(!$('.ps-disc'))return}const d=$('.ps-disc');busy=true;sound('disc');await d.animate([{transform:'none'},{transform:'translateZ(80px) translateY(-26px) scale(1.13)',opacity:1,offset:.65},{transform:'translateY(-50px) scale(1.24)',opacity:0}],{duration:460,easing:'ease-in-out',fill:'forwards'}).finished;overlay.innerHTML='';document.body.dataset.open='';busy=false;ch=i;enter(i);return}
 return v6OriginalInsert();
};
walk=function(kind,r=0,s=0){
 if(kind!=='spaces'){v6OriginalWalk(kind,r,s);return}
 pp().innerHTML='<section class="v6-space-doc"><nav class="v6-space-nav" aria-label="空间项目章节"><span>RED REST / SPATIAL DESIGN</span><div><button onclick="v6SpaceJump(1)">前言</button><button onclick="v6SpaceJump(6)">分析</button><button onclick="v6SpaceJump(14)">图纸</button><button onclick="v6SpaceJump(21)">渲染</button></div></nav><div class="original-pdf-pages">'+v6Space.map((src,i)=>'<img id="space-page-'+(i+1)+'" width="2200" height="1238" '+(i?'loading="lazy"':'fetchpriority="high"')+' src="'+src+'" alt="RED REST 餐饮空间原稿第 '+(i+1)+' 页" onclick="imageLight(this.src,\'RED REST / PAGE '+(i+1)+'\')">').join('')+'</div></section>'
};
function v6SpaceJump(n){const target=document.getElementById('space-page-'+n),scroller=pp(),bar=document.querySelector('.v6-space-nav');if(!target||!scroller)return;const y=target.getBoundingClientRect().top-scroller.getBoundingClientRect().top+scroller.scrollTop-(bar?.offsetHeight||0);if(Math.abs(y-scroller.scrollTop)>scroller.clientHeight*3)scroller.scrollTop=y;else scroller.scrollTo({top:y,behavior:'smooth'})}
detail=function(){v6OriginalDetail();$('.v5-immersive')?.classList.add('v6-project-frame')};
guide=function(){v6OriginalGuide();const s=$('.v5-guide');s.classList.add('v6-guide');$('.v5-guide-heading').innerHTML='<small>SYS.V06 / CHANNEL DIRECTORY</small><h1>CHANNEL GUIDE<span> / 作品索引</span></h1>';$('.v5-guide-bottom').innerHTML='<span>SELECT / ENTER</span> <span>01 — 08 CHANNELS</span>'};
film=function(){
 main.innerHTML='<section class="v6-album"><div class="v6-album-meta"><span>ARCHIVE / CD-ROM</span><span>2026　·　COLLECTION 01</span></div><div class="v6-album-stage" tabindex="0" aria-label="拖动浏览八组光盘，点击选中，再点击开盒"><div class="v6-arc-line"></div><div class="v6-album-cases">'+v3order.map((i,k)=>'<button class="v6-arc-case" data-ch="'+i+'" data-k="'+k+'" aria-label="'+cfg.channels[i].title+' 光盘" data-hint="Check Case">'+v6Box(cfg.channels[i],'disc')+'</button>').join('')+'</div></div><div class="v6-rack-bottom"><div class="v6-current"><small id="v6-rack-num"></small><h1 id="v6-rack-title"></h1><span id="v6-rack-en"></span></div><div class="v6-rack-controls"><div class="v6-rack-ticks">'+v3order.map((i,j)=>'<button aria-label="选择 '+cfg.channels[i].title+'" data-k="'+j+'" onclick="v6Select('+j+')"><i></i><span>'+chNumber(i)+'</span></button>').join('')+'</div><span>← DRAG / SCROLL →</span></div><div class="v6-rack-action"><button onclick="showCase(v3order[v6LastRack])">[ CHECK CASE ↗ ]</button><div id="v6-rack-desc"></div></div></div></section>';
 v6Select(v6LastRack,false);
 const stage=$('.v6-album-stage');let x=0,last=0,lastWheel=0;
 stage.onpointerdown=e=>{v6Drag=true;v6SuppressClick=false;x=last=e.clientX};
 stage.onpointermove=e=>{if(!v6Drag)return;if(Math.abs(e.clientX-x)>9)v6SuppressClick=true;if(Math.abs(e.clientX-last)>Math.max(40,stage.clientWidth*.045)){v6Select(v6LastRack+(e.clientX<last?1:-1));last=e.clientX}};
 const end=()=>{v6Drag=false;setTimeout(()=>v6SuppressClick=false,170)};stage.onpointerup=end;stage.onpointercancel=end;stage.onpointerleave=end;
 stage.onwheel=e=>{e.preventDefault();if(performance.now()-lastWheel>105){v6Select(v6LastRack+((Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)>0?1:-1));lastWheel=performance.now()}};
 stage.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();v6Select(v6LastRack+(e.key==='ArrowRight'?1:-1))}else if(e.key==='Enter'&&e.target===stage)showCase(v3order[v6LastRack])};
 all('.v6-arc-case').forEach(b=>b.onclick=()=>{if(v6SuppressClick)return;const k=+b.dataset.k;if(k===v6LastRack)showCase(v3order[k]);else v6Select(k)});
};
function v6Select(index,sfx=true){
 const prev=v6LastRack;v6LastRack=(index+8)%8;const i=v3order[v6LastRack],p=cfg.channels[i];
 all('.v6-arc-case').forEach((el,k)=>{let d=k-v6LastRack;if(d>4)d-=8;if(d< -4)d+=8;let a=Math.abs(d);
 // staggered flowing arc: near-left rise, trailing right falls, actual perspective/thickness.
 const x=d*(a>2?12.7:15.5),y=d*6.7+1.6*a*a,z=-54*a-14*a*a;
 el.style.setProperty('--cx',x+'vw');el.style.setProperty('--cy',y+'vh');el.style.setProperty('--cz',z+'px');
 el.style.setProperty('--ay',(-21-d*13)+'deg');el.style.setProperty('--az',(-12+d*8.2)+'deg');el.style.setProperty('--ax',(11+d*4)+'deg');
 el.style.setProperty('--dim',String(Math.max(.42,1-a*.12)));el.style.zIndex=String(30-a);el.classList.toggle('selected',d===0);el.setAttribute('aria-pressed',String(d===0));el.style.pointerEvents=a>=4?'none':'auto';el.style.opacity=a>=4?.15:1;
 });
 all('.v6-rack-ticks button').forEach((b,k)=>b.classList.toggle('active',k===v6LastRack));
 $('#v6-rack-num').textContent='DISC '+chNumber(i)+' / 08';
 $('#v6-rack-title').textContent=p.title;$('#v6-rack-en').textContent=p.en+' / LI YUWEI';$('#v6-rack-desc').textContent=p.desc;
 if(sfx&&prev!==v6LastRack)sound('tick')
}
window.onpointermove=e=>{pointerEase.tx=e.clientX;pointerEase.ty=e.clientY;const h=e.target.closest('[data-hint]')?.dataset.hint||'';cursor.textContent=h;cursor.dataset.label=h;cursor.style.opacity=1;stagePan.tx=(e.clientX/innerWidth-.5)*9;stagePan.ty=(e.clientY/innerHeight-.5)*5};
go(0);





