(function(){
 const previous=insert
 insert=async function(){
  if(view!==0||!$('.v12-room'))return previous()
  if(busy||!$('.ps-disc'))return
  const v=version,i=ch,src=current().disc,room=$('.v12-room'),tray=$('.ps-disc')
  if(!$('.ps-case').classList.contains('opened')){openCase();await sleep(600)}
  if(busy||v!==version||!tray.isConnected)return
  busy=true
  const disc=document.createElement('img'),light=document.createElement('i')
  try{
   const a=tray.getBoundingClientRect(),d=a.width
   disc.src=src
   disc.style.cssText='position:fixed;top:0;left:0;width:'+d+'px;height:'+d+'px;border-radius:50%;pointer-events:none;z-index:999999;mask:radial-gradient(circle,transparent 6%,black 7%);box-shadow:inset 0 0 2px white'
   document.body.append(disc)
   tray.style.visibility='hidden'
   $('.ps-shade')?.classList.add('vanish')
   playing=false;display();sound('case')
   const start=performance.now()
   await new Promise(resolve=>{
    function tick(now){
     if(version!==v||!room.isConnected)return resolve()
     const b=$('#lid').getBoundingClientRect(),t=Math.min(1,(now-start)/1100),u=Math.min(1,t/.79),f=u*u*(3-2*u),drop=Math.max(0,(t-.79)/.21)
     const x=(a.left+d/2)*(1-f)+(b.left+b.width/2)*f
     const y=(a.top+a.height/2)*(1-f)+(b.top+b.height*.21)*f-b.height*1.3*Math.sin(Math.PI*t)
     const s=1+(b.width*.92/d-1)*f
     disc.style.transform='translate('+(x-d/2)+'px,'+(y-d/2)+'px) scale('+s+','+s*(1-.9*f-.095*drop)+') rotate('+f*450+'deg)'
     disc.style.opacity=1-drop**4
     if(t<1)requestAnimationFrame(tick);else resolve()
    } requestAnimationFrame(tick)
   })
   if(version!==v||!room.isConnected)return
   disc.remove();sound('disc')
   light.style.cssText='position:absolute;left:40.1%;top:22.1%;width:.52%;aspect-ratio:1;background:#efffbf;box-shadow:0 0 7px 2px #a0ff25;border-radius:50%;z-index:30;pointer-events:none'
   room.append(light);light.animate([{opacity:0},{opacity:1},{opacity:0}],{duration:145,iterations:3})
   await sleep(330)
   if(version!==v)return
   overlay.replaceChildren();document.body.dataset.open='';ch=i;playing=true;display();sound('read');v5SignalSwitch($('#screen'),360)
  }finally{disc.remove();light.remove();tray.style.visibility='';if(v===version)busy=false}
 }
})();
