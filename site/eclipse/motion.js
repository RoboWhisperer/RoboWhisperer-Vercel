{
const get=s=>document.querySelector(s), list=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const hero=get('.hero'),art=get('.art'),intro=get('.hero-inner')
const clamp=t=>Math.min(1,Math.max(0,t))
function paint(){
 const progress=clamp(-hero.getBoundingClientRect().top/hero.offsetHeight)
 const motion=reduced.matches?0:progress
 art.style.transform=document.body.dataset.hero?'translateY('+motion*95+'px)': 'scaleX('+(1+motion*1.25)+') translateY('+(-motion*4)+'%)'
 intro.style.transform='translateY('+motion*130+'px) scale('+(1-motion*.12)+')'
 intro.style.opacity=1-clamp(motion*2.5)
 get('.scroll-hint').style.opacity=1-clamp(motion*7)
}
addEventListener('scroll',paint,{passive:true});addEventListener('resize',paint);reduced.onchange=paint;document.fonts.ready.then(paint)
// Keep the original, readable HTML until fonts and motion preferences are ready.
document.fonts.ready.then(()=>{
 if(!window.gsap || !window.ScrollTrigger || !window.SplitText)return
 gsap.registerPlugin(ScrollTrigger,SplitText)
 gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
  const heading=SplitText.create('#about h2',{type:'words',tag:'span'})
  const paragraph=SplitText.create('.intro-copy',{type:'words',tag:'span'})
  gsap.from(heading.words,{
   yPercent:42,opacity:0,stagger:.09,duration:.65,ease:'power3.out',
   scrollTrigger:{trigger:'#about h2',start:'top 90%',toggleActions:'play none none reverse'}
  })
  gsap.from(paragraph.words,{
   opacity:.32,stagger:.075,duration:.34,ease:'none',
   scrollTrigger:{trigger:'.intro-copy',start:'top 78%',end:'top 24%',scrub:.32}
  })
  return ()=>{heading.revert();paragraph.revert()}
 })
})
const cards=list('.project-card'),stage=get('.projects-grid')
let index=0,start
const controls=list('.controls > button')
const projectIndex=get('.layout-3 .controls')
function select(next){
 index=(next+cards.length)%cards.length
 cards.forEach((card,i)=>card.hidden=i!==index)
 controls.forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
 if(stage.classList.contains('controls')&&controls[index].getBoundingClientRect().top<0){
  controls[index].scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})
 }
 if(!projectIndex || matchMedia('(max-width:760px)').matches)window.ScrollTrigger?.refresh()
}
controls.forEach((btn,i)=>{
 btn.onclick=()=>select(i)
 if(get('.layout-3'))btn.addEventListener('pointerenter',event=>{
  if(event.pointerType==='mouse'&&i!==index)select(i)
 })
})
stage.addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
stage.addEventListener('touchend',e=>{
 if(!start)return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)select(index+(dx<0?1:-1))
 start=null
})
get('.controls').onkeydown=e=>{
 if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return
 e.preventDefault()
 select(index+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1))
 controls[index].focus()
}
stage.addEventListener('touchcancel',()=>start=null)
const modal=get('dialog')
get('.source').onclick=()=>modal.showModal()
modal.onclick=e=>{if(e.target===modal||e.target.closest('button'))modal.close()}
const preview=get('.preview')
if(preview){
 const zoom=get('.large-site')
 preview.onclick=()=>zoom.showModal()
 zoom.onclick=()=>zoom.close()
}
list('.timeline-item button').forEach(btn=>btn.onclick=()=>{
 const open=btn.getAttribute('aria-expanded')==='false'
 list('.timeline-item button').forEach(other=>other.setAttribute('aria-expanded',other===btn&&open))
})
const copyButton=get('.copy')
if(copyButton)copyButton.onclick=async()=>{
 const label=get('.copy span')
 try{await navigator.clipboard.writeText(get('.contact-email').textContent);label.textContent='Copied!'}
 catch{const range=document.createRange();range.selectNodeContents(get('.contact-email'));getSelection().removeAllRanges();getSelection().addRange(range);label.textContent='Email selected'}
 setTimeout(()=>label.textContent='Copy email',2000)
}
}

{
 const stack=document.getElementById('stack')
 const ticker=stack.querySelector('.ticker')
 const strip=ticker.querySelector('.strip')
 const duplicate=strip.firstElementChild.cloneNode(true)
 duplicate.setAttribute('aria-hidden','true')
 strip.append(duplicate)
}

// Restore the requested section once ScrollTrigger has measured the page.
if(['#stack','#projects','#experience','#about','#contact'].includes(location.hash)){
 window.addEventListener('load',()=>document.fonts.ready.then(()=>requestAnimationFrame(()=>{
  window.ScrollTrigger?.refresh()
  document.querySelector(location.hash)?.scrollIntoView({behavior:'instant'})
 })),{once:true})
}
