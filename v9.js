/* V9 focused revision: no branding banner; real individually transformed
   upright jewel cases. The original room asset and all projects remain. */
const v9BaseHome=home,v9BaseHover=v7HoverDisc;
const v9SpineNames=['POSTERS','SHUIXIA','RED REST','DAPENG','HEYUAN','KEY VISUAL','SUPER CORAL','RED REST'];
const v9SpinePaper=['#292328','#242c30','#352020','#c4b9a3','#665026','#233e43','#28454a','#422628'];
const v9SpineInk=['#e8e3d9','#e8e9e6','#ece1d9','#302d25','#f3e8d8','#e1ece6','#e8ebe5','#f1dfd6'];
const v9YAngle=[78,79,76,78,79,76,78,77];
function v9PhotoPatch(x,y,w,h,sx,sy,sw=w,sh=h,tone=1){
 return '<span class="v9-photo-repair" aria-hidden="true" style="'+v7Rect(x,y,w,h)+';--tone:'+tone+';background-size:'+(V7_W/sw*100)+'% '+(V7_H/sh*100)+'%;background-position:'+(sx/(V7_W-sw)*100)+'% '+(sy/(V7_H-sh)*100)+'%"></span>'
}
const v9TopPatches=()=>[
 [10,14,222,69,10,0,222,18,.91], // left demo logo: clean upper walnut
 [33,66,115,24,33,91,115,24,.79], // tiny baked system line
 [531,14,289,72,531,92,289,72,.77], // center demo HUD
 [1065,20,130,55,1065,0,130,24,.9], // contact button
 [1186,20,140,55,1186,0,140,24,.9], // audio button
 [1264,66,61,25,1264,97,61,25,.7] // tiny menu
].map(a=>v9PhotoPatch(...a)).join('');
const v9BottomPatches=()=>[[576,698,192,35,576,731,192,23,.85],[1195,687,124,48,1195,635,124,48,.91]].map(a=>v9PhotoPatch(...a)).join(''); const v9HintPatches=()=>[
 [979,389,101,16,979,371,101,16,.97],[975,401,108,36,975,382,108,7,1.03],[969,430,19,19,969,383,19,8,.98]
].map(a=>v9PhotoPatch(...a)).join('');
function v9HomeIcon(){return '<svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="13" rx="2"/><path d="M8 3l4 3 4-3"/></svg>'}
nav=function(){
 header.className='v9-nav'+(view===4?' v9-detail-hidden':'');
 header.innerHTML='<nav class="v9-navlinks" aria-label="网站导航">'+(view!==0?'<button onclick="go(0)" aria-label="返回电视大厅">'+v9HomeIcon()+'<span>首页</span></button>':'')+v8NavButtons()+'</nav>';
 const radio=$('#v7-radio-state');if(radio)radio.textContent=muted?'SOUND OFF':'SOUND ON';
};
function v9CaseRect(k){
 return v7Rect(874+k*37.3,459-k*2.18+(k===4?1.5:0),39.9,137-k*.25-(k===2?1.2:0))
}
function v9CaseMarkup(i,k){
 const p=cfg.channels[i],amber=v8SpineColors[i],name=v9SpineNames[i],paper=v9SpinePaper[i],ink=v9SpineInk[i];
 return '<button class="v6-table-case v9-upright" data-ch="'+i+'" aria-label="光盘 '+chNumber(i)+' '+p.title+'" style="'+v9CaseRect(k)+';--turn:'+v9YAngle[k]+'deg;--case-paper:'+paper+';--case-ink:'+ink+';--case-accent:'+amber+';--cover:url('+p.cover+');--lean:'+[-.4,.3,-.7,.4,0,-.5,.45,-.5][k]+'deg;z-index:'+(30-k)+'" onclick="showCase('+i+')"><span class="v9-jewel-object"><span class="v9-case-back"><img src="'+p.cover+'" alt="" draggable="false"></span><span class="v9-case-top"></span><span class="v9-case-bottom"></span><span class="v9-case-side"><i class="v9-spine-print-mark"></i><span class="v9-spine-print-title">'+name+'</span><small>'+chNumber(i)+'</small><i class="v9-spine-print-color"></i></span><span class="v9-case-right"></span><span class="v9-case-front"><img src="'+p.cover+'" alt="" draggable="false"><span class="v9-front-clips"></span><span class="v9-crystal-reflection"></span></span></span></button>';
}
function v9DrawCases(){
 const s=$('#shelf');if(!s)return;s.classList.add('v9-shelf');
 s.innerHTML='<span class="v9-case-contact" aria-hidden="true" style="'+v7Rect(869,560,311,44)+'"></span><span class="v9-case-occlusion" aria-hidden="true" style="'+v7Rect(873,443,302,154)+'"></span>'+v3order.map(v9CaseMarkup).join('');
 all('.v9-upright').forEach(el=>{
  el.onpointerenter=()=>v9HighlightDisc(+el.dataset.ch,el);
  el.onpointerleave=()=>v9HideDiscHint();
  el.onfocus=()=>v9HighlightDisc(+el.dataset.ch,el);
  el.onblur=()=>v9HideDiscHint();
 });
 v8SyncCount(ch);
}
v7DrawShelf=v8DrawAllDiscs=v9DrawCases;
function v9HighlightDisc(i,el){
 v9BaseHover(i);const h=$('.v9-disc-tooltip'),s=$('.v9-room');if(!h||!s)return;const ar=el.getBoundingClientRect(),sr=s.getBoundingClientRect();
 h.style.left=(100*(ar.left+ar.width/2-sr.left)/sr.width)+'%';h.style.top=(100*(ar.top-sr.top)/sr.height)+'%';
 h.querySelector('small').textContent='DISC '+chNumber(i);h.querySelector('b').textContent=cfg.channels[i].title;h.classList.add('visible');
}
function v9HideDiscHint(){$('.v9-disc-tooltip')?.classList.remove('visible')}
home=function(){
 v9BaseHome();const st=$('.v8-room');st.classList.add('v9-room');document.querySelector('.v7-home-hud')?.remove();
 $('.v7-native-disc-hint')?.remove();
 st.insertAdjacentHTML('afterbegin','<div class="v9-top-scrim" aria-hidden="true"></div>'+v9TopPatches()+v9HintPatches()+v9BottomPatches());
 st.insertAdjacentHTML('beforeend','<div class="v9-disc-tooltip" aria-hidden="true"><small></small><b></b></div>');
 // No demo hover label or additional cursor text on jewel cases.
 all('.v9-upright').forEach(el=>el.removeAttribute('data-hint'));const tv=document.getElementById('screen'),lid=document.getElementById('lid');if(tv)tv.dataset.hint='点击电视进入项目';if(lid)lid.dataset.hint='查看光盘';
 const m=$('.v7-mobile-nav');if(m)m.innerHTML='<button onclick="go(2)">◉ 光盘收藏架</button>'+v8NavButtons();
};
const v9OriginalShow=showCase;
showCase=function(i){v9HideDiscHint();cursor.textContent='';cursor.dataset.label='';cursor.style.opacity=0;v9OriginalShow(i)};
window.onpointermove=e=>{
 pointerEase.tx=e.clientX;pointerEase.ty=e.clientY;
 const caseTarget=e.target.closest('.v9-upright,.ps-case'),tip=e.target.closest('.v9-disc-tooltip,.ps-action');
 const hint=caseTarget||tip?'':(e.target.closest('[data-hint]')?.dataset.hint||'');
 // A box uses exactly one hint above its spine, never a second cursor caption.
 cursor.textContent=hint;cursor.dataset.label=hint;cursor.style.opacity=(hint||caseTarget)?1:0;
 stagePan.tx=0;stagePan.ty=0;
};
go(0);



