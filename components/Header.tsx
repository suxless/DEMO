import { useEffect, useState } from 'react'
import { NAV, PHONE_DISPLAY, PHONE_LINK } from '../lib/data'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#1c1408]/95 shadow-lg backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6">
        <a href="#top" className="flex items-center gap-2 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c98a3d] text-lg font-bold text-[#1c1408]">
            А
          </span>
          <span className="text-xl font-bold tracking-wide">Авр</span>
          <span className="hidden text-xs text-white/60 sm:inline">
            мебельная фабрика
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-[#e8b878]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PHONE_LINK}
            className="hidden rounded-full bg-[#c98a3d] px-5 py-2.5 text-sm font-semibold text-[#1c1408] transition-colors hover:bg-[#e8b878] sm:inline-block"
          >
            {PHONE_DISPLAY}
          </a>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Меню"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white md:hidden"
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-white/10 bg-[#1c1408]/98 px-4 pb-4 pt-2 md:hidden">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-3 text-white/85 transition-colors hover:bg-white/5 hover:text-[#e8b878]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PHONE_LINK}
            className="mt-2 block rounded-full bg-[#c98a3d] px-5 py-3 text-center text-sm font-semibold text-[#1c1408]"
          >
            {PHONE_DISPLAY}
          </a>
        </nav>
      )}
    </header>
  )
}
