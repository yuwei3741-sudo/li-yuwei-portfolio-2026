
/* Triangulated paper texture mesh. Its source is the portrait resume rendered
   directly from the owner's local PDF; no external image, text or audio.
   Each facet has its own depth, normal and opening delay. */
(function(){
 function rand(n){let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
 const smooth=(a,b,x)=>{let q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q)};
 function createPaper(canvas,img,onFinish){
  const ctx=canvas.getContext('2d');if(!ctx)return null;
  const texture=document.createElement('canvas'),tc=texture.getContext('2d');
  const tw=Math.min(720,img.naturalWidth),th=Math.round(img.naturalHeight*tw/img.naturalWidth);texture.width=tw;texture.height=th;tc.drawImage(img,0,0,tw,th);
  const lite=matchMedia('(pointer:coarse)').matches||Math.min(innerWidth,innerHeight)<700,nx=lite?13:19,ny=lite?18:26,vs=[],ts=[];
  const aspect=img.naturalWidth/img.naturalHeight;
  for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){
   const key=y*(nx+1)+x,u=x/nx,v=y/ny,dx=(u-.5)*aspect,dy=v-.5;
   const jx=x===0||x===nx?0:(rand(key+47)-.5)*.012,jy=y===0||y===ny?0:(rand(key+91)-.5)*.012;
   // Compressed, repeatedly folded sheet rather than an expanding rectangle.
   const f1=Math.sin(u*18.4+v*9.7),f2=Math.cos(v*19.6-u*12.1),f3=Math.sin(u*33-v*26);
   const fx=dx*.27+.062*f1+.046*f2+(rand(key+8)-.5)*.021;
   const fy=dy*.23+.055*Math.sin(v*21+u*11)+.042*Math.cos(u*17-v*9)+(rand(key+16)-.5)*.024;
   const fz=.06*Math.sin(u*24+v*21)+.044*Math.cos(v*29-u*10)+.02*f3+(rand(key+20)-.5)*.035;
   const delay=.12+Math.min(.2,Math.hypot(dx,dy)*.19)+rand(key+3)*.11;
   vs.push({u:u+jx,v:v+jy,x:(u+jx-.5)*aspect,y:v+jy-.5,fx:fx*.49,fy:fy*.49,fz:fz*.65,delay});
  }
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){let a=y*(nx+1)+x,b=a+1,c=a+nx+1,d=c+1;if((x+y)%2)ts.push([a,b,c],[b,d,c]);else ts.push([a,b,d],[a,d,c])}
  function render(t){
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
   const dpr=Math.min(1.5,devicePixelRatio||1);if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
   const zoom=Math.min(w*.91/aspect,h*.91),cx=w/2,cy=h/2;
   const g=smooth(0,.95,t),shadowW=zoom*(.105+(aspect*.94-.105)*g),shadowH=zoom*(.048+.22*g);
   ctx.save();ctx.translate(cx+8,cy+zoom*(.07+.38*g));ctx.scale(shadowW,shadowH);let shadow=ctx.createRadialGradient(0,0,0,0,0,1);shadow.addColorStop(0,'rgba(51,44,34,.28)');shadow.addColorStop(.55,'rgba(51,44,34,.13)');shadow.addColorStop(1,'rgba(51,44,34,0)');ctx.fillStyle=shadow;ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);ctx.fill();ctx.restore();
   const pp=vs.map((v,k)=>{
    let q=smooth(v.delay,Math.min(1,v.delay+.6),t);if(t>=.98)q=1;
    const bend=Math.sin(Math.PI*q)*.015*Math.sin(v.u*12+v.v*5);
    let x=v.fx+(v.x-v.fx)*q,y=v.fy+(v.y-v.fy)*q,z=v.fz*(1-q)+bend;
    let rot=(1-g)*-.28,xx=x*Math.cos(rot)-y*Math.sin(rot),yy=x*Math.sin(rot)+y*Math.cos(rot);
    const pr=1/(1-z*1.7);
    return{x:cx+xx*zoom*pr,y:cy+yy*zoom*pr,z,x3:xx,y3:yy,u:v.u*tw,v:v.v*th}
   });
   const faces=ts.map(ids=>{const p=ids.map(i=>pp[i]);return{p,z:(p[0].z+p[1].z+p[2].z)/3}}).sort((a,b)=>a.z-b.z);
   for(const face of faces){
    const [a,b,c]=face.p,det=(b.u-a.u)*(c.v-a.v)-(c.u-a.u)*(b.v-a.v);if(Math.abs(det)<.0001)continue;
    const ux=b.x3-a.x3,uy=b.y3-a.y3,uz=b.z-a.z,vx=c.x3-a.x3,vy=c.y3-a.y3,vz=c.z-a.z;
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,len=Math.hypot(nx,ny,nz)||1;nx/=len;ny/=len;nz/=len;
    const side=nz>=0?1:-1,lit=Math.max(0,side*(-nx*.35-ny*.40+nz*.82));
    const shade=(1-g)*(.44*(1-lit)+.03);
    // Small overlaps remove subpixel cracks between facets.
    const cx2=(a.x+b.x+c.x)/3,cy2=(a.y+b.y+c.y)/3;
    const edge=face.p.map(pt=>{const d=Math.hypot(pt.x-cx2,pt.y-cy2)||1;return[pt.x+(pt.x-cx2)/d*.36,pt.y+(pt.y-cy2)/d*.36]});
    ctx.save();ctx.beginPath();ctx.moveTo(...edge[0]);ctx.lineTo(...edge[1]);ctx.lineTo(...edge[2]);ctx.closePath();ctx.clip();
    if(side>0){
     const A=((b.x-a.x)*(c.v-a.v)-(c.x-a.x)*(b.v-a.v))/det,B=((b.y-a.y)*(c.v-a.v)-(c.y-a.y)*(b.v-a.v))/det,C=((c.x-a.x)*(b.u-a.u)-(b.x-a.x)*(c.u-a.u))/det,D=((c.y-a.y)*(b.u-a.u)-(b.y-a.y)*(c.u-a.u))/det;
     ctx.save();ctx.transform(A,B,C,D,a.x-A*a.u-C*a.v,a.y-B*a.u-D*a.v);ctx.drawImage(texture,0,0);ctx.restore()
    }else{ctx.fillStyle='#f5f2e9';ctx.fillRect(0,0,w,h)}
    if(shade>0){ctx.fillStyle='rgba(57,50,41,'+shade.toFixed(3)+')';ctx.fillRect(0,0,w,h)}
    ctx.restore();
   }
  }
  let raf=0,start=null,done=false;
  function animate(now){if(!canvas.isConnected)return;if(start===null)start=now;const t=Math.min(1,(now-start)/850);render(t);if(t<1)raf=requestAnimationFrame(animate);else{done=true;onFinish()}}
  render(0);return{play(){if(!done&&!raf)raf=requestAnimationFrame(animate)}};
 }
 let prevFocus=null;
 const returnIcon='<svg viewBox="0 0 48 32" focusable="false" aria-hidden="true"><path d="M10 3h25c8 0 12 5 10 12l-4 8c-2 4-5 6-11 6H14c-5 0-9-3-11-8L1.8 14C0 8 4 3 10 3Z" fill="#151617" stroke="#dc3c24" stroke-width="2.3"/><path d="m20 9-7 6 7 5v-4h8c3 0 4 1.8 4 4s-2 3.5-4 3.5h-3" fill="none" stroke="#dc3c24" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 function closeResume(){const modal=overlay.querySelector('.v16-resume-shade');if(!modal)return false;modal.remove();document.body.dataset.open='';if(prevFocus?.isConnected)prevFocus.focus({preventScroll:true});prevFocus=null;return true}
 const baseClose=closeCase;closeCase=function(){if(closeResume())return;baseClose()};
 const baseGo=go;
 function openResume(){
  if(busy||overlay.childElementCount)return;
  if(view!==0)baseGo(0);
  prevFocus=document.activeElement;document.body.dataset.open='v16-resume';
  overlay.innerHTML='<div class="v16-resume-shade" role="dialog" aria-modal="true" aria-label="简历"><div class="v16-resume-sheet"><canvas class="v14-paper-canvas" aria-label="纸团展开为简历" role="img"></canvas><div class="v16-resume-page" aria-label="简历预览"><img src="'+(window.V25FastArt?.('media/resume/page-1.webp')||'media/resume/page-1.webp')+'" alt="李堉炜的简历"></div><button class="v14-paper-trigger" aria-label="展开简历"></button><a class="v17-portfolio-download" href="media/opening/portfolio.pdf" download="李堉炜_完整作品集.pdf" aria-label="下载完整作品集 PDF"><img src="media/opening/portfolio-cover.webp" alt="作品集封面"><span class="v17-file-title">完整作品集<small> PDF · 45 页 · 18.9 MB</small></span><span class="v17-download-row">下载作品集<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg></span></a><button class="v16-resume-close v13-return" aria-label="返回">'+returnIcon+'</button></div></div>';
  const modal=$('.v16-resume-shade'),surface=$('.v16-resume-sheet'),canvas=surface.querySelector('.v14-paper-canvas'),final=surface.querySelector('.v16-resume-page'),img=final.querySelector('img'),trigger=surface.querySelector('.v14-paper-trigger'),close=surface.querySelector('.v16-resume-close');
  modal.onclick=e=>{if(e.target===modal)closeResume()};close.onclick=closeResume;close.focus({preventScroll:true});
  let fullReady=false,started=false;const full=new Image();full.decoding='async';full.fetchPriority='high';
  const upgrade=()=>{if(surface.isConnected&&fullReady&&surface.classList.contains('unfolded'))img.src=full.src};
  full.onload=()=>{fullReady=true;upgrade()};full.src='media/resume/page-1.webp';
  const finish=()=>{if(!surface.isConnected)return;surface.classList.add('unfolded');trigger.hidden=true;final.tabIndex=0;surface.dataset.paper='unfolded';upgrade()};
  function init(){if(!surface.isConnected||started)return;started=true;surface.style.aspectRatio=img.naturalWidth+'/'+img.naturalHeight;if(matchMedia('(prefers-reduced-motion:reduce)').matches){finish();return}const paper=createPaper(canvas,img,finish);if(!paper){finish();return}
    surface.dataset.paper='crumpled';const timer=setTimeout(()=>paper.play(),120);trigger.onclick=()=>{clearTimeout(timer);paper.play()};trigger.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();clearTimeout(timer);paper.play()}};
  }
  if(img.complete&&img.naturalWidth)init();else {img.onload=init;img.onerror=()=>{if(fullReady){img.src=full.src;init()}else finish()}};
 }
 go=function(i){if(i===3){openResume();return}baseGo(i)};
 window.V16ResumeOpen=openResume;
})();

