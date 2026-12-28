// add ?reveal=classic to compare with the old slide up
export const blockReveal = new URLSearchParams(window.location.search).get('reveal') !== 'classic'

// add ?motion=on to try the text reveals without messing with your system settings
export const textMotion = new URLSearchParams(window.location.search).get('motion') === 'on'
  ? 'all'
  : '(prefers-reduced-motion: no-preference)'
