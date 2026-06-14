import { useState, useEffect } from 'react'
import { useLang } from '../LangContext'
import t from '../translations'

const NAV_IDS = ['home', 'services', 'projects', 'contact']

export default function Navbar() {
  const { lang, toggle } = useLang()
  const tx = t[lang].nav
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto px-6 py-3 rounded-2xl flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'glass shadow-lg shadow-black/30' : ''
        }`}
      >
        <a href="#home" className="text-xl font-bold tracking-tight">
          Tulga<span className="text-[#e8527a]">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {tx.links.map((link, i) => (
            <a
              key={link}
              href={`#${NAV_IDS[i]}`}
              className="relative text-sm font-medium text-gray-400 hover:text-white transition-colors duration-200 group"
            >
              {link}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#e8527a] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggle}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs font-bold tracking-widest text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200"
            aria-label="Toggle language"
          >
            <span className={lang === 'en' ? 'text-[#e8527a]' : 'text-gray-500'}>EN</span>
            <span className="text-gray-600">|</span>
            <span className={lang === 'mn' ? 'text-[#e8527a]' : 'text-gray-500'}>МН</span>
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e8527a] text-white text-sm font-semibold hover:bg-[#d4446d] hover:shadow-lg hover:shadow-[#e8527a]/30 transition-all duration-300"
          >
            {tx.cta}
          </a>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggle}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full glass text-xs font-bold text-gray-300"
            aria-label="Toggle language"
          >
            <span className={lang === 'en' ? 'text-[#e8527a]' : 'text-gray-500'}>EN</span>
            <span className="text-gray-600">|</span>
            <span className={lang === 'mn' ? 'text-[#e8527a]' : 'text-gray-500'}>МН</span>
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white p-1"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-2 mx-4 p-5 rounded-2xl glass shadow-xl">
          {tx.links.map((link, i) => (
            <a
              key={link}
              href={`#${NAV_IDS[i]}`}
              className="block py-3 text-gray-300 hover:text-white font-medium transition-colors border-b border-white/5 last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-4 block text-center py-3 rounded-full bg-[#e8527a] text-white text-sm font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            {tx.cta}
          </a>
        </div>
      )}
    </header>
  )
}
