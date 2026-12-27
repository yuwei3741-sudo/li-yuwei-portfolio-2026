
/* V13: PS1 lid stays physically hinged to the rear of the photographed unit. */
(function(){
 const backIcon='<svg viewBox="0 0 48 32" focusable="false" aria-hidden="true"><path d="M10 3h25c8 0 12 5 10 12l-4 8c-2 4-5 6-11 6H14c-5 0-9-3-11-8L1.8 14C0 8 4 3 10 3Z" fill="#151617" stroke="currentColor" stroke-width="2.3"/><path d="m20 9-7 6 7 5v-4h8c3 0 4 1.8 4 4s-2 3.5-4 3.5h-3" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 function styleBack(){
  const sel='.crt-exit,.ps-close,.v10-radio-close,.v7-panel-close,.detail-light .close,.light .close,.v12-rack-back,.v8-back-room';
  all(sel).forEach(el=>{if(el.dataset.ret==='1')return;el.dataset.ret='1';el.classList.add('v13-return');el.setAttribute('aria-label',el.getAttribute('aria-label')||'返回');el.innerHTML=backIcon});
  const navHome=$('.v9-navlinks button[aria-label="返回电视大厅"]');if(navHome&&!navHome.dataset.ret){navHome.dataset.ret='1';navHome.classList.add('v13-return');navHome.innerHTML=backIcon}

 }
 new MutationObserver(styleBack).observe(document.body,{childList:true,subtree:true});styleBack();
 go(0);
})();
