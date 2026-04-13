import { useEffect, useRef, useState } from 'react'

/**
 * AnimatedBackground
 * 
 * Fond très interactif avec:
 * - Blobs organiques flottants (gradient)
 * - Grille subtile pulse
 * - Particules animées
 * - Effet glow qui suit la souris
 * - Texture noise
 */

export function AnimatedBackground() {
  const containerRef = useRef(null)
  const glowRef = useRef(null)
  const [hasFocus, setHasFocus] = useState(false)
  const rafRef = useRef(null)
  const mousePos = useRef({ x: 0, y: 0 })
  const currentPos = useRef({ x: 0, y: 0 })

  // Generate random particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: `${Math.random() * 15 + 15}s`,
    delay: `${Math.random() * -20}s`,
    moveX: `${Math.random() * 80 - 40}px`
  }))

  // Smooth cursor follow
  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseEnter = () => setHasFocus(true)
    const handleMouseLeave = () => setHasFocus(false)

    const animate = () => {
      currentPos.current.x += (mousePos.current.x - currentPos.current.x) * 0.08
      currentPos.current.y += (mousePos.current.y - currentPos.current.y) * 0.08

      if (glowRef.current) {
        glowRef.current.style.left = `${currentPos.current.x}px`
        glowRef.current.style.top = `${currentPos.current.y}px`
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseenter', handleMouseEnter)
    window.addEventListener('mouseleave', handleMouseLeave)

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseenter', handleMouseEnter)
      window.removeEventListener('mouseleave', handleMouseLeave)
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  return (
    <div 
      ref={containerRef}
      className={`animated-bg ${hasFocus ? 'has-focus' : ''}`}
    >
      {/* Gradient blobs - 5 big blobs across all pages */}
      <div className="bg-blob bg-blob-1" />
      <div className="bg-blob bg-blob-2" />
      <div className="bg-blob bg-blob-3" />
      <div className="bg-blob bg-blob-4" />
      <div className="bg-blob bg-blob-5" />

      {/* Minimax - cercles concentriques respirant */}
      <div className="minimax-ring minimax-ring-1" />
      <div className="minimax-ring minimax-ring-2" />
      <div className="minimax-ring minimax-ring-3" />
      <div className="minimax-ring minimax-ring-4" />
      <div className="minimax-ring minimax-ring-5" />

      {/* Minimax - points subtils */}
      <div className="minimax-dot minimax-dot-1" />
      <div className="minimax-dot minimax-dot-2" />
      <div className="minimax-dot minimax-dot-3" />
      <div className="minimax-dot minimax-dot-4" />
      <div className="minimax-dot minimax-dot-5" />
      <div className="minimax-dot minimax-dot-6" />
      <div className="minimax-dot minimax-dot-7" />
      <div className="minimax-dot minimax-dot-8" />

      {/* Minimax - accents lignes */}
      <div className="minimax-line minimax-line-1" />
      <div className="minimax-line minimax-line-2" />
      <div className="minimax-line minimax-line-3" />

      {/* Subtle grid */}
      <div className="bg-grid" />

      {/* Particles */}
      <div className="bg-particles">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: `${p.x}%`,
              top: `${p.y}%`,
              '--duration': p.duration,
              '--delay': p.delay,
              '--move-x': p.moveX
            }}
          />
        ))}
      </div>

      {/* Connection lines SVG */}
      <svg className="bg-connections" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="connections" width="200" height="200" patternUnits="userSpaceOnUse">
            <path
              d="M0,100 Q50,50 100,100 T200,100"
              fill="none"
              stroke="#C4622D"
              strokeWidth="0.5"
            />
            <path
              d="M100,0 Q150,50 100,100 T100,200"
              fill="none"
              stroke="#C4622D"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#connections)" />
      </svg>

      {/* Mouse glow effect */}
      <div ref={glowRef} className="cursor-glow" />

      {/* Noise texture */}
      <div className="bg-noise" />
    </div>
  )
}