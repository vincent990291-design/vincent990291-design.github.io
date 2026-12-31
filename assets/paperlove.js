(()=>{
 const el=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),devices=all('.phone'),canv=all('canvas'),messages=all('.feedback'),colors=['#e14361','#7950ca'],fast=matchMedia('(prefers-reduced-motion:reduce)')
 const paths=[[],[]],jobs=[0,0],stroke=[null,null],anim=[null,null];let sender=0
 function stop(i){cancelAnimationFrame(jobs[i]);devices[i].classList.remove('receiving');anim[i]?.cancel()}
 function render(i,n=Infinity){
  const ctx=canv[i].getContext('2d');ctx.clearRect(0,0,640,760)
  ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=14
  for(let s of paths[i]){
   const pts=s.points;if(n<=0)break
   ctx.strokeStyle=s.color;ctx.beginPath();ctx.moveTo(...pts[0]);ctx.lineTo(pts[0][0]+.5,pts[0][1]+.5)
   for(let j=1;j<Math.min(n,pts.length);j++)ctx.lineTo(...pts[j])
   ctx.stroke();n-=pts.length
  }
  canv[i].nextElementSibling.hidden=paths[i].length>0
  devices[i].querySelector('.undo').disabled=!paths[i].length
 }
 function heart(i){
  stop(i);const points=[]
  for(let j=0;j<210;j++){
   const t=j*2*Math.PI/209,x=16*Math.sin(t)**3,y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)
   const s=paths[i].length?.74:1
   points.push([320+14.6*x*s-1.8*y,340-15*y*s-1.6*x])
  }
  sender=i;paths[i].push({points,color:colors[i]});let t=performance.now(),length=paths[i].slice(0,-1).reduce((a,z)=>a+z.points.length,0)
  function draw(time){let p=fast.matches?1:Math.min(1,(time-t)/660);render(i,Math.ceil(length+210*p));if(p<1)jobs[i]=requestAnimationFrame(draw)}
  draw(t);messages[i].textContent=i?'回传这颗心？':'试试发送这颗心'
 }
 function send(i){
  const j=1-i
  if(!paths[i].length){messages[i].textContent='先画一笔吧';canv[i].focus({preventScroll:true});return}
  if(stroke[j]){messages[i].textContent='对面正在画';return}
  stop(i);render(i);stop(j);paths[j]=structuredClone(paths[i]);sender=j
  const length=paths[j].reduce((s,p)=>s+p.points.length,0)
  const d=performance.now();devices[j].classList.add('receiving');messages[j].textContent='正在收画…';messages[i].textContent='已经送出'
  const flight=el('#transfer');flight.getAnimations().forEach(a=>a.cancel())
  const dx=(i?1:-1)*devices[0].clientWidth*.52
  if(!fast.matches)flight.animate([{opacity:0,transform:'translate('+dx+'px,0) scale(.5)'},{opacity:1,transform:'translateY(-54px) scale(1.2)',offset:.47},{opacity:0,transform:'translate('+(-dx)+'px,0) scale(.75)'}],{duration:720,easing:'ease-in-out'})
  function tick(now){
   const p=fast.matches?1:Math.max(0,Math.min(1,(now-d-300)/870));render(j,Math.ceil(p*length))
   if(p<1)jobs[j]=requestAnimationFrame(tick)
   else{devices[j].classList.remove('receiving');messages[j].textContent='收到了，接着画';if(!fast.matches)anim[j]=devices[j].animate([{translate:'0 0'},{translate:'0 -8px'},{translate:'0 0'}],{duration:360})}
  }
  tick(d)
 }
 canv.forEach((c,i)=>{
  const xy=e=>{const r=c.getBoundingClientRect();return [Math.min(640,Math.max(0,(e.clientX-r.left)*640/r.width)),Math.min(760,Math.max(0,(e.clientY-r.top)*760/r.height))]}
  c.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary||stroke[i])return
   stop(i);sender=i;messages[i].textContent='正在画…';c.setPointerCapture(e.pointerId);stroke[i]={color:colors[i],points:[xy(e)]};paths[i].push(stroke[i]);render(i)
  }
  c.onpointermove=e=>{if(!stroke[i]||!c.hasPointerCapture(e.pointerId))return;stroke[i].points.push(xy(e));render(i)}
  c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{if(!stroke[i]||!e.isPrimary)return;stroke[i]=null;messages[i].textContent=i?'可以回传了':'可以发送了';render(i)}
  c.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();heart(i)}}
  devices[i].querySelector('.post').onclick=()=>send(i)
  devices[i].querySelector('.undo').onclick=()=>{stop(i);paths[i].pop();render(i);messages[i].textContent='已撤销上一笔';sender=i}
  render(i)
 })
 el('#stamp').onclick=()=>heart(sender)
 el('#sendboth').onclick=()=>{if(!paths[sender].length)heart(sender);send(sender)}
 el('#erase').onclick=()=>{el('#transfer').getAnimations().forEach(a=>a.cancel());sender=0;[0,1].forEach(i=>{stop(i);stroke[i]=null;paths[i]=[];render(i);messages[i].textContent=i?'等一张画':'画一笔，送过去'})}
 heart(0)
})()