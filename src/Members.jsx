import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { faculty, students } from './members.js'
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

const revealed = new Set()

export default function Members() {
  const section = useRef(null)
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      for (const item of section.current.querySelectorAll('.members-heading, li, .club-photo')) {
        const key = item.textContent
        if (revealed.has(key)) continue
        gsap.from(item, {
          y: 30, opacity: 0, duration: .8, ease: 'power2.out',
          onComplete: () => { revealed.add(key) },
          scrollTrigger: { trigger: item, start: 'top 95%', once: true },
        })
      }
    })
    return () => media.revert()
  }, { scope: section })

  return <section id="team" className="members pad" ref={section} aria-label="Aero JC team">
    <div className="members-heading">
      <h2>The people behind the planes</h2>
      <p className="micro">2026–27</p>
    </div>
    <Roster people={faculty} label="Faculty" className="faculty"/>
    <Roster people={students} label="Student core" className="students"/>
    <div className="club-photo">
      <h3>40+ students. One team.</h3>
      <img src="gallery/large_team_group_on_lawn.webp" alt="Aero JC members together on the campus lawn" loading="lazy"/>
    </div>
  </section>
}
