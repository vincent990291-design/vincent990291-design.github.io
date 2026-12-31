(()=>{
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const illustrations={qq:'qq',aa:'anan',dd:'dollar',lu:'lucky'}
function mini(which){
 const pet=illustrations[which]||'qq'
 return '<img class="qcat" src="assets/qcats/'+pet+'.webp" alt="" aria-hidden="true" draggable="false">'
}
$$('[data-cat]:not(#spot button),#family').forEach(el=>{el.querySelector('svg')?.remove();el.insertAdjacentHTML('afterbegin',mini(el.dataset.cat||'qq'))})
const inside=$('#inside'),ink=$('#hero')
function check(){
 const panel=inside.querySelector('.catSpace')
 if(!panel||panel.dataset.pet)return
 const kind=panel.querySelector('[aria-pressed=true]').dataset.choose
 panel.dataset.pet=kind
 for(const b of panel.querySelectorAll('[data-choose]'))if(b.dataset.choose!=='all')b.insertAdjacentHTML('afterbegin',mini(b.dataset.choose))
 if(kind==='aa'){
 const f=panel.querySelector('.picture')
 f.insertAdjacentHTML('beforeend','<div class="prism"><i></i><i></i></div>')
 f.onpointermove=e=>{const b=f.getBoundingClientRect();f.style.setProperty('--mx',((e.clientX-b.x)/b.width)*100+'%')}
 }
}
new MutationObserver(check).observe(inside,{subtree:true,childList:true})
let origin
const over=e=>{const r=$('#spot').getBoundingClientRect(),w=ink.clientWidth;return Math.abs(e.clientX-r.left-r.width/2)<Math.min(.095*w,160)&&Math.abs(e.clientY-r.top-r.height/2)<ink.clientHeight*.22}
ink.addEventListener('pointerdown',e=>origin=[e.clientX,e.clientY],true)
ink.addEventListener('pointermove',e=>ink.classList.toggle('overQ',over(e)))
ink.addEventListener('click',e=>{if(!origin||e.target.closest('button,a')||!over(e)||Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>10)return;$('#spot button').click()},true)
const mq=matchMedia('(prefers-reduced-motion: reduce)')
for(const el of $$('.fields a')){
 el.onpointermove=e=>{if(mq.matches||document.body.classList.contains('paused'))return
 let r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--tilt','rotateX('+(-y*9)+'deg) rotateY('+(x*12)+'deg)');el.style.setProperty('--glow',(50+x*130)+'%')}
 el.onpointerleave=()=>{el.style.removeProperty('--tilt');el.style.removeProperty('--glow')}
}
const watch=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('lit');watch.unobserve(x.target)}}),{threshold:.08});watch.observe($('#cases'))
})()