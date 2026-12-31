
(()=>{
 const $=s=>document.querySelector(s)
 let lastKey=''
 window.VTFolioMethod=(b,i)=>{
    const methods=window.vtStudies||[]
    const k=methods.find(t=>t.id===b.id)
    if(!k||lastKey===b.id)return
    lastKey=b.id
    $('#provenance').innerHTML='<details><summary><span>这份提案从哪来？</span><b>'+k.origin+'　 ·　 '+k.length+'</b></summary><div><p><strong>过去怎么做</strong>'+k.method+'</p><p><strong>这次改了什么</strong>'+k.recast+'</p></div><a href="memory.html?topic='+k.id+'-'+k.page+'#origin">在第二大脑看依据 ↗</a></details>'
 }
 document.addEventListener('DOMContentLoaded',()=>{
  const wall=$('#collection')
  if(!wall)return
  for(let a of wall.querySelectorAll('.coverlink')){
   const img=a.querySelector('.copy img'),hint=a.querySelector('.hovernote'),start=img.src,id=a.dataset.book
   let timer=0,ready=false,prev=-1
   const label=hint.innerHTML,active=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches
   const set=n=>{
    if(prev===n||!active())return
    prev=n
    const pic=new Image();pic.src=n===1?start:'plates/'+id+'-'+n+'.webp'
    pic.decode().then(()=>{
     if(!ready||prev!==n)return
     img.src=pic.src;hint.innerHTML='0'+n+' / 08　打开 ↗'
     img.animate([{opacity:.38,clipPath:'inset(0 9% 0 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}],{duration:246,easing:'cubic-bezier(.25,.7,.1,1)'})
    },()=>{})
   }
   a.addEventListener('pointerenter',e=>{
    if(e.pointerType!=='mouse'||!active())return
    timer=setTimeout(()=>{ready=true;prev=1;hint.innerHTML='左右滑看　/　点击打开 ↗'},340)
   })
   a.addEventListener('pointermove',e=>{if(ready&&e.pointerType==='mouse'){const r=a.getBoundingClientRect(),n=Math.max(1,Math.min(8,1+Math.floor((e.clientX-r.left)/r.width*8)));set(n)}})
   a.addEventListener('pointerleave',()=>{clearTimeout(timer);ready=false;prev=-1;img.src=start;hint.innerHTML=label})
  }
 })
})()

;
(function(){
'use strict'
const books=window.VTBooks,$=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),n2=n=>String(n).padStart(2,'0')
const fonts={cn:'"PingFang SC","Microsoft YaHei",sans-serif',ui:'Arial,sans-serif',mono:'"Courier New",monospace',display:'Georgia,"Times New Roman",serif',classic:'"Times New Roman",serif',serif:'"Songti SC","STSong","SimSun",serif',impact:'"Arial Black",sans-serif'}
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const num=(v,fmt)=>v.toLocaleString('en-US',{minimumFractionDigits:fmt==='0.0'?1:0,maximumFractionDigits:2})
const still=matchMedia('(prefers-reduced-motion: reduce)')
const reduce=()=>still.matches||document.documentElement.classList.contains('still')
const frame=$('#playframe'),screen=$('#screen'),stage=$('#stage'),page=$('#reader'),collection=$('#collection'),note=$('#note')
const st={book:null,p:0,timer:null,auto:false,mode:'',gen:0,paused:false}
const pid=(b,i)=>b.id+(i?'-'+(i+1):'')
const thumb=(b,i)=>'plates/'+b.id+'-'+(i+1)+'.webp'
const uri=(b,k)=>'deck/'+b.id+'.'+k
const labels={agent:'AI 客服验收',motor:'新车定价',scent:'香氛零售',ledger:'季度复盘',blueprint:'研发规划',supper:'门店运营'}
function makeWall(){
 books.forEach((b,i)=>{
   const art=document.createElement('article')
   art.className='edition';art.style.setProperty('--delay',i*56+'ms')
   art.innerHTML='<a href="#'+b.id+'" class="coverlink" data-book="'+b.id+'" aria-label="播放 '+b.meta.title+'"><span class="copy"><i class="sheets"></i><img draggable="false" alt="'+b.meta.title+'" src="'+thumb(b,0)+'"><span class="hovernote">放映 8 页 '+icon('launch')+'</span></span><span class="bookcap"><small>'+n2(i+1)+'</small><b>'+b.edition+'</b>'+icon('launch')+'</span></a>'+
       '<nav><a href="'+b.lab+'.html">'+b.action+' '+icon('launch')+'</a><a href="'+uri(b,'pptx')+'" download>PPTX '+icon('down')+'</a><a href="'+uri(b,'pdf')+'" download>PDF '+icon('down')+'</a></nav>'
   const el=art.querySelector('.coverlink')
   el.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||reduce())return
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
    el.style.setProperty('--rx',(-y*9)+'deg');el.style.setProperty('--ry',(x*11)+'deg')
   })
   collection.append(art)
 })
}
function makeIndex(){
 if($('#groups').childElementCount)return
 $('#groups').innerHTML=books.map((b,i)=>'<article class="set"><div class="setnav"><h2>'+n2(i+1)+'　'+b.meta.title+'</h2><a href="'+b.lab+'.html">'+b.action+' '+icon('launch')+'</a><a download href="'+uri(b,'pptx')+'">PPTX '+icon('down')+'</a></div><div class="tiles">'+b.slides.map((s,j)=>'<a href="#'+pid(b,j)+'"><img loading="lazy" alt="" src="'+thumb(b,j)+'"><span>'+n2(j+1)+'</span>'+s.key_message+'</a>').join('')+'</div></article>').join('')
}
function el(k,c,t){let node=document.createElement(k);node.className=c;if(t!=null)node.textContent=t;return node}
function decorate(n,k,v){
 let elem=el(k||'div','obj fx-'+(n.fx||n.k),v),z=elem.style
 z.left=n.x+'px';z.top=n.y+'px';z.width=n.w+'px';z.height=n.h+'px';z.setProperty('--t',(Math.min(16,n.d||0)*36)+'ms')
 if(n.trans)z.opacity=1-n.trans/100
 return elem
}
function text(n,canvas,ct){
 const o=decorate(n,'div',n.txt),z=o.style
 let family=fonts[n.face]||fonts.cn
 z.fontFamily=family;z.fontSize=n.size+'px';z.fontWeight=n.bold?700:400;z.fontStyle=n.italic?'italic':'normal'
 z.justifyContent=n.align==='right'?'flex-end':n.align==='center'?'center':'flex-start'
 z.color='#'+n.color;z.letterSpacing=(n.space||0)+'px';z.fontVariantNumeric='tabular-nums'
 ct.font=(n.italic?'italic ':'')+(n.bold?'700 ':'400 ')+n.size+'px '+family
 let need=ct.measureText(n.txt).width+.25
 if(need>n.w){
   const ratio=Math.min(n.w/need,1);z.fontSize=n.size*ratio+'px';o.dataset.fit=ratio.toFixed(3)
 }
 canvas.append(o)
 if(!reduce()&&canvas.classList.contains("animated")&&n.size>=45&&/^[+\-−]?\d[\d.,]*%?$/.test(n.txt)){
   let target=Number(n.txt.replace(/[,+%−-]/g,'')),power=(n.txt.split('.')[1]||'').replace(/%/g,'').length,sign=(n.txt.match(/^[+\-−]/)||[''])[0]
   let start=performance.now()+Math.min(16,n.d||0)*36
   const animate=time=>{
    if(!o.isConnected)return
    let f=(time-start)/620
    if(f>=1){o.textContent=n.txt;return}
    if(f>=0)o.textContent=sign+(target*(1-Math.pow(1-f,3))).toLocaleString('en-US',{minimumFractionDigits:power,maximumFractionDigits:power})+(n.txt.includes('%')?'%':'')
    requestAnimationFrame(animate)
   };requestAnimationFrame(animate)
 }
}
function view(ir,s,anim=true){
 const canvas=el('article','slide '+ir.id+(anim&&!reduce()?' animated':''))
 canvas.style.backgroundColor='#'+s.bg
 const ct=document.createElement('canvas').getContext('2d')
 canvas.setAttribute('aria-label',s.key_message)
 function draw(n){
  if(n.k==='text'){text(n,canvas,ct);return}
  if(n.k==='table'){
    const tab=el('div','');tab.setAttribute('role','table')
    n.rows.forEach((r,i)=>{
     let x=n.x,y=n.y+i*n.rh
     let row=el('div','obj fx-sheet');row.setAttribute('role','row');row.style.left=x+'px';row.style.top=y+'px';row.style.height=n.rh+'px'
     row.style.setProperty('--t',((n.d+i)*36)+'ms')
     r.forEach((v,j)=>{
       const a=n.colors[i][j],td=el('div','',v)
       td.setAttribute('role',i?'cell':'columnheader')
       let fs=i?n.size:Math.max(n.size-2,16)
       ct.font=(a.bold?'700 ':'400 ')+fs+'px '+fonts.cn
       fs*=Math.min(1,(n.cols[j]-2*n.pad)/(ct.measureText(v).width+.5))
       Object.assign(td.style,{width:n.cols[j]+'px',minWidth:n.cols[j]+'px',display:'flex',alignItems:'center',height:'100%',fontWeight:a.bold?700:400,fontFamily:fonts.cn,fontSize:fs+'px',padding:'0 '+n.pad+'px',backgroundColor:'#'+a.fill,color:'#'+a.color,justifyContent:{center:'center',right:'flex-end',left:'flex-start'}[a.align]})
       row.append(td)
     });tab.append(row)
    });canvas.append(tab);return
  }
  if(n.k==='graph'){
   const step=n.w/n.names.length,base=n.y+n.h-45,width=step/(1+n.gap/100)
   n.names.forEach((label,j)=>{
    let height=(n.values[j]-n.min)/(n.max-n.min)*(n.h-62),x=n.x+step*j
    if(height>0)draw({x:x+(step-width)/2,y:base-height,w:width,h:height,k:'box',fill:n.colors[j],d:n.d+1+j,fx:'rise'})
    draw({k:'text',x,y:base+9,w:step,h:34,face:'cn',txt:label,color:n.axis,size:n.size,align:'center',d:n.d})
    draw({k:'text',x,y:base-height-36,w:step,h:30,face:'ui',txt:num(n.values[j],n.fmt),bold:true,color:n.axis,size:n.size+4,align:'center',d:n.d+7})
   });return
  }
  if(n.k==='line'){
    const x=n.x2-n.x,y=n.y2-n.y,r=Math.atan2(y,x)
    let line=decorate({...n,y:n.y-n.lw/2,w:Math.hypot(x,y),h:n.lw,fx:'bar'})
    line.style.rotate=r+'rad';line.style.transformOrigin='0 50%'
    if(n.dash)line.style.background='repeating-linear-gradient(90deg,#'+n.color+' 0 7px,transparent 7px 12px)'
    else line.style.background='#'+n.color
    if(n.arrow){
     let arr=el('i','');arr.style.cssText='position:absolute;right:-1px;width:12px;height:11px;clip-path:polygon(0 0,100% 50%,0 100%);background:#'+n.color
     line.append(arr)
    }
    canvas.append(line);return
  }
  const o=decorate(n,n.k==='pic'?'img':'div')
  if(n.k==='pic'){o.src='art/'+n.asset+'.jpg';o.alt='';o.draggable=false}
  else{
    if(n.fill)o.style.background='#'+n.fill
    if(n.stroke)o.style.border=(n.lw||1)+'px solid #'+n.stroke
    if(n.k==='ellipse')o.style.borderRadius='100%'
  }
  canvas.append(o)
 }
 s.items.forEach(draw)
 return canvas
}
const sizeTiny=()=>all('#track a .small-page').forEach(p=>p.style.transform='scale('+p.parentElement.clientWidth/1280+')')
const fit=()=>{if(!page.hidden){frame.style.transform='scale('+screen.getBoundingClientRect().width/1280+')';sizeTiny()}}
new ResizeObserver(fit).observe(screen)
function setplay(yes){
 clearTimeout(st.timer);st.auto=!!yes
 $('#play').innerHTML=yes?'<span>Ⅱ</span>暂停':'<span>▶</span>自动播放';$('#play').setAttribute('aria-pressed',yes?'true':'false')
 $('#track').classList.remove('playing')
 if(!yes||st.paused)return
 const lapse=st.p?7400:4300
 $('#track').style.setProperty('--secs',lapse+'ms')
 void $('#track').offsetWidth;$('#track').classList.add('playing')
 st.timer=setTimeout(()=>{if(st.p>=7)setplay(false);else next(1,true)},lapse)
}
function fill(b,i){
 let s=b.slides[i];const change=st.book!==b
 st.book=b;st.p=i
 frame.replaceChildren(view(b,s));fit()
 if(change){
  $('#bookname').innerHTML='<strong>'+b.meta.title+'</strong><small>'+b.edition+'</small>'
  $('#power').href=uri(b,'pptx');$('#pdf').href=uri(b,'pdf')
  $('#experiment').href=b.lab+'.html?from='+b.id;$('#experiment span').textContent=b.action
  $('#track').innerHTML=b.slides.map((p,z)=>'<a href="#'+pid(b,z)+'" aria-label="第 '+(z+1)+' 页，'+p.key_message+'" title="'+p.key_message+'"><img alt="" src="'+thumb(b,z)+'"><i></i></a>').join('')
  const ppt=$('#power'),pdf=$('#pdf')
  ppt.onclick=pdf.onclick=null
  ppt.innerHTML=icon('down')+'PPTX';pdf.innerHTML=icon('down')+'PDF'
  if(b.custom){
   const v=window.VTTrial.incoming
   $('#bookname small').textContent='实时试算 · '+v.platform+' / '+v.live+' / '+v.loss+'%'
   ppt.removeAttribute('download');pdf.removeAttribute('download')
   ppt.href='#'+pid(b,i);pdf.href='#'+pid(b,i)
   pdf.innerHTML=icon('down')+'Excel'
   ppt.onclick=e=>{e.preventDefault();window.VTTrial.download('pptx',v,ppt)}
   pdf.onclick=e=>{e.preventDefault();window.VTTrial.download('xlsx',v,pdf)}
   all('#track a').forEach((a,j)=>{
    if(j<4)return
    const target=el('span','small-page')
    target.append(view(b,b.slides[j],false));a.replaceChildren(target,el('i',''))
   })
   sizeTiny()
  }else{ppt.download='';pdf.download=''}
  let after=books[(books.indexOf(b)+1)%books.length]
  $('#after').href='#'+after.id;$('#after').innerHTML='下一套　'+after.meta.title+' '+icon('right')
 }
 $('#experiment').href=b.lab+'.html?from='+pid(b,i)+(b.custom?'&plan='+window.VTTrial.code(window.VTTrial.incoming):'');$('#pnum').textContent=$('#fsnum').textContent=n2(i+1)+' / 08'
 all('.prev').forEach(v=>v.disabled=i===0)
 all('.next').forEach(v=>v.disabled=i===7)
 all('#track a').forEach((v,j)=>{v.classList.toggle('current',j===i);v.setAttribute('aria-current',j===i?'page':'false')})
 $('#note h2').textContent=s.key_message;$('#note p').textContent=s.notes;$('#note small').textContent=s.evidence.join('　/　')
 $('#synopsis').innerHTML='<strong>'+s.key_message+'</strong><span>'+b.byline+'</span>'+(b.id==='ledger'?'<a class="labline" href="deck/ledger.xlsx" download>下载联动 Excel '+icon('down')+'</a>':'')
 if(b.custom){const a=$('#synopsis .labline');a.href='folios.html#ledger';a.removeAttribute('download');a.textContent='回到基准提案 ↗'}
 window.VTFolioMethod?.(b,i);document.title=b.meta.title+' · '+n2(i+1)+' / 08 · Vincent Tu'
 setplay(st.auto)
}
function route(animate=true){
 const h=location.hash.slice(1),[id,p]=h.split('-'),b=books.find(t=>t.id===id)
 let mode=b?'reader':h==='index'?'atlas':'shelf',alter=st.mode!==mode||st.book!==b
 const fromWall=st.mode==='shelf'&&b&&animate
 const old=st.mode;st.mode=mode
 let cover=b?$('[data-book="'+b.id+'"] .copy img'):null
 function update(){
  for(let k of ['shelf','reader','atlas'])$('#'+k).hidden=mode!==k
  document.body.dataset.view=mode;$('#covers').classList.toggle('on',mode==='shelf');$('#all').classList.toggle('on',mode==='atlas')
  $('#back span').textContent=b?'提案馆':'作品展厅'
  $('#back').href=b?'#shelf':'index.html#hall'
  if(mode==='atlas')makeIndex()
  if(alter){setplay(false);note.hidden=true;$('#explain').setAttribute('aria-expanded','false');scrollTo(0,0)}
  if(b)fill(b,Math.max(0,Math.min(7,(parseInt(p,10)||1)-1)))
  else{document.title='商业提案馆 · Vincent Tu';st.book=null;frame.replaceChildren()}
 }
 if(fromWall&&cover&&document.startViewTransition&&!reduce()){
   cover.style.viewTransitionName='issue'
   const tx=document.startViewTransition(()=>{cover.style.viewTransitionName='';update();screen.style.viewTransitionName='issue'})
   tx.finished.finally(()=>{cover.style.viewTransitionName='';screen.style.viewTransitionName=''})
 }else update()
}
function next(dir,auto=false){
 if(st.mode!=='reader')return
 const i=st.p+dir;if(i<0||i>=8)return
 if(!auto)setplay(false)
 history.replaceState(null,'','#'+pid(st.book,i));fill(st.book,i)
}
function showNav(){stage.classList.add('show');clearTimeout(st.hide);st.hide=setTimeout(()=>stage.classList.remove('show'),2100)}
async function full(){
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(stage.classList.contains('full')){stage.classList.remove('full');document.body.classList.remove('fs');return}
 if(stage.requestFullscreen){try{await stage.requestFullscreen();showNav();return}catch{}}
 stage.classList.add('full');document.body.classList.add('fs');showNav()
}
let gesture
screen.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;gesture={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()};screen.setPointerCapture(e.pointerId)}
screen.onpointercancel=()=>gesture=null
screen.onpointerup=e=>{
 if(!gesture||gesture.id!==e.pointerId)return;let {x,y,t}=gesture;gesture=null
 const dx=e.clientX-x,dy=e.clientY-y
 if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy))next(dx<0?1:-1)
 else if(Math.hypot(dx,dy)<9&&performance.now()-t<550){
   const rect=screen.getBoundingClientRect()
   if((x-rect.left)/rect.width<.25)next(-1);else if(st.p<7)next(1);else{if(document.fullscreenElement||stage.classList.contains('full'))full();else $('#experiment').focus()}
 }
}
all('.next').forEach(b=>b.onclick=()=>next(1));all('.prev').forEach(b=>b.onclick=()=>next(-1))
$('#play').onclick=()=>{if(st.p===7&&!st.auto)next(-7);setplay(!st.auto)}
$('#explain').onclick=()=>{
 note.hidden=!note.hidden;$('#explain').setAttribute('aria-expanded',String(!note.hidden))
 if(!note.hidden){setplay(false);note.scrollIntoView({block:'nearest',behavior:reduce()?'instant':'smooth'})}
}
$('#track').addEventListener('click',e=>{if(e.target.closest('a'))setplay(false)})
$('#fullscreen').onclick=$('.fsexit').onclick=full
stage.addEventListener('pointermove',()=>{if(document.fullscreenElement||stage.classList.contains('full'))showNav()})
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||st.mode!=='reader'||document.documentElement.classList.contains('vtIndexOpen')||e.defaultPrevented)return
 const k=e.key
 if(k==='Escape'&&stage.classList.contains('full')){full();return}
 if(k==='Escape'&&document.fullscreenElement)return
 if(k===' '&&e.target.closest('a,button'))return
 if(['ArrowRight','PageDown',' '].includes(k))next(1)
 else if(['ArrowLeft','PageUp'].includes(k))next(-1)
 else if(k==='Home')next(-st.p)
 else if(k==='End')next(7-st.p)
 else if(k==='f'||k==='F')full()
 else if(k==='Escape'){if(!note.hidden)$('#explain').click();else $('#back').click()}
 else return;e.preventDefault()
})
function visibility(){st.paused=document.hidden||document.documentElement.classList.contains('vtIndexOpen');if(st.auto)setplay(true)}
document.addEventListener('visibilitychange',visibility);new MutationObserver(visibility).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
window.addEventListener('hashchange',()=>route());window.addEventListener('pageshow',fit)
if(window.VTTrial?.incoming){
 $('#back').addEventListener('click',e=>{if(st.mode==='reader'){e.preventDefault();location.href='folios.html'}})
 $('#covers').href='folios.html';$('#all').href='folios.html#index';$('#more').href='folios.html'
 if(location.hash.startsWith('#ledger')===false){location.replace('folios.html'+location.hash);return}
 $('#after').addEventListener('click',e=>{e.preventDefault();location.href='folios.html'+$('#after').hash})
}
makeWall();route(false)
})();
