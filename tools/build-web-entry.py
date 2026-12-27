from pathlib import Path
from PIL import Image
from io import BytesIO
import base64,re,json,gzip,os
root=Path(__file__).resolve().parents[1]
os.chdir(root)
def preview(path,size,quality,alpha=False):
    im=Image.open(path).convert("RGBA" if alpha else "RGB")
    shape=im.size
    im.thumbnail(size,Image.Resampling.LANCZOS)
    b=BytesIO(); im.save(b,format="WEBP",quality=quality,method=6,alpha_quality=75)
    return "data:image/webp;base64,"+base64.b64encode(b.getvalue()).decode(),shape
room,_=preview("media/room20.webp",(850,478),67)
# Visible menu cover slots and initial images of major viewers, unchanged full assets.
paths=["media/original/page-10.webp","media/shark/0.webp","media/kv/a29-0.webp","media/kv/clean-cover.webp",
"media/original/page-04.webp","media/original/page-11.webp","media/original/page-18.webp","media/redrest-space/page-14.webp",
"media/redrest-space/page-21.webp","media/opening/portfolio-cover.webp","media/resume/page-1.webp","media/h0.webp"]
thumbs={p:preview(p,(480,350),56) for p in paths if Path(p).exists() and p!="media/resume/page-1.webp"}
archive={}
for i in range(8):
    for kind in ["cover","disc"]:
        url=f"media/archive-mobile/{kind}-{i}.webp"
        archive[url]=preview(url,(280,280),53,alpha=kind=="disc")[0]
archive["media/resume/page-1.webp"]=preview("media/resume/page-1.webp",(820,1160),76)[0]
alias={}
for i,n in enumerate([6,2,1,3,4,5,7,8]):
    for kind in ["cover","disc"]:
        alias[f"media/discs/{kind}-{n}.webp"]=f"media/archive-mobile/{kind}-{i}.webp"
        if i==7:alias[f"media/redrest-space/{kind}.webp"]=f"media/archive-mobile/{kind}-{i}.webp"

css_list=re.findall(r'<link rel="stylesheet" href="([^"]+)">',Path("tools/experience.template.html").read_text())
source=Path("tools/experience.template.html").read_text()
# Preserve each classic script as an independent script, so no declaration hoisting crosses scripts.
def stylesheet(m):
    p=m[1].split("?")[0]
    return '<style data-source="'+p+'">\n'+Path(p).read_text()+'\n</style>'
def script(m):
    p=m[1].split("?")[0]
    code=Path(p).read_text()
    if re.search(r'</script',code,re.I): raise ValueError(p)
    return '<script data-source="'+p+'">\n'+code+'\n</script>'
