const {parseHTML}=require('linkedom')
const fs=require('fs')
const names=['Horizon','Spotlight','Side light','Paper','Signature']
module.exports=function buildFooters(source,icon){
 const previews=[]
 let spotlight
 names.forEach((name,i)=>{
  const {document:d}=parseHTML(source)
  const q=s=>d.querySelector(s)
  d.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="eclipse/end.css"><script defer src="eclipse/end.js"></script>')
  const contact=q('#contact'),base=q('footer').parentElement
  const end=d.createElement('div')
  end.className='ending f'+(i+1)
  contact.before(end)
  end.append(contact,base)
  const wrap=q('.contact-wrap')
  q('.sun').remove()
  q('.contact-wrap .section-label').outerHTML='<h2>Get in touch</h2>'
  const mail=d.createElement('div')
  mail.className='mail'
  q('.contact-email').before(mail)
  mail.append(q('.contact-email'),q('.copy'))
  if(name==='Spotlight')q('.copy').remove()
  else q('.copy span').setAttribute('aria-live','polite')
  for(const a of d.querySelectorAll('.social-link'))a.insertAdjacentHTML('beforeend',icon('arrow-up-right'))
  if(i===0)contact.insertAdjacentHTML('beforeend','<div class="rim" aria-hidden="true"></div>')
  if(i===1)wrap.insertAdjacentHTML('beforeend','<div class="wordmark" aria-hidden="true" data-title="RoboWhisperer">RoboWhisperer</div>')
  if(i===2)contact.insertAdjacentHTML('beforeend','<div class="orbital" aria-hidden="true"></div>')
  if(i===3)q('.contact-wrap h2').innerHTML='Get in <em>touch</em>'
  if(i===4){
   const logo=q('.nav-logo svg').cloneNode(true)
   q('.contact-wrap h2').prepend(logo)
  }
  const file='footer-'+(i+1)+'.html'
  if(name==='Spotlight')spotlight=d.toString()
  fs.writeFileSync('public/'+file,d.toString())
  previews.push(`<section class="study" ${i?'hidden':''}><a class="full" href="${file}#contact" target="_blank">Open full page ↗</a>${end.outerHTML}</section>`)
 })
 const head='<meta name="viewport" content="width=device-width,initial-scale=1"><meta charset="utf-8"><title>Eclipse · Footers</title><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="eclipse/site.css"><link rel="stylesheet" href="eclipse/end.css"><script defer src="eclipse/end.js"></script>'
 fs.writeFileSync('public/footers.html',`<!doctype html><html lang="en"><head>${head}</head><body id="top" class="v2 studies"><div class="chooser">${names.map((name,i)=>`<button aria-pressed="${i===0}">${i+1}. ${name}</button>`).join('')}</div>${previews.join('')}</body></html>`)
 return spotlight
}
