const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], main=$('main'),overlay=$('#overlay'),header=$('header'),panel=$('aside'),cursor=$('#pointer')
let cfg=PORTFOLIO_CONFIG, ch=0, view=0, muted=false, audio, playing=false, busy=false, calibrate=false, carousel, frame=0, version=0
const current=()=>cfg.channels[ch], num=i=>'CH'+String(i+1).padStart(2,'0'), sleep=t=>new Promise(r=>setTimeout(r,t)), box=z=>`left:${z[0]}%;top:${z[1]}%;width:${z[2]}%;height:${z[3]}%`
const icons=['M3 6h18v14H3z M8 2l4 4 4-4M17 10v1m0 3v1','M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1','M2 4h20v16H2zM2 8h20M2 16h20M7 4v4m10-4v4M7 16v4m10-4v4','M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21a8 7 0 0 1 16 0','M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 4q7 8 0 16','M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6l-6 6']
function nav(){header.innerHTML=`<button class="logo" onclick="go(0)"><b>Y<span>★</span>W</b> PORTFOLIO <em>${cfg.year}</em></button><nav>${[...cfg.nav,muted?'开启声音':'静音'].map((n,i)=>`<button title="${n}" aria-label="${n}" class="${view===i?'active':''}" onclick="${i===4?'mute()':'go('+i+')'}"><svg viewBox="0 0 24 24"><path d="${icons[i===4&&muted?5:i]}"/></svg>${i===3?'<strong>ABOUT ME</strong>':''}</button>`).join('')}<button title="换图编辑" onclick="edit()">⚙</button></nav>`}
function mute(){muted=!muted;if(audio)muted?audio.suspend():audio.resume();nav();sound('tick')}
function sound(kind){if(muted||(!audio&&!navigator.userActivation.hasBeenActive))return
 audio??=new AudioContext();audio.resume()
 let [hz,end,len,noise,count]=({boot:[80,1300,.45,0,1],snow:[0,0,.2,1,1],tick:[670,90,.055,0,1],case:[1400,180,.06,1,2],read:[120,760,.36,0,3],rack:[440,110,.09,1,1],shuffle:[900,300,.044,0,5]})[kind]
 for(let i=0;i<count;i++){let t=audio.currentTime+i*.078,g=audio.createGain(),o=noise?audio.createBufferSource():audio.createOscillator()
 if(noise){let b=audio.createBuffer(1,Math.ceil(audio.sampleRate*len),audio.sampleRate);b.getChannelData(0).forEach((_,j,a)=>a[j]=Math.random()*2-1);o.buffer=b}else{o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+len)}
 g.gain.setValueAtTime(.085,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+len)}}
