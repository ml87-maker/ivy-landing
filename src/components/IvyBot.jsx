import { useRef, useEffect, useState } from 'react'

export function IvyBot() {
  const eyeRef = useRef(null)
  const containerRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [pulsePhase, setPulsePhase] = useState(0)

  // Eye tracking — les yeux HUD suivent la souris
  useEffect(() => {
    const handleMove = (e) => {
      if (!containerRef.current || !eyeRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.sqrt(dx * dx + dy * dy)
      const maxMove = 4
      const ratio = Math.min(dist / 250, 1)
      const ex = (dx / (dist || 1)) * maxMove * ratio
      const ey = (dy / (dist || 1)) * maxMove * ratio
      eyeRef.current.style.transform = `translate(${ex}px, ${ey}px)`
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  // Arc reactor pulse
  useEffect(() => {
    const interval = setInterval(() => {
      setPulsePhase(p => (p + 1) % 3)
    }, 1200)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      ref={containerRef}
      className="ivy-bot"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg viewBox="0 0 140 170" width="140" height="170" className="ivy-bot-svg">
        <defs>
          {/* Arc reactor glow */}
          <radialGradient id="arcGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="1" />
            <stop offset="50%" stopColor="#00A8CC" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#003B4D" stopOpacity="0" />
          </radialGradient>
          {/* Eye beam gradient */}
          <linearGradient id="eyeBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#00FFFF" stopOpacity="0.3" />
          </linearGradient>
          {/* Helmet metallic gradient */}
          <linearGradient id="helmetGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E84420" />
            <stop offset="40%" stopColor="#C62828" />
            <stop offset="100%" stopColor="#8E1A1A" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD54F" />
            <stop offset="100%" stopColor="#C49000" />
          </linearGradient>
          {/* Glow filter */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glowStrong">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* === IRONMAN HELMET === */}
        
        {/* Helmet outer shell */}
        <path d="M70 8 C40 8 18 30 18 62 C18 82 24 95 35 105 L40 112 L100 112 L105 105 C116 95 122 82 122 62 C122 30 100 8 70 8 Z" 
              fill="url(#helmetGrad)" stroke="#8E1A1A" strokeWidth="1" />
        
        {/* Helmet gold faceplate border */}
        <path d="M70 18 C48 18 30 35 30 58 C30 72 35 82 42 90 L50 97 L90 97 L98 90 C105 82 110 72 110 58 C110 35 92 18 70 18 Z" 
              fill="url(#goldGrad)" stroke="#C49000" strokeWidth="0.5" />

        {/* Faceplate center — dark visor area */}
        <path d="M70 28 C52 28 38 42 38 58 C38 68 42 76 48 82 L55 88 L85 88 L92 82 C98 76 102 68 102 58 C102 42 88 28 70 28 Z" 
              fill="#0D0D0D" stroke="#1A1A1A" strokeWidth="0.5" />
        
        {/* HUD eyes */}
        <g ref={eyeRef} style={{ transition: 'transform 0.08s ease-out' }}>
          {/* Left eye */}
          <path d="M48 52 Q55 46 66 50 L64 56 Q55 53 48 56 Z" 
                fill="url(#eyeBeam)" filter="url(#glow)" opacity={hovered ? 1 : 0.85}>
            <animate attributeName="opacity" values="0.85;1;0.85" dur="2s" repeatCount="indefinite" />
          </path>
          {/* Right eye */}
          <path d="M74 50 Q85 46 92 52 L92 56 Q85 53 76 56 Z" 
                fill="url(#eyeBeam)" filter="url(#glow)" opacity={hovered ? 1 : 0.85}>
            <animate attributeName="opacity" values="0.85;1;0.85" dur="2s" repeatCount="indefinite" begin="0.1s" />
          </path>
        </g>
        
        {/* Nose bridge line */}
        <line x1="70" y1="58" x2="70" y2="72" stroke="#C49000" strokeWidth="1" opacity="0.4" />

        {/* Mouth slit */}
        <rect x="54" y="80" width="32" height="2" rx="1" fill="#C49000" opacity={hovered ? 0.7 : 0.3}>
          <animate attributeName="opacity" values="0.3;0.5;0.3" dur="3s" repeatCount="indefinite" />
        </rect>
        <rect x="58" y="83" width="24" height="1" rx="0.5" fill="#C49000" opacity="0.2" />

        {/* === ARC REACTOR (chest) === */}
        <circle cx="70" cy="130" r="18" fill="url(#arcGlow)" filter="url(#glowStrong)">
          <animate attributeName="r" values="18;22;18" dur={1.2 + pulsePhase * 0.3}s repeatCount="indefinite" />
        </circle>
        <circle cx="70" cy="130" r="12" fill="#003B4D" stroke="#00D4FF" strokeWidth="1.5" filter="url(#glow)" />
        <circle cx="70" cy="130" r="6" fill="#00D4FF" opacity="0.9">
          <animate attributeName="r" values="6;8;6" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="70" cy="130" r="3" fill="#FFFFFF" opacity="0.7" />
        
        {/* Arc reactor triangular frame */}
        <polygon points="70,116 56,140 84,140" fill="none" stroke="#00D4FF" strokeWidth="0.8" opacity="0.5">
          <animate attributeName="opacity" values="0.5;0.8;0.5" dur="2s" repeatCount="indefinite" />
        </polygon>

        {/* Shoulder armor hints */}
        <path d="M20 105 C10 95 5 80 8 68" stroke="#C62828" strokeWidth="2.5" fill="none" opacity="0.6" />
        <path d="M120 105 C130 95 135 80 132 68" stroke="#C62828" strokeWidth="2.5" fill="none" opacity="0.6" />

        {/* HUD scan lines overlay (subtle) */}
        {hovered && (
          <g opacity="0.15">
            <line x1="38" y1="40" x2="102" y2="40" stroke="#00D4FF" strokeWidth="0.5" />
            <line x1="35" y1="50" x2="105" y2="50" stroke="#00D4FF" strokeWidth="0.5" />
            <line x1="35" y1="60" x2="105" y2="60" stroke="#00D4FF" strokeWidth="0.5" />
            <line x1="38" y1="70" x2="102" y2="70" stroke="#00D4FF" strokeWidth="0.5" />
            <line x1="42" y1="80" x2="98" y2="80" stroke="#00D4FF" strokeWidth="0.5" />
          </g>
        )}

        {/* Status indicator dots on cheeks */}
        <circle cx="44" cy="60" r="1.5" fill="#00D4FF" opacity={hovered ? 0.8 : 0.3}>
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="96" cy="60" r="1.5" fill="#00D4FF" opacity={hovered ? 0.8 : 0.3}>
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="1.5s" repeatCount="indefinite" begin="0.3s" />
        </circle>
      </svg>
      <div className="ivy-bot-label">Ivy Bot</div>
    </div>
  )
}

export function FloatingParticles() {
  const ref = useRef(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return
    const particles = container.querySelectorAll('.particle')
    const handleMove = (e) => {
      const rect = container.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      particles.forEach((p) => {
        const px = parseFloat(p.style.left) / 100 * rect.width
        const py = parseFloat(p.style.top) / 100 * rect.height
        const dist = Math.hypot(mx - px, my - py)
        if (dist < 100) {
          const scale = 1 + (100 - dist) / 200
          p.style.transform = `scale(${scale})`
          p.style.opacity = 0.8
        } else {
          p.style.transform = 'scale(1)'
          p.style.opacity = 0.4
        }
      })
    }
    container.addEventListener('mousemove', handleMove)
    return () => container.removeEventListener('mousemove', handleMove)
  }, [])

  // Ironman-themed particles (arc reactor blue tint)
  const pts = [
    { left: 5, top: 20 }, { left: 15, top: 60 }, { left: 25, top: 30 },
    { left: 40, top: 70 }, { left: 55, top: 15 }, { left: 65, top: 50 },
    { left: 75, top: 80 }, { left: 85, top: 25 }, { left: 90, top: 60 },
    { left: 35, top: 45 }, { left: 70, top: 35 }
  ]

  return (
    <div ref={ref} className="floating-particles">
      {pts.map((p, i) => (
        <div
          key={i}
          className="particle particle-arc"
          style={{ left: `${p.left}%`, top: `${p.top}%`, animationDelay: `${i * 0.7}s` }}
        />
      ))}
    </div>
  )
}

export function WaveDivider({ color = 'var(--bg-surface-alt)' }) {
  return (
    <div className="wave-divider">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C4622D" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#00A8CC" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#C4622D" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <path
          d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z"
          fill={color}
        >
          <animate attributeName="d"
            values="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z;
                    M0,50 C360,10 720,70 1080,30 C1260,20 1380,60 1440,50 L1440,80 L0,80 Z;
                    M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z"
            dur="8s" repeatCount="indefinite" />
        </path>
        {/* Arc reactor energy wave overlay */}
        <path
          d="M0,42 C360,78 720,2 1080,42 C1260,58 1380,52 1440,42"
          fill="none" stroke="#00D4FF" strokeWidth="1" opacity="0.25"
        >
          <animate attributeName="opacity" values="0.15;0.4;0.15" dur="4s" repeatCount="indefinite" />
        </path>
      </svg>
    </div>
  )
}