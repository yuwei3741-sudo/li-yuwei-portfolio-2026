/* V8: preserve the exact V7 room layout and all existing projects.
   Photo is shown at its native aspect; optical sharpness is a display filter only. */
const v8OldHome=home,v8OldShow=showCase,v8OldTune=tune,v8OldHover=v7HoverDisc,v8OldDisplay=display;let v8GuideIndex=0;
const v8Icons={
 about:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="9.2" r="3"/><path d="M6.8 18.2c.55-3.6 2.8-5 5.2-5s4.65 1.4 5.2 5"/></svg>',
 guide:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/></svg>',
 radio:'<svg viewBox="0 0 24 24"><path d="M3 10v4M6.5 7v10M10 3v18M13.5 6v12M17 9v6M20.5 11v2"/></svg>',
 help:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.3 8.7a3 3 0 0 1 6 .4c0 1.9-3.3 2.7-3.3 4.5M12 17.2h.01"/></svg>'
};
function v8Logo(){
 return '<svg class="v8-logo-seal" viewBox="0 0 100 64" aria-hidden="true"><defs><linearGradient id="seal-blue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#174e9f"/><stop offset=".5" stop-color="#2b69bf"/><stop offset="1" stop-color="#101f63"/></linearGradient></defs><ellipse cx="50" cy="32" rx="46" ry="27" transform="rotate(-9 50 32)" fill="url(#seal-blue)" stroke="#f7f9ff" stroke-width="2.3"/><ellipse cx="50" cy="32" rx="40" ry="22" transform="rotate(-9 50 32)" fill="none" stroke="#e2eafa" stroke-width=".7"/><path d="M17 41 83 17M12 43 89 23" stroke="#fff" stroke-width=".8" opacity=".7"/><text x="50" y="36" font-family="Georgia,serif" font-weight="bold" font-style="italic" font-size="29" text-anchor="middle" fill="white" stroke="none">LYW</text><text x="50" y="48" font-family="Arial,sans-serif" font-size="6.8" text-anchor="middle" fill="#fff" stroke="none" letter-spacing="1.1">DESIGN</text></svg><span class="v8-wordmark">LI<span class="v8-star">✦</span>YUWEI</span><span class="v8-logo-div"></span><span class="v8-design-label">DESIGN<br>PORTFOLIO</span>'
}
function v8NavButtons(){
 return '<button '+(view===3?'class="active"':'')+' onclick="go(3)" aria-label="关于我">'+v8Icons.about+'<span>关于我</span></button><button '+(view===1?'class="active"':'')+' onclick="go(1)" aria-label="节目单">'+v8Icons.guide+'<span>节目单</span></button><button onclick="v7Panel(\'radio\')" aria-label="电台，'+(muted?'音效关闭':'音效打开')+'" title="电台">'+v8Icons.radio+'<span>电台</span></button><button class="v8-help" onclick="v7Panel(\'help\')" aria-label="操作帮助">'+v8Icons.help+'</button>'
}
nav=function(){
 header.className='v8-header'+(view===4?' v8-detail-hidden':'');
 header.innerHTML='<button class="v8-brand" onclick="go(0)" aria-label="电视大厅">'+v8Logo()+'</button><nav class="v8-header-links" aria-label="顶部导航">'+v8NavButtons()+'</nav>';
 const r=$('#v7-radio-state');if(r)r.textContent=muted?'SOUND OFF':'SOUND ON';
};
const v8SpineTitles=['POSTER','SHUIXIA','RED REST','DAPENG','HEYUAN','KEY VISUAL','CORAL','RED REST'];
const v8SpineColors=['#a3647a','#477b94','#aa4142','#c1ad75','#d5a943','#2f8b9a','#4c8297','#9c302a'];
function v8SpineRect(k){const x=882+k*37.4,y=459-k*2.32,w=17.4,h=139-k*.38;return v7Rect(x,y,w,h)}
function v8DrawAllDiscs(){
 const s=$('#shelf');if(!s)return;s.classList.add('v8-shelf');
 s.innerHTML='<span class='+String.fromCharCode(34)+'v8-photo-spines'+String.fromCharCode(34)+' aria-hidden='+String.fromCharCode(34)+'true'+String.fromCharCode(34)+' style='+String.fromCharCode(34)+v7Rect(874,452,300,146)+String.fromCharCode(34)+'></span>'+v3order.map((i,k)=>{const p=cfg.channels[i];return '<button class="v6-table-case v8-spine-case" data-ch="'+i+'" data-hint="'+p.title+' · DISC '+chNumber(i)+'" aria-label="光盘 '+chNumber(i)+' '+p.title+'" style="'+v8SpineRect(k)+';--spine-accent:'+v8SpineColors[i]+';z-index:'+(20-k)+'" onclick="showCase('+i+')"><span class="v8-real-spine"><i class="v8-spine-ps">PS</i><i class="v8-spine-num">'+chNumber(i)+'</i><b>'+v8SpineTitles[i]+'</b><i class="v8-spine-bar"></i></span><span class="v8-clear-edge"></span></button>'}).join('');
 all('.v8-spine-case').forEach(el=>{el.onpointerenter=()=>v7HoverDisc(+el.dataset.ch);el.onfocus=()=>v7HoverDisc(+el.dataset.ch)});
 const count=$('#v6-count');if(count){count.textContent=chNumber(ch)+' / 08 DISCS';$('#v6-count-line').style.width=(v3order.indexOf(ch)+1)*12.5+'%'}
}
v7DrawShelf=v8DrawAllDiscs;
function v8DisplaySharpen(){
 return '<svg class="v8-filter-def" width="0" height="0" aria-hidden="true"><defs><filter id="v8-display-detail" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feConvolveMatrix order="3" kernelMatrix="0 -0.17 0 -0.17 1.68 -0.17 0 -0.17 0" divisor="1" preserveAlpha="true" edgeMode="duplicate"/></filter></defs></svg><div class="v8-photo-detail" aria-hidden="true"></div>'
}
home=function(){
 v8OldHome();const st=$('.v7-room');st.classList.add('v8-room');
 st.insertAdjacentHTML('afterbegin',v8DisplaySharpen());
 // Keep the photograph itself, remove all duplicated top HUD controls.
 all('.v7-home-hud > #v7-logo,.v7-home-hud > .v7-system,.v7-home-hud > #v7-select,.v7-home-hud > #v7-contacts,.v7-home-hud > #v7-audio,.v7-home-hud > .v7-home-links,.v7-home-hud > .v7-bank').forEach(el=>el.remove());
 const prompt=document.getElementById('v7-prompt');if(prompt){prompt.textContent='';prompt.setAttribute('aria-hidden','true');prompt.tabIndex=-1}
 if(view===0){main.insertAdjacentHTML('beforeend','<div class="v8-footer"><button class="v8-footer-archive" onclick="go(2)" aria-label="光盘收藏架">◉ 光盘收藏架　DISC ARCHIVE</button><div class="v8-footer-count"><span id="v8-count-text"></span><div><i id="v8-count-bar"></i></div></div></div>');v8SyncCount(ch)}
 v8DrawAllDiscs();
 // The prior baked tooltip is a real unobtrusive entry button now.
 const hint=$('.v7-native-disc-hint');if(hint)hint.classList.add('v8-disc-hint');
 const m=$('.v7-mobile-nav');if(m)m.innerHTML='<button onclick="go(2)">◉ 光盘收藏架</button>'+v8NavButtons();
 st.style.transform='none';
};
function v8SyncCount(i){const n=document.getElementById('v8-count-text'),bar=document.getElementById('v8-count-bar');if(n)n.textContent=chNumber(i)+' / 08 DISCS';if(bar)bar.style.width=(v3order.indexOf(i)+1)*12.5+'%'} v7HoverDisc=function(i){v8OldHover(i);v8SyncCount(i)}; display=function(){v8OldDisplay();v8SyncCount(ch)}; tune=function(i){v8OldTune(i);if(view===0)v7HoverDisc(ch)};
const v8Category={
 2:'品牌 / 视觉识别',1:'品牌 / 服装设计',3:'编辑 / 书籍设计',4:'活动 / 文创策划',
 5:'主视觉 / 传播设计',0:'平面 / 海报设计',6:'环境 / 展陈设计',7:'毕业设计 / 空间'
};
guide=function(){
 playing=true;v8GuideIndex=ch;home();main.classList.add('v8-guide-main');const st=$('.v8-room');st.classList.add('v8-guide-room');
 $('.v7-native-disc-hint')?.classList.add('v8-guide-hint');const prompt=$('#v7-prompt');if(prompt)prompt.onclick=()=>go(2);
 main.insertAdjacentHTML('beforeend','<div class="v8-guide-vignette" aria-hidden="true"></div><section class="v8-program" aria-label="电视节目单"><div class="v8-program-kicker"><span>TV PROGRAMME　/　2026</span><span>08 CHANNELS</span></div><div class="v8-program-list" role="listbox" aria-label="八组项目" tabindex="0">'+v3order.map(i=>'<button class="v8-program-row" data-ch="'+i+'" role="option" aria-label="'+cfg.channels[i].title+'" onclick="v8GuideSelect('+i+')"><span class="v8-channel-code">[ CH '+chNumber(i)+' ]</span><span class="v8-channel-pipe">|</span><strong>'+cfg.channels[i].title+'</strong><span class="v8-channel-indicator"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="15" opacity=".5"/><path d="M16 0v8m0 16v8M0 16h8m16 0h8m-8-2v4M14 16h4"/></svg></span><span class="v8-channel-kind">'+v8Category[i]+'</span></button>').join('')+'</div><div class="v8-program-foot"><button class="v8-enter-channel" onclick="enter(v8GuideIndex)">进入频道 <span>ENTER CHANNEL</span><b>→</b></button><small>↑ ↓ SELECT　 /　 ENTER</small></div></section><button class="v8-back-room" onclick="go(0)">← 返回电视大厅</button>');
 v8GuideSelect(v8GuideIndex,false);
 const list=$('.v8-program-list');list.onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();const k=(v3order.indexOf(v8GuideIndex)+(e.key==='ArrowDown'?1:-1)+8)%8;v8GuideSelect(v3order[k]);all('.v8-program-row')[k].focus({preventScroll:true})}else if(e.key==='Enter'&&e.target===list){e.preventDefault();enter(v8GuideIndex)}};
 all('.v8-program-row').forEach(b=>{b.onpointerenter=e=>{if(e.pointerType==='mouse')v8GuideSelect(+b.dataset.ch)};b.ondblclick=()=>enter(+b.dataset.ch)});
 $('#screen').onclick=()=>enter(v8GuideIndex);
};
function v8GuideSelect(i,fx=true){
 if(v8GuideIndex===i&&fx&&$('.v8-program-row.active'))return;
 v8GuideIndex=ch=i;playing=true;
 all('.v8-program-row').forEach(b=>{let active=+b.dataset.ch===i;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active))});
 display();v7HoverDisc(i);if(fx){sound('tick');v5SignalSwitch($('#screen'),230)}
}
const v8OldEnter=enter;
enter=async function(i){
 if(view===1){const panel=$('.v8-program'),vig=$('.v8-guide-vignette');if(panel)panel.animate([{opacity:1},{opacity:0}],{duration:240,fill:'forwards'});if(vig)vig.animate([{opacity:1},{opacity:0}],{duration:240,fill:'forwards'})}
 return v8OldEnter(i);
};
window.onpointermove=e=>{pointerEase.tx=e.clientX;pointerEase.ty=e.clientY;const h=e.target.closest('[data-hint]')?.dataset.hint||'';cursor.textContent=h;cursor.dataset.label=h;cursor.style.opacity=h?1:0;stagePan.tx=0;stagePan.ty=0};
v5CursorLoop=function(){pointerEase.x+=(pointerEase.tx-pointerEase.x)*.23;pointerEase.y+=(pointerEase.ty-pointerEase.y)*.23;cursor.style.transform='translate('+pointerEase.x+'px,'+pointerEase.y+'px) translate(-50%,-50%)';requestAnimationFrame(v5CursorLoop)};
go(0);


