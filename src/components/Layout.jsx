import { NavLink } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { langNames, langFlags } from '../i18n/translations'

// ─── IVY BOT NAV ICON — circle face with tracking eyes ───────────
function IvyNavIcon() {
  const eyeGroupRef = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      if (!eyeGroupRef.current) return
      const el = eyeGroupRef.current
      const rect = el.closest('svg').getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy) || 1
      const maxMove = 1.8
      const ratio = Math.min(dist / 200, 1)
      const ex = (dx / dist) * maxMove * ratio
      const ey = (dy / dist) * maxMove * ratio
      el.style.transform = `translate(${ex}px, ${ey}px)`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <svg width="28" height="28" viewBox="0 0 36 36" style={{ marginRight: '4px', flexShrink: 0 }}>
      <defs>
        <linearGradient id="navFaceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E84420" />
          <stop offset="100%" stopColor="#C62828" />
        </linearGradient>
        <linearGradient id="navEyeBeam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="1" />
          <stop offset="100%" stopColor="#00FFFF" stopOpacity="0.3" />
        </linearGradient>
        <filter id="navGlow">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* Circle face */}
      <circle cx="18" cy="18" r="16" fill="url(#navFaceGrad)" stroke="#8E1A1A" strokeWidth="0.8" />
      {/* Gold visor rim */}
      <circle cx="18" cy="18" r="12.5" fill="none" stroke="#FFD54F" strokeWidth="0.6" opacity="0.7" />
      {/* Dark visor area */}
      <ellipse cx="18" cy="19" rx="10" ry="8" fill="#0D0D0D" />
      {/* Tracking eyes */}
      <g ref={eyeGroupRef} style={{ transition: 'transform 0.08s ease-out' }}>
        <path d="M10 17 Q13.5 14 17 17 L15.5 19 Q13.5 17.5 10 19 Z" fill="url(#navEyeBeam)" filter="url(#navGlow)">
          <animate attributeName="opacity" values="0.85;1;0.85" dur="2s" repeatCount="indefinite" />
        </path>
        <path d="M19 17 Q22.5 14 26 17 L26 19 Q22.5 17.5 19 19 Z" fill="url(#navEyeBeam)" filter="url(#navGlow)">
          <animate attributeName="opacity" values="0.85;1;0.85" dur="2s" repeatCount="indefinite" begin="0.1s" />
        </path>
      </g>
      {/* Mouth */}
      <rect x="14" y="24" width="8" height="1.5" rx="0.75" fill="#C49000" opacity="0.4" />
      {/* Arc reactor dot */}
      <circle cx="18" cy="31" r="2" fill="#00D4FF" opacity="0.7">
        <animate attributeName="r" values="2;2.8;2" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0.9;0.5" dur="1.5s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}

export function Layout({ children }) {
  const { lang, setLang, t } = useI18n()
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('ivy-theme') !== 'light' } catch { return true }
  })
  const [langOpen, setLangOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    try { localStorage.setItem('ivy-theme', dark ? 'dark' : 'light') } catch {}
  }, [dark])

  // Close lang dropdown on outside click
  useEffect(() => {
    if (!langOpen) return
    const handler = (e) => {
      if (!e.target.closest('.lang-dropdown')) setLangOpen(false)
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [langOpen])

  const handleLangChange = (newLang) => {
    setLang(newLang)
    setLangOpen(false)
  }

  return (
    <div>
      <nav className="nav container">
        <div className="logo">
          <IvyNavIcon />
          Ivy
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="nav-links">
            <NavLink to="/" end>{t('nav_home')}</NavLink>
            <NavLink to="/pricing">{t('nav_pricing')}</NavLink>
            <NavLink to="/download">{t('nav_download')}</NavLink>
          </div>

          {/* Language Switcher */}
          <div className="lang-dropdown" style={{ position: 'relative' }}>
            <button
              className="lang-toggle"
              onClick={() => setLangOpen(v => !v)}
              aria-label={t('lang_label')}
              title={t('lang_label')}
              style={{
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '4px 10px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                color: 'var(--text-primary)',
              }}
            >
              {langFlags[lang]} {langNames[lang]}
              <svg width="10" height="6" viewBox="0 0 10 6" style={{ marginLeft: '2px' }}>
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </button>
            {langOpen && (
              <div style={{
                position: 'absolute',
                top: '110%',
                right: 0,
                background: 'var(--surface-1)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
                padding: '4px',
                zIndex: 1000,
                minWidth: '140px',
              }}>
                {['fr', 'en', 'pt'].map(l => (
                  <button
                    key={l}
                    onClick={() => handleLangChange(l)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      width: '100%',
                      padding: '8px 12px',
                      background: lang === l ? 'var(--accent)' : 'transparent',
                      color: lang === l ? '#F2F0EA' : 'var(--text-primary)',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      fontWeight: lang === l ? 600 : 400,
                    }}
                  >
                    {langFlags[l]} {langNames[l]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="theme-toggle" onClick={() => setDark(d => !d)} aria-label="Toggle theme">
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>

      <main>{children}</main>

      <footer className="footer container">
        <p>{t('footer')}</p>
      </footer>
    </div>
  )
}