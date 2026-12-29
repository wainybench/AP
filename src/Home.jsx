import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import Reveal from './Reveal'
import Team from './Team'
import Preview from './horiscroll'
import Achievements from './AchieveScroll'
import Members from './Members.jsx'

import solidworks from '../AeroJC_website_photos_labelled/AeroJC_website_photos_labelled/Sponsers/SolidWorks_logo.png'
import ansys from '../AeroJC_website_photos_labelled/AeroJC_website_photos_labelled/Sponsers/Ansys_logo.png'
import threeZero from '../AeroJC_website_photos_labelled/AeroJC_website_photos_labelled/Sponsers/3_Zero_logo.png'
import step from '../AeroJC_website_photos_labelled/AeroJC_website_photos_labelled/Sponsers/SJCE_STEP_logo.png'

let titlePlayed = false

const sponsors = [
  { name: 'SOLIDWORKS', logo: solidworks, url : 'https://www.solidworks.com/' },
  { name: 'Ansys', logo: ansys, url : 'https://www.ansys.com/' },
  { name: '3-Zero', logo: threeZero, url : 'https://www.3zero.in/'},
  { name: 'SJCE-STEP', logo: step, url :'https://www.sjcestep.in/' },
]

export default function Home({ scroll }) {
  const film = useRef(null)
  const page = useRef(null)
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const find = gsap.utils.selector(page)
      const title = find('.wordmark')[0]
      if (!titlePlayed) {
        // dy adds up in svg, so each letter only needs the gap from the last one
        const letters = Array.from(title.textContent, () => ({ offset: 280 }))
        const positionLetters = () => {
          title.setAttribute('dy', letters.map(({ offset }, i) =>
            offset - (letters[i - 1]?.offset ?? 0)
          ).join(' '))
        }
        positionLetters()
        gsap.to(letters, {
          offset: 0, stagger: .065, duration: 1.25, ease: 'power4.out',
          onUpdate: positionLetters,
          onComplete: () => {
            titlePlayed = true
            title.removeAttribute('dy')
          },
        })
      }
      gsap.to(find('.title-scroll'), {
        y: -95, opacity: .15, ease: 'none',
        scrollTrigger: { trigger: find('.hero')[0], start: 'top top', end: '65% top', scrub: true },
      })
      gsap.from(find('.card'), {
        y: 50, opacity: 0, stagger: .065, duration: .8, ease: 'power3.out',
        scrollTrigger: { trigger: find('.fan')[0], start: 'top 95%', once: true },
      })
      gsap.from(find('.partners li'), {
        y: 18, opacity: 0, stagger: .07, duration: .6, ease: 'power2.out',
        scrollTrigger: { trigger: find('.partners')[0], start: 'top 92%', once: true },
      })
      return () => title.removeAttribute('dy')
    })
    return () => media.revert()
  }, { scope: page })
  function playFilm() {
    film.current.showModal()
    film.current.querySelector('video').play().catch(() => {})
  }
  return <main ref={page}>
    <section className="hero" id="club">
      <h1 className="sr-only">Aero JC</h1>
      <Team/>
      <div className="hero-bottom">
        <div>
          <Reveal level="p" className="label" by="words">Design. Build. Fly.</Reveal>
          <Reveal level="p" className="intro" by="lines" delay={.15}>We are the only student AeroModelling club in Mysuru. Founded in 2016 and still going strong.</Reveal>
        </div>
        {/* <a className="scroll" href="#achievements" aria-label="Scroll to achievements">↓</a> */}
        {/* <button className="film" onClick={playFilm}>
          <span className="play" aria-hidden="true">▶</span> Watch flight
        </button> */}
      </div>
    </section>
    <dialog ref={film} aria-label="SAE Aero Design East flight video" onClose={e=>e.currentTarget.querySelector('video').pause()} onClick={e=>{if(e.target===e.currentTarget)film.current.close()}}>
      <button className="close" onClick={()=>film.current.close()}>Close ×</button>
      <video playsInline controls preload="none" src="ajc25east.mp4"/>
    </dialog>
    <Achievements scroll={scroll}/>
    <Members/>
    <Preview/>
    <section className="sponsors pad" id="sponsors">
      <Reveal>Who keeps us flying.</Reveal>
      <ul className="partners" aria-label="Sponsors" tabIndex={0}>

        {/* mappin thru the whole spoonsors obj, each has 3 field that is the name logo and the url of their own sites */}

        {sponsors.map(({name, logo, url}) => (
          <li key={name}><a href={url}><img src={logo} alt={name} loading="lazy"/></a></li>
        ))}
      </ul>
      <div id="contact">
        <div>
          <Reveal level="h3">Sponsor the team</Reveal>
          <Reveal level="p" by="lines">Help us buy materials, build the next aircraft or get the team to competition.</Reveal>
        </div>
        <a href="mailto:aerojcteam@gmail.com?subject=Aero%20JC%20sponsorship">Get in touch</a>
      </div>
    </section>
  </main>
}
