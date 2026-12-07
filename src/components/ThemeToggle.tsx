// Ported from the header switch on the GracePlace Winnipeg site
// (github.com/oajose6073/GracePlace-Winnipeg, Main_Page/theme-toggle.js and style.css).
// Same markup and behaviour: a role="switch" pill with a sun and a moon, and a white
// thumb that slides over whichever one is not the way you can switch to.
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../theme'

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { isDark, toggle } = useTheme()
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      onClick={toggle}
      className={`relative h-[34px] w-16 shrink-0 cursor-pointer rounded-full border border-base-content/25 bg-base-content/10 p-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      {/* Sun on the left: shown in dark mode, under the thumb in light mode. */}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-[3px] flex w-[26px] items-center justify-center text-sun">
        <Sun className="h-[15px] w-[15px]" strokeWidth={2.5} />
      </span>
      {/* Moon on the right: shown in light mode, under the thumb in dark mode. */}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 right-[3px] flex w-[26px] items-center justify-center text-base-content">
        <Moon className="h-[15px] w-[15px]" strokeWidth={2.5} />
      </span>
      <span
        aria-hidden
        className={`absolute left-[3px] top-[3px] h-[26px] w-[26px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.3)] transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
          isDark ? 'translate-x-[30px]' : 'translate-x-0'
        }`}
      />
    </button>
  )
}
