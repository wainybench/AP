import { useEffect, useLayoutEffect, useState } from 'react'
import useSmoothScroll from './useSmoothScroll'
import Home from './Home'
import Gallery from './Gallery'

const links = { '#club':'The club', '#achievements':'Achievements', '#gallery':'Gallery', '#sponsors':'Sponsors' }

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
    <header className={gallery ? 'solid' : ''} onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
      <a className="brand" href="#club" onClick={() => setOpen(false)}>
        <img src="AEROLOGO.avif" alt="Aero JC home"/>
      </a>
      
      <nav className={open ? 'open' : ''} id="navigation" onClick={() => setOpen(false)}>
        {Object.entries(links).map(([href,label]) =>
          <a key={href} href={href}>{label}</a>)}
      </nav>
      <a className="contact" href="#contact" onClick={() => setOpen(false)}>Contact us <span>↗</span></a>
      <button className="menu" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </header>
    {gallery ? <Gallery/> : <Home scroll={scroll}/>}
    <footer>
      <a className="brand" href="#club"><img src="AEROLOGO.avif" alt="Aero JC home"/></a>
      <a className="brand" href="https://www.jssstuniv.in/"><img src="UniLogo.avif" alt="Aero JC home"/></a>
      <p>AeroJC  <br/>SJCE, Mysuru<br/>Prooj by Mac ;D</p>
      <a href="https://www.aerojc.in/">Official website ↗</a>
      <button onClick={() => scroll(0)}>Back to top ↑</button>
    </footer>
  </>
}
