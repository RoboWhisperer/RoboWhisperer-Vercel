const {parseHTML}=require('linkedom')
const fs=require('fs')

const names=['Site preview','Editorial','Project index','Channels','Open list']
module.exports=function layouts(source,icon){
 const {document:d}=parseHTML(source)
 const q=s=>d.querySelector(s),all=s=>[...d.querySelectorAll(s)]
 const projects=all('.project-card').map((node,i)=>{
  const read=selector=>node.querySelector(selector)
  const title=read('.project-title').textContent
  const role=all('.timeline-role')[i].textContent
  const desc=read('.project-desc').outerHTML
  const tags=read('.project-tags').outerHTML
  const actions='<div class="actions">'+read('a').outerHTML+(i?'':read('.source').outerHTML)+'</div>'
  const overview=all('.timeline-item .answer p')[i].textContent
  const domain=read('a').getAttribute('href').replace('https://','')
  return {title,role,desc,tags,actions,overview,domain}
 })
 q('dialog .bar')?.remove()
 const code=q('dialog .editor').outerHTML
 const head=q('#projects h2').outerHTML
 const screenshot='<button class="preview" aria-label="Enlarge Dravion homepage"><img src="eclipse/dravion.png" alt="Dravion homepage">'+icon('expand')+'</button>'
 const facts=p=>`<aside class="facts"><strong>${p.role}</strong><p>${p.overview}</p></aside>`
 const details=p=>`<div class="info"><h3 class="project-title">${p.title}</h3>${p.desc}${p.tags}${p.actions}</div>`
 const byline=p=>`<div class="byline">${p.role}</div>`
 const panel=(p,i,v)=>{
  switch(v){
   case 1:return (i?facts(p):screenshot)+details(p)
   case 2:return `<h3 class="project-title">${p.title}</h3><div class="spread"><div>${byline(p)}${p.tags}</div><div>${p.desc}${p.actions}</div></div>`
   case 3:return `${p.desc}${i?'':code}${p.tags}${p.actions}`
   case 4:return `<div class="channel-head">${icon('hash')}${p.title}</div><div class="post">${q('.nav-logo svg').outerHTML}<div><strong>RoboWhisperer</strong>${byline(p)}${p.desc}${p.tags}${p.actions}</div></div>`
   case 5:return `<div>${byline(p)}${p.tags}</div><div>${p.desc}${p.actions}</div>`
  }
 }
 const tab=(p,i,v)=>`<button aria-pressed="${!i}" aria-controls="work-${i}">${v===4?icon('hash'):''}<span>${p.title}</span>${v===5?icon('chevron-right'):v===3?icon('arrow-right'):''}</button>`
 const file=i=>'work-'+(i+1)+'.html'
 q('head').insertAdjacentHTML('beforeend','<link rel="stylesheet" href="eclipse/layouts.css">')
 const base=q('#projects .container')
 names.forEach((name,n)=>{
  const v=n+1
  const cards=projects.map((p,i)=>`<article class="project-card" id="work-${i}" aria-label="${p.title}" ${i?'hidden':''}>${panel(p,i,v)}</article>`)
  const controls=projects.map((p,i)=>tab(p,i,v))
  const body=v===5?'<div class="controls projects-grid">'+controls.map((t,i)=>t+cards[i]).join('')+'</div>':
   `<div class="controls" role="group" aria-label="Choose project">${controls.join('')}</div><div class="projects-grid" aria-live="polite">${cards.join('')}</div>`
  base.innerHTML=head+'<div class="work-body">'+body+'</div>'
  q('#projects').className='layout-'+v
  const result=d.toString().replace('</body>',v===1?`<dialog class="large-site" aria-label="Dravion homepage"><button aria-label="Close screenshot">${icon('x')}</button><img src="eclipse/dravion.png" alt="Dravion homepage"></dialog></body>`:'</body>')
  fs.writeFileSync('public/'+file(n),result)
 })
 fs.writeFileSync('public/selected-work.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Selected work · Eclipse</title><link rel="stylesheet" href="style.css"><style>body{margin:0}header{display:flex;height:auto;min-height:68px;justify-content:center;flex-wrap:wrap;gap:8px 24px;padding:12px;border-bottom:1px solid var(--edge)}a{padding:6px;color:var(--muted);font-size:15px}a[aria-current]{color:white;text-decoration:underline;text-underline-offset:6px;text-decoration-color:var(--accent)}iframe{width:100%;border:none;display:block;height:calc(100dvh - var(--nav,68px))}</style></head><body><header>${names.map((name,i)=>`<a href="${file(i)}#projects" target="portfolio" ${i?'':'aria-current="true"'}>${name}</a>`).join('')}</header><iframe name="portfolio" title="Eclipse portfolio" src="work-1.html#projects"></iframe><script>const nav=document.querySelector('header');new ResizeObserver(()=>document.body.style.setProperty('--nav',nav.offsetHeight+'px')).observe(nav);for(const link of nav.children)link.onclick=()=>{nav.querySelector('[aria-current]').removeAttribute('aria-current');link.setAttribute('aria-current','true')}</script></body></html>`)
 const indexPage=fs.readFileSync('public/work-3.html','utf8')
 return require('./footers')(indexPage,icon)
}