document.addEventListener('pointerdown',()=>{if(!audio)sound('boot')},{once:true})
let canvas=$('canvas');canvas.width=220;canvas.height=160;let ctx=canvas.getContext('2d'),data=ctx.createImageData(220,160)
for(let i=0;i<data.data.length;i+=4){data.data[i]=data.data[i+1]=data.data[i+2]=Math.random()*255;data.data[i+3]=255}
ctx.putImageData(data,0,0);document.body.style.setProperty('--noise','url('+canvas.toDataURL()+')')
function go(i){if(i===0&&view!==0)playing=false;cursor.textContent='';if(ch<0&&i!==3)ch=0;version++;document.body.dataset.open='';busy=false;calibrate=false;overlay.innerHTML='';clearInterval(carousel);view=i;nav();main.className='v'+i;main.scrollTop=0;[home,guide,film,about,detail][i]()}
const media=f=>/\.mp4|\.webm|^data:video/.test(f)?`<video src="${f}" muted autoplay loop playsinline></video>`:`<img src="${f}" draggable="false">`
function home(){
 main.innerHTML=`<div class="stage" style="background-image:url('${cfg.SCENE_BG}')">${Object.entries(cfg.zones).map(([id,z])=>`<div class="zone ${id}" id="${id}" style="${box(z)}" data-hint="${{screen:'CLICK TO ENTER',lid:'OPEN CASE',next:'CH +',prev:'CH −',shelf:''}[id]}"><i class="handle"></i></div>`).join('')}</div>`
 $('#shelf').insertAdjacentHTML('beforeend',cfg.channels.map((p,i)=>`<button aria-label="${p.title}" class="jewel" style="background-image:url('${p.cover}')" onclick="showCase(${i})" data-hint="OPEN CASE" title="${p.title}"><small>${num(i)}</small><label>${p.title}</label></button>`).join(''))
 $('#lid').insertAdjacentHTML('beforeend','<div class="door"></div><b></b>')
 for(let id of ['screen','lid','next','prev']){
 let target=$('#'+id);target.tabIndex=0;target.setAttribute('role','button');target.setAttribute('aria-label',target.dataset.hint)
 target.onkeydown=e=>{if(e.key==='Enter'&&!calibrate)target.click()}
 }
 $('#screen').onclick=()=>enter(ch);$('#next').onclick=()=>tune(ch+1);$('#prev').onclick=()=>tune(ch-1);$('#lid').onclick=()=>showCase(ch)
 $('#screen').classList.add('boot');display();sound('boot');if(!playing){let screen=$('#screen');setTimeout(()=>{if(screen.isConnected&&!playing)snow(screen)},540)}
}
function display(){
 clearInterval(carousel);let target=$('#screen');frame=0
 target.querySelector('.signal')?.remove()
 target.insertAdjacentHTML('beforeend',`<div class="signal">${playing?'<div class="program"></div>':`<div class="ident"><div class="orbit"></div><b>${cfg.name}</b><strong>DESIGN PORTFOLIO　/　${cfg.year}</strong></div>`}<div class="osd"><b>PLAY ▶</b><b>SP</b><b>${num(ch)}</b><span>${cfg.enter} ↗</span></div></div>`)
 if(playing){let items=current().pages;let update=()=>$('.program').innerHTML=media(items[frame++%items.length]);update();carousel=setInterval(update,3200)}
}
function snow(el){sound('snow');el.classList.remove('glitch');void el.offsetWidth;el.classList.add('glitch')}
function tune(n){if(busy)return;sound('tick');ch=(n+cfg.channels.length)%cfg.channels.length;playing=true;display();snow($('#screen'))}
let beforeCase=0;function showCase(i){if(busy||overlay.childElementCount)return;document.body.dataset.open='1';beforeCase=ch;ch=i;sound('case');let p=current()
 overlay.innerHTML=`<div class="shade" onclick="if(event.target===this)closeCase()"><button class="close" onclick="closeCase()">×</button><div class="case"><div class="tray"><button class="disc" style="--art:url('${p.disc}')" onclick="insert()" data-hint="INSERT DISC"></button><button class="note" onclick="insert()">${cfg.play}</button></div><div class="leaf" onclick="openCase()" data-hint="OPEN CASE"><div class="front" style="background-image:url('${p.cover}')"><b>${p.en}</b><small>${num(i)}　/　${cfg.year}</small></div><div class="manual"><h2>${num(i)}<br>${p.en}</h2>${p.desc}<hr>${p.title}　/　${p.pages.length} WORKS</div></div><div class="back">${media(p.back)}<h3>${p.title}</h3>${p.desc}<hr>${cfg.year} / ${p.en} / ${cfg.role}<div class="barcode"></div></div></div><div class="actions"><button onclick="flip()">${cfg.flip}</button><button onclick="openCase()">${cfg.open}</button></div></div>`}
