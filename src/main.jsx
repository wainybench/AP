import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { heroPhoto } from './photos'
import { albums } from './albums'

function preload(src) {
  const image = new Image()
  image.src = src
  return image.decode()
}

async function start() {
  const loader = document.getElementById('preflight')
  const callsign = loader.querySelector('.callsign')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const gallery = window.location.hash === '#/gallery'
  const photos = gallery
    ? albums[0].photos.slice(0, 3).map(([src, , thumb]) => thumb ?? src)
    : [heroPhoto]

  // get the first screen ready before gsap starts, even if a file fails
  const ready = Promise.allSettled([
    loader.querySelector('img').decode(),
    ...photos.map(preload),
    document.fonts.load('900 1em "Big Shoulders Display"'),
    document.fonts.load('400 1em Barlow'),
    document.fonts.load('600 1em Barlow'),
    document.fonts.load('700 1em Barlow'),
  ])
  let timeout
  const fallback = new Promise(resolve => { timeout = setTimeout(resolve, 8000) })
  let waiting = true
  const assets = Promise.race([ready, fallback]).then(() => {
    clearTimeout(timeout)
    waiting = false
  })

  const letters = callsign.getAnimations({ subtree: true })
  await Promise.allSettled(letters.map(animation => animation.finished))
  // give the name one beat, then keep pulsing if the first screen is still loading
  if (!reduced.matches) {
    do {
      await callsign.animate([
        { opacity: 1, easing: 'ease-in-out' },
        { opacity: .52, easing: 'ease-in-out' },
        { opacity: 1 },
      ], { duration: 800 }).finished
    } while (waiting && !reduced.matches)
  }
  await assets

  const root = createRoot(document.getElementById('root'))
  flushSync(() => root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  ))
  try {
    if (!reduced.matches) {
      const title = document.querySelector('.wordmark')
      const home = title && !window.scrollY && ['', '#club'].includes(location.hash)
      if (home) await alignLetters(loader, title)
      await loader.animate([
        { clipPath: 'inset(0 0 0 0)' },
        { clipPath: 'inset(0 0 100% 0)' },
      ], { duration: 540, delay: home ? 100 : 0, easing: 'cubic-bezier(.76,0,.24,1)' }).finished
    }
  } finally {
    loader.remove()
  }
}

function alignLetters(loader, title) {
  // the svg stretches the font horizontally to fit the photo
  const natural = title.cloneNode(true)
  natural.removeAttribute('textLength')
  title.parentNode.append(natural)
  const stretch = title.getComputedTextLength() / natural.getComputedTextLength()
  natural.remove()
  const matrix = title.getScreenCTM()
  const letters = loader.querySelectorAll('.callsign em')
  const scale = matrix.a * parseFloat(getComputedStyle(title).fontSize) /
    parseFloat(getComputedStyle(letters[0]).fontSize)

  loader.classList.add('landing')
  // an empty inline block marks the baseline of each letter
  letters.forEach(letter => letter.prepend(document.createElement('small')))
  return Promise.allSettled(Array.from(letters, letter => {
    const index = Number(letter.parentElement.style.getPropertyValue('--i'))
    const end = title.getStartPositionOfChar(index).matrixTransform(matrix)
    const start = letter.firstChild.getBoundingClientRect()
    const box = letter.getBoundingClientRect()
    letter.style.transformOrigin = `${start.x - box.x}px ${start.y - box.y}px`
    return letter.animate([
      { transform: 'none' },
      { transform: `translate(${end.x - start.x}px,${end.y - start.y}px) scale(${scale * stretch},${scale})` },
    ], { duration: 640, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' }).finished
  }))
}

start()
