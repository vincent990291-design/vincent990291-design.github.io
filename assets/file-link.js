
(()=>{
 if(location.protocol!=='file:')return
 const blobs=new Map(),pending=new Map()
 window.vtLoadPDF=(name,content)=>{
  const bytes=Uint8Array.from(atob(content),c=>c.charCodeAt(0))
  blobs.set(name,new Blob([bytes],{type:'application/pdf'}))
 }
 function acquire(name){
  if(blobs.has(name))return Promise.resolve(blobs.get(name))
  if(!pending.has(name))pending.set(name,new Promise((res,rej)=>{
    const s=document.createElement('script')
    s.onload=()=>{s.remove();blobs.has(name)?res(blobs.get(name)):rej(new Error('PDF file missing'))}
    s.onerror=()=>{s.remove();pending.delete(name);rej(new Error('PDF file missing'))}
    s.src='assets/pdf-'+name+'.js';document.head.append(s)
  }))
  return pending.get(name)
 }
 document.addEventListener('click',async e=>{
  const a=e.target.closest?.('a[download]')
  if(!a||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.defaultPrevented)return
  const name=(a.getAttribute('href')||'').match(/^(?:assets|deck)\/([A-Za-z0-9-]+)\.pdf$/i)?.[1]
  if(!name)return
  const fallback=a.href
  e.preventDefault()
  if(a.hasAttribute('aria-busy'))return
  a.setAttribute('aria-busy','true')
  try{
   const file=await acquire(name),link=document.createElement('a')
   link.href=URL.createObjectURL(file);link.download=name+'.pdf';document.body.append(link)
   link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),15000)
  }catch{location.href=fallback}
  finally{a.removeAttribute('aria-busy')}
 })
})()
