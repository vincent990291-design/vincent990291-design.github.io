(()=>{
const root=document.querySelector('.bank'),can=root.querySelector('#catalog'),c=can.getContext('2d'),btns=document.querySelectorAll('[data-lens]'),amount=root.querySelector('strong'),label=root.querySelector('#description')
let ratio=0,af=null
function render(r){
 ratio=r;c.clearRect(0,0,1100,512)
 const total=6395,N=117,own=1052
 let pick=0
 for(let i=0;i<total;i++){
 const selected=(i*307%total)<own
 const t=selected?Math.min(1,Math.max(0,(r-(i/total)*.18)/.82)):0
 const x=i%N,y=Math.floor(i/N),nx=pick%N,ny=Math.floor(pick/N)
 c.fillStyle=selected?'#ef4819':'rgba(32,35,36,'+(0.74-.63*r)+')'
 c.fillRect(7+((1-t)*x+t*nx)*9.3,4+((1-t)*y+t*ny)*9.2,6.6,6.6)
 if(selected)pick++
 }
}
function pick(own){let from=ratio,to=+own,t=performance.now();cancelAnimationFrame(af)
 btns.forEach(el=>el.setAttribute('aria-pressed',String((el.dataset.lens==='own')===own)))
 label.textContent=own?'只保留本人交付、复盘和判断。遇到团队成果，还要核对我具体负责什么。':'全部卡片，含他人的案例与外部参考。切到履历，看看还剩多少。'
 amount.textContent=own?'1,052':'6,395'
 function draw(now){const p=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-t)/890);render(from+(to-from)*(.5-.5*Math.cos(p*Math.PI)));if(p<1)af=requestAnimationFrame(draw)}
 af=requestAnimationFrame(draw)
}
for(const b of btns)b.onclick=()=>pick(b.dataset.lens==='own')
render(0)
})()