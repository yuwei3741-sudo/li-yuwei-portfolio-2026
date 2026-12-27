/* Audio converted from the portfolio owner-provided and authorized local files. */
(function(){
  const audio=new Audio();audio.preload='metadata';audio.volume=.55;
  let tracks=[{"id":"bound-2","artist":"Kanye West","title":"Bound 2","url":"media/radio/bound-2.m4a"},{"id":"only-one","artist":"Kanye West","title":"Only One","url":"media/radio/only-one.m4a"},{"id":"dont-be-so-serious","artist":"","title":"Don't Be So Serious","url":"media/radio/dont-be-so-serious.m4a"},{"id":"clear-blue-sky","artist":"","title":"The Clear Blue Sky","url":"media/radio/clear-blue-sky.m4a"}],selected=-1,power=true,root=null,closeHandler=null,loaded=false,dbPromise=null,renderedList='';
  const palettes=[
    ['#813e95','#c24b84','#bd6530','#f5e9e1'],
    ['#d3ad57','#f4e4a3','#b94b2f','#71452f'],
    ['#3c63a2','#91b6d6','#d0d7ea','#16335c'],
    ['#a65b22','#efb44d','#da5d28','#412815'],
    ['#277e8a','#9ed9dd','#3391b8','#173e46']
  ];
  const icon={
    rew:'<path d="M11 5 3 12l8 7V5Zm9 0-8 7 8 7V5Z" fill="currentColor"/>',
    play:'<path d="M7 4v16l14-8Z" fill="currentColor"/>',
    pause:'<path d="M7 4h4v16H7zm7 0h4v16h-4z" fill="currentColor"/>',
    ff:'<path d="m4 5 8 7-8 7V5Zm9 0 8 7-8 7V5Z" fill="currentColor"/>',
    stop:'<rect x="5" y="5" width="14" height="14" rx="1.7" fill="currentColor"/>',
    plus:'<path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  };
  const $=(sel)=>root?.querySelector(sel);
  const svg=(key)=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icon[key]+'</svg>';
  function fmt(n){if(!Number.isFinite(n))n=0;return String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0')}
  async function restore(){if(selected<0&&tracks.length)choose(0,false);draw()}
  function setColor(el,index){if(!el)return;const p=palettes[(index+palettes.length)%palettes.length];['--tape-a','--tape-b','--tape-c','--tape-text'].forEach((k,i)=>el.style.setProperty(k,p[i]))}
  function choose(index,autoplay=false){
    if(!tracks.length){selected=-1;draw();return}
    selected=(index+tracks.length)%tracks.length;audio.pause();audio.src=tracks[selected].url;audio.load();if(autoplay&&power)play();draw()
  }
  async function play(){
    if(!power){power=true}
    if(selected<0){if(!tracks.length)return;choose(0,false)}
    if(audio.paused){try{await audio.play();setStatus('PLAY')}catch{setStatus('无法播放该文件，请选择其他音频')}}
    else{audio.pause();setStatus('PAUSE')}
    draw()
  }
  function stop(){audio.pause();try{audio.currentTime=0}catch{};setStatus('STOP');draw()}
  function seek(delta){if(Number.isFinite(audio.duration))audio.currentTime=Math.min(audio.duration,Math.max(0,audio.currentTime+delta));updateLCD()}
  function previous(){if(tracks.length>1){choose(selected-1,!audio.paused&&power)}else seek(-10)}
  function next(){if(tracks.length>1){choose(selected+1,!audio.paused&&power)}else seek(10)}
  function togglePower(){power=!power;if(!power)audio.pause();draw()}
  function setStatus(text){const e=$('.v10-status');if(e)e.textContent=text}
  function updateLCD(){
    const r=root;if(!r)return;const t=tracks[selected];
    const time=$('.v10-lcd-time');if(time)time.textContent=power?fmt(audio.currentTime):'--:--';
    const elapsed=$('.v10-elapsed');if(elapsed)elapsed.textContent=fmt(audio.currentTime);
    const total=$('.v10-duration');if(total)total.textContent=fmt(audio.duration);
    const progress=$('.v10-playhead');if(progress){progress.max=Number.isFinite(audio.duration)?audio.duration:1;progress.value=audio.currentTime||0;progress.style.setProperty('--progress',(Number.isFinite(audio.duration)&&audio.duration>0?audio.currentTime/audio.duration*100:0)+'%')}
    const level=$('.v10-lcd-level');if(level){const n=!audio.paused&&power?10:3;level.style.setProperty('--illuminated',String(n))}
    if(t){const track=$('.v10-lcd-title'),desc=$('.v10-lcd-artist');if(track)track.textContent=power?t.title:'POWER OFF';if(desc)desc.textContent=power?t.artist:''}
  }
  function tapeMarkup(){return '<span class="v10-tape-screw s1"></span><span class="v10-tape-screw s2"></span><span class="v10-tape-screw s3"></span><span class="v10-tape-screw s4"></span><span class="v10-tape-paper"><span class="v10-tape-meta">SIDE A <span>NR [ON]</span></span><strong class="v10-tape-title"></strong><small class="v10-tape-artist"></small><span class="v10-reel r1"><i></i></span><span class="v10-reel r2"><i></i></span></span><span class="v10-tape-window"><i></i></span><span class="v10-tape-ridge"></span>'}
  function drawList(){
const list=$('.v10-tape-list');if(!list)return;
const sig=tracks.map(t=>t.id).join('|')+'-'+selected;if(sig===renderedList&&list.children.length)return;renderedList=sig;
list.replaceChildren();
tracks.forEach((t,i)=>{const b=document.createElement('button');b.className='v10-tape-card'+(i===selected?' selected':'');b.setAttribute('aria-label',t.title);b.innerHTML='<span class="v10-mini-tape">'+tapeMarkup()+'</span>';setColor(b.querySelector('.v10-mini-tape'),i);b.querySelector('.v10-tape-title').textContent=t.title;b.querySelector('.v10-tape-artist').textContent=t.artist;b.onclick=()=>choose(i,!audio.paused&&power);list.append(b)});
}
  function draw(){
    if(!root)return;root.classList.toggle('powered-off',!power);root.classList.toggle('playing',!audio.paused&&power);
    const t=tracks[selected],tape=$('.v10-main-tape');setColor(tape,Math.max(0,selected));
    if(tape){tape.querySelector('.v10-tape-title').textContent=t?t.title:'YOUR MIX';tape.querySelector('.v10-tape-artist').textContent=t?t.artist:'导入本地音乐'}
    const displayTitle=$('.v10-lcd-title'),displayArtist=$('.v10-lcd-artist'),playBtn=$('.v10-play'),powerBtn=$('.v10-power');
    if(displayTitle)displayTitle.textContent=!power?'POWER OFF':t?t.title:'NO TAPE';
    if(displayArtist)displayArtist.textContent=power?(t?t.artist:'选择音乐文件'):'';
    if(playBtn){playBtn.querySelector('span').innerHTML=svg(!audio.paused&&power?'pause':'play');playBtn.setAttribute('aria-label',!audio.paused&&power?'暂停':'播放')}
    if(powerBtn)powerBtn.setAttribute('aria-checked',String(power));
    const label=$('.v10-status');if(label)label.textContent=!power?'OFF':selected<0?'EMPTY':audio.paused?(audio.currentTime?'PAUSE':'READY'):'PLAY';
    const index=$('.v10-track-index');if(index)index.textContent=(selected<0?'00':String(selected+1).padStart(2,'0'))+' / '+String(tracks.length).padStart(2,'0');
    updateLCD();drawList();document.body.classList.toggle('v10-radio-playing',!audio.paused&&power)
  }
  function open(container,onClose){
    closeHandler=onClose;renderedList='';
    container.innerHTML='<div class="v10-radio-shade"><section class="v10-radio" role="dialog" aria-modal="true" aria-label="音乐电台"><div class="v10-radio-head"><button class="v10-radio-close" aria-label="关闭电台">×</button></div><div class="v10-deck"><div class="v10-deck-brand"><div><strong>LIYUWEI<span> FM</span></strong><small>HI-FI CASSETTE SYSTEM</small></div><button class="v10-power" role="switch" aria-checked="true" aria-label="电源"><i></i></button></div><div class="v10-deck-upper"><div class="v10-speaker" aria-hidden="true"></div><div class="v10-lcd"><div class="v10-lcd-head"><b>TAPE A</b><span class="v10-status">EMPTY</span></div><div class="v10-lcd-title">NO TAPE</div><div class="v10-lcd-artist">选择音乐文件</div><div class="v10-lcd-bottom"><span class="v10-lcd-level">▰▰▰▰▰▰▰▰▰▰</span><b class="v10-lcd-time">00:00</b></div></div></div><div class="v10-deck-mouth"><div class="v10-main-tape">'+tapeMarkup()+'</div><div class="v10-tape-bay-bottom"></div></div><div class="v10-seek"><span class="v10-elapsed">00:00</span><input class="v10-playhead" aria-label="播放进度" type="range" min="0" max="1" step=".1" value="0"><span class="v10-duration">00:00</span></div><div class="v10-controls"><i class="v10-deck-screw left-top"></i><i class="v10-deck-screw right-top"></i><i class="v10-deck-screw left-bottom"></i><i class="v10-deck-screw right-bottom"></i><button class="v10-rew" aria-label="上一首，Shift 点击快退" title="上一首 / Shift 快退"><span>'+svg('rew')+'</span><small>REW</small></button><button class="v10-play" aria-label="播放"><span>'+svg('play')+'</span><small>PLAY</small></button><button class="v10-ff" aria-label="下一首，Shift 点击快进" title="下一首 / Shift 快进"><span>'+svg('ff')+'</span><small>FF</small></button><button class="v10-stop" aria-label="停止"><span>'+svg('stop')+'</span><small>STOP</small></button></div><div class="v10-volume"><label for="v10-volume-r">VOL</label><input id="v10-volume-r" aria-label="音量" type="range" min="0" max="1" step=".01" value="'+audio.volume+'"><span>●</span></div></div><div class="v10-tape-tray"><div class="v10-tape-list"></div></div></section></div>';
    root=container.querySelector('.v10-radio');
    $('.v10-radio-close').onclick=()=>{if(closeHandler)closeHandler();root=null};
    container.querySelector('.v10-radio-shade').onclick=e=>{if(e.target===e.currentTarget){if(closeHandler)closeHandler();root=null}};
    $('.v10-power').onclick=togglePower;$('.v10-play').onclick=play;$('.v10-stop').onclick=stop;
    $('.v10-rew').onclick=e=>e.shiftKey?seek(-10):previous();$('.v10-ff').onclick=e=>e.shiftKey?seek(10):next();
    $('.v10-playhead').oninput=e=>{if(Number.isFinite(audio.duration))audio.currentTime=+e.target.value;updateLCD()};
    $('.v10-volume input').oninput=e=>{audio.volume=+e.target.value};
    root.onkeydown=e=>{if(e.target.matches('input,button'))return;if(e.key===' '){e.preventDefault();play()}else if(e.key==='ArrowLeft'){e.preventDefault();seek(-10)}else if(e.key==='ArrowRight'){e.preventDefault();seek(10)}};
    root.tabIndex=-1;root.focus({preventScroll:true});draw();restore()
  }
  audio.addEventListener('timeupdate',updateLCD);audio.addEventListener('loadedmetadata',draw);audio.addEventListener('play',draw);audio.addEventListener('pause',draw);audio.addEventListener('ended',()=>{if(tracks.length>1)choose(selected+1,true);else stop()});audio.addEventListener('error',()=>setStatus('格式不支持 / 请选择其他音频'));
  window.V10Radio={open,close(){root=null},isPlaying:()=>!audio.paused&&power,mute(value){audio.muted=!!value},tracks:()=>tracks.length};
})();
