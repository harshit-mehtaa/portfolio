const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const button = document.querySelector('#about button')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let paused = motion.matches
let visible = true
let angle = -.25
let last = 0
let frame
const {sin, cos, hypot, atan2, PI} = Math

// Project the cross sections of a trefoil onto the viewing plane.
function point(t) {
  const x = sin(t) + 2*sin(2*t)
  const y = cos(t) - 2*cos(2*t)
  const z = -sin(3*t)
  const v = y*cos(angle) - z*sin(angle)
  return [x*.94-v*.34, v*.94+x*.34, y*sin(angle)+z*cos(angle)]
}
function draw() {
  const w = canvas.width
  const h = canvas.height
  ctx.resetTransform()
  ctx.clearRect(0,0,w,h)
  ctx.translate(w/2,h*.46)
  ctx.scale(h/7.8,h/7.8)
  const rings = []
  for(let i=0;i<320;i++){
    const t = i*2*PI/320
    const [x,y,z] = point(t)
    const [a,b,c] = point(t+.001)
    rings.push({x,y,z,rotation:atan2(b-y,a-x),ratio:Math.abs(c-z)/hypot(a-x,b-y,c-z)})
  }
  ctx.lineWidth=.014
  for(const r of rings.sort((a,b)=>a.z-b.z)){
    ctx.beginPath()
    ctx.ellipse(r.x,r.y,.73*r.ratio,.73,r.rotation,0,2*PI)
    ctx.strokeStyle = 'hsl('+ (17+r.z*4) +' 100% '+(49+r.z*6)+'% / .86)'
    ctx.stroke()
  }
}
function tick(now){
  if(now-last>40){
    angle += Math.min(60,now-last)*.00014
    last=now
    draw()
  }
  frame=requestAnimationFrame(tick)
}
function update(){
  cancelAnimationFrame(frame)
  button.textContent=paused?'Play ▷':'Pause Ⅱ'
  if(visible && !paused) frame=requestAnimationFrame(tick)
}
button.onclick=()=>{paused=!paused;update()}
motion.onchange=()=>{paused=motion.matches;update()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas)
new ResizeObserver(()=>{
  canvas.width=canvas.clientWidth*2
  canvas.height=canvas.clientHeight*2
  draw()
}).observe(canvas)
update()
