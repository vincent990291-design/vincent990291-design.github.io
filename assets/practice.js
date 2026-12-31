(()=>{
 const all=x=>Array.from(document.querySelectorAll(x)),sel=x=>document.querySelector(x),tabs=all('.chapters button'),cases=all('#stories article'),bar=all('.bars strong'),metrics=all('.compare button'),move=matchMedia('(prefers-reduced-motion: reduce)'),ids=tabs.map(x=>x.id.slice(2));
 let current=-1,raf=0
 const ticket=sel('#tickets')
 ticket.innerHTML=Array.from({length:15},(_,i)=>'<span aria-hidden="true" style="--i:'+i+'"><b>'+(i<11?'D':i<14?'W':'M')+'</b><i>✓</i></span>').join('')
 function rerun(){
  const els=all('#tickets span');for(const [i,x] of els.entries()){
   x.getAnimations().forEach(a=>a.cancel())
   if(!move.matches)x.animate([{translate:'0 8px',rotate:'-6deg',opacity:0},{translate:'0 0',rotate:'0deg',opacity:1}],{duration:340,delay:i*69,easing:'ease-out',fill:'backwards'})
  }
 }
 sel('#rerun').onclick=rerun
 function setMetric(i){
  const x=i?64:29,y=i?38.2:28.65,d=x-y
  metrics.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
  bar.forEach((b,k)=>{const n=k?y:x;b.style.setProperty('--f',n+'%');b.textContent=n.toFixed(2)+'%'})
  sel('#label').textContent=(i?'5 秒完播率':'2 秒跳出率')+'　/　差距'
  const display=sel('#gap'),start=parseFloat(display.textContent)||0,begin=performance.now();cancelAnimationFrame(raf)
  function change(time){const p=move.matches?1:Math.max(0,Math.min(1,(time-begin)/660));display.textContent=(start+(d-start)*(1-(1-p)**4)).toFixed(2);if(p<1)raf=requestAnimationFrame(change)}
  change(begin)
 }
 metrics.forEach((b,k)=>b.onclick=()=>setMetric(k))
 function choose(i,scroll=false){
  if(i===current)return
  current=i;tabs.forEach((x,k)=>{x.tabIndex=i===k?0:-1;x.setAttribute('aria-selected',String(i===k));cases[k].hidden=i!==k})
  if(scroll){history.replaceState(history.state,'',location.href.split('#')[0]+'#'+ids[i]);if(sel('.chapters').getBoundingClientRect().top<0)window.scrollTo(0,0)}
  if(i===1)rerun();if(i===2)setMetric(1)
 }
 for(const [i,x] of tabs.entries()){
  x.onclick=()=>choose(i,true)
  x.onkeydown=e=>{
   const k=({ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4,Home:0,End:3})[e.key]
   if(k!=null){e.preventDefault();tabs[k].focus();choose(k,true)}
  }
 }
 const restore=()=>{const i=ids.indexOf(location.hash.substring(1));choose(i>=0?i:0)}
 window.addEventListener('hashchange',restore);restore()
})()