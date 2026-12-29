import { useEffect, useLayoutEffect, useState } from 'react'
import useSmoothScroll from './useSmoothScroll'
import Home from './Home'
import Gallery from './Gallery'

const links = { '#club':'The club', '#achievements':'Achievements', '#team':'Team', '#gallery':'Gallery', '#sponsors':'Sponsors' , "#contact":"Contact Us"}

function startEdgeDrag(event, scroll) {
  if (event.pointerType !== 'mouse' || event.button !== 0) return
  const edge = event.currentTarget
  const startY = event.clientY
  const startScroll = window.scrollY
  const ratio = document.documentElement.scrollHeight / window.innerHeight
  edge.setPointerCapture(event.pointerId)
  edge.onpointermove = e => {
    if (e.pointerId === event.pointerId) {
      scroll(startScroll + (e.clientY - startY) * ratio, true)
    }
  }
  edge.onlostpointercapture = () => {
    edge.onpointermove = null
    edge.onlostpointercapture = null
  }
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [open, setOpen] = useState(false)
  const gallery = hash === '#/gallery'
  const scroll = useSmoothScroll()

  useEffect(() => {
    const navigate = () => {
      setHash(window.location.hash)
      setOpen(false)
    }
    function followLink(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const href = event.target.closest('a[href^="#"]')?.getAttribute('href')
      if (!href) return
      event.preventDefault()
      if (href === window.location.hash) {
        setOpen(false)
        scroll(document.getElementById(href.slice(1)) || 0)
      } else {
        history.pushState(null, '', href)
        navigate()
      }
    }
    document.addEventListener('click', followLink)
    window.addEventListener('hashchange', navigate)
    return () => {
      document.removeEventListener('click', followLink)
      window.removeEventListener('hashchange', navigate)
    }
  }, [scroll])

  useLayoutEffect(() => {
    document.title = gallery ? 'Gallery — Aero JC' : 'Aero JC — Aeromodelling Club, SJCE Mysuru'
    const section = document.getElementById(hash.slice(1))
    scroll(section || 0, !section)
  }, [hash, gallery, scroll])

  return <>
    <div className="scroll-edge" aria-hidden="true" onPointerDown={e => startEdgeDrag(e, scroll)}/>
    <header className={gallery ? 'solid' : ''} onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
      <a className="brand" href="#club" onClick={() => setOpen(false)}>
        <img src="AEROLOGO.avif" alt="Aero JC home"/>
      </a>
      
      <nav className={open ? 'open' : ''} id="navigation" onClick={() => setOpen(false)}>
        {Object.entries(links).map(([href,label]) =>
          <a key={href} href={href}>{label}</a>)}
      </nav>
      {/* <a className="contact" href="#contact" onClick={() => setOpen(false)}>Get in touc<span>↗</span></a> */}
      <button className="menu" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </header>
    {gallery ? <Gallery/> : <Home scroll={scroll}/>}
    <footer>
      <a className="brand" href="#club"><img src="AEROLOGO.avif" alt="Aero JC home"/></a>
      <a className="brand" href="https://www.jssstuniv.in/"><img src="UniLogo.avif" alt="Aero JC home"/></a>
      <p>@2026 AeroJC. All rights reserved.<br/>SJCE, Mysuru<br/>Project by <a href="https://github.com/wainybench/"><u>Mac</u></a> ;D</p>
      <a href="https://www.aerojc.in/">Official website</a>
      <button onClick={() => scroll(0)}>Back to top</button>
    </footer>
  </>
}
