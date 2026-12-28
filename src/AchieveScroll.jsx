import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Reveal from './Reveal'
import './achievements.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const years = ['2016', '2024', '2025', 'Today']

function Photo({ number, alt, caption, className }) {
  return <figure className={className}>
    <div className="archive-frame">
      <img src={`gal${number}.avif`} loading="lazy" alt={alt}/>
    </div>
    <Reveal level="figcaption" by="lines">{caption}</Reveal>
  </figure>
}

export default function Achievements({ scroll }) {
  const section = useRef(null)
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const find = gsap.utils.selector(section)
      for (const year of find('.archive-copy .label')) {
        gsap.fromTo(year, { '--flight-offset': '-100%' }, {
          '--flight-offset': '0%', ease: 'power1.out',
          scrollTrigger: { trigger: year, start: 'top 82%', end: 'top 55%', scrub: .5 },
        })
      }
      for (const frame of find('.archive-frame')) {
        gsap.fromTo(frame.firstElementChild, { yPercent: -4, scale: 1.1 }, {
          yPercent: 4, ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: .35 },
        })
      }
      const film = find('video')[0]
      ScrollTrigger.create({
        trigger: film.parentElement,
        onToggle: ({ isActive }) => {
          if (isActive) film.play().catch(() => {})
          else film.pause()
        },
      })
      return () => film.pause()
    })
    return () => media.revert()
  }, { scope: section })

  return <section id="achievements" ref={section}>
    <div className="archive-header">
      <Reveal className="label">Achievements</Reveal>
      <div className="archive-years">
        {years.map(year => <button key={year}
          onClick={() => scroll(document.getElementById('moment-' + year))}>{year}</button>)}
      </div>
    </div>

    <article id="moment-2016" className="archive-row origins">
      <div className="archive-copy">
        <Reveal level="p" className="label">2016</Reveal>
        <Reveal level="h3">It started with <em>six students.</em></Reveal>
        <Reveal level="p" by="lines">We founded Aero JC in the Mechanical Engineering department at SJCE, Mysuru, to design and fly our own RC aircraft.</Reveal>
      </div>
      <Photo className="field" number={6} alt="Students assembling an aircraft on the grass" caption="Between test flights"/>
      <Photo className="portrait" number={4} alt="Three members of the group beside the runway" caption="At the flying field"/>
    </article>

    <article id="moment-2024" className="archive-row award">
      <div className="archive-copy">
        <Reveal level="p" className="label">2024</Reveal>
        <Reveal level="h3"><em>Third place</em> in Florida.</Reveal>
        <Reveal level="p" by="lines">Our design report earned third place at SAE Aero Design East in Lakeland, Florida.</Reveal>
      </div>
      <Photo className="trophy" number={2} alt="Third place Design Report Award" caption="SAE Aero Design East, 2024"/>
      <Photo className="competition" number={1} alt="Aero JC with the Indian flag and competition aircraft" caption="Team Aero JC, 2024"/>
    </article>

    <article id="moment-2025" className="archive-row runway">
      <div className="archive-copy">
        <Reveal level="p" className="label">2025</Reveal>
        <Reveal level="h3">Back on the <em>flight line.</em></Reveal>
        <Reveal level="p" by="lines">We returned to SAE Aero Design East. This time, we caught the takeoff on camera.</Reveal>
      </div>
      <figure className="takeoff">
        <div className="archive-frame">
          <video muted playsInline loop preload="metadata" src="ajc25east.mp4" poster="gal3.avif" aria-label="Aero JC competition takeoff"/>
        </div>
        <Reveal level="figcaption" by="lines">SAE Aero Design East, 2025</Reveal>
      </figure>
    </article>

    <article id="moment-Today" className="archive-row present">
      <div className="archive-copy">
        <Reveal level="p" className="label">Today</Reveal>
        <Reveal level="h3"><em>40+ students.</em> One team.</Reveal>
        <Reveal level="p" by="lines">We build airframes, wire up avionics and test each aircraft together. On campus, we help other students build their first RC planes.</Reveal>
      </div>
      <Photo className="testing" number={3} alt="Flight crew checking an RC plane on the runway" caption="Preflight checks"/>
      <Photo className="travel" number={5} alt="The team together at the airport" caption="On the road"/>
    </article>
  </section>
}