function closeCase(){if(!busy){overlay.innerHTML='';if(view===0){if(!calibrate&&document.body.dataset.open==='1')ch=beforeCase;document.body.dataset.open='';display()}}}
function flip(){sound('case');$('.case').classList.toggle('flipped');$('.actions button').textContent=$('.flipped')?'返回正面':cfg.flip}
async function openCase(){if($('.flipped')){flip();await sleep(520)}if(!$('.case'))return;sound('case');$('.case').classList.toggle('opened');$('.actions').style.visibility=$('.opened')?'hidden':'visible'}
async function insert(){
 if(busy)return;busy=true;let v=version,d=$('.tray .disc'),a=d.getBoundingClientRect(),b=$('#lid').getBoundingClientRect()
 overlay.append(d);Object.assign(d.style,{position:'fixed',left:a.x+'px',top:a.y+'px',width:a.width+'px',height:a.height+'px',zIndex:60})
 $('.shade').classList.add('away');$('#lid').classList.add('raised');sound('case')
 let x=b.x+b.width/2-a.x-a.width/2,y=b.y+b.height/2-a.y-a.height/2
 let pose=t=>`translate(${x}px,${y+t}px) scale(${b.width/a.width*.94},${b.height/a.height*.94}) rotate(720deg)`
 await d.animate([{transform:'none'},{transform:pose(-b.height),offset:.8},{transform:pose(0)}],{duration:1250,fill:'forwards',easing:'ease-in-out'}).finished
 if(v!==version)return;overlay.innerHTML='';document.body.dataset.open='';sound('read');$('#lid').classList.remove('raised');$('#lid').classList.add('reading');busy=false;tune(ch)
}
async function enter(i){if(busy||calibrate)return;busy=true;let v=version;ch=i;let el=$('#screen')||$('.monitor');sound('read')
 if(!el&&$('.film'))await $('.film').animate([{opacity:1},{opacity:0,transform:'scale(1.25)'}],400).finished
 if(el){let r=el.getBoundingClientRect();await el.parentElement.animate([{transform:'none'},{transform:`scale(${Math.max(innerWidth/r.width,innerHeight/r.height)*1.4})`,transformOrigin:`${el.offsetLeft+r.width/2}px ${el.offsetTop+r.height/2}px`}],{duration:580,easing:'ease-in',fill:'forwards'}).finished}
 if(v===version)go(i<0?3:4)}
function back(){playing=false;ch=Math.max(0,ch);go(0);$('#screen').classList.add('off');sound('snow');setTimeout(()=>$('#screen')?.classList.remove('off'),480)}
function guide(){
 main.innerHTML=`<section class="guide"><div><h1>TV GUIDE <small>电视节目单</small></h1>${[{title:'关于我',en:'ABOUT'},...cfg.channels].map((p,i)=>`<button onpointerenter="preview(${i-1})" onclick="preview(${i-1})"><code>${num(i-1)}</code> ${p.title}<small>${p.en}</small></button>`).join('')}</div><div><div class="monitor"></div><button class="cta" onclick="enter(ch)">进入频道 ▶</button></div></section>`;preview(ch)}
