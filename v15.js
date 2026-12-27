
/* V15 — visual-only CRT start-up and VHS idle mode. The title card is
   page one of the owner's existing portfolio PDF, rendered without editing.
   No reference recordings or music are embedded. */
(function(){
 const COVER='media/opening/portfolio-cover.webp',REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Standby animation has no inactivity timer.
 let boot=null,idle=null,noiseTimer=0,bootRAF=0,idleRAF=0,bootTimeout=0,lastActivity=performance.now(),idleFocus=null,bootStage=null,bootScreen=null,cameraAnim=null,cameraRAF=0,oldTransform="",oldOrigin="";
 const source=new Image();source.src=COVER;
 const oldDisplay=display;
 function channelZero(){
  const s=$('#screen');if(!s||view!==0||playing||busy)return;
  s.querySelector('.v15-channel-zero')?.remove();
  const z=document.createElement('div');z.className='v15-channel-zero';z.innerHTML='<img src="'+COVER+'" alt="LI YUWEI 作品集首页"><span aria-hidden="true">CH 00</span><span class="v17-ready" aria-hidden="true">H.D.D. READY</span>';
  s.append(z);
 }
 display=function(){if(idle)stopIdle();const s=$('#screen');s?.querySelector('.v15-channel-zero')?.remove();oldDisplay();channelZero()};
 function stopNoise(){if(noiseTimer){clearInterval(noiseTimer);noiseTimer=0}}
 function finishBoot(){
  if(!boot)return;cancelAnimationFrame(bootRAF);clearTimeout(bootTimeout);stopNoise();
  if(cameraAnim){cameraAnim.cancel();cameraAnim=null}cancelAnimationFrame(cameraRAF);
  boot.remove();boot=null;
  if(bootScreen){bootScreen.classList.remove('v16-boot-screen','v16-pulling');bootScreen=null}
  if(bootStage){bootStage.classList.remove("v16-camera-stage");bootStage.style.removeProperty("--v16-camera-transform");bootStage.style.transform=oldTransform;bootStage.style.transformOrigin=oldOrigin;bootStage=null}
  document.body.dataset.v15Boot='done';document.body.classList.remove('v15-booting','v16-camera-boot','v16-camera-pullback','v16-ui-reveal');lastActivity=performance.now();channelZero();
 }
 function startBoot(){
  if(REDUCED||view!==0){document.body.dataset.v15Boot='done';channelZero();return}
  const stage=$('.v12-room'),screen=$('#screen');if(!stage||!screen){channelZero();return}
  oldTransform=stage.style.transform;oldOrigin=stage.style.transformOrigin;stage.classList.add('v16-camera-stage');stage.style.setProperty('--v16-camera-transform','none');const r=stage.getBoundingClientRect(),sr=screen.getBoundingClientRect();
  if(!sr.width||!sr.height){stage.classList.remove('v16-camera-stage');stage.style.removeProperty('--v16-camera-transform');channelZero();return}
  bootStage=stage;bootScreen=screen;
  // Use the real scene camera, not a separately sized mock-up of a screen.
  // At the start, the 16:9 art fits the viewport while the glass remains 4:3.
  const scale=Math.max(1,Math.min(innerWidth*1.04/sr.width,innerHeight*1.19/sr.height));
  const ox=sr.left+sr.width*.5-r.left,oy=sr.top+sr.height*.5-r.top;
  const tx=innerWidth*.5-r.left-ox*scale,ty=innerHeight*.5-r.top-oy*scale;
  const initial='translate3d('+tx+'px,'+ty+'px,0) scale('+scale+')';
  stage.style.setProperty('--v16-camera-transform',initial);
  screen.classList.add('v16-boot-screen');document.body.classList.add('v16-camera-boot','v15-booting');document.body.dataset.v15Boot='black';
  boot=document.createElement('div');boot.className='v16-screen-boot';boot.setAttribute('aria-label','电视开机动画，点击或按 Esc 跳过');
  boot.innerHTML='<div class="v15-boot-tube" data-phase="black"><div class="v15-boot-glass"><canvas class="v15-snow" width="240" height="180"></canvas><div class="v15-bars"><i></i></div><img class="v15-boot-cover" src="'+COVER+'" alt="作品集封面"><i class="v15-power-line"></i><div class="v15-sync-band"></div><div class="v15-boot-osd">CH 00</div></div></div>';
  screen.append(boot);
  const tube=boot.querySelector('.v15-boot-tube'),snow=tube.querySelector('.v15-snow'),ctx=snow.getContext('2d',{alpha:false}),data=ctx.createImageData(snow.width,snow.height);
  let elapsed=0,from=performance.now(),phase='';
  function paintSnow(){for(let k=0;k<data.data.length;k+=4){let n=28+Math.random()*127;data.data[k]=n*.94;data.data[k+1]=n;data.data[k+2]=n*1.08;data.data[k+3]=255}ctx.putImageData(data,0,0)}
  paintSnow();noiseTimer=setInterval(paintSnow,65);
  const step=t=>{
   if(!boot)return;elapsed=t-from;
   let next=elapsed<190?'black':elapsed<620?'line':elapsed<1260?'snow':elapsed<1650?'bars':elapsed<2180?'lock':'cover';
   if(next!==phase){phase=next;tube.dataset.phase=phase;document.body.dataset.v15Boot=phase}
   if(elapsed<2960){bootRAF=requestAnimationFrame(step);return}
   stopNoise();tube.dataset.phase='cover';document.body.dataset.v15Boot='dolly';screen.classList.add('v16-pulling');document.body.classList.add('v16-camera-pullback');setTimeout(()=>{if(boot)document.body.classList.add('v16-ui-reveal')},880);
   const startPull=performance.now();function dolly(now){if(!boot)return;const t=Math.min(1,(now-startPull)/1380),q=t*t*(3-2*t),z=1+(scale-1)*(1-q);stage.style.setProperty('--v16-camera-transform','translate3d('+(tx*(1-q))+'px,'+(ty*(1-q))+'px,0) scale('+z+')');if(t<1)cameraRAF=requestAnimationFrame(dolly);else finishBoot()}cameraRAF=requestAnimationFrame(dolly);
   bootTimeout=setTimeout(finishBoot,1470)
  };
  bootRAF=requestAnimationFrame(step);
 }
 function makeTitle(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  const words=['LI YUWEI','PORTFOLIO'];
  x.textAlign='center';x.textBaseline='middle';x.font='900 '+Math.round(h*.345)+'px Impact,"Arial Black",sans-serif';
  for(let i=0;i<2;i++){
   const width=x.measureText(words[i]).width;const sy=1.07,sx=Math.min(w*.885/width,1.38);
   x.save();x.translate(w/2,h*(i? .662:.34));x.scale(sx,sy);
   const g=x.createLinearGradient(0,-h*.16,0,h*.16);g.addColorStop(0,'#e6dcf6');g.addColorStop(.51,'#c3b9e9');g.addColorStop(1,'#8188ca');x.fillStyle=g;x.fillText(words[i],0,0);x.restore()
  }
  return c
 }
 function tinted(src,color){const c=document.createElement('canvas');c.width=src.width;c.height=src.height;let x=c.getContext('2d');x.drawImage(src,0,0);x.globalCompositeOperation='source-in';x.fillStyle=color;x.fillRect(0,0,c.width,c.height);return c}
 function stopIdle(){
  if(!idle)return;cancelAnimationFrame(idleRAF);idle.remove();idle=null;document.body.classList.remove('v15-idle-active');document.body.dataset.v15Idle='awake';lastActivity=performance.now();
  if(idleFocus&&idleFocus.isConnected&&idleFocus.focus)try{idleFocus.focus({preventScroll:true})}catch{}idleFocus=null
 }
 function startIdle(){
  if(REDUCED||view!==0||playing||idle||boot||busy||overlay.childElementCount||document.hidden)return;const screen=$('#screen');if(!screen)return;
  idleFocus=null;
  idle=document.createElement('div');idle.className='v15-idle v16-screen-idle';idle.setAttribute('aria-label','电视待机花屏动画');
  idle.innerHTML='<canvas width="960" height="720" aria-hidden="true"></canvas><div class="v15-idle-scan"></div>';
  screen.append(idle);document.body.dataset.v15Idle='active';
  const c=idle.querySelector('canvas'),x=c.getContext('2d',{alpha:false}),W=c.width,H=c.height,title=makeTitle(W,H),red=tinted(title,'#e671b0'),blue=tinted(title,'#5478e5');
  let start=performance.now(),prev=-Infinity;
  const render=(t)=>{
   if(!idle)return;if(!idle.isConnected||view!==0||playing||busy||overlay.childElementCount||document.hidden){stopIdle();return}if(t-prev<65){idleRAF=requestAnimationFrame(render);return}prev=t;
   const sec=(t-start)/1000,cycle=sec%2.8,glitch=REDUCED?0:(cycle>1.15?Math.sin((cycle-1.15)/1.65*Math.PI):.12+.09*Math.sin(sec*2));
   const bg=x.createRadialGradient(W/2,H*.47,30,W/2,H*.48,W*.69);bg.addColorStop(0,'#10102e');bg.addColorStop(.7,'#050719');bg.addColorStop(1,'#02030a');x.fillStyle=bg;x.fillRect(0,0,W,H);
   const drift=REDUCED?0:Math.sin(sec*5)*1.3;
   // Analog chroma mis-registration and horizontal tape time-base error.
   x.globalAlpha=.34;x.drawImage(red,-3-10*glitch,drift);x.drawImage(blue,4+12*glitch,-drift);x.globalAlpha=1;
   x.shadowColor='#6961dd8f';x.shadowBlur=20;x.drawImage(title,0,drift);x.shadowBlur=0;
   const row=Math.floor(H*(.18+.62*((Math.sin(sec*.82)+1)/2)));
   if(!REDUCED){
    for(let k=0;k<10;k++){
     let sy=(row+k*13)%H,hh=4+Math.floor(Math.random()*11),shift=(Math.sin(k*.91+sec*12)*20+Math.sin(k*4.2)*7)*glitch;
     if(Math.random()<.75){x.fillStyle='#060719';x.fillRect(0,sy,W,hh);x.globalAlpha=.36;x.drawImage(blue,0,sy,W,hh,shift+8,sy,W,hh);x.drawImage(red,0,sy,W,hh,shift-6,sy,W,hh);x.globalAlpha=1;x.drawImage(title,0,sy,W,hh,shift,sy,W,hh)}
    }
    if(glitch>.37){const hh=20+Math.round(glitch*55),sy=Math.round(H*(.22+.46*(.5+.5*Math.sin(sec*1.6))));x.fillStyle='#08091b';x.fillRect(0,sy,W,hh);x.globalAlpha=.8;x.drawImage(title,0,sy,W,hh,Math.sin(sec*11)*W*.045,sy+Math.round(Math.sin(sec*7)*9),W,hh);x.globalAlpha=1}
    for(let k=0;k<70;k++){let yy=Math.random()*H,xx=Math.random()*W;x.fillStyle=k%3===0?'rgba(93,126,255,.11)':'rgba(201,174,244,.065)';x.fillRect(xx,yy,3+Math.random()*35,1)}
   }
   x.fillStyle='rgba(2,3,15,.14)';for(let yy=0;yy<H;yy+=4)x.fillRect(0,yy,W,1.1);
   idleRAF=requestAnimationFrame(render)
  };
  render(start)
 }
 function handleActivity(e){
  lastActivity=performance.now();
  if(boot&&(e.type==='pointerdown'||e.type==='keydown'||e.type==='touchstart')){
   if(e.type!=='keydown'||e.key==='Escape'||e.key==='Enter'||e.key===' '){e.preventDefault();e.stopImmediatePropagation();finishBoot()}return
  }
 }
 for(const name of ['pointermove','pointerdown','keydown','wheel','touchstart','touchmove'])window.addEventListener(name,handleActivity,{capture:true,passive:false});
 document.addEventListener('visibilitychange',()=>{lastActivity=performance.now();if(document.hidden&&idle)stopIdle()});
 setInterval(()=>{if(view===0&&!playing&&!boot&&!idle&&!busy&&!overlay.childElementCount&&!document.hidden)startIdle()},120);
 window.addEventListener('resize',()=>{if(boot)finishBoot()});
 document.body.dataset.v15Idle='awake';
 if(view===0){channelZero();startBoot()}
})();
