import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { blockReveal, textMotion } from './textMotion'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

export default function Reveal({ children, level = 'h2', className, by = 'chars', delay = 0 }) {
  const Tag = level
  const element = useRef(null)

  useGSAP(() => {
    const media = gsap.matchMedia()
    const target = element.current
    const hero = target.closest('.hero')
    const scrollReveal = !hero && !target.closest('.gallery')
    const wipe = blockReveal && target.closest('#achievements') && !target.matches('figcaption, p.label')
    media.add(hero ? '(prefers-reduced-motion: no-preference)' : textMotion, () => {
      const split = SplitText.create(target, {
        type: wipe ? 'lines' : by === 'chars' ? 'lines,words,chars' : 'lines,words',
        tag: 'span',
        mask: 'lines',
        linesClass: wipe ? 'wipe-line' : 'reveal-line',
        wordsClass: 'reveal-word',
        charsClass: 'reveal-char',
        autoSplit: true,
        // return this so resizing the window doesn't restart the reveal
        onSplit(parts) {
          const paragraph = by === 'lines'
          if (wipe) {
            const cover = paragraph ? .44 : .52
            const uncover = paragraph ? .58 : .7
            const stagger = paragraph ? .085 : .12
            const timeline = gsap.timeline({
              delay,
              scrollTrigger: {
                trigger: target,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            })
            parts.masks.forEach((mask, i) => {
              const bar = document.createElement('span')
              bar.className = 'wipe-bar'
              bar.setAttribute('aria-hidden', 'true')
              mask.append(bar)
              const start = i * stagger
              // switch the text on while the bar covers the whole line
              timeline
                .fromTo(bar, { xPercent: -101 }, {
                  xPercent: 0, duration: cover, ease: 'power1.inOut',
                }, start)
                .set(parts.lines[i], { opacity: 1 }, start + cover)
                .to(bar, { xPercent: 101, duration: uncover, ease: 'power1.inOut' }, start + cover)
            })
            return timeline
          }
          if (!scrollReveal) {
            return gsap.from(parts[by], {
              yPercent: 110,
              rotationX: paragraph ? 0 : -12,
              transformOrigin: '50% 100%',
              ease: paragraph ? 'power3.out' : 'power4.out',
              duration: hero ? (paragraph ? .5 : 0.9) : 1.3,
              delay,
              scrollTrigger: {
                trigger: target,
                start: 'top bottom',
                toggleActions: 'play none none reverse',
              },
            })
          }
          // move just the text up and leave the mask where it is
          return gsap.fromTo(parts[by], {
            yPercent: 120,
            rotationX: paragraph ? 0 : -12,
            transformOrigin: '50% 100%',
          }, {
            yPercent: 0,
            rotationX: 0,
            ease: 'power3.inOut',
            duration: 1,
            scrollTrigger: {
              trigger: target,
              start: 'top 96%',
              end: paragraph ? 'clamp(top 55%)' : 'clamp(top 40%)',
              scrub: .5,
            },
          })
        },
      })
      return () => split.revert()
    })
    return () => media.revert()
  }, { scope: element, dependencies: [by, delay, level], revertOnUpdate: true })

  return <Tag ref={element} className={className}>{children}</Tag>
}