function preview(i){if(busy)return;ch=i;all('.guide div:first-child button').forEach((b,j)=>b.classList.toggle('on',j===i+1));let m=$('.monitor');m.innerHTML=i<0?'<h1>'+cfg.name+'</h1>':media(current().cover);snow(m)}
function film(){
 main.innerHTML=`<div class="film" data-hint="DRAG"><div class="strip">${cfg.channels.map((p,i)=>`<button onclick="if(!dragged)enter(${i})">${media(p.cover)}<span>${num(i)} / ${p.en}　${p.title}</span></button>`).join('')}</div><div class="can"><b>YW</b>COLOR<br>400<small>35mm　36 EXP</small></div><em>Pull ⟶</em></div>`
 let f=$('.film'),pos=0,last=null,handle=false
 function roll(d){let strip=$('.strip'),limit=f.clientWidth*.38;pos=Math.max(0,Math.min(pos+d,strip.scrollWidth+limit-f.clientWidth*.76));f.style.setProperty('--can',Math.max(f.clientWidth*.08,f.clientWidth*.46-pos)+'px');strip.style.width='max-content';strip.style.clipPath='inset(0 '+Math.max(0,strip.scrollWidth-pos*2.8)+'px 0 0)';strip.style.transform='translateX('+(-Math.max(0,pos-limit))+'px)';f.querySelector('em').hidden=pos>8}
 roll(0);f.onwheel=e=>roll(e.deltaY||e.deltaX);f.onpointerdown=e=>{last=e.clientX;dragged=false;handle=e.target.closest('.can,em')};f.onpointermove=e=>{if(last===null)return;let dx=e.clientX-last;if(Math.abs(dx)>2)dragged=true;roll(handle?dx:pos<innerWidth*.38?Math.abs(dx):-dx);last=e.clientX};f.onpointerup=f.onpointerleave=()=>last=null;f.querySelector('em').onclick=()=>roll(innerWidth*.42)
}
let dragged=false
function about(){main.innerHTML=`<section class="about"><article><h1>ABOUT<br>ME!</h1><h2>${cfg.name}</h2><p>${cfg.bio}</p>${cfg.tags.map(s=>'<code>'+s+'</code>').join(' ')}<p><a href="mailto:${cfg.email}">${cfg.email}</a>　${cfg.phone}</p></article><div class="disc" style="--art:url('${cfg.channels[0].disc}')"></div></section>`}
function detail(){main.innerHTML=`<button class="eject" data-hint="EJECT" onclick="back()">⏏ ${cfg.eject}</button><section id="project"></section>`
 if(!ch)return poster();if(ch===1)return rack()
 $('#project').innerHTML=`<h1>${current().en}</h1><p>${current().desc}</p>${current().pages.map(media).join('')}`}
