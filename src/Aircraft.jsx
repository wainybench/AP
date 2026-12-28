import { useState } from 'react'

const views = [
  ['Perspective', .69, .51],
  ['Plan view', Math.PI / 2, Math.PI / 2],
  ['Side view', 0, 0],
]

// Orthographic projection of a model airframe. X runs from nose to tail.
function Drawing({ view }) {
  const [, yaw, pitch] = views[view]
  const { sin, cos, PI } = Math
  const project = ([x, y, z]) => [
    x * cos(yaw) + y * sin(yaw),
    (y * cos(yaw) - x * sin(yaw)) * sin(pitch) - z * cos(pitch),
  ].map(n => n.toFixed(2)).join(',')
  const strokes = []
  function line(points, width = 1, fill = 'none', dash) {
    strokes.push(<polyline key={strokes.length} points={points.map(project).join(' ')}
      strokeWidth={width} fill={fill} strokeDasharray={dash} />)
  }
  const paper = '#fafaf6', blue = 'currentColor', shade = '#e3ebff'
  const face = (pts, fill = paper, width = 1.4) => line([...pts, pts[0]], width, fill)
  const sample = (n, fn) => Array.from({length:n+1}, (_,i)=>fn(i/n,i))
  const ring = (x,r,h=r,z=0) => sample(48,t=>[x,r*cos(2*PI*t),z+h*sin(2*PI*t)])
  const length = 254
  line([[-336,0,0],[353,0,0]], .7, 'none','8 5 2 5')
  line([[-68,-423,0],[-68,423,0]], .7, 'none','8 5 2 5')
  function wing(side, tail=false) {
    const span = tail ? 130 : 360
    const n = tail ? 8 : 24
    const point = (t,u,lower=false) => {
      const chord = tail ? 88-32*t : 172-62*t
      const camber = (lower ? -.022 : .098)*chord*sin(PI*Math.sqrt(u))
      return [(tail ? 169+46*t : -151+57*t) + chord*u, side*span*t,
        (tail ? 5 : -9+18*t)+camber]
    }
    const rib = t => [...sample(28,u=>point(t,u)),...sample(22,u=>point(t,1-u,true))]
    face([point(0,0),point(1,0),point(1,1),point(0,1)])
    for(let i=0;i<=n;i++) {
      line(rib(i/n),i===n?1.5:.72, i===n && side===1 ? shade : 'none')
    }
    for(const u of [0,.035,.19,.22,.45,.69,.74,.95,1]) {
      line(sample(n,t=>point(t,u)),u===0||u===1?1.55:.8)
    }
    for(let i=0;i<n;i++) {
      line([point(i/n,i%2?.22:.69),point((i+1)/n,i%2?.69:.22)],.5)
    }
    for(const [a,b] of [[.79,.815],[.84,.91]]) {
      face([point(a,0),point(b,0),point(b,1),point(a,1)],blue,.6)
    }
    line([point(.32,.74),point(.32,1)],1.25)
  }
  function gear(side){
    const y=side*64
    face([[-128,side*16,-14],[-104,y,-69],[-94,y,-69],[-105,side*16,-14]],shade)
    line([[-38,side*12,-12],[-99,y,-69]],3)
    for(const [offset,r,fill] of [[-5,19,blue],[2,19,paper],[2,15,shade],[2,7,paper],[2,3,blue]]) {
      face(sample(36,t=>[-100+r*cos(2*PI*t),y+offset,-70+r*sin(2*PI*t)]),fill)
    }
  }
  gear(-1)
  wing(-1,true)
  wing(-1)
  if(view===1) { wing(1,true); wing(1) } else gear(1)
  // Bulkheads, longerons and canopy
  const stations = [[-222,16,16,0],[-206,24,24,0],[-181,28,28,0],[-145,30,30,0],
    [-118,31,32,1],[-94,30,39,8],[-65,29,43,12],[-38,27,42,12],[-7,25,36,9],
    [28,23,28,5],[68,20,22,2],[110,16,17,2],[150,12,14,3],[190,9,11,4],[230,6,8,5],[length,3,5,6]]
  const sections=stations.map(args=>ring(...args))
  for(let i=sections.length-1;i>0;i--){
    const front=sections[i-1], back=sections[i]
    for(let j=24;j>=-1;j--){
      const k=(j+44)%48
      const glass=i>=5 && i<=9 && k>=2 && k<=19
      face([front[k],front[k+1],back[k+1],back[k]],glass?shade:k>=40?shade:paper,.35)
    }
    line(front, .85)
  }
  for(let i=0;i<48;i+=4) line(sections.map(s=>s[i]),i%12===0?1.3:.58)
  for(let i=9;i<15;i++) line([sections[i][0],sections[i+1][8]],.75)
  if(view!==1) wing(1,true)
  face([[155,0,13],[183,0,35],[217,0,89],[243,0,91],[260,0,11]],shade)
  for(let z=20;z<87;z+=8) line([[163+.61*z,0,z],[260-.2*z,0,z]],.75)
  face([[217,0,89],[243,0,91],[249,0,64],[202,0,64]],blue)
  line([[230,0,90],[241,0,11]],1.3)
  if(view===0) wing(1)
  else line([[-151,0,-9],[21,0,-9]],3)
  // Spinner, propeller and swept circle
  line(ring(-229,103),.85,'none','5 5')
  for(const s of [-1,1]){
    face([[0,0],[3,29],[8,69],[6,98],[0,101],[-6,87],[-8,53],[-4,9]]
      .map(([w,h])=>[-230,s*(.38*h+w),s*(.92*h-.38*w)]),blue)
  }
  face([[-253,0,0],...ring(-232,12).slice(5,30)],shade)
  for(let i=0;i<5;i++)line(ring(-232-i*4,12-i*2),1)
  return <svg className="drawing" viewBox="-385 -257 770 514" fill="none" stroke="currentColor" strokeLinejoin="round" aria-hidden="true">
    <g transform={['translate(18 0) rotate(-5)','scale(.86)','scale(1.29)'][view]}>{strokes}</g>
  </svg>
}

export default function Aircraft(){
  const [view,setView]=useState(0)
  return <figure className="plane">
    <div className="sheet">
      <i/><i/><i/><i/>
      <Drawing view={view} key={view}/>
    </div>
    <figcaption>
      <span className="micro" aria-live="polite">Fig. 0{view+1} &nbsp;/&nbsp; {views[view][0]}</span>
      <div className="controls">
        <button aria-label="Previous aircraft view" onClick={()=>setView((view+2)%3)}>←</button>
        <button aria-label="Next aircraft view" onClick={()=>setView((view+1)%3)}>→</button>
      </div>
    </figcaption>
  </figure>
}
