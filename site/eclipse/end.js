{
 const tabs=[...document.querySelectorAll('.chooser button')]
 const panels=[...document.querySelectorAll('.study')]
 tabs.forEach((tab,i)=>tab.onclick=()=>tabs.forEach((item,j)=>{
  item.setAttribute('aria-pressed',i===j)
  panels[j].hidden=i!==j
 }))
 // In the comparison only. Full pages already handle this in motion.js.
 panels.forEach(panel=>{
  const copy=panel.querySelector('.copy')
  if(!copy)return
  copy.onclick=async()=>{
   const email=panel.querySelector('.contact-email'),label=copy.querySelector('span')
   try{await navigator.clipboard.writeText(email.textContent);label.textContent='Copied!'}
   catch{getSelection().selectAllChildren(email);label.textContent='Email selected'}
   setTimeout(()=>label.textContent='Copy email',1800)
  }
 })
 const fine=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
 // OriginKit Spotlight Text adaptation: move a feathered mask over a second text layer.
 for(const mark of document.querySelectorAll('.wordmark')){
  mark.onpointermove=e=>{
   if(!fine.matches)return
   const rect=mark.getBoundingClientRect()
   mark.style.setProperty('--mx',e.clientX-rect.left+'px')
   mark.style.setProperty('--my',e.clientY-rect.top+'px')
  }
  mark.onpointerleave=()=>{mark.style.removeProperty('--mx');mark.style.removeProperty('--my')}
 }
 // OriginKit Magnetic Hover Button adaptation: keep the hit area fixed and attract its contents.
 for(const anchor of document.querySelectorAll('.f3 footer a,.f4 footer a')){
  anchor.onpointermove=e=>{
   if(!fine.matches)return
   const b=anchor.getBoundingClientRect()
   anchor.style.setProperty('--dx',((e.clientX-b.left)-b.width/2)*.42+'px')
   anchor.style.setProperty('--dy',((e.clientY-b.top)-b.height/2)*.42+'px')
  }
  anchor.onpointerleave=()=>{anchor.style.removeProperty('--dx');anchor.style.removeProperty('--dy')}
 }
}
