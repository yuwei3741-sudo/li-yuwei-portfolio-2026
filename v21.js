;(function(){
const base=fashionIntro
fashionIntro=function(){
 base()
 const rack=$('.v12-rack'),items=v4Garments(),studio=document.createElement('section')
 const tee=i=>`<div class="tee25"><div class="cloth25" style="background-position:${i?'right':'left'} center"><img class="ink25" src="media/prints/${i+1}-1.webp" alt=""></div><div class="chest25"><img class="ink25" src="media/prints/${i+1}-0.webp" alt=""></div></div>`
 studio.className='studio21'
 studio.innerHTML=`<div class="mark21">SHUIXIA<br>SHENZHEN</div><div class="rail21"><div class="bar21"></div>${items.map((g,i)=>`<button class="piece21 back-view" data-i="${i}" aria-label="${g.name}">${tee(i)}</button>`).join('')}</div>
 <div class="focus21 back-view"><button class="exit21">CLOSE ×</button><button class="prev21" aria-label="上一件">←</button><button class="solo21" aria-label="翻面"></button><button class="next21" aria-label="下一件">→</button></div>
 <div class="caption21"></div><footer><button class="go21">SEE HIGHLIGHTS ↗</button><button class="photo21">查看原款 ↗</button></footer>`
 rack.replaceWith(studio)
 const q=s=>studio.querySelector('.'+s+'21'),buttons=[...studio.querySelectorAll('.piece21')]
 let active=-1,focus=false
 function pose(i){
  if(active!==i&&i>=0)sound('click')
  active=i
  buttons.forEach((b,j)=>{
   const small=studio.clientWidth<650


   b.style.left=(small?50+(j-(i<0?2:i))*41:i<0?50+(j-2)*18.8:9.1+17.6*j+(j===i?5.7:j>i?11.4:0))+'%'
   b.style.zIndex=j===i?8:5-Math.abs(j-i)
   b.classList.toggle('front21',j===i)
  })
  q('caption').textContent=i<0?'':items[i].name
 }
 function show(i){
  i=(i+items.length)%items.length
  pose(i);focus=true;studio.classList.add('zoom21')
  q('solo').dataset.i=i;q('solo').innerHTML=tee(i)
  q('focus').classList.add('back-view')
  q('solo').animate([{opacity:.3,transform:'translateX(-50%) scale(.8)'},{opacity:1,transform:'translateX(-50%) scale(1)'}],{duration:390,easing:'ease-out'})
  studio.scrollIntoView({block:'center',inline:'nearest',behavior:'smooth'})
 }
 function close(){focus=false;studio.classList.remove('zoom21');pose(-1)}
 buttons.forEach((b,i)=>{
  b.onpointerenter=e=>{if(!focus&&e.pointerType!=='touch')pose(i)}
  b.onfocus=()=>{if(!focus&&!swiped)pose(i)}
  b.onclick=e=>{if(!swiped||!e.detail)show(i)}
 })
 q('rail').onpointerleave=e=>{if(!focus&&!swiped&&e.pointerType!=='touch')pose(-1)}
 let drag,swiped=false,startIndex=2
 q('rail').onpointerdown=e=>{swiped=false;if(e.pointerType==='touch'){drag=e.clientX;startIndex=active<0?2:active}}
 q('rail').onpointermove=e=>{
  if(drag==null||focus||Math.abs(e.clientX-drag)<5)return
  swiped=true;const r=studio.getBoundingClientRect()
  pose(Math.min(4,Math.max(0,Math.round(r.width<650?startIndex+(drag-e.clientX)/(.33*r.width):2+((e.clientX-r.left)/r.width-.5)/.19))))
 }
 q('rail').onpointercancel=q('rail').onpointerup=()=>{drag=null}
 q('prev').onclick=()=>show(active-1);q('next').onclick=()=>show(active+1)
 q('exit').onclick=close
 q('solo').onclick=()=>q('focus').classList.toggle('back-view')
 q('go').onclick=()=>focus?q('solo').click():show(active<0?0:active)
 q('photo').onclick=()=>imageLight(items[active].img,items[active].name)
 const keys=e=>{
  if(!studio.isConnected)return window.removeEventListener('keydown',keys,true)
  if(!focus||$('.detail-light,.light'))return
  if(['ArrowLeft','ArrowRight','Escape'].includes(e.key)){
   e.preventDefault();e.stopImmediatePropagation()
   if(e.key==='Escape')close();else show(active+(e.key==='ArrowLeft'?-1:1))
  }
 }
 window.addEventListener('keydown',keys,true)
 const sync=()=>{q('go').textContent=focus?'翻转正反面':'SEE HIGHLIGHTS ↗';q('focus').inert=!focus;q('rail').inert=focus}
 new MutationObserver(sync).observe(studio,{attributes:true,attributeFilter:['class']})
 sync();pose(-1);new ResizeObserver(()=>pose(active)).observe(studio)
 studio.pick=show
}
wardrobe=function(i=0){if(!$('.studio21'))fashionIntro();$('.studio21').pick(i)}
})();



