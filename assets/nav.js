(()=>{
'use strict'
const root=document.documentElement,doc=document,body=doc.body,local=body.dataset.page
const isHome=local==='index',recent=()=>new URL(location.href),logo='<svg aria-hidden="true" width="54" height="31" viewBox="0 0 78 44"><path fill="currentColor" d="M0 2h16l6 24L37 2h41l-4 12H62l-9 28H38l10-28h-4L26 42H11Z"/></svg>'
const landing={home:'封面',work:'第二大脑',hall:'立体展厅',cases:'企业案例',business:'六套提案',experiments:'试映厅',resume:'履历',life:'生活',travel:'旅行特辑',colophon:'页尾'}
const vol={motor:'新车定价',agent:'AI 客服',ledger:'经营复盘',supper:'门店运营',scent:'香氛零售',blueprint:'研发投资'}
const file={brief:'工作档案',archive:'系统实测',research:'竞品研究',revenue:'营收复核',jobs:'上岸手记',practice:'年度实践',memory:'第二大脑',folios:'提案馆',premiere:'提案连映',price:'新车定价',lab:'AI 验收',ledger:'经营复盘',supper:'门店运营',scent:'香氛零售',blueprint:'研发投资',audience:'百人试映厅',nearheart:'NearHeart',business:'接单试算',case:'采购核价',journey:'北疆手账',iberia:'西班牙',portugal:'葡萄牙',travel:'照片地球',rain:'雨夜 MV',covers:'封面幕后',comics:'漫画放映机'}
const related={price:'motor',lab:'agent',scent:'scent',supper:'supper',ledger:'ledger',blueprint:'blueprint'}
const works=['memory','folios','audience','lab','nearheart','ledger','rain','journey']
const groups=[
 ['系统与案例',[['memory.html','第二大脑','assets/menu-model-0.webp'],['research.html','跨境支付竞品研究'],['revenue.html','5,726 条营收复核'],['archive.html#proof','系统实测与检索'],['lab.html','AI 客服验收','assets/menu-agent-1.webp'],['audience.html','百人试映厅','assets/menu-model-1.webp'],['nearheart.html','NearHeart','assets/menu-duo.webp'],['jobs.html','上岸手记']]],
 ['商业作品',[['folios.html','六套可编辑提案'],['premiere.html','48 秒连映'],['price.html','新车定价'],['scent.html','香氛零售'],['ledger.html','经营复盘'],['supper.html','门店运营'],['blueprint.html','研发投资'],['case.html','采购核价'],['business.html#report','接单试算']]],
 ['创作与旅行',[['rain.html','雨夜，未说出口'],['comics.html','漫画放映机'],['covers.html','封面幕后'],['index.html#cats','家里的四只猫'],['journey.html','北疆手账'],['iberia.html','西班牙'],['portugal.html','葡萄牙'],['travel.html#atlas','照片地球']]],
 ['关于我',[['index.html#home','人物封面'],['index.html#work','第二大脑展台'],['index.html#cases','企业案例'],['index.html#hall','立体展厅'],['index.html#resume','职业履历'],['practice.html','2026 项目与验证'],['brief.html','总办、运营与咨询'],['assets/resume-print.svg','查看简历 PDF']]]]
// Persist only public, bounded controls. No free text or customer inputs.
function simulation(el){
 const one=id=>document.getElementById(id)
 const all=q=>Array.from(document.querySelectorAll(q))
 const active=key=>all('[data-'+key+'][aria-pressed="true"]')[0]?.getAttribute('data-'+key)||'-'
 const press=(key,value)=>all('[data-'+key+']').find(btn=>btn.getAttribute('data-'+key)===value)?.click()
 const write=(id,v)=>{
  const x=one(id);if(!x||!v||!/^\d{1,8}(\.\d+)?$/.test(v))return
  x.value=v
  x.dispatchEvent(new Event('input',{bubbles:true}))
  x.dispatchEvent(new Event('change',{bubbles:true}))
 }
 const read=id=>one(id)?.value||'0'
 const selections=()=>all('[data-project]')
 const switches=()=>all('input[type=checkbox]')
 const current=()=>{
   if(el==='price')return [read('discount'),read('growth'),active('choice')]
   if(el==='scent')return [read('trial'),read('buy'),one('sprayed-note')?.hidden?'0':'1']
   if(el==='lab')return [one('role')?.selectedIndex,one('date')?.selectedIndex,switches().map(b=>+b.checked).join(''),active('case'),active('verdict')]
   if(el==='blueprint')return [read('budget'),selections().map(b=>+(b.getAttribute('aria-pressed')==='true')).join('')]
   if(el==='supper')return [active('mode'),read('demand'),active('table')]
   return []
 }
 function serialize(u){
   const encoded=current().join(',')
   if(encoded)u.searchParams.set('params',encoded)
   if(el==='ledger'){
    const link=one('trialSheet')
    if(link?.href){const plan=new URL(link.href).searchParams.get('plan');if(plan)u.searchParams.set('plan',plan)}
   }
 }
 function restore(){
  const query=new URL(location.href).searchParams
  const s=query.get('params')
  if(!s||s.length>84||!/^[\d.,a-zA-Z_-]+$/.test(s))return
  const [a,b,c,d,e]=s.split(',')
  if(el==='price'){write('discount',a);write('growth',b);press('choice',c)}
  if(el==='scent'){write('trial',a);write('buy',b);if(c==='1')one('strip')?.click()}
  if(el==='lab'&&/^[01]{4}$/.test(c||'')){
   if(Number.isInteger(+a)&&+a>=0&&+a<one('role').options.length)one('role').selectedIndex=+a
   if(Number.isInteger(+b)&&+b>=0&&+b<one('date').options.length)one('date').selectedIndex=+b
   switches().forEach((x,i)=>x.checked=c[i]==='1')
   one('role').dispatchEvent(new Event('change',{bubbles:true}))
   press('verdict',e);press('case',d)
  }
  if(el==='blueprint'&&/^[01]{4}$/.test(b||'')){
   write('budget',a)
   selections().forEach((x,i)=>{if((x.getAttribute('aria-pressed')==='true')!==(b[i]==='1'))x.click()})
  }
  if(el==='supper'){press('mode',a);write('demand',b);press('table',c)}
 }
 return {serialize,restore}
}

const experiment=simulation(local)
const fields=['plan','place','topic','cover','frame','params','from']
function packValue(s){return s&&s.length<=84&&/^[a-z0-9_,.+-]+$/i.test(s)?s.replaceAll('.','!').replaceAll('+',':'):''}
const digest=raw=>{
  if(!raw||raw.length>218||!/^[a-z0-9_.,!:-]+$/i.test(raw))return null
  const [slug,fragment='',...vals]=raw.split('.')
  const home=slug==='i'
  if(home?!Object.hasOwn(landing,fragment.split('-')[0]):!Object.hasOwn(file,slug))return null
  const q=new URLSearchParams()
  fields.forEach((k,i)=>{if(vals[i]&&vals[i].length<=84)q.set(k,vals[i].replaceAll('!','.').replaceAll(':','+'))})
  const url=(home?'index':slug)+'.html'+(q.size?'?'+q:'')+(fragment?'#'+fragment:'')
  return {name:home?landing[fragment.split('-')[0]]:slug==='folios'&&vol[fragment.split('-')[0]]?'这页提案':file[slug],url}
}
function source(a){
 const u=recent()
 experiment.serialize(u)
 let fragment=u.hash.slice(1)
 if(isHome){
   fragment=current
   const n=a?.getAttribute('data-n'),focus=a?.closest('#shelf-index')?a.dataset.item:n!=null?doc.querySelectorAll('#shelf-index a')[Number(n)]?.dataset.item:null
   if(current==='hall'&&(focus||body.dataset.item))fragment='hall-'+(focus||body.dataset.item)
   if(current==='resume'){const k=doc.querySelector('.bio11-tabs [aria-selected=true]')?.dataset.career;fragment='resume-'+(['now','pilot','ops','consult'][k]||'now')}
 }else if(local==='journey'){
   const ids=['hemu','lake','together','water','paper'].map(id=>doc.getElementById(id)).filter(Boolean)
   const centered=ids.findLast(s=>s.getBoundingClientRect().top<=innerHeight*.4)
   if(centered)fragment=centered.id
   if(fragment==='paper'&&body.dataset.spread!=null)u.searchParams.set('frame',body.dataset.spread)
 }else if(local==='iberia'){
   const scene=doc.querySelector('.screen')?.dataset.scene;if(scene)fragment=scene
 }
 return [isHome?'i':local,fragment,...fields.map(k=>packValue(u.searchParams.get(k)))].join('.').replace(/\.+$/,'')
}
const via=(recent().searchParams.get('via')||'').split('~').filter(x=>x&&digest(x)).slice(0,5)
const homeByPage=({research:'i.cases',revenue:'i.cases',archive:'memory.evidence',jobs:'i.experiments',brief:'i.resume-pilot',practice:'i.resume',premiere:'folios',journey:'i.travel',iberia:'i.travel',portugal:'i.travel',travel:'i.travel',comics:'i.life',rain:'i.life',covers:'i.home',memory:'i.work',business:'i.experiments',case:'i.experiments'})[local]||'i.hall'
function withVia(path,tokens){
 const u=new URL(path,location.href)
 if(tokens.length)u.searchParams.set('via',tokens.join('~'));else u.searchParams.delete('via')
 return u.pathname.split('/').pop()+u.search+u.hash
}
const origin=digest(via[0]||homeByPage),returnURL=withVia(origin.url,via.slice(1))
const host=doc.createElement('vt-nav');body.prepend(host)
const s=host.attachShadow({mode:'open'}),q=a=>s.querySelector(a)
const link=val=>isHome?val.replace(/^index\.html#/,'#'):val
const tabs=[['work','第二大脑'],['hall','立体展厅'],['cases','企业案例'],['folios','提案馆'],['resume','履历'],['life','生活']]
const innerTabs=tabs.filter(([k,n])=>isHome||origin.name!==n).map(([k,label])=>'<a href="'+link(k==='folios'?'folios.html':'index.html#'+k)+'" data-topic="'+k+'">'+label+'</a>').join('')
const sameReport=related[local]&&origin.url.startsWith('folios.html')&&origin.url.split('#')[1]?.split('-')[0]===related[local]
const back=isHome?'':'<a class="prev" '+(sameReport?'id="paired" ':'')+'data-return href="'+returnURL+'" aria-label="返回'+origin.name+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 12H4m7-7-7 7 7 7"/></svg><span>'+origin.name+'</span></a>'
const part=related[local]
const cta=part&&!sameReport?'<a id="paired" href="folios.html#'+part+'">看汇报 <span>↗</span></a>':''
const mot=isHome?'<button class="motion" aria-label="暂停动效"><i></i></button>':''
const blank=h=>h==='assets/resume-print.svg'?' data-cv-preview aria-haspopup="dialog"':''
s.innerHTML='<style>'+"\n:host{--t:#171819;--on:#fff;--shade:#f8f7f2;--accent:#f64a1d;--gap:clamp(22px,4.5vw,120px);position:fixed;top:0;left:0;right:0;height:var(--site-head,66px);display:block;z-index:8800;pointer-events:none;color:var(--t);font-family:'Helvetica Neue','PingFang SC','Microsoft YaHei',Arial,sans-serif;font-size:clamp(15px,1.1vw,23px);font-weight:615;line-height:1.4;letter-spacing:-.025em;-webkit-font-smoothing:antialiased}\n*,*:before,*:after{box-sizing:border-box}button,a{cursor:pointer;pointer-events:auto;color:inherit;font:inherit;white-space:nowrap;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:.65em;border:0;background:none;letter-spacing:inherit;padding:0;transition:color .23s,background-color .3s;touch-action:manipulation}a:focus-visible,button:focus-visible{outline:3px solid #f95128;outline-offset:4px}\n.bar{padding:0 var(--gap);display:flex;align-items:center;gap:clamp(18px,3.45vw,77px);height:100%;background:color-mix(in srgb,var(--shade),transparent 5%);backdrop-filter:blur(14px);box-shadow:0 1px 0 #24242414;color:var(--t)}\n:host([data-tone=dark]){--shade:#141417;--t:#f9f8f4;--on:#111217}\n:host([data-tone=home]) .bar,:host([data-tone=bio]) .bar{background:linear-gradient(180deg,#f7f6f139,transparent);box-shadow:none;backdrop-filter:none}\n:host([data-tone=bio]) .bar{background:linear-gradient(90deg,transparent 44%,#f8f7f2 44%);gap:2.25vw}\n:host([data-tone=bio]) .vt{width:fit-content;margin-right:auto;color:white;filter:drop-shadow(0 1px 3px #0005)}\n:host([data-tone=bio]) .aux{margin-left:0}\n.vt svg,header svg{width:clamp(46px,3.7vw,84px);height:auto;display:block}\nnav,.aux{display:flex;align-items:center;gap:clamp(14px,2.25vw,60px)}.aux{gap:13px;margin-left:auto}\nnav a{position:relative;height:44px}nav a:after{content:\"\";height:2.5px;position:absolute;left:0;right:0;bottom:2px;background:var(--accent);transform:scaleX(0);transform-origin:left;transition:transform .27s cubic-bezier(.2,.72,.2,1)}\nnav a:hover:after,nav [aria-current]:after{transform:scaleX(1)}\n#menu,#close,#paired{background:var(--t);color:var(--on);border-radius:44px;font-size:.96em;gap:1em;padding:0 1.5em;height:clamp(41px,3.1vw,61px)}\n#menu i{width:1.22em;height:.48em;border-top:1.6px solid;border-bottom:1.6px solid}\n.motion{background:#fff9;backdrop-filter:blur(12px);border-radius:50%;width:clamp(41px,3.1vw,61px);aspect-ratio:1;color:#18181a}\n.motion i{height:.88em;width:.75em;border-inline:solid .23em}\n.motion[data-off=true] i{margin-left:.18em;border:solid transparent;border-width:.48em 0 .48em .78em;border-left-color:currentColor}\n:host([data-tone=dark]) .motion{background:#ffffff15;color:white}\n#menu:hover,#close:hover,.motion:hover{background:#f45021;color:#fff}\n.prev{gap:.47em;font-size:.95em;height:41px}.prev:after{content:'';margin-left:1.2vw;opacity:.22;height:19px;border-left:1px solid currentColor}\n.prev svg{transition:transform .24s}.prev:hover svg{transform:translateX(-4px)}\n.prev+nav{margin-left:-1.5vw}\n#paired{border:1px solid color-mix(in srgb,currentColor,transparent 64%);background:transparent;color:inherit;gap:.6em;padding:0 1.18em}\n#paired span{font-size:1.2em}\n#paired:hover{background:var(--t);color:var(--on)}\ndialog{--t:#161718;--on:white;pointer-events:auto;width:min(92vw,1580px);max-height:90svh;max-width:93vw;overflow:auto;padding:clamp(24px,3vw,79px) clamp(25px,4vw,88px) clamp(32px,4.4vw,88px);border:0;background:#f7f6f1;color:var(--t);box-shadow:0 20px 95px #100f0c22;font-size:clamp(16px,1.22vw,23px);overscroll-behavior:contain}\ndialog::backdrop{background:#101011a9;backdrop-filter:blur(12px)}\ndialog[open]{animation:in .3s cubic-bezier(.18,.72,.22,1)}\n@keyframes in{from{opacity:.2;transform:translateY(-20px) scale(.99)}}\nheader{display:flex;align-items:center;font-size:.93em;gap:1.4em;justify-content:space-between;padding-bottom:1.5em;border-bottom:1px solid #191916}\nheader span{margin-right:auto}#close{gap:1em}#close i{display:block;width:1em;height:1em;position:relative}\n#close i:before,#close i:after{content:'';position:absolute;left:-14%;top:44%;width:132%;height:1.7px;background:currentColor;transform:rotate(45deg)}#close i:after{transform:rotate(-45deg)}\n.items{display:grid;grid-template-columns:1.18fr 1fr 1.11fr .97fr;gap:3.25vw}\nh2{font-size:1.44em;line-height:1.25;letter-spacing:-.05em;margin:1.12em 0 .72em;font-weight:655}\nh2 b{color:#c13d16;font:italic 400 .66em Georgia,serif;vertical-align:top;margin-right:.25em}\nsection a{display:flex;justify-content:flex-start;min-height:clamp(39px,4.95vh,64px);font-size:.96em;font-weight:520;border-bottom:1px solid #18181827}\nsection a img{width:28%;height:clamp(42px,5.88vh,89px);object-fit:contain;margin:8px 0 8px -3px;transition:transform .33s}\nsection a i{font:400 1.12em/1 Arial;margin-left:auto;opacity:.49;transition:transform .25s,opacity .25s}\nsection a:hover{color:#be330b}section a:hover img{transform:scale(1.16) rotate(7deg)}section a:hover i{opacity:1;transform:translate(3px,-2px)}\n@media(max-width:1140px){:host{--gap:3.8vw;font-size:14px}.bar{gap:3vw}nav{gap:2vw}:host([data-tone=bio]) .bar{background:linear-gradient(90deg,transparent 41%,#f8f7f2 41%)}:host([data-tone=bio]) nav{gap:1.64vw}.items{gap:2.7vw}dialog{padding-inline:3vw;max-width:96vw;width:94vw;font-size:15px}.items section a{min-height:41px}h2{font-size:1.27em}#paired,#menu{padding-inline:1.2em}.bar:has(#paired) nav a:last-child{display:none}}\n@media(max-width:955px){:host([data-tone=bio]) .bar{background:#f9f8f3ee}:host([data-tone=bio]) .vt{color:#171819;filter:none;margin-right:0}:host([data-tone=bio]) .aux{margin-left:auto}.bar:has(.prev) nav a:not([data-topic=hall]):not([data-topic=resume]){display:none}.items{grid-template-columns:1fr 1fr;column-gap:5vw}section a img{width:24%}dialog{width:90vw;padding-inline:4.5vw}h2{font-size:1.42em}}\n@media(max-width:700px){\n :host{--gap:4.6vw;font-size:14px}.vt svg,header svg{width:41px}.bar{gap:4vw}nav, .bar:has(.prev) nav{display:none}\n :host([data-tone=home]) .bar{background:linear-gradient(180deg,#e6e8efdd,transparent)}\n .bar:not(:has(.prev)) nav{display:flex;gap:4vw;margin-left:2vw}\n nav a{height:39px;font-size:13.25px}nav a:not([data-topic=hall]):not([data-topic=resume]){display:none}\n .prev:after{display:none}.aux{gap:9px}#paired,#menu,#close{padding:0 1.05em;gap:.6em;font-size:13px;height:38px}#paired{padding:0 .93em}\n .motion{width:37px;height:37px}#menu i{width:14px;border-width:1.5px}\n .prev{gap:6px}.prev span{overflow:hidden;max-width:calc(100vw - 285px);text-overflow:ellipsis}.prev svg{width:17px;flex-shrink:0}\n dialog{max-width:100vw;width:100vw;max-height:100dvh;height:100dvh;padding:0 5vw 2.2em;font-size:14.5px}\n .items{column-gap:5.5vw;row-gap:12px;grid-template-columns:1fr 1fr;align-items:start}\n header{position:sticky;top:0;z-index:2;gap:1em;padding-block:16px;font-size:14px;background:#f7f6f1}\n .items h2{font-size:5.1vw;margin:1.25em 0 .6em}.items h2 b{display:none}\n .items section a{min-height:43px;font-size:clamp(13px,3.55vw,17px);gap:.4em}.items section a img{width:23%;height:32px}\n .items section a i{font-size:14px}\n}\n@media(max-width:375px){.bar:not(:has(.prev)) nav a:last-of-type{display:none}.bar:not(:has(.prev)) nav a[data-topic=resume]{display:none}.prev span{max-width:75px}#paired{padding:0 .85em}#paired span{display:none}.bar{gap:3.2vw}.items section a img{display:none}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important}}\n@media print{:host{display:none!important}}\n\n#paired.prev{border:0;border-radius:0;gap:.48em;padding:0;height:41px}#paired.prev span{font-size:1em;display:inline}\n#paired.prev:hover{color:var(--accent);background:none}\n@media(max-width:439px){#paired.prev span{font-size:13px;display:inline}#paired.prev:after{display:none}}@media(min-width:956px){:host([data-tone=bio]) nav{gap:clamp(12px,1.6vw,36px)}:host([data-tone=bio]) .bar{gap:1.7vw}}@media(max-width:1120px){.bar:has(.prev) nav a[data-topic=life]{display:none}}@media(max-width:575px){.items section a img{display:none}.items section a{white-space:normal}}"+'</style><div class="bar"><a class="vt" aria-label="Vincent Tu 首页" href="'+link('index.html#home')+'">'+logo+'</a>'+back+'<nav aria-label="主导航">'+innerTabs+'</nav><div class="aux">'+cta+mot+'<button id="menu" aria-haspopup="dialog" aria-expanded="false">目录 <i></i></button></div></div>'+
'<dialog aria-label="全站目录"><header><a href="'+link('index.html#home')+'" aria-label="回到封面">'+logo+'</a><span>全部作品与履历</span><button id="close" aria-label="关闭目录">关闭 <i></i></button></header>'+
'<div class="items">'+groups.map(([n,list],i)=>'<section><h2><b>0'+(i+1)+'</b> '+n+'</h2>'+list.map(([url,name,art])=>'<a href="'+link(url)+'"'+blank(url)+'>'+(art?'<img loading="lazy" decoding="async" alt="" src="'+art+'">':'')+name+'<i>↗</i></a>').join('')+'</section>').join('')+'</div></dialog>'
let current='home',ticking=false,init=false
const areas=Object.keys(landing).map(id=>doc.getElementById(id)).filter(Boolean)
function update(){
 ticking=false
 if(isHome){
   let key='home'
   for(const el of areas){
    const top=el.getBoundingClientRect().top
    if(top<=innerHeight*(el.id==='hall'?.32:.28)+2)key=el.id
   }
   current=key
 }
 const active=isHome?({experiments:'hall',business:'folios',travel:'life',colophon:'life'})[current]||current:
     ['practice','brief'].includes(local)?'resume':part||['premiere','folios'].includes(local)?'folios':['memory','archive'].includes(local)?'work':['research','revenue'].includes(local)?'cases':
     ['rain','journey','travel','iberia','portugal','comics','covers'].includes(local)?'life':'hall'
 const tone=isHome?(['experiments','life'].includes(current)?'dark':current==='home'&&scrollY<45?'home':current==='resume'?'bio':'paper'):body.dataset.navTone||'paper'
 if(host.dataset.tone!==tone)host.dataset.tone=tone
 if(host.dataset.active!==active){
   host.dataset.active=active
   for(const a of s.querySelectorAll('[data-topic]')){
     if(a.dataset.topic===active)a.setAttribute('aria-current','location')
     else a.removeAttribute('aria-current')
   }
 }
 const x=q('#paired')
 if(x){
   const old=doc.querySelector('.vt-pres')
   if(sameReport){let d=new URL(returnURL,location.href);d.searchParams.set('via',[source(),...via.slice(1)].slice(0,4).join('~'));if(local==='ledger'&&old?.href){const plan=new URL(old.href).searchParams.get('plan');if(plan)d.searchParams.set('plan',plan)}x.href=d.href}
   else if(old&&old.href)x.href=old.href
   else if(local==='ledger'&&window.VTTrial){
     let t=window.VTTrial;const f=['platform','livestream','loss'].map(id=>doc.getElementById(id))
     if(f.every(Boolean)){let val=t.parameters(f.map(e=>e.valueAsNumber));if(val)x.href='folios.html?plan='+t.code(val)+'#ledger-6'}
   }
 }
}
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
const menu=q('#menu'),dlg=q('dialog')
function close(){if(dlg.open)dlg.close();root.classList.remove('vtIndexOpen');menu.setAttribute('aria-expanded','false');window.dispatchEvent(new Event('vt:menu'))}
function show(){if(dlg.open)return;dlg.showModal();q('#close').focus({preventScroll:true});root.classList.add('vtIndexOpen');menu.setAttribute('aria-expanded','true');window.dispatchEvent(new Event('vt:menu'))}
menu.onclick=show;q('#close').onclick=close;dlg.addEventListener('cancel',close);dlg.addEventListener('close',close)
dlg.addEventListener('click',e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY>r.bottom||e.clientY<r.y)close()}})
const innerMotion=doc.getElementById('motion'),m=q('.motion')
if(m&&innerMotion){
 const showPaused=()=>{const paused=body.classList.contains('paused');m.dataset.off=String(paused);m.title=paused?'播放动效':'暂停动效';m.setAttribute('aria-label',m.title)}
 m.onclick=()=>{innerMotion.click();showPaused()};new MutationObserver(showPaused).observe(body,{attributes:true,attributeFilter:['class']});showPaused()
}
const targetId=hash=>hash.startsWith('hall-')?'hall':hash.startsWith('resume-')?'resume':hash
function align(hash,scroll=false){
 let name=targetId(hash),dest=doc.getElementById(name)
 if(!dest||!isHome)return
 const top=dest.getBoundingClientRect().top
 const smooth=scroll&&!body.classList.contains('paused')&&Math.abs(top)<innerHeight*1.56
 dest.scrollIntoView({behavior:smooth?'smooth':'instant',block:'start'})
 window.dispatchEvent(new CustomEvent('vt:enter',{detail:{hash,scroll,smooth}}))
 if(!smooth)update()
}
// Both views use the same one-page document. File URLs require neither a plug-in nor fetch.
let resumeViewer
function makeResumeViewer(){
 const shell=doc.createElement('vt-resume')
 const sr=shell.attachShadow({mode:'open'})
 sr.innerHTML="<style>*{box-sizing:border-box}body,p,h1,h2,h3,h4{margin:0}\nmain{width:210mm;min-height:296.8mm;padding:10mm 12mm 7mm;display:flex;flex-direction:column;justify-content:space-between;gap:14px}\nheader{display:grid;grid-template-columns:229px 1fr;gap:31px;align-items:center}\n.cover{height:251px;position:relative;overflow:hidden}\n.cover img{display:block;width:100%;height:100%;object-fit:cover;object-position:54% 29%}.cover span{position:absolute;color:#fffcf0;font-size:9px;letter-spacing:1px;bottom:13px;left:12px}\n.opening{padding-left:1px}.eyebrow{color:#b83409;font-size:12.5px;font-weight:650;display:block;margin-bottom:19px;letter-spacing:.04em}h1{font-size:47px;letter-spacing:-.055em;line-height:1.02;display:inline-block;font-weight:690}\ni{display:inline-block;letter-spacing:-.074em;color:#c9390b;font:italic 44px/.98 'Times New Roman',Georgia,serif;vertical-align:2px;margin-left:18px}\n.opening h2{letter-spacing:-.03em;font-size:22px;line-height:1.14;font-weight:650;margin:15px 0 12px}.opening p{line-height:1.66;color:#3d4042;font-weight:450}\nsection{border-top:1.8px solid #17191b}h3{display:flex;align-items:center;font-weight:680;letter-spacing:-.03em;line-height:1.2;font-size:19px;margin:11px 0 7px}\nh3:before{content:'';display:block;width:8px;height:8px;border-radius:50%;background:#ed4719;margin-right:9px}\nh3 small,footer span{font:520 11px/1 Space,sans-serif;letter-spacing:.083em;color:#555751;margin-left:12px}\ntime{font:530 13px/1.5 Space,'PingFang SC',sans-serif;font-variant-numeric:tabular-nums;color:#353633;letter-spacing:-.01em;white-space:nowrap}\nh3 time{margin-left:auto;color:#1a1918}\narticle{display:grid;grid-template-columns:163px 1fr;break-inside:avoid;padding:8px 0 6px;margin-left:1px}\narticle+article{border-top:1px solid #2929292b}\narticle time{padding-top:1px}\nh4,strong{font-size:16px;font-weight:650;line-height:1.35}\nh4 span{margin-left:12px;font-size:14.5px;font-weight:560}\narticle p{font-size:13.6px;color:#333633;margin-top:4px;text-align:justify;line-height:1.56}\n.independent article{padding:9px 0 8px}.independent article p{margin:0}\nstrong small{display:block;font-size:12px;margin-top:4px;letter-spacing:.004em;font-weight:520;color:#575959}\n.myrole{font-size:13.2px;letter-spacing:.005em;margin:8px 0 6px;color:#3d4143}\n.edu>div{display:grid;grid-template-columns:1fr 1.1fr;padding:0 0 2px}.edu>div article{margin:0;padding:3px 0;display:flex;gap:12px;align-items:center;font-size:13px;border:none}.edu strong{font-size:14px}\nfooter{display:flex;align-items:center;border-top:1px solid #858582;padding-top:12px;line-height:1;font-family:Space,'PingFang SC',sans-serif}footer b{font:italic 1000 22px/.9 Arial,sans-serif;letter-spacing:-.15em}footer a{color:#a42c07;margin-left:auto;font-size:13px;font-weight:620;text-decoration:none}\n\n.cover span{font-size:10px;font-weight:550;background:#151817a8;padding:2px 6px;color:white;border-radius:2px;line-height:1.48}\n:host{all:initial;display:block;position:fixed;z-index:9000;inset:0;pointer-events:none}\ndialog{width:min(100% - 46px,958px);height:calc(100% - 46px);max-height:none;max-width:none;border:0;padding:0;color:#171819;background:#fbfaf6;box-shadow:0 24px 100px #10110f3d;border-radius:20px;overflow:hidden;pointer-events:auto;overscroll-behavior:contain;letter-spacing:normal;text-align:left;font:500 15px/1.45 \"Helvetica Neue\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;-webkit-font-smoothing:antialiased}\ndialog[open]{display:flex;flex-direction:column}\ndialog::backdrop{background:rgba(15,16,15,.63);backdrop-filter:blur(10px)}\n[hidden]{display:none!important}\n.bar,.pair,.actions,.bar button,.brand{display:flex;align-items:center}\n.bar{justify-content:space-between;flex:none;border-bottom:1px solid #15161725;padding:12px 18px 12px 24px;background:#fbfaf6;position:relative;z-index:1;user-select:none}\n.brand{font-weight:650;font-size:16px;white-space:nowrap;gap:12px}\n.brand svg{width:37px;height:22px}\n.brand:before{content:\"\";background:#fc461e;width:7px;height:7px;border-radius:50%;order:1}\n.brand span{order:2}\n.pair{border-radius:40px;background:#eae9e3;padding:3px}\n.bar button{border:0;background:transparent;font:inherit;font-size:14px;font-weight:570;cursor:pointer;line-height:1;padding:0 14px;min-height:36px;justify-content:center;gap:7px;white-space:nowrap;border-radius:30px;color:inherit}\nbutton:focus-visible,a:focus-visible,#paper:focus-visible{outline:3px solid #bb350e;outline-offset:2px}\n.bar button:hover{background:#dfded9}\n.bar [aria-pressed=true],.bar [aria-pressed=true]:hover{background:#18191a;color:#fff}\n.actions{gap:10px}\n.bar .x{background:#eae9e3;width:38px;height:38px;padding:0}\n.bar .x:hover{background:#18191a;color:white}\n.bar svg:not(.mark){width:19px;height:19px;stroke:currentColor;stroke-width:1.7;fill:none}\n#reader{overflow:auto;flex:1;min-height:0;background:#e5e4df;overscroll-behavior:contain;scrollbar-color:#969590 transparent}\n#reader:focus-visible{outline:2px solid #c83709;outline-offset:-2px}\n#sheet{width:calc(100% - 48px);max-width:864px;margin:24px auto;box-shadow:0 3px 15px #17191614}\n#paper{display:block;padding:0;border:0;width:100%;cursor:zoom-in;background:#fcfbf7}\n#paper img{width:100%;display:block;aspect-ratio:594.96/841.92}\n#sheet.zoom{width:max(960px,167%);max-width:none}\n.zoom #paper{cursor:zoom-out}\n#reader[data-text]{background:#fcfbf7}\n#text{color:#191a19;background:#fcfbf7;font-size:15px;line-height:1.6;user-select:text}\n#text main{margin:auto;max-width:850px;width:100%;min-height:auto;gap:26px;padding:38px 42px}\n#text article p,#text .myrole,#text .opening p{font-size:16px;line-height:1.75;text-align:left}\n#text h4,#text strong{font-size:18px}\n#text article{padding:14px 0 13px}\n#text time{font-size:13px}\n#text h3{margin-top:17px;font-size:21px}\n#text footer{padding:18px 0}\n#text footer a{font-size:15px}\n#text .edu>div{grid-template-columns:1fr}\n#text .edu article{font-size:15px;gap:25px;padding-block:8px}\n#text .edu time{min-width:138px}\n#text footer span{letter-spacing:.03em}\n@media(max-width:795px){\ndialog{width:100%;height:100%;height:100dvh;border-radius:0}\n.bar{padding:calc(10px + env(safe-area-inset-top)) 12px 10px;gap:6px}\n#sheet{width:100%;margin:0}\n#text main{padding:25px clamp(20px,5vw,34px) calc(32px + env(safe-area-inset-bottom));gap:22px}\n#text header{grid-template-columns:30% 1fr;gap:18px}\n#text h1{font-size:34px}\n#text .eyebrow{font-size:10px;margin-bottom:10px}\n#text i{font-size:32px;margin-left:12px}\n#text .opening h2{font-size:19px}\n#text .cover{height:100%;min-height:148px}\n#text .cover img{position:absolute}\n#text h3 small{font-size:10px}\n#text article{grid-template-columns:144px 1fr}\n}\n@media(max-width:610px){\n.brand{font-size:15px;gap:6px}.brand svg,.bar .save b{display:none}\n.bar button{font-size:13px;padding:0 11px;min-height:36px}\n.bar .save{padding:0 7px;font-size:13px;gap:4px}\n.bar .x{width:36px;height:36px}.actions{gap:4px}\n#text .cover{height:134px;min-height:0}\n#text .cover span{font-size:9px;bottom:6px;left:5px;padding:1px 3px}\n#text header{grid-template-columns:31% 1fr;gap:15px;align-items:center}\n#text .eyebrow{display:none}#text .opening{display:contents}\n#text header .cover{grid-area:1/1/4/2}#text header{row-gap:0}\n#text h1{align-self:end;font-size:32px}\n#text i{display:block;font-size:34px;margin:0}\n#text header h2{font-size:clamp(13px,3.85vw,18px);margin:0;align-self:start;letter-spacing:-.035em}\n#text .opening p{grid-column:1/-1;margin-top:16px}\n#text article,#text .edu>div article{display:block}\n#text article p{margin-top:7px}\n#text h3{font-size:19px;flex-wrap:wrap}\n#text h3 time{width:100%;margin:9px 0 0}\n#text .independent h3 small{display:none}\n#text h4 span{display:block;font-size:15px;margin:3px 0 0;font-weight:570}\n#text time{display:block;margin:0 0 5px;color:#575850}\n#text strong small{display:inline;margin-left:12px;font-size:13px}\n#text footer span{display:none}#text .edu strong{font-size:16px}\n}\n@media(max-width:368px){.bar{padding-inline:8px}.bar button{padding:0 8px}.bar .save svg,.brand:before{display:none}.bar .save{padding-inline:4px}}\n@media(prefers-reduced-motion:no-preference){dialog[open]{animation:in .22s ease-out}@keyframes in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}}\n</style><dialog aria-label=\"涂秉深的一页履历\">\n<div class=\"bar\">\n<div class=\"brand\"><svg class=\"mark\" aria-hidden=\"true\" viewBox=\"0 0 78 44\"><path fill=\"currentColor\" d=\"M0 2h16l6 24L37 2h41l-4 12H62l-9 28H38l10-28h-4L26 42H11Z\"/></svg><span>一页履历</span></div>\n<div class=\"pair\" role=\"group\" aria-label=\"显示方式\"><button data-mode=\"page\" aria-label=\"PDF 原版\">原版</button><button data-mode=\"text\" aria-label=\"阅读版，文字可复制\">阅读版</button></div>\n<div class=\"actions\"><button class=\"save\" aria-label=\"保存 PDF\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 16v5h18v-5M6 9l6 6 6-6M12 2v13\"/></svg><span>保存<b> PDF</b></span></button><button class=\"x\" aria-label=\"关闭履历\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5l14 14M5 19L19 5\"/></svg></button></div>\n</div>\n<div id=\"reader\" tabindex=\"0\" role=\"region\" aria-label=\"履历正文\">\n <div id=\"sheet\"><button id=\"paper\" title=\"点击切换缩放\"><img alt=\"涂秉深的 PDF 履历原页，可切换阅读版逐段阅读\" draggable=\"false\"></button></div>\n <div id=\"text\" hidden><main><header><div class=\"cover\"><img src=\"portraits/working.webp\" alt=\"涂秉深，AI 创作肖像\"/><span>AI 肖像</span></div><div class=\"opening\"><b class=\"eyebrow\">策略咨询　 /　 总裁办　 /　 AI 产品实践</b><h1>涂秉深</h1><i>Vincent Tu</i><h2>AI 解决方案　 ×　 商业策略</h2><p>我做过战略咨询、经营分析和总裁办工作。现在，我把业务中的研究、复核和交付流程做成 AI 工具。</p></div></header><section class=\"jobs\"><h3>工作经历 <small>EXPERIENCE</small></h3><article><time>2025.08 — 2026.04</time><div><h4>邓白氏 <span>总裁办主任 · Chief of Staff</span></h4><p>为中国区总裁向全球管理层汇报梳理业务与增长机会，搭建五年期多情景估值模型。协调三国团队优化投标流程，周期由 7–10 天缩至 2–4 天。开展竞品研究与 5,726 条上市记录的营收数据复核试点。</p></div></article><article><time>2023.06 — 2024.11</time><div><h4>贝泰妮 <span>销售运营战略副经理兼副总裁助理</span></h4><p>为管理层编写 15 份以上经营分析与月度工作报告，按渠道、区域和产品分析销售与利润差异。参与客户账单解析、费用采集等自动化项目。</p></div></article><article><time>2021.12 — 2023.04</time><div><h4>安永帕特农 <span>高级顾问 · 汽车行业战略咨询</span></h4><p>对标十余家车企的新能源车售后服务。通过问卷与专家访谈分析车主流失原因，为车企提出价格、服务和渠道建议。</p></div></article></section><section class=\"independent\"><h3>独立 AI 产品与系统实践 <small>INDEPENDENT PROJECTS</small><time>2026.04 — 至今</time></h3><p class=\"myrole\">我负责定义问题、取舍功能和组织验收。AI 协助实现代码、处理资料和制作内容。</p><article><strong>第二大脑<small>知识检索与交接</small></strong><p>设计跨助手的检索、交接和恢复流程。一次核验中，8,009 份可查正文（含 1 个测试样本），另有 1,740 条只按文件名定位。自动报告故障后，按日期复核并补齐 15 份报告。</p></article><article><strong>百人试映厅<small>模型评测</small></strong><p>用 3 条历史短片对照模拟观众与平台数据。另做选项换序测试，一个本地模型的 1,500 对选择全部反转。我把用途收窄到试剪诊断，停止用它预测播放表现。</p></article><article><strong>NearHeart<small>双人互动产品</small></strong><p>围绕异地伴侣的日常交流，设计双人配对和共享画板，完成网页版上线与付费页上架。下一步验证首次互画、一周后复用和付费意愿。</p></article></section><section class=\"edu\"><h3>教育背景 <small>EDUCATION</small></h3><div><article><time>2018 — 2021</time><div><strong>复旦大学</strong>　金融硕士</div></article><article><time>2013 — 2018</time><div><strong>政治大学</strong>　哲学学士 · 经济二专资格</div></article></div></section><footer><b>VT</b><span>VINCENT TU　 /　 PROFILE</span><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://vincent990291-design.github.io/nearheart-couple-demo/demo.html?lang=zh\">在线试用 NearHeart　↗</a></footer></main></div>\n</div>\n</dialog>\n"
 body.append(shell)
 const get=selector=>sr.querySelector(selector)
 const panel=get('dialog'),pane=get('#reader'),text=get('#text'),sheet=get('#sheet'),paper=get('#paper'),art=get('#paper img')
 const buttons=[...sr.querySelectorAll('[data-mode]')]
 let trigger,oldOverflow,oldPriority
 function zoom(expanded){
   sheet.classList.toggle('zoom',expanded)
   paper.setAttribute('aria-label',expanded?'缩小履历原页':'放大履历原页')
 }
 function view(mode){
   const read=mode==='text'
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)))
   pane.toggleAttribute('data-text',read)
   sheet.hidden=read;text.hidden=!read
   if(!read&&!art.hasAttribute('src'))art.src='assets/resume-print.svg'
   zoom(false)
   pane.scrollTo(0,0)
 }
 buttons.forEach(b=>b.onclick=()=>view(b.dataset.mode))
 art.onerror=()=>{view('text');get('.pair').hidden=true}
 paper.onclick=e=>{
   const r=paper.getBoundingClientRect(),frame=pane.getBoundingClientRect()
   const x=e.detail?e.clientX-frame.left:frame.width/2,y=e.detail?e.clientY-frame.top:frame.height/2
   const nx=(frame.left+x-r.left)/r.width,ny=(frame.top+y-r.top)/r.height
   zoom(!sheet.classList.contains('zoom'))
   const rect=paper.getBoundingClientRect()
   pane.scrollBy(rect.left+rect.width*nx-frame.left-x,rect.top+rect.height*ny-frame.top-y)
 }
 get('.save').onclick=()=>{
   const a=doc.createElement('a')
   a.hidden=true;a.href='assets/Vincent-Tu.pdf';a.download='Vincent-Tu.pdf'
   body.append(a);a.click();a.remove()
 }
 function leave(){
   if(!panel.open)return
   panel.close()
   if(oldOverflow)root.style.setProperty('overflow',oldOverflow,oldPriority)
   else root.style.removeProperty('overflow')
   if(trigger?.isConnected)trigger.focus({preventScroll:true})
 }
 get('.x').onclick=leave
 panel.addEventListener('cancel',e=>{e.preventDefault();leave()})
 panel.addEventListener('click',e=>{
   if(e.target!==panel)return
   const r=panel.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)leave()
 })
 return {panel,leave,open(a){
   if(panel.open)return
   trigger=a
   oldOverflow=root.style.getPropertyValue('overflow');oldPriority=root.style.getPropertyPriority('overflow')
   root.style.setProperty('overflow','hidden','important')
   view(matchMedia('(max-width:795px)').matches?'text':'page')
   panel.showModal();pane.scrollTo(0,0);pane.focus({preventScroll:true})
 }}
}