source=re.sub(r'<link rel="stylesheet" href="([^"]+)">',stylesheet,source)
source=re.sub(r'<script src="([^"]+)"></script>',script,source)
fallback='''<style>
:root{--room-quick:url("'''+room+'''")}
.v5-room.v3-stage.v7-room.v8-room.v12-room{
 background-image:var(--room-original,url(media/room20.webp)),var(--room-quick)!important;
 background-size:100% 100%,100% 100%!important;
 background-position:center,center!important;
 background-repeat:no-repeat,no-repeat!important;
}
.edgrid button div.has-preview{background-position:center;background-size:cover;background-repeat:no-repeat}
.edgrid button div.has-preview img:not(.preview-ready){opacity:0}
img.preview-pending:not(.preview-ready){background-position:center;background-size:contain;background-repeat:no-repeat;color:transparent;font-size:0}
</style>'''
# Add early preload, avoiding duplicate requests (same URL, credentials and image destination).
source=source.replace('<title>','<link rel="preload" as="image" href="media/room20.webp" fetchpriority="high"><title>',1)
# Fallback styles come after all legacy styles, before boot code (v21 contains no room overrides).
source=source.replace('<body>',fallback+'<body>',1)
helper='''<script>
/* Embedded previews show the actual artwork immediately on slow or failed image requests.
   Originals still load into the ordinary image nodes and remain the zoom/download source. */
(()=>{
const previews='''+json.dumps(thumbs,separators=(',',':'))+''';
const quickArt='''+json.dumps(archive,separators=(',',':'))+''';
const artAliases='''+json.dumps(alias,separators=(',',':'))+''';
window.V25FastArt=src=>quickArt[artAliases[src]||src]||src;
const tracked=new WeakSet(), retryCounts=new WeakMap();
let roomAttempts=0;const roomHigh=new Image();roomHigh.fetchPriority='high';roomHigh.onload=()=>{if(roomAttempts)document.documentElement.style.setProperty('--room-original','url(\"'+roomHigh.src+'\")')};roomHigh.onerror=()=>{if(roomAttempts>=2)return;roomAttempts++;setTimeout(()=>roomHigh.src='media/room20.webp?retry='+roomAttempts,roomAttempts*1300)};roomHigh.src='media/room20.webp';
function key(img){try{return decodeURIComponent(new URL(img.getAttribute('src'),location.href).pathname.split('/media/').pop()).replace(/^/,'media/')}catch{return ''}}
function loaded(img){if(img.classList.contains('preview-pending')){img.classList.remove('preview-pending');img.style.removeProperty('background-image');if(img.dataset.previewRatio){img.style.removeProperty('aspect-ratio');delete img.dataset.previewRatio}}if(img.closest('.has-preview'))img.classList.add('preview-ready')}
function prepare(img){
 if(tracked.has(img))return;tracked.add(img);
 const k=key(img), art=quickArt[artAliases[k]||k];const info=previews[k]||(art&&k!=='media/resume/page-1.webp'?[art,[280,280]]:null);
 if(info&&!(img.complete&&img.naturalWidth)){
   const [uri,[w,h]]=info;
   const card=img.closest('.edgrid button div');
   if(card){card.classList.add('has-preview');card.style.backgroundImage='url("'+uri+'")';img.fetchPriority='high'}
   else{img.classList.add('preview-pending');img.style.backgroundImage='url("'+uri+'")';if(!img.hasAttribute('height')&&!img.style.aspectRatio){img.style.aspectRatio='auto '+w+' / '+h;img.dataset.previewRatio='1'}}
 }
 if(img.complete&&img.naturalWidth)loaded(img);
}
document.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement)loaded(e.target)},true);
document.addEventListener('error',e=>{
 const img=e.target;if(!(img instanceof HTMLImageElement)||!img.isConnected)return;
 const src=img.getAttribute('src');if(!src||!src.includes('media/')||src.startsWith('data:'))return;
 prepare(img);const n=retryCounts.get(img)||0;if(n>=2)return;retryCounts.set(img,n+1);
 setTimeout(()=>{if(!img.isConnected||img.getAttribute('src')!==src||img.naturalWidth)return;const u=new URL(src,location.href);if(u.origin!==location.origin)return;u.searchParams.set('retry',String(n+1));img.src=u.href},1000+n*2400);
},true);
new MutationObserver(records=>{
 for(const r of records)for(const n of r.addedNodes)if(n.nodeType===1&&n.isConnected){if(n instanceof HTMLImageElement)prepare(n);else n.querySelectorAll('img').forEach(prepare)}
}).observe(document.body,{childList:true,subtree:true});
})();
</script>'''
source=source.replace('<body>','<body>'+helper,1)
Path('experience.html').write_text(source)
p=Path('index.html');p.write_text(p.read_text().replace('load-20261227','fast-20261227').replace('archive-20261227','fast-20261227'))
print('room preview',len(room),'cover previews',sum(len(x[0]) for x in thumbs.values()),'archive previews',sum(map(len,archive.values())),'entry bytes',len(source.encode()),'gzip',len(gzip.compress(source.encode())))
