(()=>{
const $=q=>document.querySelector(q)
function set(n){
 $('#pass').textContent=n===4?'修订前':'同题复测'
 $('#marks').innerHTML=Array.from({length:12},(_,i)=>'<i class="'+(i<n?'hit':'')+'" style="--i:'+i+'">'+(i<n?'✓':'?')+'</i>').join('')
 $('#correct').textContent=n
 $('#iterate').textContent=n===4?'修订后，同一套题再测一次　→':'←　回看修订前'
 $('#iterate').onclick=()=>set(n===4?8:4)
}
set(4)
for(let el of document.querySelectorAll('.pick button'))el.onclick=()=>{
 for(let b of document.querySelectorAll('.pick button'))b.setAttribute('aria-pressed',b===el)
 $('#answer').innerHTML=(el.id==='discard'?'<b>误排了一个分析岗。</b>':'<b>保留，交给候选人确认。</b>')+'原文还写了“不承担个人销售指标”。服务销售团队，和本人负责销售是两件事。'
}
})()