function route(e){
 const a=e.composedPath().find(x=>x?.tagName==='A'&&x.hasAttribute('href'))
 if(!a||a.dataset.return!=null||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.getAttribute('target')==='_blank')return
 if(a.hasAttribute('data-cv-preview')){
   e.preventDefault()
   const anchor=dlg.open?menu:a
   if(dlg.open)close()
   if(!resumeViewer)resumeViewer=makeResumeViewer()
   resumeViewer.open(anchor)
   return
 }
 if(a.hasAttribute('download')){
   if(dlg.open){e.preventDefault();close();let tmp=doc.createElement('a');tmp.href=a.getAttribute('href');tmp.download=a.download;tmp.hidden=true;body.append(tmp);tmp.click();tmp.remove()}
   return
 }
 const attr=a.getAttribute('href')
 if(!attr||attr.startsWith('javascript:'))return
 let u;try{u=new URL(attr,location.href)}catch{return}
 const key=u.pathname.split('/').pop().replace(/\.html$/,'')
 if(u.origin!==location.origin||u.protocol!==location.protocol||!u.pathname.startsWith(location.pathname.slice(0,location.pathname.lastIndexOf('/')+1)))return
 if(dlg.open)close()
 if(key==='index'&&isHome&&u.hash){
   const hash=u.hash.slice(1)
   if(hash==='cats'){e.preventDefault();doc.getElementById('family')?.click();return}
   if(!doc.getElementById(targetId(hash)))return
   e.preventDefault()
   if(location.hash!==u.hash)history.pushState(null,'',u.hash)
   align(hash,true);return
 }
 if(key==='index'&&/^#cats(-lu)?$/.test(u.hash)&&!isHome){u.searchParams.set('via',[source(a),...via].slice(0,4).join('~'));a.href=u.href;return}
 if(!Object.hasOwn(file,key)||u.pathname===location.pathname||!attr.includes('.html'))return
 if(local==='folios'&&a.id==='experiment'){
   const selected=via.map(digest).find(entry=>entry?.url.startsWith(key+'.html'))
   if(selected){
    const old=new URL(selected.url,location.href).searchParams
    for(const k of ['params','plan'])if(old.has(k)&&!u.searchParams.has(k))u.searchParams.set(k,old.get(k))
   }
 }
 if(a.dataset.novia!==undefined||a.hasAttribute('data-stay'))return
 const token=source(a)
 const chain=[token,...via].filter((f,i,l)=>digest(f)&&l.indexOf(f)===i&&f.split('.')[0]!==key).slice(0,4)
 u.searchParams.set('via',chain.join('~'))
 const orig=a.getAttribute('href');a.href=u.href
 setTimeout(()=>{if(a.getAttribute('href')===u.href)a.setAttribute('href',orig)},180)
}
doc.addEventListener('click',route,false)
window.addEventListener('keydown',e=>{
 if(resumeViewer?.panel.open){
   if(e.key==='Escape'){e.preventDefault();resumeViewer.leave()}
   e.stopImmediatePropagation();return
 }
 if(dlg.open){if(e.key==='Escape'){e.preventDefault();close()}e.stopImmediatePropagation();return}
 if((e.key==='m'||e.key==='M')&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!doc.querySelector('dialog[open]')&&!e.target.closest?.('input,textarea,select,[contenteditable]')){e.preventDefault();show()}
},true)
function bindFamilyReturn(){
 const panel=doc.querySelector('dialog[open]')
 if(!panel||!via.length||!origin||panel.querySelector('.modalBack'))return
 const returnBtn=doc.createElement('a');returnBtn.href=returnURL;returnBtn.dataset.return='';returnBtn.innerText='← '+origin.name;returnBtn.className='modalBack'
 panel.append(returnBtn)
 panel.addEventListener('close',()=>{returnBtn.remove();location.replace(returnURL)},{once:true})
}
if(isHome){
 const sync=()=>{const h=location.hash.slice(1)
   if(h==='cats'||h==='cats-lu'){
     if(typeof doc.getElementById('family')?.onclick!=='function')return
     const id=h==='cats-lu'?'lu':'all'
     history.replaceState(null,'','#home')
     if(!doc.querySelector('dialog[open]'))doc.getElementById('family')?.click()
     if(id!=='all')doc.querySelector('button[data-choose="lu"]')?.click()
     bindFamilyReturn();return
   }
   if(h)align(h);else schedule()
 }
 window.addEventListener('hashchange',sync)
 window.addEventListener('load',()=>{if(!location.hash)return
    if(performance.getEntriesByType('navigation')[0]?.type!=='back_forward')requestAnimationFrame(sync)
 },{once:true})
 if(location.hash&&!doc.getElementById(location.hash.slice(1)))doc.addEventListener('DOMContentLoaded',sync,{once:true})
 window.addEventListener('scroll',schedule,{passive:true})
}
addEventListener('resize',schedule)
addEventListener('pageshow',e=>{if(e.persisted&&dlg.open)close();update()})
if(part){doc.addEventListener('input',schedule);doc.addEventListener('click',schedule);doc.addEventListener('change',schedule)}
if(part)window.addEventListener('DOMContentLoaded',()=>{experiment.restore();update()},{once:true})
window.vtSite={open:show,close,returnURL,source,align,update}
update()
})()
