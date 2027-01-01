const $=s=>document.querySelector(s),menu=$('nav button')
if(menu){
 function toggle(open){menu.setAttribute('aria-expanded',open);$('#links').classList.toggle('open',open)}
 menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')==='false')
 $('#links').onclick=()=>toggle(false)
 document.onkeydown=e=>{if(e.key==='Escape'){toggle(false);menu.focus()}}
}
document.querySelectorAll('details button').forEach(b=>b.onclick=async()=>{
 await navigator.clipboard.writeText(b.nextElementSibling.textContent);b.textContent='Copied';setTimeout(()=>b.textContent='Copy HTML',1500)
})
document.querySelectorAll('.colors small').forEach(el=>el.textContent=getComputedStyle(document.body).getPropertyValue(el.parentNode.childNodes[1].textContent))
const canvas=$('canvas')
if(canvas && !document.body.dataset.hero){
 const c=canvas.getContext('2d'),{sin,cos,PI,exp}=Math,T=PI*2
 function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2)
 canvas.width=w*d;canvas.height=h*d;c.scale(d,d)
 let seed=142
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function glow(x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
 function stars(n){for(let i=0;i<n;i++){let x=rand()*w,y=rand()*h,r=rand()**6*1.5+.35;c.fillStyle='rgba(193,201,255,'+(rand()*.65+.12)+')';c.fillRect(x,y,r,r);if(r>1.75)glow(x,y,6,'#928aff77')}}
 if($('.v1')){
 stars(420);c.translate(w*.51,h*.5);let s=Math.min(w,h)/580;c.scale(s,s)
 glow(0,0,330,'#4723ec55');c.globalCompositeOperation='lighter'
 // Creased spherical surface, sampled along latitude curves
 for(let i=0;i<250;i++){
 let a=PI*(i/250-.5)
 for(let j=0;j<480;j++){
 let b=T*j/480, u=b+.85*sin(a*2),r=201+41*sin(3*u+2*a)*cos(a)+26*sin(5*a-2*b)+12*cos(6*b+3*a)*cos(a)
 let x=r*cos(a)*cos(b),y=r*sin(a),z=r*cos(a)*sin(b)
 let Y=y*.82-z*.572,Z=y*.572+z*.82
 let X=x*.85+Y*.527;Y=Y*.85-x*.527
 const mist=rand()<.105?rand()**3*80:0
 let p=.55+rand()*.72+Z/580,light=(.48+.43*sin(3*u+a)+.1*rand())
 c.fillStyle=`hsla(${243+X*.095+Y*.083},100%,${64+light*19}%,${(.34+.33*light+Z/920)*(mist?.54:1)})`
 c.fillRect(X+mist*(rand()-.5),Y+mist*(rand()-.5),p,p)
 }}
 }else if($('.v2')){
 stars(w*.62);let R=Math.max(w*1.1,930),y=(h-280)*.824
 c.translate(w/2,y+R)
 const g=c.createRadialGradient(0,0,R-10,0,0,R+300)
 ;[[0,'#060611'],[.029,'#6d7aff'],[.033,'#fdfaff'],[.043,'#b190ff'],[.075,'#8047ff'],[.17,'#5022d9bf'],[.38,'#3c31b04a'],[1,'transparent']].forEach(([t,v])=>g.addColorStop(t,v))
 c.fillStyle=g;c.fillRect(-w/2,-R-y,w,h);c.globalCompositeOperation='lighter';c.scale(1,.16);glow(0,-R/.16,Math.min(360,w*.45),'#7d93ff')
 }else if($('.v3')){
 c.translate(w*.5,h*.52);let s=Math.min(w,h)/580;c.scale(s,s)
 c.transform(1,.49,-1,.49,0,0)
 for(let i=-600;i<=600;i+=32){c.strokeStyle='#6756c81c';c.beginPath();c.moveTo(i,-600);c.lineTo(i,600);c.moveTo(-600,i);c.lineTo(600,i);c.stroke()}
 c.setLineDash([5,5]);c.strokeStyle='#7961e2'
 for(let x of [-102,102])for(let y of [-102,102]){c.beginPath();c.moveTo(x-124,y-124);c.lineTo(x+124,y+124);c.stroke()}
 c.setLineDash([])
 for(let k of [1,0,-1]){
 c.save();c.translate(k*117,k*117)
 for(let j=16;j>=0;j--){c.beginPath();c.roundRect(-117+j,-117+j,234,234,25)
 let g=c.createLinearGradient(-120,-110,130,120)
 g.addColorStop(0,k===0?'#957bff':'#fff');g.addColorStop(1,k===0?'#4022fd':'#cedaff')
 c.fillStyle=j?(k===0?'#3d2acf':'#a5aafa'):g;c.strokeStyle=j?'#7373d4':'#fff';c.fill();c.stroke()}
 c.strokeStyle='#7265e8';c.beginPath();c.roundRect(-109,-109,218,218,19);c.stroke()
 if(k===-1){c.fillStyle='#5537ed';c.beginPath();c.roundRect(-61,-41,122,86,24);c.fill();c.fillRect(-5,-65,10,28);c.beginPath();c.arc(0,-65,10,0,T);c.fill();c.fillStyle='white';for(let x of [-26,16]){c.beginPath();c.roundRect(x,-13,12,29,6);c.fill()}}
 c.restore()}
 }else{
 c.globalCompositeOperation='lighter'
 for(let j=0;j<260;j++){
 let t=j/260;c.beginPath()
 for(let x=0;x<=w;x+=2){
 let u=x/w,y=h*(.62+.18*sin(5*u+2*t-.65)+.23*t+.086*sin(8*u-3*t)+.04*cos(15*u+2*t))
 c.lineTo(x,y)}
 c.strokeStyle=`hsla(${215+58*t},98%,63%,${.16+.32*Math.pow(cos(12*t),4)})`;c.lineWidth=1;c.stroke()}
 }}
 new ResizeObserver(draw).observe(canvas)
}
if($('#instatus')){
 const statusObserver=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return
  statusObserver.disconnect()
  const script=document.createElement('script')
  script.src=$('#instatus').dataset.src
  document.body.append(script)
 })
 statusObserver.observe($($('.v2')?'footer':'#about h2'))
}
