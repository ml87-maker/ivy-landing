import { IronmanAgent } from '../components/IronmanAgent'
import { useEffect, useState, useRef } from 'react'

import { FloatingParticles, WaveDivider } from '../components/IvyBot'
import { useI18n } from '../i18n/I18nProvider'

// Icons SVG Lucide-style
function IconZap({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10" />
    </svg>
  )
}

function IconWrench({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  )
}

function IconBrain({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v0a2.5 2.5 0 0 1-2.5 2.5v0A2.5 2.5 0 0 1 7 4.5v0A2.5 2.5 0 0 1 9.5 2z" />
      <path d="M14.5 2A2.5 2.5 0 0 1 17 4.5v0a2.5 2.5 0 0 1-2.5 2.5v0A2.5 2.5 0 0 1 12 4.5v0A2.5 2.5 0 0 1 14.5 2z" />
      <path d="M6.5 14.5A2.5 2.5 0 0 1 9 12v0a2.5 2.5 0 0 1-2.5 2.5v0A2.5 2.5 0 0 1 4 12v0a2.5 2.5 0 0 1 2.5 2.5z" />
      <path d="M17.5 14.5A2.5 2.5 0 0 1 20 12v0a2.5 2.5 0 0 1-2.5 2.5v0A2.5 2.5 0 0 1 15 12v0a2.5 2.5 0 0 1 2.5 2.5z" />
      <path d="M12 7v10" />
      <path d="M12 22a5 5 0 0 1-5-5v-5a5 5 0 0 1 5-5 5 5 0 0 1 5 5v5a5 5 0 0 1-5 5z" />
    </svg>
  )
}

function IconTerminal({ className }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
}
function IconFolder({ className }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
}
function IconWifi({ className }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
}
function IconSmartphone({ className }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
}
function IconEye({ className }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
}

