// Velour Bolster — Originkit. Transparent Canvas adaptation for the hero link.
(()=>{
const link=document.querySelector('article .solid'),label=link.querySelector('strong')
const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
if(!c)return
canvas.setAttribute('aria-hidden','true')
link.append(canvas)
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const cloth=document.createElement('canvas')
cloth.width=512;cloth.height=160
const ctx=cloth.getContext('2d'),texture=ctx.createImageData(512,160)
let seed=77
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
for(let y=0;y<160;y++)for(let x=0;x<512;x++){
 const k=4*(x+y*512),f=Math.sin(y*.34+Math.sin(x*.08)*2+x*.13)+Math.sin(x*.19-y*.18)
 texture.data.set([251,247,244,Math.max(0,random()*65+f*12-17)],k)
}
ctx.putImageData(texture,0,0)
const pattern=c.createPattern(cloth,'repeat')
let over=false,focus=false,down=false,raf=0,last=0,until=0
let tx=.5,ty=.5,x=.5,y=.5,puff=0,v=0,press=0,pv=0,drag=0
function reset(){
 cancelAnimationFrame(raf);raf=last=puff=v=press=pv=drag=until=0
 link.classList.remove('puffed');label.style.transform=''
 c.clearRect(-24,-24,canvas.width+48,canvas.height+48)
}
function wake(){if(!reduced.matches&&!raf)raf=requestAnimationFrame(frame)}
function point(e){
 const b=link.getBoundingClientRect()
 tx=Math.min(1,Math.max(0,(e.clientX-b.left)/b.width))
 ty=Math.min(1,Math.max(0,(e.clientY-b.top)/b.height))
 over=true;wake()
}
function leave(){over=down=false;wake()}
link.onpointerenter=link.onpointermove=point
link.onpointerdown=e=>{down=true;until=performance.now()+140;point(e)}
link.onpointerup=e=>{down=false;if(e.pointerType==='touch')over=false;wake()}
link.onpointerleave=link.onpointercancel=leave
link.onfocus=()=>{focus=link.matches(':focus-visible');if(!over)tx=ty=.5;wake()}
link.onblur=()=>{focus=false;leave()}
link.onkeydown=e=>{if(e.key==='Enter'){until=performance.now()+140;wake()}}
reduced.onchange=reset
window.addEventListener('blur',()=>{over=down=focus=false;reset()})
function frame(now){
 raf=0
 const active=over||focus,held=down||now<until
 const dt=last?Math.min(.06,(now-last)/1000):1/60
 last=now
 const steps=Math.max(1,Math.ceil(dt*120)),h=dt/steps
 for(let i=0;i<steps;i++){
  drag+=(Math.min(.4,Math.abs(tx-x)*2)-drag)*h*11
  x+=(tx-x)*h*17;y+=(ty-y)*h*17
  v+=((Number(active)-puff)*(active?220:105)-v*(active?20:16))*h;puff+=v*h
  pv+=((Number(held)-press)*830-pv*32)*h;press+=pv*h
 }
 const a=Math.max(0,puff),p=Math.max(0,press)
 if(!active&&!held&&a+p+Math.abs(v)+Math.abs(pv)<.006){reset();return}
 const w=link.offsetWidth,H=link.offsetHeight,r=(H-1)/2,d=Math.min(devicePixelRatio||1,2)
 const W=Math.ceil((w+40)*d),B=Math.ceil((H+40)*d)
 if(canvas.width!==W||canvas.height!==B){canvas.width=W;canvas.height=B}
 c.setTransform(d,0,0,d,20*d,20*d);c.clearRect(-20,-20,w+40,H+40)
 const path=new Path2D(),half=w/2-H/2
 // Sample the capsule rim and deform it along its outward normal.
 for(let i=0;i<=200;i++){
  const t=i/200*(4*half+2*Math.PI*r),arc=Math.PI*r
  let cx,ang
  if(t<2*half){cx=-half+t;ang=-Math.PI/2}
  else if(t<2*half+arc){cx=half;ang=(t-2*half)/r-Math.PI/2}
  else if(t<4*half+arc){cx=half-(t-2*half-arc);ang=Math.PI/2}
  else{cx=-half;ang=(t-4*half-arc)/r+Math.PI/2}
  const nx=Math.cos(ang),ny=Math.sin(ang),dx=cx+nx*r,dy=ny*r
  const dist=((dx+w*(.5-x))**2+(dy+H*(.5-y))**2)/(H*H)
  const swell=H*(a*(.033+.127*(1+drag)*Math.exp(-dist/.55))-p*(.028+.09*Math.exp(-dist/.36)))
  path.lineTo(w/2+dx+nx*swell,H/2+dy+ny*swell)
 }
 path.closePath()
 c.save();c.clip(path)
 c.globalAlpha=a*.72;c.fillStyle=pattern;c.fillRect(-20,-20,w+40,H+40)
 const light=c.createRadialGradient(w*x,H*y,0,w*x,H*y,H*1.3)
 light.addColorStop(0,p>.4?'#00000077':'#fbf7f43d');light.addColorStop(.45,'#fbf7f411');light.addColorStop(1,'#00000000')
 c.globalAlpha=Math.max(a,p);c.fillStyle=light;c.fillRect(-20,-20,w+40,H+40)
 c.strokeStyle='#fbf7f43a';c.lineWidth=6;c.stroke(path)
 c.restore();c.strokeStyle=getComputedStyle(link).color;c.lineWidth=1;c.stroke(path)
 label.style.transform='translate('+(x-.5)*a*4+'px,'+(p*1.6-a)+'px) scale('+(1+.021*a-.04*p)+')'
 link.classList.add('puffed')
 if(held||Math.abs(puff-Number(active))+Math.abs(v)+Math.abs(pv)+p+drag+Math.abs(tx-x)+Math.abs(ty-y)>.002)wake()
 else if(!active)reset()
 else last=0
}
})()
