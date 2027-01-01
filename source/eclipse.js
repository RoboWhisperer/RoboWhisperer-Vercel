// Transform only Eclipse. Portfolio text and destinations stay in the shared source.
const {parseHTML}=require('linkedom')
module.exports=(source,icon)=>{
 const {document:d}=parseHTML(source)
 const q=s=>d.querySelector(s),all=s=>[...d.querySelectorAll(s)]
 const modules=['gsap','ScrollTrigger','SplitText']
 for(const lib of modules){
  require('fs').copyFileSync('node_modules/gsap/dist/'+lib+'.min.js','public/eclipse/'+lib+'.min.js')
 }
 d.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="eclipse/site.css">'+
  [...modules.map(lib=>lib+'.min'),'motion'].map(file=>'<script defer src="eclipse/'+file+'.js"></script>').join(''))
 q('nav').id='top'
 q('.about-text p').classList.add('intro-copy')
 const stack=q('.skills-grid').parentElement
 stack.classList.add('stack')
 require('./stack')(stack,all('.skill-chip'),icon)
 q('footer span').textContent='RoboWhisperer — 2026'
 all('footer span').find(span=>span.textContent.trim()==='Designed & built with care').remove()
 q('.hero-tag').textContent='Bot Dev & Community Builder'
 for(const link of all('.hero-cta a, .about-text a, .social-link, .project-card a')){
  link.textContent=link.textContent.replace(/[→↗]/g,'').trim()
 }
 for(const label of all('#projects>.container>.section-label,#experience>.container>.section-label,.about-text>.section-label')){
  label.classList.add('visually-hidden')
 }
 all('.project-card').forEach((card,i)=>{
  card.id='work-'+i
  if(i)card.hidden=true
  card.querySelector('.project-num').remove()
  const info=d.createElement('div');info.className='info'
  if(!i){
   const code=card.querySelector('.featured-visual')
   code.remove();info.innerHTML=card.lastElementChild.innerHTML;card.lastElementChild.remove()
   info.insertAdjacentHTML('beforeend','<button class="source">View code</button>')
   d.body.insertAdjacentHTML('beforeend','<dialog aria-label="Dravion bot code"><button aria-label="Close code">'+icon('x')+'</button>'+code.innerHTML+'</dialog>')
  }else while(card.children.length>1)info.append(card.children[1])
  card.append(info)
 })
 all('.timeline-item').forEach((row,i)=>{
  const get=s=>row.querySelector('.timeline-'+s).innerHTML
  const [company,domain]=get('company').split(' · ')
  row.innerHTML=`<button aria-expanded="${i===0}" aria-controls="role-${i}"><span class="timeline-meta">${get('meta')}</span><span><span class="timeline-company">${company}</span><span class="timeline-role">${get('role')}</span><span class="employer-link">${domain}</span></span>${icon('plus')}</button><div id="role-${i}" class="answer"><div><p>${get('desc')}</p></div></div>`
 })
 q('#contact').insertAdjacentHTML('afterbegin','<div class="sun"></div>')
 q('footer').insertAdjacentHTML('beforeend','<a href="#top" aria-label="Back to top">'+icon('arrow-up')+'</a>')
 q('.contact-email').insertAdjacentHTML('afterend','<button class="copy" aria-label="Copy email">'+icon('copy')+'<span>Copy email</span></button>')
 return require('./work-layouts')(d.toString(),icon)
}