function poster(){
 let line=`<div class="rule"><span>Poster</span><span>个人作品集 ${cfg.year}</span><span>Copyright © ${cfg.year}</span></div>`
 $('#project').innerHTML=`<div class="posters">${line}<b>● Type 类型：Poster 海报设计<br>● Execution Role 执行角色：${cfg.role} 独立设计师</b><div class="row">${cfg.posters.map((p,i)=>`<img src="${p.img}" alt="${p.name}" onclick="light(${i})" onpointermove="this.style.setProperty('--turn',((event.offsetX/this.width-.5)*14)+'deg')">`).join('')}</div>${line}</div>`
 let r=$('.row');r.onwheel=e=>{if(e.deltaY)r.scrollLeft+=e.deltaY}
}
let slide=0
function light(i){slide=(i+cfg.posters.length)%cfg.posters.length;let p=cfg.posters[slide]
 overlay.innerHTML=`<div class="shade light" onclick="if(event.target===this)overlay.innerHTML=''"><button onclick="light(slide-1)">‹</button><img draggable="false" src="${p.img}"><button onclick="light(slide+1)">›</button><p>${p.name}　/　${p.note}</p><button class="close" onclick="overlay.innerHTML=''">×</button></div>`
 let im=$('.light img'),scale=1,dist=0,zoom=k=>{scale=Math.max(1,Math.min(6,scale*k));im.style.scale=scale}
 im.onwheel=e=>{im.style.transformOrigin=e.offsetX+'px '+e.offsetY+'px';zoom(Math.exp(-e.deltaY*.0015))}
 im.ontouchmove=e=>{if(e.touches.length===2){let [a,b]=e.touches,d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(dist)zoom(d/dist);dist=d}};im.ontouchend=()=>dist=0
}
let outfit=['cap1','top1','bag1','bottom1','shoe'],pins=new Set(),filter=0
const item=id=>cfg.GARMENTS.find(g=>g.id===id), tile=g=>{let [x,y,w,h]=g.crop||[0,0,1,1];return `<div class="tile" style="filter:${g.filter||'none'};background-image:url('${g.img}');background-size:${100*w}% ${100*h}%;background-position:${100*x/(w-1||1)}% ${100*y/(h-1||1)}%"></div>`}
function rack(n=filter){main.scrollTop=0;filter=n
 $('#project').innerHTML=`<section class="rack"><h2>SHUIXIA SHENZHEN</h2><button class="archive" onclick="archive()">${cfg.archive} ↗</button>${cfg.labels.map((l,i)=>`<button class="${n===i?'on':''}" onclick="rack(${i})">${l}</button>`).join('')}<div class="rail">${cfg.GARMENTS.filter(g=>!n||g.group===n).map(g=>`<button data-id="${g.id}" onclick="pick('${g.id}')"><svg class="hanger" viewBox="0 0 180 46"><path d="M83 10a7 7 0 1 1 10 6l-3 4L8 43h164L90 20"/></svg>${tile(g)}</button>`).join('')}</div><p>${outfit.map(id=>item(id).name).join('　/　')}</p><button class="cta" onclick="look()">${cfg.tryOn}</button></section>`
 let rail=$('.rail'),buttons=all('.rail button'),last=-1;rail.style.width=Math.min(90,buttons.length*7.5)+'%';rail.onclick=e=>{if(!e.target.closest('button')&&last>=0)pick(buttons[last].dataset.id)}
 function focus(i){if(last===i)return;last=i;if(i>=0)sound('rack');buttons.forEach((b,j)=>{b.classList.toggle('face',i===j);let t=(j+.5)/buttons.length; b.style.translate=i<0?'0':((j<i?0:j>i?1:.5)-t)*Math.min(innerWidth*.21,rail.clientWidth*.55)+'px'})}
 rail.onpointermove=e=>{if(e.target.closest('.face'))return;focus(Math.min(buttons.length-1,Math.max(0,Math.floor((e.clientX-rail.getBoundingClientRect().left)/rail.clientWidth*buttons.length))))}
 rail.onpointerleave=()=>focus(-1)
}
function archive(){
 $('#project').innerHTML='<button class="cta" onclick="rack()">← '+cfg.rack+'</button>'+current().pages.map(media).join('')
 main.scrollTop=0
}
function pick(id){let g=item(id);sound('tick');overlay.innerHTML=`<div class="shade"><div class="product"><button class="close" onclick="overlay.innerHTML=''">×</button>${tile(g)}<h2>${g.name}</h2><p>${g.info}</p><button onclick="choose('${id}',false)">${cfg.add}</button><button onclick="choose('${id}',true)">${cfg.tryOn}</button></div></div>`}
function choose(id,tryIt){outfit[item(id).slot]=id;overlay.innerHTML='';tryIt?look():rack()}
function look(){
 let [cap,top,bag,pants,shoe]=outfit,m=cfg.MODEL_LOOKS,key=[top,pants,cap,bag,shoe].join('_'),model=m[key]||m[top+'_'+pants]||m[top]||Object.values(m)[0]
 $('#project').innerHTML=`<div class="look"><div><h2>Today's Look</h2>${tile(model)}<small>${item(top).name}　/　${m[key]?'完整搭配':'示范造型'}</small></div><div><button onclick="rack()">← ${cfg.rack}</button><p>点击单品锁定，洗牌切换搭配</p><div class="dial">${outfit.map((id,i)=>`<button class="${pins.has(i)?'pin':''}" style="left:${50+39*Math.sin(i*1.25664)}%;top:${50-39*Math.cos(i*1.25664)}%" onclick="pin(${i})">${tile(item(id))}${pins.has(i)?'📌':''}</button>`).join('')}<button class="shuffle" onclick="shuffle()">⤨<br>Shuffle</button></div></div></div>`
}
function pin(i){pins.has(i)?pins.delete(i):pins.add(i);sound('tick');look()}
function shuffle(){sound('shuffle');outfit=outfit.map((id,i)=>{let opts=cfg.GARMENTS.filter(g=>g.slot===i&&g.id!==id);return pins.has(i)||!opts.length?id:opts[Math.floor(Math.random()*opts.length)].id});look()}
function calibrating(){if(view!==0||busy)return;closeCase();calibrate=!calibrate;$('.stage').classList.toggle('cal',calibrate)
 if(calibrate){$('.stage').style.transform='none'};if(calibrate)overlay.innerHTML='<button class="copy" onclick="copyZones(this)">复制百分比坐标　/　C 退出</button>'}
