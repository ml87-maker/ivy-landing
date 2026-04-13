import { useState, useEffect } from 'react'
import { useI18n } from '../i18n/I18nProvider'

const APK_URL = 'https://pub-1362ed8db84f4ffe9006ecc3fe949c13.r2.dev/app-debug.apk'

function Confetti() {
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.8,
    duration: 1.5 + Math.random() * 1.5,
    color: ['#C4622D', '#8B4A2B', '#D4755C', '#E8A87C', '#1A1916'][Math.floor(Math.random() * 5)],
    size: 5 + Math.random() * 8
  }))

  return (
    <div className="confetti-container" aria-hidden="true">
      {particles.map(p => (
        <div
          key={p.id}
          className="confetti-particle"
          style={{
            left: `${p.x}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            backgroundColor: p.color,
            width: `${p.size}px`,
            height: `${p.size}px`
          }}
        />
      ))}
    </div>
  )
}

export function DownloadPage() {
  const { t } = useI18n()
  const [showDialog, setShowDialog] = useState(false)

  const handleDownload = (e) => {
    e.preventDefault()
    setShowDialog(true)
    setTimeout(() => {
      const link = document.createElement('a')
      link.href = APK_URL
      link.download = 'ivy-debug.apk'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }, 800)
  }

  useEffect(() => {
    if (showDialog) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [showDialog])

  return (
    <>
      <style>{`
        .confetti-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1000;
          overflow: hidden;
        }
        .confetti-particle {
          position: absolute;
          top: -20px;
          border-radius: 2px;
          animation: confetti-fall linear forwards;
        }
        @keyframes confetti-fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        .download-dialog-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1001;
          animation: fadeIn 0.3s ease-out;
        }
        .download-dialog {
          background: linear-gradient(145deg, #1A1916 0%, #242220 50%, #1A1916 100%);
          border: 1px solid rgba(196, 98, 45, 0.4);
          border-radius: 16px;
          padding: 48px 40px;
          text-align: center;
          max-width: 420px;
          width: 90%;
          animation: dialog-pop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 0 40px rgba(196, 98, 45, 0.2), 0 0 80px rgba(139, 74, 43, 0.1), inset 0 1px 0 rgba(255,255,255,0.05);
        }
        .dialog-icon {
          font-size: 64px;
          margin-bottom: 24px;
          animation: pulse-glow 1.5s ease-in-out infinite;
        }
        .dialog-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #C4622D;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        .dialog-message {
          color: #8B8178;
          font-size: 1rem;
          margin-bottom: 32px;
          line-height: 1.6;
        }
        .dialog-progress {
          width: 100%;
          height: 6px;
          background: rgba(26, 25, 22, 0.8);
          border-radius: 3px;
          overflow: hidden;
          border: 1px solid rgba(196, 98, 45, 0.3);
        }
        .dialog-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #C4622D 0%, #D4755C 50%, #C4622D 100%);
          border-radius: 3px;
          animation: progress-load 2s ease-in-out forwards;
        }
        .dialog-close {
          margin-top: 24px;
          background: transparent;
          border: 1px solid rgba(196, 98, 45, 0.5);
          color: #C4622D;
          padding: 12px 32px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .dialog-close:hover {
          background: rgba(196, 98, 45, 0.2);
          border-color: #C4622D;
          box-shadow: 0 0 20px rgba(196, 98, 45, 0.3);
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes dialog-pop {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes pulse-glow {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 8px rgba(196, 98, 45, 0.6)); }
          50% { transform: scale(1.1); filter: drop-shadow(0 0 20px rgba(196, 98, 45, 0.9)); }
        }
        @keyframes progress-load {
          0% { width: 0%; }
          30% { width: 30%; }
          60% { width: 60%; }
          100% { width: 100%; }
        }
      `}</style>

      <div className="mesh-bg" aria-hidden="true">
        <div className="mesh-gradient mesh-gradient-1"></div>
        <div className="mesh-gradient mesh-gradient-2"></div>
        <div className="mesh-gradient mesh-gradient-3"></div>
      </div>

      {showDialog && (
        <>
          <Confetti />
          <div className="download-dialog-overlay" onClick={() => setShowDialog(false)}>
            <div className="download-dialog" onClick={e => e.stopPropagation()}>
              <div className="dialog-icon">🎖️</div>
              <h2 className="dialog-title">{t('dl_dialog_title') || 'Téléchargement lancé !'}</h2>
              <p className="dialog-message">{t('dl_dialog_msg') || 'Votre APK Ivy est en cours de préparation. Patience, Soldat.'}</p>
              <div className="dialog-progress">
                <div className="dialog-progress-bar" />
              </div>
              <button className="dialog-close" onClick={() => setShowDialog(false)}>
                {t('dl_dialog_close') || 'Compris'}
              </button>
            </div>
          </div>
        </>
      )}

      <div>
        <section className="hero container" style={{ padding: '80px 0 40px' }}>
          <h1>{t('download_title')}</h1>
          <p>{t('download_subtitle')}</p>
        </section>

        <section className="container">
          <div className="download-grid">
            <div className="download-card">
              <h4>{t('dl_apk_title')}</h4>
              <p>{t('dl_apk_desc')}</p>
              <a href={APK_URL} className="cta-button" style={{ width: '100%', justifyContent: 'center' }} onClick={handleDownload} download>
                {t('dl_apk_btn')}
              </a>
            </div>

            <div className="download-card">
              <h4>{t('dl_github_title')}</h4>
              <p>{t('dl_github_desc')}</p>
              <a href="#" className="cta-button secondary" style={{ width: '100%', justifyContent: 'center' }}>
                {t('dl_github_btn')}
              </a>
            </div>

            <div className="download-card">
              <h4>{t('dl_fdroid_title')}</h4>
              <p>{t('dl_fdroid_desc')}</p>
              <span className="cta-button secondary" style={{ width: '100%', justifyContent: 'center', opacity: 0.6, cursor: 'not-allowed' }}>
                {t('dl_fdroid_btn')}
              </span>
            </div>
          </div>
        </section>

        <section className="container" style={{ padding: '40px 0 80px' }}>
          <h2 className="text-center" style={{ marginBottom: '24px', fontSize: 'var(--text-xl)', fontWeight: 500 }}>
            {t('install_title')}
          </h2>
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '12px', fontSize: 'var(--text-md)' }}>
              {t('install_via')}
            </p>
            <div className="code-block">
              pkg install nodejs
              npm install -g ivy-agent
              ivy
            </div>
          </div>
        </section>
      </div>
    </>
  )
}