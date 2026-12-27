/* V10 is an additive revision on V9. No existing project art is modified.
   The approved room, TV and programme-guide composition remain in place. */
(function(){
 const extraPosters=[
  {name:'鸡尾酒上新',img:'media/posters-v10/cocktail-menu.webp',note:'V Lounge / 鸡尾酒视觉'},
 ];
 if(cfg.posters){
  for(const p of extraPosters)if(!cfg.posters.some(q=>q.img===p.img))cfg.posters.push(p);
  cfg.channels[0].pages=cfg.posters.map(p=>p.img);
  cfg.channels[0].desc='从夜场、节气到品牌节日视觉，共 '+cfg.posters.length+' 张竖幅招贴。';
 }
 // The same CSS 3D shells as V9, now thin and almost side-on, and held by a
 // physically plausible slim period storage rack instead of an opaque photo strip.
 const v10BaseHome=home, v10BaseGuide=guide, v10OriginalShow=showCase, v10OriginalPanel=v7Panel, v10OriginalClose=closeCase;
 const v10Angles=[83.2,84.4,83.7,84.1,85.1,83.8,84.6,83.0];
 function v10DrawShelf(){
  const s=document.getElementById('shelf');if(!s)return;
  s.classList.add('v9-shelf','v10-shelf');
  s.innerHTML='<span class="v10-storage-shadow" aria-hidden="true" style="'+v7Rect(864,562,323,45)+'"></span><span class="v10-storage-rack" aria-hidden="true" style="'+v7Rect(872,438,309,163)+'"><i class="v10-rack-back"></i><i class="v10-rack-side left"></i><i class="v10-rack-side right"></i><i class="v10-rack-base"></i></span>'+v3order.map(v9CaseMarkup).join('');
  all('.v9-upright').forEach((el,k)=>{
   const x=882+k*35.5,y=460-k*2.16+(k%3===1?.55:0),w=36,h=130.5;
   Object.assign(el.style,{left:(x/V7_W*100)+'%',top:(y/V7_H*100)+'%',width:(w/V7_W*100)+'%',height:(h/V7_H*100)+'%'});
   el.style.setProperty('--turn',v10Angles[k]+'deg');
   el.classList.add('v10-upright-case');el.removeAttribute('data-hint');
   el.onpointerenter=()=>v9HighlightDisc(+el.dataset.ch,el);el.onpointerleave=v9HideDiscHint;el.onfocus=()=>v9HighlightDisc(+el.dataset.ch,el);el.onblur=v9HideDiscHint;
  });
  v8SyncCount(ch);
 }
 v7DrawShelf=v8DrawAllDiscs=v9DrawCases=v10DrawShelf;
 // Approved scene retained. Native UI and case artwork stay crisp at all zooms.
 home=function(){
  v10BaseHome();const s=$('.v9-room');if(s){s.classList.add('v10-room');v10DrawShelf()}
  document.body.classList.add('v10-native-cursor');
 };
 // No custom cursor: let Windows / browser supply its normal high-contrast arrow.
 window.onpointermove=e=>{if(typeof cursor!=='undefined'){cursor.textContent='';cursor.style.opacity=0}}
 document.body.classList.add('v10-native-cursor');
 v7Panel=function(which){
  if(which!=='radio')return v10OriginalPanel(which);
  if(busy||overlay.childElementCount)return;
  document.body.dataset.open='v10-radio';
  window.V10Radio.open(overlay,()=>{window.V10Radio.close();overlay.replaceChildren();document.body.dataset.open='';v7PanelOpen=''});
 };
 closeCase=function(){
  if(document.body.dataset.open==='v10-radio'||overlay.querySelector('.v10-radio')){
    window.V10Radio.close();overlay.replaceChildren();document.body.dataset.open='';v7PanelOpen='';return;
  }
  return v10OriginalClose();
 };
 // Preserve existing open case, PS1 insertion, book, gallery, project layout,
 // and the programme guide that the user approved.
 go(0);
})();
