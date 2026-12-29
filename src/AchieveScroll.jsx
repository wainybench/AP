import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Reveal from './Reveal'
import { award, florida, workshop, ld, team2018, badge2019, team2022, team2023 } from './photos'
import './achievements.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// the results are on the badges in Achievement_Badges
const seasons = [
  {
    year: '2018', location: 'California', src: team2018,
    alt: 'The 2018 team holding the Indian flag behind their aircraft at the airfield',
    title: 'Third in technical presentation.',
    details: 'SAE 2018. In California, we placed third for our technical presentation and tenth in Micro Class.',
  },
  {
    year: '2019', location: 'California', src: badge2019,
    alt: 'California 2019 results badge, also recording fourth overall at the NITTE Aeromodelling Competition',
    title: 'Back in California.',
    details: 'SAE 2019. Our design report took fourth place. We finished sixth in Micro Class and seventh in technical presentation.',
  },
  {
    year: '2022', location: 'Texas', src: team2022,
    alt: 'The 2022 team and faculty gathered around their aircraft',
    title: 'On to Texas.',
    details: 'SAE 2022. We placed fourth in technical presentation, sixth in design report and eighth in mission performance.',
  },
  {
    year: '2023', location: 'Texas', src: team2023,
    alt: 'The 2023 team behind their red delta-wing aircraft',
    title: 'The red delta wing.',
    details: 'SAE 2023.Back in Texas, we earned sixth place for our design report and finished eighth overall.',
  },
]
const years = ['2016', ...seasons.map(season => season.year), '2024', '2025', 'Today']

function Photo({ src, alt, caption, className }) {
  return <figure className={className}>
    <div className="archive-frame">
      <img src={src} loading="lazy" alt={alt}/>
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
        // keep everyone in the team photos and the whole badge in frame
        if (frame.closest('.season-photo')) continue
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
        <Reveal level="h3"><em>six students</em> thought why not?</Reveal>
        <Reveal level="p" by="lines">We founded Aero JC in the Mechanical Engineering department at SJCE, Mysuru. That year, we placed ninth in Micro Class at SAE Aero Design in the US.</Reveal>
      </div>
      <Photo className="field" src="gal6.avif" alt="Students assembling an aircraft on the grass" caption="Between test flights"/>
      <Photo className="portrait" src="gal4.avif" alt="Three members of the group beside the runway" caption="At the flying field"/>
    </article>

    {seasons.map(({ year, location, src, alt, title, details }) => (
      <article key={year} id={`moment-${year}`} className="archive-row season">
        <div className="archive-copy">
          <Reveal level="p" className="label">{year}</Reveal>
          <Reveal level="h3">{title}</Reveal>
          <Reveal level="p" by="lines">{details}</Reveal>
        </div>
        <Photo className="season-photo" src={src} alt={alt} caption={`SAE Aero Design · ${location}, ${year}`}/>
      </article>
    ))}

    <article id="moment-2024" className="archive-row award">
      <div className="archive-copy">
        <Reveal level="p" className="label">2024</Reveal>
        <Reveal level="h3"><em>JB</em> in Florida.</Reveal>
        <Reveal level="p" by="lines">SAE 2024. Our design report earned third place in Lakeland, Florida. We took fourth in mission performance and fifth overall in Micro Class.</Reveal>
      </div>
      <Photo className="trophy" src={award} alt="Third-place design report plaque held up at the airfield" caption="SAE Aero Design East, 2024"/>
      <Photo className="competition" src={florida} alt="Three team members with their aircraft, award and the Indian flag" caption="Lakeland, Florida"/>
    </article>

    <article id="moment-2025" className="archive-row runway">
      <div className="archive-copy">
        <Reveal level="p" className="label">2025</Reveal>
        <Reveal level="h3">Back on the <em>flight line.</em></Reveal>
        <Reveal level="p" by="lines">SAE 2025. In Texas, we placed sixth in technical presentation, seventh in design report and eighth in mission performance. This time, we caught the takeoff on camera.</Reveal>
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
        <Reveal level="h3">From workshop to <em>runway.</em></Reveal>
        <Reveal level="p" by="lines">We build airframes, wire up avionics and test each aircraft together. On campus, we help other students build their first RC planes.</Reveal>
      </div>
      <Photo className="testing" src={workshop} alt="Club members cutting foam at a workbench" caption="In the workshop"/>
      <Photo className="travel" src={ld} alt="The team watching an aircraft launch across the field" caption="Launch day"/>
    </article>
  </section>
}
