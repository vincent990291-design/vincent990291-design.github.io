
(()=>{
 const name=location.pathname.split('/').pop().split('.')[0],id=({price:'motor',lab:'agent',scent:'scent',ledger:'ledger',supper:'supper',blueprint:'blueprint'})[name]
 if(!id)return
 const has=new URLSearchParams(location.search).get('from'),ref=new RegExp('^'+id+'(-[1-8])?$').test(has)?has:''
 const first=document.querySelector('a[href="index.html#work"]')
 if(!first)return
 const a=document.createElement('a')
 a.className='vt-pres';a.href='folios.html#'+(ref||id);a.innerHTML=(ref?'回到汇报':'看汇报')+' <span>↗</span>';a.setAttribute('aria-label',ref?'回到刚才的汇报页':'查看本案例的完整汇报')
 if(id==='ledger'&&window.VTTrial){
   const go=()=>{
     const t=window.VTTrial, v=t.parameters(['platform','livestream','loss'].map(n=>document.querySelector('#'+n).valueAsNumber))
     if(v)a.href='folios.html?plan='+t.code(v)+'#'+(ref||'ledger-6')
   }
   if(window.VTTrial.incoming)go()
   document.addEventListener('input',go);document.addEventListener('change',go)
   for(const b of document.querySelectorAll('button[data-preset]'))b.addEventListener('click',go)
 }
 first.insertAdjacentElement('afterend',a)
 function measure(){
   const b=first.getBoundingClientRect()
   a.style.top=(b.top+scrollY+b.height/2)+'px';a.style.left=(b.right+Math.max(14,innerWidth*.019))+'px'
 }
 document.body.append(a);measure();addEventListener('resize',measure);document.fonts.ready.then(measure)
 if(ref)document.querySelectorAll('a[href="folios.html#'+id+'"]').forEach(n=>{n.href='folios.html#'+ref})
})()
