
(function(){
function drawV11Shelf(){
 const s=document.getElementById('shelf');if(!s)return;
 s.classList.add('v9-shelf','v10-shelf','v11-shelf');
 s.innerHTML='<span class="v11-cd-contact" aria-hidden="true" style="'+v7Rect(862,580,325,25)+'"></span><span class="v11-photo-bank" aria-hidden="true" style="'+v7Rect(874,455,302,145)+'"></span>'+v3order.map((i,k)=>'<button class="v11-cd-hit" style="'+v7Rect(874+k*37.75,455-k*2.51,37.75,145)+'" data-ch="'+i+'" aria-label="'+cfg.channels[i].title+'" onclick="showCase('+i+')"></button>').join('');
 all('.v11-cd-hit').forEach(el=>{el.onpointerenter=()=>v9HighlightDisc(+el.dataset.ch,el);el.onpointerleave=v9HideDiscHint;el.onfocus=el.onpointerenter;el.onblur=el.onpointerleave});
 v8SyncCount(ch);
}
v7DrawShelf=v8DrawAllDiscs=v9DrawCases=drawV11Shelf;
const h=home;home=function(){h();drawV11Shelf()};
const rr=renderRail;renderRail=function(){rr();all('.v4-garment').forEach((el,i)=>{const d=i-railSelected;el.style.setProperty('--soft-angle',Math.max(-21,Math.min(21,-d*10))+'deg')})};
go(0);
})();
