/* V5 — reference-led: B's quiet photographic room + A's editorial channel navigation.
   Keeps V4's original artwork channels, book, poster, clothing and PDF layout. */
cfg.zones={screen:[33.15,29.55,28.35,36.55],lid:[57.82,81.27,10.5,5.4],next:[64.45,39.3,4.28,7.7],prev:[64.45,49.2,4.28,7.7],shelf:[25.6,80.7,22.3,11.8]};
const v5HomeBase=home, v5ShowBase=showCase, v5OpenBase=openCase, v5DetailBase=detail;
let firstV5Boot=true, lastV5Preview=-1, tuneToken=0, pointerEase={x:0,y:0,tx:0,ty:0},stagePan={x:0,y:0,tx:0,ty:0};
const previewSources=['media/h0.webp','media/original/page-11.webp','media/original/page-04.webp','media/book/cover-preview.webp','media/original/page-22.webp','media/kv/a29-0.webp','media/p34.webp','media/spaces/a35-3.webp'];
function chNumber(i){return String(v3discIds[i]).padStart(2,'0')}
function v5Entry(i){return {p:cfg.channels[i],n:chNumber(i),src:previewSources[i]}}
function navItem(i,label,tip){return '<button class="'+(view===i?'active':'')+'" title="'+tip+'" aria-label="'+tip+'" onclick="go('+i+')">'+label+'</button>'}
nav=function(){header.innerHTML='<button class="v5-logo" onclick="go(0)" aria-label="返回电视大厅"><span class="v5-logo-dot"></span><b>LI YUWEI</b><i>DESIGN ARCHIVE / 2026</i></button><nav class="v5-nav" aria-label="导航">'+navItem(0,'TV','电视大厅')+navItem(1,'CHANNELS','节目单')+navItem(2,'FILM','胶卷档案')+navItem(3,'CONTACT','关于我')+'<button title="音效开关" aria-label="音效开关" onclick="mute()"><i class="sound-dot"></i>SOUND '+(muted?'OFF':'ON')+'</button></nav>'};
home=function(){
 v5HomeBase();const st=$('.v3-stage');st.classList.remove('v4-room');st.classList.add('v5-room');
 all('.room-wall-repair,.room-tv-edge,.console-low,.room-v4-shade').forEach(n=>n.remove());
 st.insertAdjacentHTML('afterbegin','<div class="v5-wall"></div><div class="v5-side left"><div class="v5-shelf-line top"></div><div class="v5-shelf-line bottom"></div><div class="v5-tapes"></div><div class="v5-plant"></div></div><div class="v5-side right"><div class="v5-shelf-line top"></div><div class="v5-shelf-line bottom"></div><div class="v5-wallprint"><img src="media/h7.webp" alt=""></div><div class="v5-records"></div></div><div class="v5-cabinet"><div class="v5-cabinet-top"></div><div class="v5-cabinet-interior"></div><div class="v5-cabinet-bottom"></div></div><div class="v5-tv-photo" aria-hidden="true"></div><div class="v5-console-photo" aria-hidden="true"></div><div class="v5-controller-photo" aria-hidden="true"></div><div class="v5-room-light"></div>');
 // OSD and photo screen region remain separate, so only the CRT signal moves.
 $('#screen').classList.add('v5-signal');$('#screen').dataset.hint='FOCUS SCREEN';$('#lid').dataset.hint='OPEN CASE';$('#next').dataset.hint='CH +';$('#prev').dataset.hint='CH −';
 all('.slim-case').forEach((el,k)=>{const i=v3order[k];el.dataset.hint=cfg.channels[i].title;el.dataset.ch=String(i);el.removeAttribute('title')});
 st.insertAdjacentHTML('beforeend','<div class="v5-edge left">LI YUWEI　/　PERSONAL ARCHIVE</div><div class="v5-edge right">PLAY THE ARCHIVE　·　2026</div><div class="v5-room-footer"><small>01 — 08　/　SELECT A DISC</small><span>TURN THE DIAL　·　CHANGE CHANNEL</span></div>');
 if(firstV5Boot){firstV5Boot=false;bootV5($('#screen'))}
};
display=function(){
 clearInterval(carousel);const s=$('#screen');if(!s)return;s.querySelector('.signal')?.remove();
 const selected=cfg.channels[ch];const content=playing?'<div class="program v5-preview-image"><img src="'+previewSources[ch]+'" alt="'+selected.title+'"></div>':'<div class="v5-standby"></div>';
 s.insertAdjacentHTML('beforeend','<div class="signal">'+content+'<div class="v5-scan"></div><div class="osd v5-osd"><b>PLAY ▷</b><b>SP</b><b>CH'+chNumber(ch)+'</b><span>'+(playing?selected.title+'　↗':'············')+'</span></div></div>');
 s.setAttribute('aria-label',playing?'进入 '+selected.title:'点击电视预览当前频道');
};
function bootV5(el){if(!el)return;const layer=document.createElement('div');layer.className='v5-boot';layer.innerHTML='<i class="v5-boot-point"></i><div class="v5-boot-line"></div><div class="v5-boot-snow"></div><div class="v5-boot-bars"></div>';el.append(layer);setTimeout(()=>layer.remove(),1660)}
function v5SignalSwitch(el,ms=340){if(!el)return;const t=document.createElement('div');t.className='v5-tracking';t.innerHTML='<i></i><i></i><i></i>';el.append(t);el.classList.remove('v5-tuning');void el.offsetWidth;el.classList.add('v5-tuning');setTimeout(()=>{t.remove();el.classList.remove('v5-tuning')},ms);sound('snow')}
tune=function(i){if(busy)return;const index=v3order.indexOf(ch);ch=i===ch+1?v3order[(index+1)%8]:i===ch-1?v3order[(index+7)%8]:(i+8)%8;playing=true;display();sound('tick');v5SignalSwitch($('#screen'),360)};
showCase=function(i){
 if(busy||overlay.childElementCount)return;const origin=$('.slim-case[data-ch="'+i+'"]')?.getBoundingClientRect();v5ShowBase(i);const c=$('.ps-case');if(!c)return;const sheet=$('.ps-shade');sheet.classList.add('v5-case-shade');c.getAnimations().forEach(a=>a.cancel());const rect=c.getBoundingClientRect(),dx=origin?origin.x+origin.width/2-rect.x-rect.width/2:0,dy=origin?origin.y+origin.height/2-rect.y-rect.height/2:innerHeight*.25;
 c.animate([{transform:'translate('+dx+'px,'+dy+'px) scale(.18) rotateY(-30deg) rotateZ(-4deg)',opacity:.3},{transform:'translate(0,0) scale(1) rotateY(0) rotateZ(0)',opacity:1}],{duration:650,easing:'cubic-bezier(.19,.72,.18,1)'});$('.ps-leaf').dataset.hint='OPEN CASE';$('.ps-disc').dataset.hint='INSERT DISC';sound('case');
 const p=current();$('.ps-action').insertAdjacentHTML('beforebegin','<div class="v5-case-info"><span>CH '+chNumber(ch)+' / '+p.en+'</span><b>'+p.title+'</b></div>');
};
openCase=function(){const c=$('.ps-case');if(!c)return;const willOpen=!c.classList.contains('opened');v5OpenBase();sound(willOpen?'open':'close')};
insert=async function(){
 if(busy||!$('.ps-disc'))return;const lid=$('#lid');if(!lid){closeCase();enter(ch);return}
 if(!$('.ps-case').classList.contains('opened')){openCase();await sleep(620);if(!$('.ps-disc'))return}
 busy=true;const version0=version,disc=$('.ps-disc'),r=disc.getBoundingClientRect(),b=lid.getBoundingClientRect(),cx=b.x+b.width*.5,cy=b.y+b.height*.64;
 const fly=document.createElement('img');fly.src=current().disc;fly.className='ps-flying v5-flying';Object.assign(fly.style,{left:(r.x+r.width/2)+'px',top:(r.y+r.height/2)+'px',width:r.width+'px',height:r.height+'px'});overlay.append(fly);disc.style.visibility='hidden';
 // A brief lift, the physical case recedes, then the lid opens. No wild spin.
 sound('case');$('.ps-shade').classList.add('vanish');lid.classList.add('loading');sound('open');await sleep(260);
 const sx=b.width*.82/r.width,sy=b.height*.84/r.height,dx=cx-r.x-r.width/2,dy=cy-r.y-r.height/2;
 const pose=(x,y,a,c,ang=0)=>'translate(-50%,-50%) translate('+x+'px,'+y+'px) scale('+a+','+c+') rotateZ('+ang+'deg)';
 await fly.animate([{transform:pose(0,0,1,1)},{transform:pose(dx*.28,dy*.18-26,.78,.72,-12),offset:.28},{transform:pose(dx,dy-b.height*.53,sx,sy*1.18,0),offset:.80},{transform:pose(dx,dy,sx,sy,0)}],{duration:980,easing:'cubic-bezier(.3,0,.24,1)',fill:'forwards'}).finished;
 if(version!==version0)return;lid.querySelector('.disc-well').style.setProperty('--loaded','url('+current().disc+')');lid.classList.add('loaded');fly.remove();sound('disc');await sleep(190);lid.classList.remove('loading');await sleep(520);sound('close');await sleep(160);if(version!==version0)return;
 lid.classList.remove('loaded');overlay.innerHTML='';document.body.dataset.open='';busy=false;playing=true;display();sound('read');v5SignalSwitch($('#screen'),410);
};
enter=async function(i){
 if(busy||calibrate)return;busy=true;ch=i;const token=version,stage=$('.v5-room'),screen=$('#screen');
 if(stage&&screen){const r=screen.getBoundingClientRect(),s=stage.getBoundingClientRect();if(!playing){playing=true;display();v5SignalSwitch(screen,280);await sleep(300)}else sound('tick');
 const scale=Math.max(innerWidth/r.width,innerHeight/r.height)*.98;stage.style.transition='none';
 const a=stage.animate([{transform:'none',filter:'brightness(1)'},{transform:'scale('+scale+')',transformOrigin:(r.x-s.x+r.width/2)+'px '+(r.y-s.y+r.height/2)+'px',filter:'brightness(.92)'}],{duration:740,easing:'cubic-bezier(.45,.03,.21,1)',fill:'forwards'});await a.finished;
 }else {const m=$('.v5-guide-monitor')||$('.v5-film-frame.active');if(m){const r=m.getBoundingClientRect();const s=Math.max(innerWidth/r.width,innerHeight/r.height);await m.animate([{transform:'none',opacity:1},{transform:'scale('+Math.min(2.3,s)+')',opacity:.4}],{duration:310,easing:'ease-in',fill:'forwards'}).finished}}
 if(token===version){sound('read');go(i<0?3:4)}
};
back=function(){if(view===4){const c=$('.v3-crt');if(c&&!busy){busy=true;sound('tick');c.animate([{filter:'brightness(1)',opacity:1,transform:'scale(1)'},{filter:'brightness(.4)',opacity:.1,transform:'scale(.88)'}],{duration:280,easing:'ease-in',fill:'forwards'}).finished.then(()=>{busy=false;playing=true;go(0);playing=true;display()});return}}playing=false;go(0)};
detail=function(){v5DetailBase();const crt=$('.v3-crt');if(!crt)return;crt.classList.add('v5-immersive');crt.insertAdjacentHTML('beforeend','<div class="v5-channel-tab">CH '+chNumber(ch)+'</div>');crt.animate([{opacity:.5,transform:'scale(.975)'},{opacity:1,transform:'scale(1)'}],{duration:340,easing:'cubic-bezier(.2,.7,.2,1)'});};
let guideSelection=0;
guide=function(){
 main.innerHTML='<section class="v5-guide"><div class="v5-guide-heading"><span>LI YUWEI / TV ARCHIVE</span><h1>电视<span>节目单</span><i>✦</i></h1><small>CHANNEL GUIDE　/　01 — 08</small></div><div class="v5-guide-grid"><div class="v5-channel-list">'+v3order.map(i=>{const e=v5Entry(i);return '<button class="v5-channel-row" data-ch="'+i+'" onclick="v5GuideSelect('+i+')" aria-label="'+e.p.title+'"><code>CH '+e.n+'</code><b>'+e.p.title+'</b><small>'+e.p.en+'</small><span>↗</span></button>'}).join('')+'</div><div class="v5-guide-right"><div class="v5-guide-tv"><div class="v5-guide-monitor"><img></div><i class="v5-guide-dial"></i><i class="v5-guide-dial bottom"></i></div><div class="v5-guide-caption"><span id="guide-id"></span><b id="guide-title"></b></div><button class="v5-guide-enter" onclick="enter(guideSelection)">进入频道　↗</button></div></div><div class="v5-guide-bottom">TV ARCHIVE　/　2026 <span>选择频道 → 点击进入</span></div></section>';
 v5GuideSelect(ch,false);all('.v5-channel-row').forEach(el=>el.onpointerenter=e=>{if(e.pointerType==='mouse')v5GuideSelect(+el.dataset.ch)})
};
function v5GuideSelect(i,fx=true){if(i===guideSelection&&fx&&$('.v5-channel-row.active'))return;guideSelection=i;ch=i;const e=v5Entry(i);all('.v5-channel-row').forEach(el=>el.classList.toggle('active',+el.dataset.ch===i));$('.v5-guide-monitor img').src=e.src;$('.v5-guide-monitor img').alt=e.p.title;$('#guide-id').textContent='CH '+e.n+' / '+e.p.en;$('#guide-title').textContent=e.p.title;if(fx){sound('tick');v5SignalSwitch($('.v5-guide-monitor'),230)}}
film=function(){
 main.innerHTML='<section class="v5-film-page"><div class="v5-film-heading"><small>LI YUWEI　/　35MM ARCHIVE</small><h1>PLAY THE ARCHIVE<span> / 作品胶卷</span></h1><p>拖动胶卷，选择你的频道。</p></div><div class="v5-film-reel"><div class="v5-reel-cap"><b>35</b><small>ARCHIVE<br>2026</small></div><div class="v5-film-window" tabindex="0" aria-label="胶卷作品"><div class="v5-film-strip">'+v3order.map((i,j)=>{const e=v5Entry(i);return '<button class="v5-film-frame" data-ch="'+i+'" aria-label="'+e.p.title+'" style="--angle:'+[-3,2,1,-2,2,-1,3,0][j]+'deg" onclick="v5FilmOpen('+i+')"><small>CH '+e.n+'</small><img src="'+e.src+'" alt="'+e.p.title+'"><b>'+e.p.title+'</b></button>'}).join('')+'</div></div></div><div class="v5-film-footer"><button onclick="v5FilmMove(-1)" aria-label="上一组">←</button><span>DRAG / SCROLL TO EXPLORE</span><button onclick="v5FilmMove(1)" aria-label="下一组">→</button></div></section>';
 const r=$('.v5-film-window');let down=false,x=0,sl=0;dragged=false;r.onpointerdown=e=>{down=true;dragged=false;x=e.clientX;sl=r.scrollLeft};r.onpointermove=e=>{if(!down)return;if(Math.abs(e.clientX-x)>6){dragged=true;r.scrollLeft=sl+x-e.clientX}};r.onpointerup=r.onpointercancel=r.onpointerleave=()=>{down=false;setTimeout(()=>dragged=false,180)};r.onwheel=e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();r.scrollLeft+=e.deltaY}};r.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();v5FilmMove(e.key==='ArrowLeft'?-1:1)}};all('.v5-film-frame').forEach(b=>b.onpointerenter=()=>{if(!down){all('.v5-film-frame').forEach(x=>x.classList.remove('active'));b.classList.add('active')}})
};
function v5FilmMove(d){const r=$('.v5-film-window');if(r){sound('tick');r.scrollBy({left:d*r.clientWidth*.72,behavior:'smooth'})}}
function v5FilmOpen(i){if(dragged)return;const el=$('.v5-film-frame[data-ch="'+i+'"]');all('.v5-film-frame').forEach(e=>e.classList.remove('active'));el?.classList.add('active');enter(i)}
about=function(){main.innerHTML='<section class="v5-about"><small>PERSONAL ARCHIVE / 2026</small><h1>LI<br>YUWEI<i>✦</i></h1><div class="v5-about-line"></div><h2>李堉炜</h2><p>'+cfg.bio+'</p><div class="v5-about-tags">'+cfg.tags.map(t=>'<span>'+t+'</span>').join('')+'</div><a href="mailto:'+cfg.email+'">'+cfg.email+'　↗</a><a href="tel:'+cfg.phone.replace(/\s/g,'')+'">'+cfg.phone+'　↗</a></section>'};
window.onpointermove=e=>{pointerEase.tx=e.clientX;pointerEase.ty=e.clientY;const h=e.target.closest('[data-hint]')?.dataset.hint||'';cursor.textContent=h;cursor.style.opacity=1;stagePan.tx=(e.clientX/innerWidth-.5)*15;stagePan.ty=(e.clientY/innerHeight-.5)*9};
function v5CursorLoop(){pointerEase.x+=(pointerEase.tx-pointerEase.x)*.23;pointerEase.y+=(pointerEase.ty-pointerEase.y)*.23;cursor.style.transform='translate('+pointerEase.x+'px,'+pointerEase.y+'px) translate(-50%,-50%)';stagePan.x+=(stagePan.tx-stagePan.x)*.07;stagePan.y+=(stagePan.ty-stagePan.y)*.07;const st=$('.v5-room');if(st&&!busy&&!calibrate&&!overlay.childElementCount){st.style.transform='translate3d('+stagePan.x+'px,'+stagePan.y+'px,0) scale(1.013)';st.style.setProperty('--layer-x',stagePan.x*.25+'px');st.style.setProperty('--layer-y',stagePan.y*.16+'px');}requestAnimationFrame(v5CursorLoop)}requestAnimationFrame(v5CursorLoop);
// WebAudio is the existing user-requested procedural method. Quiet mechanical foley, no reference soundtrack.
let v5Hum=null;
sound=function(kind){
 if(muted||(!audio&&!navigator.userActivation.hasBeenActive))return;try{audio??=new AudioContext();audio.resume()}catch{return}
 const t=audio.currentTime; if(!v5Hum){const b=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;const source=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();source.buffer=b;source.loop=true;f.type='lowpass';f.frequency.value=150;g.gain.value=.003;source.connect(f).connect(g).connect(audio.destination);source.start();v5Hum=source;}
 function sndNoise(duration,hz,amp,delay=0,type='bandpass',q=.72){let b=audio.createBuffer(1,Math.ceil(audio.sampleRate*duration),audio.sampleRate),data=b.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;let o=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();o.buffer=b;f.type=type;f.frequency.value=hz;f.Q.value=q;g.gain.setValueAtTime(.0001,t+delay);g.gain.exponentialRampToValueAtTime(amp,t+delay+.007);g.gain.exponentialRampToValueAtTime(.0001,t+delay+duration);o.connect(f).connect(g).connect(audio.destination);o.start(t+delay);o.stop(t+delay+duration)}
 function tap(freq,len,amp,delay=0){let o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.setValueAtTime(freq,t+delay);o.frequency.exponentialRampToValueAtTime(freq*.35,t+delay+len);g.gain.setValueAtTime(amp,t+delay);g.gain.exponentialRampToValueAtTime(.0001,t+delay+len);o.connect(g).connect(audio.destination);o.start(t+delay);o.stop(t+delay+len)}
 switch(kind){case'tick':sndNoise(.035,1600,.024);tap(160,.045,.012);break;case'snow':sndNoise(.18,1700,.030,0,'bandpass',.64);break;case'case':sndNoise(.046,2700,.040);sndNoise(.05,1300,.021,.055);break;case'open':tap(170,.09,.024);sndNoise(.10,2100,.024,.03);break;case'close':sndNoise(.075,480,.055);tap(90,.09,.030);break;case'disc':sndNoise(.035,2600,.032);tap(360,.036,.012);break;case'read':sndNoise(.33,640,.019,0,'lowpass');sndNoise(.16,1400,.013,.13);break;case'boot':sndNoise(.12,950,.016);sndNoise(.27,180,.013,.1,'lowpass');break;default:sndNoise(.035,1150,.018)}
};
ch=v3order[0];go(0);