async function copyZones(b){let text=JSON.stringify(cfg.zones);try{await navigator.clipboard.writeText(text);b.textContent='已复制　/　C 退出'}catch{prompt('请复制坐标',text)}}
document.addEventListener('pointerdown',e=>{
 let el=e.target.closest('.cal .zone');if(!el)return;e.preventDefault();el.setPointerCapture(e.pointerId)
 let z=cfg.zones[el.id],start=z.slice(),resize=e.target.classList.contains('handle'),r=$('.stage').getBoundingClientRect()
 el.onpointermove=ev=>{for(let i=0;i<2;i++){let delta=i?(ev.clientY-e.clientY)/r.height:(ev.clientX-e.clientX)/r.width,j=resize?i+2:i;z[j]=+Math.max(resize?1:0,Math.min(100-start[resize?i:i+2],start[j]+delta*100)).toFixed(2)}el.style.cssText=box(z)}
 el.onlostpointercapture=()=>el.onpointermove=null
},true)
document.addEventListener('click',e=>{if(e.target.closest('.cal'))e.stopPropagation()},true)
function edit(){panel.hidden=!panel.hidden;if(panel.hidden)return
 let list=[[cfg,'SCENE_BG','游戏房底图']]
 cfg.channels.forEach((p,i)=>{for(let k of ['cover','disc','back'])list.push([p,k,p.title+' / '+k]);if(i)p.pages.forEach((_,j)=>list.push([p.pages,j,p.title+' / '+(j+1)]))})
 ;[...cfg.posters,...cfg.GARMENTS].forEach(g=>list.push([g,'img',g.name]));Object.entries(cfg.MODEL_LOOKS).forEach(([k,g])=>list.push([g,'img','模特 '+k]))
 panel.innerHTML=`<button onclick="edit()">关闭 ×</button><h2>换图编辑</h2><select>${list.map(([o,k,l])=>`<option>${l}</option>`).join('')}</select><img><label>更换素材<input type="file" accept="image/*"></label><label>载入配置<input type="file" accept=".json"></label><small>按 C 校准大厅。刷新前请导出配置。</small>`
 let select=$('aside select'),fields=all('aside input'),refresh=()=>{let [o,k]=list[select.selectedIndex];$('aside img').src=o[k]};select.onchange=refresh;refresh()
 fields[0].onchange=()=>{let [o,k]=list[select.selectedIndex],r=new FileReader();r.onload=()=>{o[k]=r.result;delete o.crop;cfg.channels[0].pages=cfg.posters.map(p=>p.img);refresh();go(view);if(view===4&&ch===1&&Object.values(cfg.MODEL_LOOKS).includes(o))look()};if(fields[0].files.length)r.readAsDataURL(fields[0].files[0])}
 fields[1].onchange=async()=>{try{let next=JSON.parse(await fields[1].files[0].text());if(!next.zones||!next.channels?.length)throw Error();cfg=next;panel.hidden=true;ch=0;go(0)}catch{alert('请载入本站导出的 JSON')}}
}

onkeydown=e=>{if(e.target.matches('input,select'))return;if(e.key.toLowerCase()==='c')calibrating()
 if($('.light')&&e.key.startsWith('Arrow'))light(slide+(e.key==='ArrowLeft'?-1:1))
 if(e.key==='Escape'){if(!panel.hidden)edit();else if(calibrate)calibrating();else if(overlay.childElementCount&&!busy)closeCase();else back()}}
onpointermove=e=>{let hint=e.target.closest('[data-hint]')?.dataset.hint||'';cursor.textContent=hint;cursor.style.transform=`translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;cursor.style.opacity=1;let x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
 if(!busy&&!calibrate&&$('.stage'))$('.stage').style.transform=`perspective(1400px) rotateX(${-y*1.1}deg) rotateY(${x*1.3}deg)`
 if($('.about .disc'))$('.about .disc').style.transform=`perspective(900px) rotateY(${x*55}deg) rotateX(${-y*50}deg)`}
go(0)

