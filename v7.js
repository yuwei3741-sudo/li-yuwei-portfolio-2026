/* V7 locked reference layout. Original supplied reference raster is untouched.
   Interactive surfaces are live HTML positioned in original 1344×756 coordinates. */
const V7_W=1344,V7_H=756,V7_PLATE='media/room-v7-reference.webp';
cfg.SCENE_BG=V7_PLATE;
cfg.zones={screen:[39.6,39.65,20.93,27.55],lid:[44.0,25.07,12.1,3.45],next:[49.55,72.9,2.0,3.1],prev:[47.45,72.9,2.0,3.1],shelf:[65.1,58.5,22.3,20.5]};
const v7OldClose=closeCase,v7OldShow=showCase,v7OldInsert=insert,v7OldEnter=enter;
let v7Bank=0,v7RackPos=0,v7RackTarget=0,v7RackIndex=0,v7RackRAF=null,v7PanelOpen='',v7LastHomeIndex=0,v7HoveredDisc=0;
function v7Rect(x,y,w,h){return 'left:'+(x/V7_W*100)+'%;top:'+(y/V7_H*100)+'%;width:'+(w/V7_W*100)+'%;height:'+(h/V7_H*100)+'%'}
function v7Patch(x,y,w,h,sx,sy){
 return '<span class="v7-photo-patch" aria-hidden="true" style="'+v7Rect(x,y,w,h)+';background-size:'+(V7_W/w*100)+'% '+(V7_H/h*100)+'%;background-position:'+(sx/(V7_W-w)*100)+'% '+(sy/(V7_H-h)*100)+'%"></span>'
}
function v7NavLinks(){return '<button onclick="go(0)" title="电视大厅">▣ 电视</button><button onclick="go(2)" title="CD 收藏架">◉ 光盘</button><button onclick="go(1)" title="节目单">▦ 节目单</button><button onclick="go(3)" title="关于我">◎ 关于我</button><button onclick="v7Panel(\'radio\')" title="电台 / 音效">⌁ 电台</button><button onclick="v7Panel(\'help\')" title="操作说明">?</button>'}
nav=function(){
 header.className='v7-nav'+(view===0?' v7-nav-hidden':'');header.innerHTML='<button class="v7-sub-brand" onclick="go(0)">△ LI YUWEI <i>// DESIGN PORTFOLIO</i></button><nav class="v7-navlinks">'+v7NavLinks()+'</nav>';
 const a=$('#v7-audio');if(a)a.textContent='[ AUDIO: '+(muted?'OFF':'ON')+' ]';const r=$('#v7-radio-state');if(r)r.textContent=muted?'SOUND OFF':'SOUND ON';
};
function v7HUDButton(id,x,y,w,h,text,fn,extra=''){return '<button id="'+id+'" class="v7-ref-hud '+extra+'" style="'+v7Rect(x,y,w,h)+'" onclick="'+fn+'">'+text+'</button>'}
function v7HomeHUD(){
 return '<div class="v7-home-hud">'+v7HUDButton('v7-logo',32,32,179,35,'△ LI YUWEI // PORTFOLIO','go(0)','v7-home-brand')+
 '<span class="v7-system" style="'+v7Rect(42,70,103,14)+'">SYS.V07 / 2026</span>'+
 v7HUDButton('v7-select',552,32,239,35,'[ SELECT A DISC TO PLAY ]','go(2)','v7-bracket')+
 v7HUDButton('v7-contacts',1079,32,108,35,'⌁ CONTACTS','go(3)')+
 v7HUDButton('v7-audio',1195,32,116,35,'[ AUDIO: '+(muted?'OFF':'ON')+' ]','mute()')+
 '<nav class="v7-home-links" aria-label="全部功能" style="'+v7Rect(1001,71,310,20)+'">'+v7NavLinks()+'</nav>'+
 v7HUDButton('v7-prompt',584,704,178,26,'Press start to explore.','go(2)','v7-prompt')+
 '<div class="v7-disc-count" style="'+v7Rect(1200,691,111,39)+'"><span id="v6-count">'+chNumber(v3order[v7Bank*4])+' / 08 DISCS</span><div class="v7-bar"><i id="v6-count-line"></i></div></div>'+
 '<div class="v7-bank" style="'+v7Rect(1111,694,82,31)+'"><button aria-label="上一组光盘" onclick="v7SetBank(-1)">‹</button><span id="v7-bank-label">'+(v7Bank+1)+'/2</span><button aria-label="下一组光盘" onclick="v7SetBank(1)">›</button></div></div>';
}
home=function(){
 homeV4Base();const st=$('.v3-stage');st.classList.add('v5-room','v7-room');
 all('.shelf-cover,.ps-cover-preview').forEach(n=>n.remove());
 $('#shelf').className='zone shelf v7-shelf';Object.assign($('#shelf').style,{left:'0',top:'0',width:'100%',height:'100%'});
 // Only the small demonstration tooltip is concealed with nearby real walnut
 // texture on the web layer. The room and its entire optical geometry remain intact.
 st.insertAdjacentHTML('afterbegin',v7Patch(909,436,70,28,909,401));
 st.insertAdjacentHTML('beforeend','<svg class="v7-photo-cable" aria-hidden="true" viewBox="0 0 1344 756" preserveAspectRatio="none"><path class="v7-wire-shadow" d="M636 296 Q633 348 627 404 Q621 459 598 509"/><path class="v7-wire-core" d="M636 296 Q633 348 627 404 Q621 459 598 509"/><path class="v7-wire-highlight" d="M635 296 Q632 348 626 404 Q620 459 597 509"/></svg>'+v7HomeHUD()+'<div class='+String.fromCharCode(34)+'v7-native-disc-hint'+String.fromCharCode(34)+' style='+String.fromCharCode(34)+v7Rect(982,391,92,42)+String.fromCharCode(34)+'><span id='+String.fromCharCode(34)+'v7-hint-number'+String.fromCharCode(34)+'>DISC // 01</span><button onclick='+String.fromCharCode(34)+'showCase(v7HoveredDisc)'+String.fromCharCode(34)+' data-hint='+String.fromCharCode(34)+'Check Case'+String.fromCharCode(34)+'>Check Case</button></div>'); const ml=document.querySelector('.mobile-library');if(ml)ml.insertAdjacentHTML('afterbegin','<nav class='+String.fromCharCode(34)+'v7-mobile-nav'+String.fromCharCode(34)+'>'+v7NavLinks()+'</nav>');
 // Native screen/console zones occupy precisely the photographed devices.
 $('#screen').dataset.hint='Focus Screen';$('#lid').dataset.hint='Check Case';$('#next').dataset.hint='Next Channel';$('#prev').dataset.hint='Previous Channel';
 v7Bank=Math.floor(Math.max(0,v3order.indexOf(ch))/4);v7DrawShelf();display();
};
const v7CaseSlots=[
 [876,462,143,128,2.7],[932,454,143,127,2.8],[989,446,136,128,3.4],[1049,445,124,126,3.8]
];
function v7DrawShelf(){
 const s=$('#shelf');if(!s)return;
 s.innerHTML=v7CaseSlots.map((a,j)=>{let i=v3order[v7Bank*4+j];const p=cfg.channels[i];return '<button class="v6-table-case v7-case" data-ch="'+i+'" data-hint="Check Case" aria-label="光盘 '+chNumber(i)+' '+p.title+'" style="'+v7Rect(a[0],a[1],a[2],a[3])+';--lean:'+a[4]+'deg;z-index:'+(14-j)+'" onclick="showCase('+i+')"><img src="'+p.cover+'" alt="'+p.title+'" draggable="false"><span class="v7-case-edge"></span><span class="v7-case-flare"></span></button>'}).join('');
 all('.v7-case').forEach(el=>{el.onpointerenter=()=>v7HoverDisc(+el.dataset.ch);el.onfocus=()=>v7HoverDisc(+el.dataset.ch)});
 $('#v7-bank-label').textContent=(v7Bank+1)+'/2';v7HoverDisc(v3order[v7Bank*4]);
}
function v7HoverDisc(i){v7HoveredDisc=i;const n=document.getElementById('v7-hint-number');if(n)n.textContent='DISC // '+chNumber(i);v6Counter(i)} function v7SetBank(d){if(busy||overlay.childElementCount)return;v7Bank=(v7Bank+d+2)%2;ch=v3order[v7Bank*4];v7DrawShelf();sound('tick');if(playing){display();v5SignalSwitch($('#screen'),280)}}
display=function(){
 clearInterval(carousel);const s=$('#screen');if(!s)return;s.querySelector('.signal')?.remove();s.classList.toggle('v7-playing',playing);
 if(playing)s.insertAdjacentHTML('beforeend','<div class="signal"><div class="program v7-tv-image"><img src="'+previewSources[ch]+'" alt="'+current().title+'"></div><div class="v7-tv-osd"><span>PLAY ▷</span><span>CH '+chNumber(ch)+'</span></div><div class="v5-scan"></div></div>');
 s.setAttribute('aria-label',playing?'进入 '+current().title:'点击电视进入作品');$('.v7-room')?.classList.toggle('v7-signal-active',playing);
 v6Counter(ch)
};
const v7OriginalTune=tune;
tune=function(i){v7OriginalTune(i);if(view===0){const n=Math.floor(v3order.indexOf(ch)/4);if(n!==v7Bank){v7Bank=n;v7DrawShelf()}v6Counter(ch)}};
showCase=function(i){v7OldShow(i);if($('.ps-case')){const sh=$('.ps-shade');sh.classList.add('v7-open-shade');if(view===2)sh.classList.add('v7-isolated');const action=$('.ps-action');action.textContent='[ OPEN CASE ]';$('.ps-leaf').dataset.hint='Open Case'}};
insert=async function(){await v7OldInsert();cursor.textContent='';cursor.dataset.label='';cursor.style.opacity=0}; closeCase=function(){v7OldClose();v7PanelOpen='';if(!busy&&view===0)nav()};
function v7Panel(which){
 if(busy||overlay.childElementCount)return;
 v7PanelOpen=which;document.body.dataset.open='v7-panel';
 const radio=which==='radio';
 overlay.innerHTML='<div class="v7-panel-shade" onclick="if(event.target===this)closeCase()"><section class="v7-panel" role="dialog" aria-label="'+(radio?'电台及音效':'帮助')+'"><button class="v7-panel-close" onclick="closeCase()" aria-label="关闭">×</button><small>LI YUWEI / SYSTEM MENU</small><h2>'+(radio?'RADIO / 电台':'操作说明')+'</h2>'+(radio?'<p>电台声音与频道控制</p><button class="v7-panel-btn" id="v7-radio-state" onclick="mute()">'+(muted?'SOUND OFF':'SOUND ON')+'</button><div class="v7-panel-channel"><button onclick="v7RadioChannel(-1)">‹</button><span id="v7-radio-channel">CH '+chNumber(ch)+' / '+current().title+'</span><button onclick="v7RadioChannel(1)">›</button></div><p class="v7-panel-note">保留 CRT 环境声、机械开合及换台音效，不添加参考视频配乐。</p>':'<ol><li>大厅：点击右侧真实光盘盒，开盒后放入 PS1；点击电视屏幕进入作品。</li><li>左右箭头可切换两组光盘，全部 8 个项目也能在节目单查看。</li><li>光盘收藏：拖动、滚动或方向键浏览；点击选中的 CD 盒打开。</li><li>ESC 或关闭按钮退回。</li></ol>')+'</section></div>';
}
function v7RadioChannel(d){ch=v3order[(v3order.indexOf(ch)+d+8)%8];const el=$('#v7-radio-channel');if(el)el.textContent='CH '+chNumber(ch)+' / '+current().title;sound('tick');if(view===0){v7Bank=Math.floor(v3order.indexOf(ch)/4);v7DrawShelf();playing=true;display()}}
function v7GalleryCaption(k){
 const p=cfg.channels[v3order[k]];$('#v7-rack-num').textContent='DISC '+chNumber(v3order[k])+' / 08';$('#v7-rack-title').textContent=p.title;$('#v7-rack-en').textContent=p.en+' / 2026';$('#v7-rack-desc').textContent=p.desc;
 all('.v7-track-step').forEach((b,i)=>b.classList.toggle('on',i===k));
}
function v7IsMobileArchive(){
 if(matchMedia('(pointer:coarse)').matches||Math.min(innerWidth,innerHeight)<600)return true;
 try{return ['rotated','landscape'].includes(window.parent.document.body.dataset.orientation)}catch{return false}
}
let v7GalleryNodes=[],v7LastFrame=0,v7LastRendered=NaN,v7UpgradeTimer=0,v7UpgradeKey='';
function v7UpgradeVisible(){
 const k=v7RackIndex,node=v7GalleryNodes[k],i=v3order[k];if(!node||!node.isConnected)return;
 const key=String(i);if(v7UpgradeKey===key)return;v7UpgradeKey=key;
 const imgs=node.querySelectorAll('img');['cover','disc'].forEach((kind,j)=>{const img=imgs[j];if(!img||img.dataset.hd==='1')return;const full=new Image();full.decoding='async';full.fetchPriority='low';full.onload=()=>{if(img.isConnected){img.src=full.src;img.dataset.hd='1'}};full.src='media/archive-mobile/'+kind+'-'+i+'.webp'});
}
function v7QueueUpgrade(){clearTimeout(v7UpgradeTimer);v7UpgradeTimer=setTimeout(v7UpgradeVisible,180)}
function v7WakeGallery(){
 if(v7RackRAF!==null||document.hidden||!$('.v7-gallery'))return;
 v7RackRAF=requestAnimationFrame(v7GalleryFrame);
}
function v7ArchiveBox(i){
 const p=cfg.channels[i];
 return v6Box({...p,cover:'media/archive-mobile/cover-'+i+'.webp',disc:'media/archive-mobile/disc-'+i+'.webp'},'disc').replaceAll('<img src=','<img decoding="async" src=');
}
function v7RackPick(k){
 let d=k-(Math.round(v7RackTarget)%8+8)%8;if(d>4)d-=8;if(d< -4)d+=8;v7RackTarget=Math.round(v7RackTarget)+d;v7RackIndex=k;v6LastRack=k;v7GalleryCaption(k);sound('tick');v7WakeGallery()
}
function v7RackAdvance(d){v7RackTarget=Math.round(v7RackTarget)+d;const k=(Math.round(v7RackTarget)%8+8)%8;v7RackIndex=k;v6LastRack=k;v7GalleryCaption(k);sound('tick');v7WakeGallery()}
function v7GalleryFrame(now=performance.now()){
 v7RackRAF=null;
 const gallery=$('.v7-gallery');if(!gallery||document.hidden)return;
 const mobile=gallery.classList.contains('v7-lite');
 const elapsed=v7LastFrame?Math.min(48,Math.max(8,now-v7LastFrame)):16.667;
 v7LastFrame=now;
 const easing=1-Math.pow(mobile ? .79 : .88,elapsed/16.667);
 v7RackPos+=(v7RackTarget-v7RackPos)*easing;
 if(Math.abs(v7RackTarget-v7RackPos)<(mobile ? .008 : .0009))v7RackPos=v7RackTarget;
 const chosen=(Math.round(v7RackPos)%8+8)%8;
 if(chosen!==v7RackIndex){v7RackIndex=chosen;v6LastRack=chosen;v7GalleryCaption(chosen)}
 // Never repaint a settled carousel; only transforms/opacity change on touch screens.
 if(v7RackPos!==v7LastRendered){
  v7LastRendered=v7RackPos;
  v7GalleryNodes.forEach((el,k)=>{
   const d=((k-v7RackPos+4)%8+8)%8-4,a=Math.abs(d);
   const x=d*(d<0?11.9:13.4)+Math.sin(d*.61)*1.7, y=d*4.7+.91*d*d,z=90*Math.exp(-a*4)-a*70-18*a*a;
   const ay=-11+Math.min(62,a*(d<0?15:13))*(d<0?-1:1),az=-16+d*7,ax=9+d*3.7;
   const fade=Math.max(0,Math.min(1,(4-a)*2.7)),brightness=Math.max(.5,1-a*.115);
   el.style.transform='translate(-50%,-50%) translate3d('+x+'vw,'+y+'vh,'+z+'px) rotateX('+ax+'deg) rotateY('+ay+'deg) rotateZ('+az+'deg)';
   el.style.opacity=String(mobile?fade*brightness:fade);
   if(!mobile)el.style.filter='brightness('+brightness+') drop-shadow(0 14px 13px #0009)';
   el.style.zIndex=String(100-Math.round(a*12));
   const selected=a<.5;
   if(el.classList.contains('selected')!==selected){el.classList.toggle('selected',selected);el.setAttribute('aria-pressed',String(selected))}
   else if(!el.hasAttribute('aria-pressed'))el.setAttribute('aria-pressed',String(selected));
   el.style.pointerEvents=a>3.65?'none':'auto';
  });
 }
 const moving=v7RackTarget!==v7RackPos;
 gallery.classList.toggle('v7-moving',moving);
 if(moving){clearTimeout(v7UpgradeTimer);v7WakeGallery()}else{v7LastFrame=0;v7QueueUpgrade()}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){v7LastFrame=0;v7WakeGallery()}});
