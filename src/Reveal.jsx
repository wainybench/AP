import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { textMotion } from './textMotion'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

export default function Reveal({ children, level = 'h2', className, by = 'chars', delay = 0 }) {
  const Tag = level
  const element = useRef(null)

  useGSAP(() => {
    const media = gsap.matchMedia()
    const target = element.current
    const hero = target.closest('.hero')
    const scrollReveal = !hero && !target.closest('.gallery')
    media.add(hero ? '(prefers-reduced-motion: no-preference)' : textMotion, () => {
      const split = SplitText.create(target, {
        type: by === 'chars' ? 'lines,words,chars' : 'lines,words',
        tag: 'span',
        mask: 'lines',
        linesClass: 'reveal-line',
        wordsClass: 'reveal-word',
        charsClass: 'reveal-char',
        autoSplit: true,
        // Return the tween so SplitText can restore progress after a reflow.
        onSplit(parts) {
          const paragraph = by === 'lines'
          if (!scrollReveal) {
            return gsap.from(parts[by], {
              yPercent: 110,
              rotationX: paragraph ? 0 : -12,
              transformOrigin: '50% 100%',
              ease: paragraph ? 'power3.out' : 'power4.out',
              duration: hero ? (paragraph ? .95 : 1.1) : 1.3,
              delay,
              stagger: by === 'chars' ? .035 : paragraph ? .105 : .075,
              scrollTrigger: {
                trigger: target,
                start: 'top bottom',
                toggleActions: 'play none none reverse',
              },
            })
          }
          // Keep the mask stationary while scroll progress lifts its contents.
          return gsap.fromTo(parts[by], {
            yPercent: 120,
            rotationX: paragraph ? 0 : -12,
            transformOrigin: '50% 100%',
          }, {
            yPercent: 0,
            rotationX: 0,
            ease: 'none',
            duration: 1,
            stagger: { amount: paragraph ? .55 : .95 },
            scrollTrigger: {
              trigger: target,
              start: 'top 96%',
              end: paragraph ? 'clamp(top 68%)' : 'clamp(top 55%)',
              scrub: .5,
            },
          })
        },
      })
      return () => split.revert()
    })
    return () => media.revert()
  }, { scope: element, dependencies: [by, delay], revertOnUpdate: true })

  return <Tag ref={element} className={className}>{children}</Tag>
}
