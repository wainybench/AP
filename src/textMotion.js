// Explicit opt-in for previewing the typography without changing OS settings.
export const textMotion = new URLSearchParams(window.location.search).get('motion') === 'on'
  ? 'all'
  : '(prefers-reduced-motion: no-preference)'
