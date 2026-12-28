import { useCallback, useLayoutEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useSmoothScroll() {
  const engine = useRef(null)
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ autoRaf: false, lerp: .105, smoothWheel: true })
      engine.current = lenis
      // let gsap run lenis too so the scroll and animations stay in sync
      const tick = seconds => lenis.raf(seconds * 1000)
      gsap.ticker.add(tick)
      lenis.on('scroll', ScrollTrigger.update)

      const lock = () => {
        if (document.querySelector('dialog[open]')) lenis.stop()
        else lenis.start()
      }
      const dialogs = new MutationObserver(lock)
      dialogs.observe(document.body, { subtree: true, attributeFilter: ['open'] })
      lock()
      return () => {
        dialogs.disconnect()
        gsap.ticker.remove(tick)
        lenis.destroy()
        engine.current = null
      }
    })
    return () => media.revert()
  }, [])

  return useCallback((target, immediate = false) => {
    if (!engine.current) {
      if (typeof target === 'number') window.scrollTo(0, target)
      else target.scrollIntoView()
      return
    }
    const lenis = engine.current
    lenis.resize()
    lenis.scrollTo(target, { immediate, duration: 1.05, easing: t => 1 - (1 - t) ** 4 })
  }, [])
}