film=function(){
 if(v7RackRAF!==null)cancelAnimationFrame(v7RackRAF);
 clearTimeout(v7UpgradeTimer);v7UpgradeKey='';v7RackRAF=null;v7LastFrame=0;v7LastRendered=NaN;
 v7RackPos=v7RackTarget=v6LastRack;v7RackIndex=v6LastRack;
 main.innerHTML='<section class="v6-album v7-gallery'+(v7IsMobileArchive()?' v7-lite':'')+'"><div class="v7-gallery-heading"><span>CD ARCHIVE</span><b>08 / COLLECTION</b></div><div class="v7-carousel" tabindex="0" aria-label="拖动或滚轮浏览光盘，点击当前光盘打开"><div class="v7-arc-track"></div><div class="v7-arc-cases">'+v3order.map((i,k)=>'<button class="v6-arc-case v7-arc-case" data-k="'+k+'" data-ch="'+i+'" data-hint="Check Case" aria-label="'+cfg.channels[i].title+' CD">'+v7ArchiveBox(i)+'</button>').join('')+'</div></div><div class="v7-gallery-bottom"><div class="v7-selected"><small id="v7-rack-num"></small><h1 id="v7-rack-title"></h1><span id="v7-rack-en"></span></div><div class="v7-gallery-rail"><div class="v7-rail-row"><button class="v7-round" onclick="v7RackAdvance(-1)" aria-label="上一张">←</button><div class="v7-rail-ticks">'+v3order.map((i,k)=>'<button class="v7-track-step" data-k="'+k+'" onclick="v7RackPick('+k+')" aria-label="'+cfg.channels[i].title+'"><i></i><small>'+chNumber(i)+'</small></button>').join('')+'</div><button class="v7-round" onclick="v7RackAdvance(1)" aria-label="下一张">→</button></div><span>DRAG / SCROLL　·　CD COLLECTION</span></div><div class="v7-gallery-desc"><button onclick="showCase(v3order[v7RackIndex])">[ CHECK CASE ↗ ]</button><p id="v7-rack-desc"></p></div></div></section>';
 v7GalleryNodes=all('.v7-arc-case');v7GalleryCaption(v7RackIndex);v7GalleryFrame();
 const stage=$('.v7-carousel');let down=false,x=0,startX=0,startT=0,draggedNow=false,lastTime=0,blockClickUntil=0,wheelTimer;
 stage.onpointerdown=e=>{if(busy||overlay.childElementCount)return;down=true;draggedNow=false;startX=x=e.clientX;startT=v7RackTarget;lastTime=performance.now()};
 stage.onpointermove=e=>{if(!down)return;const dx=e.clientX-startX;if(Math.abs(dx)>7)draggedNow=true;if(draggedNow){v7RackTarget=startT-dx/Math.max(85,stage.clientWidth*.14);x=e.clientX;if(e.pointerType==='touch'&&!stage.hasPointerCapture(e.pointerId)){try{stage.setPointerCapture(e.pointerId)}catch{}};v7WakeGallery()}};
 function finish(){if(!down)return;down=false;if(draggedNow){v7RackTarget=Math.round(v7RackTarget);blockClickUntil=performance.now()+180;sound('tick');v7WakeGallery()}}
 stage.onpointerup=finish;stage.onpointerleave=finish;stage.onpointercancel=finish;
 stage.onwheel=e=>{e.preventDefault();if(overlay.childElementCount)return;const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;v7RackTarget+=Math.max(-1.25,Math.min(1.25,delta/145));v7WakeGallery();clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>{if(!stage.isConnected)return;v7RackTarget=Math.round(v7RackTarget);sound('tick');v7WakeGallery()},110)};
 stage.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();v7RackAdvance(e.key==='ArrowRight'?1:-1)}else if(e.key==='Enter'&&e.target===stage){e.preventDefault();showCase(v3order[v7RackIndex])}};
 all('.v7-arc-case').forEach(el=>{el.onclick=()=>{if(performance.now()<blockClickUntil)return;const k=+el.dataset.k;if(k===v7RackIndex&&Math.abs(v7RackTarget-v7RackPos)<.7)showCase(v3order[k]);else v7RackPick(k)}});
};
const v7PreviousGo=go;
go=function(i){
 if(i!==2){
  if(v7RackRAF!==null)cancelAnimationFrame(v7RackRAF);
  clearTimeout(v7UpgradeTimer);v7UpgradeKey='';v7RackRAF=null;v7LastFrame=0;v7GalleryNodes=[];v7LastRendered=NaN;
 }
 return v7PreviousGo(i);
};
window.onpointermove=e=>{pointerEase.tx=e.clientX;pointerEase.ty=e.clientY;const h=e.target.closest('[data-hint]')?.dataset.hint||'';cursor.textContent=h;cursor.dataset.label=h;cursor.style.opacity=1;stagePan.tx=0;stagePan.ty=0};
go(0);


