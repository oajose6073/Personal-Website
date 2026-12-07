import { useEffect, useState } from 'react'

// The theme is applied before React renders by the inline script in index.html,
// which reads the same localStorage key. Light is the default.
export const STORAGE_KEY = 'theme'
export const THEMES = { light: 'olaflash', dark: 'olanight' } as const
const META_COLORS = { light: '#FFF7EA', dark: '#100C20' } as const
const EVENT = 'themechange'

export type Mode = keyof typeof THEMES

function current(): Mode {
  return document.documentElement.getAttribute('data-theme') === THEMES.dark ? 'dark' : 'light'
}

function apply(mode: Mode, animate: boolean) {
  const root = document.documentElement
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (animate && !reduce) {
    root.classList.add('theme-fade')
    window.setTimeout(() => root.classList.remove('theme-fade'), 350)
  }
  root.setAttribute('data-theme', THEMES[mode])
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[mode])
  window.dispatchEvent(new Event(EVENT))
}

/** Shared by every toggle on the page, so the nav and mobile menu stay in step. */
export function useTheme() {
  const [mode, setMode] = useState<Mode>(current)

  useEffect(() => {
    const sync = () => setMode(current())
    // Stay in sync if the theme is changed in another tab (ported from GracePlace).
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && (e.newValue === 'light' || e.newValue === 'dark')) apply(e.newValue, false)
    }
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const toggle = () => {
    const next: Mode = current() === 'dark' ? 'light' : 'dark'
    apply(next, true)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* private mode etc. */
    }
  }

  return { isDark: mode === 'dark', toggle }
}
