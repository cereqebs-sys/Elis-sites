(()=>{
const hero=q('#inicio'),stage=q('.stage'),film=q('#queda'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
const copy=stage.querySelectorAll('header,article,.bottom')
const clamp=t=>Math.min(1,Math.max(0,t))
function ease(t){t=clamp(t);return t*t*(3-2*t)}
let scene=-1,raf=0,want=0,last=-1
function captions(){
 const t=v.currentTime,n=+(t>=4.5&&t<10.5)
 if(n!==scene){
  scene=n
  title.innerHTML=n?'Algumas emoções<br>ainda não têm<br><i>palavras.</i>':first
  q('#num').textContent=n?'02':'01'
 }
 q('#bar').style.width=(100*((t+.5)%11)/11)+'%'
 v.style.objectPosition=(innerWidth<850?(t<3.8||t>10.6?73:51):55)+'% 50%'
}
function play(){if(!document.hidden)v.play().catch(()=>{})}
v.muted=film.muted=true
v.style.transition='object-position .85s ease'
v.ontimeupdate=v.onseeked=captions
captions();play()
document.addEventListener('visibilitychange',play)
document.addEventListener('pointerdown',play,{once:true})
document.querySelectorAll('.circle').forEach(btn=>btn.onclick=()=>{v.currentTime=scene?0:5;play()})
q('.scroll').onclick=()=>q('#temas').scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
function seek(){
 if(film.readyState>=1&&!film.seeking&&Math.abs(film.currentTime-want)>.018)film.currentTime=want
}
film.onseeked=seek
function update(){
 raf=0
 const h=stage.offsetHeight
 const on=!reduced.matches&&film.readyState>=1&&!film.error&&h<=innerHeight+4
 hero.classList.toggle('film',on)
 const p=on?clamp(-hero.getBoundingClientRect().top/(hero.offsetHeight-h)):0
 if(last===p)return
 last=p
 const blend=ease(p/.155),fade=ease((p-.82)/.18)
 // Key positions in the supplied 96-frame film: eyelid, cheek, falling drop, water.
 const cues=[[0,0],[.16,24],[.42,52],[.57,64],[.77,81],[.94,94],[1,95]]
 for(let i=1;i<cues.length;i++){
  const [b,end]=cues[i],[a,start]=cues[i-1]
  if(p<=b){want=(start+(end-start)*(p-a)/(b-a))/24;break}
 }
 seek()
 const css=stage.style
 css.setProperty('--copy',1-ease(p/.15))
 css.setProperty('--dimfilm',1-.92*blend-.08*fade)
 css.setProperty('--reel',blend*(1-.12*fade))
 css.setProperty('--base',1-ease((p-.16)/.05))
 css.setProperty('--zoom',1+.045*ease(p/.68)-.045*ease((p-.68)/.32))
 copy.forEach(el=>{el.inert=p>=.15})
}
function schedule(){if(!raf)raf=requestAnimationFrame(update)}
film.onloadedmetadata=film.onloadeddata=film.onerror=schedule
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
addEventListener('pageshow',schedule)
reduced.addEventListener('change',schedule)
new ResizeObserver(schedule).observe(stage)
update()
})()
