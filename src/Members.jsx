import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { faculty, students } from './members.js'
import Reveal from './Reveal'
import './members.css'

function Roster({ people, label, className }) {
  return <ul className={className} aria-label={label}>
    {people.map(({ name, role, photo, url }) => (
      <li key={name}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <img src={photo} alt="" loading="lazy" decoding="async"/>
        </a>
        <div>
          <h3>{name}</h3>
          <p>{role}</p>
        </div>
      </li>
    ))}
  </ul>
}

export default function Members() {
  const section = useRef(null)
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      for (const item of section.current.querySelectorAll('li, .club-photo img')) {
        gsap.from(item, {
          y: 30, opacity: 100, duration: .8, ease: 'power2.out',
          scrollTrigger: { trigger: item, start: 'top 95%', once: true },
        })
      }
    })
    return () => media.revert()
  }, { scope: section })

  return <section id="team" className="members pad" ref={section} aria-label="Aero JC team">
    <div className="members-heading">
      <Reveal>Meet the core</Reveal>
      <p className="micro">2026–27</p>
    </div>
    <Roster people={faculty} label="Faculty" className="faculty"/>
    <Roster people={students} label="Student core" className="students"/>
    <div className="club-photo">
      <Reveal level="h3">40+ students. One team.</Reveal>
      <img src="gallery/large_team_group_on_lawn.webp" alt="Aero JC members together on the campus lawn" loading="lazy"/>
    </div>
  </section>
}
