const fs=require('fs'),{parseHTML}=require('linkedom')
const read=p=>fs.readFileSync(p,'utf8'), write=(p,s)=>fs.writeFileSync('public/'+p,s)
const names=['Signal','Eclipse','Blueprint','Runtime','Spectrum']
const icon=n=>read('node_modules/lucide-static/icons/'+n+'.svg').replace('<svg','<svg aria-hidden="true"')
const logo='<svg width="33" height="32" viewBox="0 0 33 32" fill="none" aria-hidden="true"><path d="M2 15v3M8 9v15M14 3v26M20 8v15M26 5v14M32 13v4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'
const page=(title,cls,body)=>`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RoboWhisperer — ${title}</title><link rel="stylesheet" href="style.css"><script defer src="art.js"></script></head><body class="${cls}">${body}</body></html>`
const {document:d}=parseHTML('<html><body>'+read('portfolio.html')+'</body></html>')
const q=s=>d.querySelector(s),html=s=>q(s).outerHTML
q('.nav-logo span').outerHTML=logo
q('.nav-links').id='links'
q('.nav-links').insertAdjacentHTML('beforebegin','<button aria-label="Toggle menu" aria-controls="links" aria-expanded="false">'+icon('menu')+'</button>')
q('li:last-child a').innerHTML+=' '+icon('arrow-up-right')
q('.hero-cta a').innerHTML+=' '+icon('arrow-right')
q('.hero-cta .btn-ghost').innerHTML=icon('mail')+' Get in touch'
q('.scroll-hint').outerHTML='<a class="scroll-hint" href="#about">'+icon('arrow-down')+' Scroll</a>'
q('h1').innerHTML='<span>Robo</span><span class="accent">Whisperer</span>'
const editor='<div class="editor"><div class="bar"><i></i><i></i><i></i><span>'+icon('file-code-2')+' bot.js</span></div>'+html('.code-lines')+'</div>'
q('.featured-visual').innerHTML=editor
const nav=html('nav'),hero=html('.hero-inner'),hint=html('.scroll-hint')
const widgets='<script type="text/plain" id="instatus" data-src="https://api.dashboard.instatus.com/widget?host=robowhisperer.instatus.com&code=cb559c86&locale=en"></script>'
const main=d.body.innerHTML.slice(d.body.innerHTML.indexOf('<!-- ABOUT'))
names.forEach((name,i)=>{
 const art=i===3?editor:'<canvas aria-hidden="true"></canvas>'
 const content=i===3?main.replace(editor,'<div class="project-icon">'+icon('bot')+'</div>'):main
 const result=page(name,'v'+(i+1),nav+'<main><section class="hero"><div class="container">'+hero+'<div class="art">'+art+'</div>'+hint+'</div></section>'+content+'</main>'+widgets); write((i+1)+'.html',i===1?require('./eclipse')(result,icon):result)
})
const links=names.map((n,i)=>`<a href="${i+1}.html">0${i+1} &nbsp; ${n} ↗</a>`).join('')
const examples={'Brand':html('.nav-logo'),'Actions':html('.hero-cta'),'Technology':html('.skills-grid'),'Project':html('.project-card:not(.featured)'),'Code':editor,'Experience':html('.timeline-item')}
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
write('system.html',page('Design system','system',`<div class="container"><header>${html('.nav-logo')}<a href="/">All designs ↗</a></header>
<h1>Design system</h1><p>Shared foundations and live components for all five portfolios.</p><div class="switches">${links}</div>
<h2>Color</h2><div class="colors">${['bg','panel','edge','muted','text','accent','blue'].map(t=>`<div><div style="background:var(--${t})"></div>--${t}<br><small></small></div>`).join('')}</div>
<h2>Typography</h2><div class="sample"><h2>Geist · Display</h2><p>Geist · Body / 16px</p><div class="section-label">Geist Mono · Label / 12px</div></div>
<h2>Spacing & radius</h2><p>Spacing in pixels · 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64</p><p>Buttons · 9px &nbsp; Cards · 16px &nbsp; Chips · 6px</p>
${Object.entries(examples).map(([name,code])=>`<h2>${name}</h2><div class="sample">${code.replaceAll('href="#','href="1.html#')}</div><details><summary>View HTML</summary><button class="btn">Copy HTML</button><pre>${escape(code)}</pre></details>`).join('')}
<h2>Motion</h2><p>Press to 97% · 160ms ease-out. Reduced motion disables transitions and the orbit highlight.</p><p>References from OriginKit · <a href="https://www.originkit.dev/components/orbit-border-button">Orbit Border Button ↗</a> · <a href="https://www.originkit.dev/components/folding-particle-shell">Folding Particle Shell ↗</a> · <a href="https://www.originkit.dev/components/silk-waves">Silk Waves ↗</a></p></div>`))
write('index.html',page('Five directions','system gallery',`<div class="container"><header>${html('.nav-logo')}<a href="system.html" target="_blank">Design system ↗</a></header><h1>Five directions</h1><div class="gallery-grid">${names.map((n,i)=>`<article><a href="${i+1}.html"><img alt="${n} preview" src="shots/${i+1}.png">0${i+1} &nbsp; ${n} ↗</a><div class="shots"><a href="shots/${i+1}.png">Desktop</a><a href="shots/${i+1}-mobile.png">Mobile</a><a href="shots/${i+1}-full.png">Full page</a></div></article>`).join('')}</div></div>`))