function IconX({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function IconDownload({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}

function IconMessage({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function IconCommand({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  )
}

// Terminal Mockup with Typing Animation
function TerminalMockup({ t }) {
  const [lines, setLines] = useState([])
  const terminalRef = useRef(null)
  const lang = useI18n().lang

  const commandSets = {
    fr: [
      { text: "→ Analyse du workspace...", delay: 500, color: "#C4622D" },
      { text: "✓ 47 fichiers indexés", delay: 1200, color: "#1A1916" },
      { text: "→ Analyse en cours...", delay: 2000, color: "#C4622D" },
      { text: "✓ Dépendances vérifiées", delay: 2800, color: "#1A1916" },
      { text: "→ Exécution de la tâche...", delay: 3500, color: "#C4622D" },
      { text: "✓ Terminé", delay: 4200, color: "#1A1916" },
      { text: "Prêt.", delay: 4800, color: "#6B6860", isPrompt: true },
    ],
    en: [
      { text: "→ Scanning workspace...", delay: 500, color: "#C4622D" },
      { text: "✓ 47 files indexed", delay: 1200, color: "#1A1916" },
      { text: "→ Running analysis...", delay: 2000, color: "#C4622D" },
      { text: "✓ Dependencies checked", delay: 2800, color: "#1A1916" },
      { text: "→ Executing task...", delay: 3500, color: "#C4622D" },
      { text: "✓ Complete", delay: 4200, color: "#1A1916" },
      { text: "Ready.", delay: 4800, color: "#6B6860", isPrompt: true },
    ],
    pt: [
      { text: "→ Analisando workspace...", delay: 500, color: "#C4622D" },
      { text: "✓ 47 arquivos indexados", delay: 1200, color: "#1A1916" },
      { text: "→ Executando análise...", delay: 2000, color: "#C4622D" },
      { text: "✓ Dependências verificadas", delay: 2800, color: "#1A1916" },
      { text: "→ Executando tarefa...", delay: 3500, color: "#C4622D" },
      { text: "✓ Concluído", delay: 4200, color: "#1A1916" },
      { text: "Pronto.", delay: 4800, color: "#6B6860", isPrompt: true },
    ],
  }

  useEffect(() => {
    const commands = commandSets[lang] || commandSets.en
    setLines([])
    commands.forEach(({ text, delay, color, isPrompt }) => {
      setTimeout(() => {
        setLines(prev => [...prev, { text, color, isPrompt }])
        if (terminalRef.current) {
          terminalRef.current.scrollTop = terminalRef.current.scrollHeight
        }
      }, delay)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])

  return (
    <div className="terminal-mockup">
      <div className="terminal-header">
        <div className="terminal-dot red" />
        <div className="terminal-dot yellow" />
        <div className="terminal-dot green" />
        <span className="terminal-title">ivy-session</span>
      </div>
      <div className="terminal-body" ref={terminalRef}>
        <div className="terminal-content">
          <div className="terminal-welcome">
            <span className="terminal-brand">{t('terminal_brand')}</span> {t('terminal_welcome')}
            <span className="terminal-sub">{t('terminal_sub')}</span>
          </div>
          {lines.map((line, i) => (
            <div
              key={i}
              className={`terminal-line ${line.isPrompt ? 'terminal-prompt' : ''}`}
              style={{ color: line.color }}
            >
              {line.isPrompt && (
                <span className="prompt-symbol">$</span>
              )}
              {line.text}
            </div>
          ))}
          <div className="terminal-cursor" />
        </div>
      </div>
    </div>
  )
}

// How It Works Step
function Step({ number, icon: Icon, title, description }) {
  return (
    <div className="step-card">
      <div className="step-number">{number}</div>
      <div className="step-icon">
        <Icon className="step-svg" />
      </div>
      <h3 className="step-title">{title}</h3>
      <p className="step-description">{description}</p>
    </div>
  )
}

export function HomePage() {
  const { t } = useI18n()
  const [selectedImage, setSelectedImage] = useState(null)
  const [isLightboxClosing, setIsLightboxClosing] = useState(false)

  const openImage = (src, alt) => {
    setIsLightboxClosing(false)
    setSelectedImage({ src, alt })
    document.body.style.overflow = 'hidden'
  }

  const closeImage = () => {
    setIsLightboxClosing(true)
    setTimeout(() => {
      setSelectedImage(null)
      setIsLightboxClosing(false)
      document.body.style.overflow = ''
    }, 300)
  }

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeImage()
    }
    if (selectedImage) {
      document.addEventListener('keydown', handleEsc)
      return () => document.removeEventListener('keydown', handleEsc)
    }
  }, [selectedImage])

  return (
    <div className="home-page">
      {/* Image Lightbox */}
      {selectedImage && (
        <div
          className={`image-lightbox ${isLightboxClosing ? 'exiting' : 'entering'}`}
          onClick={closeImage}
        >
          <div className="lightbox-backdrop" />
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeImage}>
              <IconX className="close-icon" />
            </button>
            <div className="lightbox-image-wrapper">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="lightbox-image"
              />
            </div>
            <p className="lightbox-caption">{selectedImage.alt}</p>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-badge">
          <span className="badge-dot" />
          {t('hero_badge')}
        </div>

        <h1 className="hero-title">
          {t('hero_title_1')}
          <br />
          <span className="text-accent">{t('hero_title_2')}</span>
        </h1>

        <p className="hero-subtitle">{t('hero_subtitle')}</p>

        <div className="hero-agent">
          <IronmanAgent />
        </div>

        <div className="hero-ctas">
          <a href="/download" className="cta-primary">
            <IconDownload className="cta-icon" />
            {t('hero_cta')}
          </a>
          <a href="/pricing" className="cta-secondary">
            {t('hero_cta_secondary')}
          </a>
        </div>
      </section>

      {/* Demo Section */}
      <section className="demo-section" style={{ position: 'relative' }}>
        <FloatingParticles />
        <div className="section-header container">
          <h2>{t('demo_title')}</h2>
          <p>{t('demo_subtitle')}</p>
        </div>
        <div className="demo-grid container">
          <div className="demo-card">
            <div className="demo-image-wrapper" onClick={() => openImage('/images/dark_result_data.png', t('demo_struct_title'))} style={{cursor: 'pointer'}}>
              <img src="/images/dark_result_data.png" alt="Ivy Dark Mode Results" className="demo-image" />
            </div>
            <div className="demo-content">
              <h3>{t('demo_struct_title')}</h3>
              <p>{t('demo_struct_desc')}</p>
            </div>
          </div>

          <div className="demo-card featured">
            <div className="demo-image-wrapper" onClick={() => openImage('/images/splash_screen.png', t('demo_splash_title'))} style={{cursor: 'pointer'}}>
              <img src="/images/splash_screen.png" alt="Ivy Splash Screen" className="demo-image" />
            </div>
            <div className="demo-content">
              <h3>{t('demo_splash_title')}</h3>
              <p>{t('demo_splash_desc')}</p>
            </div>
          </div>

          <div className="demo-card">
            <div className="demo-image-wrapper" onClick={() => openImage('/images/ivy_worked_tool_expo.png', t('demo_tools_title'))} style={{cursor: 'pointer'}}>
              <img src="/images/ivy_worked_tool_expo.png" alt="Ivy Tools in Action" className="demo-image" />
            </div>
            <div className="demo-content">
              <h3>{t('demo_tools_title')}</h3>
              <p>{t('demo_tools_desc')}</p>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* Terminal Section */}
      <section className="terminal-section">
        <div className="section-header container">
          <h2>{t('term_title')}</h2>
          <p>{t('term_subtitle')}</p>
        </div>
        <div className="terminal-container container">
          <TerminalMockup t={t} />
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="section-header container">
          <h2>{t('features_title')}</h2>
          <p>{t('features_subtitle')}</p>
        </div>
        <div className="features-grid container">
          <div className="feature-card">
            <div className="feature-icon terminal">
              <IconTerminal className="feat-svg" />
            </div>
            <h3>{t('feat_terminal_title')}</h3>
            <p>{t('feat_terminal_desc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon filesystem">
              <IconFolder className="feat-svg" />
            </div>
            <h3>{t('feat_filesystem_title')}</h3>
            <p>{t('feat_filesystem_desc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon network">
              <IconWifi className="feat-svg" />
            </div>
            <h3>{t('feat_network_title')}</h3>
            <p>{t('feat_network_desc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon android">
              <IconSmartphone className="feat-svg" />
            </div>
            <h3>{t('feat_android_title')}</h3>
            <p>{t('feat_android_desc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon vision">
              <IconEye className="feat-svg" />
            </div>
            <h3>{t('feat_vision_title')}</h3>
            <p>{t('feat_vision_desc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon multi">
              <IconBrain className="feat-svg" />
            </div>
            <h3>{t('feat_multi_title')}</h3>
            <p>{t('feat_multi_desc')}</p>
          </div>
        </div>
      </section>

      <WaveDivider color="var(--bg-surface)" />

      {/* How It Works */}
      <section className="how-it-works">
        <div className="section-header container">
          <h2>{t('steps_title')}</h2>
          <p>{t('steps_subtitle')}</p>
        </div>
        <div className="steps-grid container">
          <Step
            number="01"
            icon={IconDownload}
            title={t('step1_title')}
            description={t('step1_desc')}
          />
          <Step
            number="02"
            icon={IconCommand}
            title={t('step2_title')}
            description={t('step2_desc')}
          />
          <Step
            number="03"
            icon={IconMessage}
            title={t('step3_title')}
            description={t('step3_desc')}
          />
        </div>
      </section>

      {/* CTA Final */}
      <section className="cta-final">
        <div className="cta-content container">
          <h2>{t('cta_title')}</h2>
          <p>{t('cta_subtitle')}</p>
          <div className="cta-final-buttons">
            <a href="/download" className="cta-primary large">
              <IconDownload className="cta-icon" />
              {t('cta_button')}
            </a>
            <a href="/pricing" className="cta-ghost">
              {t('cta_ghost')}
            </a>
          </div>
          <div className="trust-badges">
            <div className="badge">
              <span className="badge-icon">✓</span>
              {t('badge_opensource')}
            </div>
            <div className="badge">
              <span className="badge-icon">✓</span>
              {t('badge_notracking')}
            </div>
            <div className="badge">
              <span className="badge-icon">✓</span>
              {t('badge_offline')}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}