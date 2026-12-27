/* V17 black/yellow field equipment controls; keep the orange programme rows. */
(function(){
 let menuOpen=false,lastView=-1;
 const svg=(s)=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+s+'</svg>';
 const icons={
 about:svg('<path d="M13 4H4v16h16v-9M12 13l-1 4 4-1 7-7-3-3zM17 8l3 3"/>'),
 guide:svg('<rect x="3" y="6" width="18" height="15" rx="2"/><path d="m7 2 5 4 5-4M6 10h12M6 14h9M6 17h7"/>'),
 radio:svg('<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h4v7H3zM17 13h4v7h-4z"/>'),
 help:svg('<circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 1 1 5 2.5L12 14M12 18h.01"/>'),
 contacts:svg('<rect x="4" y="3" width="16" height="18" rx="1.5"/><circle cx="12" cy="9" r="3"/><path d="M7 18v-1a5 5 0 0 1 10 0v1M2 7h3M2 12h3M2 17h3"/>'),
 audio:svg('<path d="M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>'),
 menu:svg('<path d="M4 5h16M4 12h16M4 19h16"/>'),
 tv:svg('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="m8 2 4 4 4-4"/>'),
 disc:svg('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><path d="M4 11a8 8 0 0 1 6-7M14 20a8 8 0 0 0 6-7"/>'),
 download:svg('<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>')
 };
 function big(act,icon,cn,en,selected=false){return '<button class="v15-hw v17-big '+(selected?'v17-selected':'')+'" data-ui-action="'+act+'" aria-label="'+cn+'">'+icons[icon]+'<span><strong>'+cn+'</strong><small>// '+en+'</small></span><i class="v17-status-led"></i><i class="v17-brackets"></i></button>'}
 function mini(act,ic,label,active=false){return '<button class="v15-hw v17-mini '+(active?'v17-on':'')+'" data-ui-action="'+act+'" aria-label="'+label+'">'+icons[ic]+'<small>'+label+'</small></button>'}
 function item(act,ic,label,en){return '<button data-ui-action="'+act+'" class="v15-menu-item">'+icons[ic]+'<b>'+label+'</b><span>'+en+'</span></button>'}
 function closeMenu(){if(!menuOpen)return;menuOpen=false;nav()}
 nav=function(){
   if(lastView!==view){menuOpen=false;lastView=view}
   header.className='v9-nav v15-hud v17-hud'+(view===4?' v9-detail-hidden':'');
   header.innerHTML='<nav class="v9-navlinks v15-navlinks v17-navlinks" aria-label="网站导航">'+
    (view!==0?'<button data-ui-action="home" aria-label="返回电视大厅">'+icons.tv+'</button>':'')+
    big('contacts','about','关于我','ABOUT ME')+big('guide','guide','节目单','TV GUIDE',true)+
    big('radio','radio','电台','RADIO STATION')+big('help','help','帮助','FIELD GUIDE')+
    '</nav>';
   header.querySelectorAll('[data-ui-action]').forEach(b=>b.onclick=()=>{
    const action=b.dataset.uiAction;
    if(action==='menu'){menuOpen=!menuOpen;nav();header.querySelector('[data-ui-action="menu"]')?.focus({preventScroll:true});return}
    if(action==='audio'){mute();return}
    menuOpen=false;
    if(action==='contacts'||action==='contact-info'){nav();go(3);return}
    if(action==='home'){go(0);return}
    if(action==='guide'){go(1);return}
    if(action==='archive'){go(2);return}
    nav();if(action==='radio'||action==='help')v7Panel(action)
   });
 };
 const oldMute=mute;
 mute=function(){oldMute();window.V10Radio?.mute?.(muted)};
 document.addEventListener('pointerdown',e=>{if(menuOpen&&!e.target.closest('.v17-navlinks'))closeMenu()});
 document.addEventListener('keydown',e=>{if(menuOpen&&e.key==='Escape'){e.preventDefault();closeMenu()}});
 function footer(){
   const a=$('.v8-footer-archive'), c=$('.v8-footer-count');
   if(a&&!a.dataset.v17){a.dataset.v17='1';a.innerHTML='<span class="v17-brackets"></span>'+icons.disc+'<span class="v17-archive-type"><strong>光盘收藏架</strong><small>// DISC ARCHIVE ◂</small></span>'+icons.disc}
   if(c&&!c.dataset.v17){c.dataset.v17='1';c.insertAdjacentHTML('afterbegin','<span class="v17-brackets"></span>');c.insertAdjacentHTML('beforeend','<small class="v17-count-status">[SYSTEM: OPERATIONAL]</small>')}
 }
 const sync=v8SyncCount;
 v8SyncCount=function(i){sync(i);const n=$('#v8-count-text');if(n)n.innerHTML='<b>'+chNumber(i)+'</b><strong>/08</strong> <span>DISCS</span>';footer()};
 const origHome=home;home=function(){origHome();footer();v8SyncCount(ch)};
 const discNames=['海报设计','服装设计','品牌设计','书籍设计','活动策划','主视觉设计','生态展板设计','空间设计'];
 const origHint=v9HighlightDisc;v9HighlightDisc=function(i,e){origHint(i,e);const h=$('.v9-disc-tooltip');if(h){h.querySelector('b').textContent=discNames[i]||cfg.channels[i].title;h.querySelector('small').textContent='// 光盘 '+chNumber(i)}};
 nav();footer();v8SyncCount(ch);
})();