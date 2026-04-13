import { useRef, useEffect, useState, useCallback } from 'react'
import { useI18n } from '../i18n/I18nProvider'

// ─── CONSTANTS ──────────────────────────────────────
const COMBAT_RANGE = 220
const IDLE_RANGE = 350
const MISSILE_SPEED = 12
const BLAST_INTERVAL_BASE = 280
const BLAST_INTERVAL_MIN = 100
const MAX_MISSILES = 15
const EXPLOSION_DURATION = 600
const HIT_RADIUS = 14
const SVG_SIZE = 160

// ─── MISSILE PROJECTILE ─────────────────────────────
function MissileProjectile({ missile, getMousePos, onHit, onMiss, onDone }) {
  const ref = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const speed = missile.speed || MISSILE_SPEED
    const dx = missile.targetX - missile.originX
    const dy = missile.targetY - missile.originY
    const totalDist = Math.hypot(dx, dy) || 1
    const dirX = dx / totalDist
    const dirY = dy / totalDist
    let traveled = 0
    let checkedHit = false

    const animate = () => {
      traveled += speed
      const cx = missile.originX + dirX * traveled
      const cy = missile.originY + dirY * traveled

      if (ref.current) {
        ref.current.style.left = cx + 'px'
        ref.current.style.top = cy + 'px'
      }

      if (!checkedHit) {
        const mouse = getMousePos()
        const distToCursor = Math.hypot(cx - mouse.x, cy - mouse.y)
        if (distToCursor <= HIT_RADIUS) {
          checkedHit = true
          onHit(missile.id, mouse.x, mouse.y)
          if (ref.current) {
            ref.current.style.opacity = '0'
            ref.current.style.transition = 'opacity 0.1s'
          }
          setTimeout(() => onDone(missile.id), 100)
          return
        }
      }

      if (traveled > totalDist * 2.5) {
        onMiss(missile.id)
        onDone(missile.id)
        return
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [missile, getMousePos, onHit, onMiss, onDone])

  return (
    <div
      ref={ref}
      className="missile"
      style={{
        left: missile.originX,
        top: missile.originY,
        transform: `rotate(${missile.angle}deg)`,
      }}
    >
      <div className="missile-head" />
      <div className="missile-trail" />
    </div>
  )
}

// ─── EXPLOSION ──────────────────────────────────────
function Explosion({ explosion, onDone }) {
  useEffect(() => {
    const t = setTimeout(() => onDone(explosion.id), EXPLOSION_DURATION)
    return () => clearTimeout(t)
  }, [explosion.id, onDone])

  return (
    <div className="explosion" style={{ left: explosion.x, top: explosion.y }}>
      <div className="explosion-flash" />
      <div className="explosion-ring" />
      <div className="explosion-ring ring-2" />
      <div className="explosion-debris" style={{ '--dx': '22px', '--dy': '0px' }} />
      <div className="explosion-debris" style={{ '--dx': '15px', '--dy': '-15px' }} />
      <div className="explosion-debris" style={{ '--dx': '0px', '--dy': '-22px' }} />
      <div className="explosion-debris" style={{ '--dx': '-15px', '--dy': '-15px' }} />
      <div className="explosion-debris" style={{ '--dx': '-22px', '--dy': '0px' }} />
      <div className="explosion-debris" style={{ '--dx': '-15px', '--dy': '15px' }} />
      <div className="explosion-debris" style={{ '--dx': '0px', '--dy': '22px' }} />
      <div className="explosion-debris" style={{ '--dx': '15px', '--dy': '15px' }} />
    </div>
  )
}

// ═════════════════════════════════════════════════════
//  IRONMAN AGENT — Circular face with tracking eyes
// ═════════════════════════════════════════════════════
export function IronmanAgent() {
  const { t } = useI18n()
  const eyeRef = useRef(null)
  const containerRef = useRef(null)
  const blastTimerRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const prevMouseRef = useRef({ x: 0, y: 0 })

  const [hovered, setHovered] = useState(false)
  const [mode, setMode] = useState('idle')
  const [missiles, setMissiles] = useState([])
  const [explosions, setExplosions] = useState([])
  const missileIdRef = useRef(0)
  const getMousePos = useCallback(() => mouseRef.current, [])
  const [hitCursor, setHitCursor] = useState(false)
  const [shaking, setShaking] = useState(false)

  // ─── ADAPTATION & COMBO ───────────────────────────
  const hitsRef = useRef(0)
  const evadesRef = useRef(0)
  const [combo, setCombo] = useState(0)
  const [trashTalk, setTrashTalk] = useState('')
  const blastIntervalRef = useRef(BLAST_INTERVAL_BASE)
  const speedRef = useRef(MISSILE_SPEED)

  const getTrashHit = useCallback(() => {
    const tags = ['iron_hit_1', 'iron_hit_2', 'iron_hit_3']
    return t(tags[Math.floor(Math.random() * tags.length)])
  }, [t])

  const getTrashMiss = useCallback(() => {
    const tags = ['iron_miss_1', 'iron_miss_2', 'iron_miss_3']
    return t(tags[Math.floor(Math.random() * tags.length)])
  }, [t])

  const getComboLabel = useCallback((c) => {
    if (c >= 5) return t('iron_combo_max')
    const map = { 2: 'iron_combo_2', 3: 'iron_combo_3', 4: 'iron_combo_4' }
    return map[c] ? t(map[c]) : ''
  }, [t])

  // ─── MOUSE TRACKING ───────────────────────────────
  useEffect(() => {
    const handleMove = (e) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)

      prevMouseRef.current = { ...mouseRef.current }
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }

      if (dist < COMBAT_RANGE) setMode('combat')
      else if (dist < IDLE_RANGE) setMode('alert')
      else setMode('idle')

      // Eyes track cursor
      if (eyeRef.current) {
        const maxMove = 5
        const ratio = Math.min(dist / 250, 1)
        const ex = (dx / (dist || 1)) * maxMove * ratio
        const ey = (dy / (dist || 1)) * maxMove * ratio
        eyeRef.current.style.transform = `translate(${ex}px, ${ey}px)`
      }
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  // ─── COMBAT: MISSILE FIRE ─────────────────────────
  const fireMissile = useCallback(() => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const originX = rect.width / 2
    const originY = SVG_SIZE / 2
    const prev = prevMouseRef.current
    const curr = mouseRef.current
    const velX = (curr.x - prev.x) * 0.4
    const velY = (curr.y - prev.y) * 0.4
    const predictX = curr.x + velX
    const predictY = curr.y + velY
    const targetX = Math.max(0, Math.min(rect.width, predictX))
    const targetY = Math.max(0, Math.min(rect.height, predictY))
    const dx = targetX - originX
    const dy = targetY - originY
    const angle = Math.atan2(dy, dx) * (180 / Math.PI)
    const id = ++missileIdRef.current

    setMissiles(prev => [...prev, {
      id, originX, originY, targetX, targetY, angle,
      speed: speedRef.current,
    }].slice(-MAX_MISSILES))
  }, [])

  // ─── COMBAT: ADAPTIVE FIRE ────────────────────────
  useEffect(() => {
    if (mode === 'combat') {
      fireMissile()
      blastTimerRef.current = setInterval(() => fireMissile(), blastIntervalRef.current)
    } else {
      clearInterval(blastTimerRef.current)
      blastIntervalRef.current = BLAST_INTERVAL_BASE
      speedRef.current = MISSILE_SPEED
    }
    return () => clearInterval(blastTimerRef.current)
  }, [mode, fireMissile])

  const handleMissileHit = useCallback((id, x, y) => {
    setExplosions(prev => [...prev, { id, x, y }].slice(-MAX_MISSILES))
    const newCombo = hitsRef.current + 1
    hitsRef.current = newCombo
    setCombo(newCombo)
    const label = newCombo >= 2 ? getComboLabel(newCombo) : getTrashHit()
    setTrashTalk(label)
    setShaking(true)
    setTimeout(() => setShaking(false), 200)
    setHitCursor(true)
    document.body.classList.add('cursor-combat')
    setTimeout(() => {
      setHitCursor(false)
      document.body.classList.remove('cursor-combat')
    }, 400)
    evadesRef.current = 0
    if (blastIntervalRef.current > BLAST_INTERVAL_MIN) {
      blastIntervalRef.current = Math.max(BLAST_INTERVAL_MIN, blastIntervalRef.current - 30)
      speedRef.current = Math.min(20, speedRef.current + 0.5)
      clearInterval(blastTimerRef.current)
      blastTimerRef.current = setInterval(() => fireMissile(), blastIntervalRef.current)
      if (newCombo >= 3) setTrashTalk(t('iron_adapting'))
    }
  }, [getTrashHit, getComboLabel, fireMissile, t])

  const handleMissileMiss = useCallback((id) => {
    setMissiles(prev => prev.filter(m => m.id !== id))
    if (hitsRef.current > 0) {
      hitsRef.current = 0
      setCombo(0)
      setTrashTalk(getTrashMiss())
      setTimeout(() => setTrashTalk(''), 800)
    }
    evadesRef.current++
  }, [getTrashMiss])

  const removeMissile = useCallback((id) => {
    setMissiles(prev => prev.filter(m => m.id !== id))
  }, [])

  const removeExplosion = useCallback((id) => {
    setExplosions(prev => prev.filter(e => e.id !== id))
  }, [])

  const onHitRef = useRef(null)
  const onMissRef = useRef(null)
  const onDoneRef = useRef(null)
  onHitRef.current = handleMissileHit
  onMissRef.current = handleMissileMiss
  onDoneRef.current = removeMissile

  const stableOnHit = useCallback((...args) => onHitRef.current?.(...args), [])
  const stableOnMiss = useCallback((...args) => onMissRef.current?.(...args), [])
  const stableOnDone = useCallback((...args) => onDoneRef.current?.(...args), [])

  const statusLabel = mode === 'combat' ? '⚔ COMBAT' : mode === 'alert' ? '👁 ALERT' : '● IDLE'
  const statusClass = `ironman-status ironman-status--${mode}`

  // Dynamic eye glow intensity
  const eyePulseDur = mode === 'combat' ? '0.3s' : mode === 'alert' ? '1s' : '2s'
  const eyePulseVals = mode === 'combat' ? '1;0.5;1' : mode === 'alert' ? '0.9;1;0.9' : '0.8;1;0.8'

  return (
    <div
      ref={containerRef}
      className={`ironman-agent ironman-agent--${mode}${hitCursor ? ' ironman-agent--hit' : ''}${shaking ? ' ironman-agent--shake' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {trashTalk && <div className="ironman-trash-talk">{trashTalk}</div>}

      {/* MISSILES & EXPLOSIONS layer */}
      <div className="ironman-fx-layer">
        {missiles.map(m => (
          <MissileProjectile
            key={m.id}
            missile={m}
            getMousePos={getMousePos}
            onHit={stableOnHit}
            onMiss={stableOnMiss}
            onDone={stableOnDone}
          />
        ))}
        {explosions.map(e => (
          <Explosion key={e.id} explosion={e} onDone={removeExplosion} />
        ))}
      </div>

      {/* ═══ CIRCULAR IRONMAN FACE ═══ */}
      <svg viewBox="0 0 160 160" width={SVG_SIZE} height={SVG_SIZE} className="ironman-svg">
        <defs>
          {/* Face gradient — warm friendly skin */}
          <linearGradient id="ia-faceGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD9B3" />
            <stop offset="40%" stopColor="#FFC89E" />
            <stop offset="100%" stopColor="#F5A878" />
          </linearGradient>
          {/* Gold accent gradient */}
          <linearGradient id="ia-goldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD54F" />
            <stop offset="100%" stopColor="#C49000" />
          </linearGradient>
          {/* Eye beam gradient */}
          <linearGradient id="ia-eyeBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#00FFFF" stopOpacity="0.3" />
          </linearGradient>
          {/* Arc reactor glow */}
          <radialGradient id="ia-arcGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="1" />
            <stop offset="50%" stopColor="#00A8CC" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#003B4D" stopOpacity="0" />
          </radialGradient>
          {/* Glow filters */}
          <filter id="ia-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="ia-glowStrong">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="ia-combatGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feFlood floodColor="#FF4444" floodOpacity="0.5" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="colorBlur" />
            <feMerge><feMergeNode in="colorBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          {/* Outer ring glow */}
          <filter id="ia-ringGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* ── Outer energy ring ── */}
        <circle cx="80" cy="80" r="76" fill="none" stroke="#00D4FF" strokeWidth="0.5" opacity="0.15"
          filter={mode === 'combat' ? 'url(#ia-ringGlow)' : undefined}>
          <animate attributeName="r" values="76;78;76" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.15;0.3;0.15" dur="3s" repeatCount="indefinite" />
        </circle>

        {/* ── Rotating tick marks around circle ── */}
        <g opacity="0.2" stroke="#00D4FF" strokeWidth="0.8">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => (
            <line key={deg}
              x1={80 + 72 * Math.cos(deg * Math.PI / 180)}
              y1={80 + 72 * Math.sin(deg * Math.PI / 180)}
              x2={80 + 76 * Math.cos(deg * Math.PI / 180)}
              y2={80 + 76 * Math.sin(deg * Math.PI / 180)}
            />
          ))}
        </g>

        {/* ── Main circle face ── */}
        <circle cx="80" cy="80" r="68" fill="url(#ia-faceGrad)"
          stroke="#D4784A" strokeWidth="1"
          filter={mode === 'combat' ? 'url(#ia-combatGlow)' : undefined} />

        {/* ── Friendly eyes that track cursor ── */}
        <g ref={eyeRef} style={{ transition: 'transform 0.08s ease-out' }}>
          {/* Left eye white */}
          <ellipse cx="64" cy="72" rx="10" ry="11" fill="#FFFFFF" />
          {/* Left pupil */}
          <circle cx="64" cy="72" r="5" fill="#1A237E" />
          <circle cx="64" cy="72" r="2.5" fill="#0D0D0D" />
          {/* Left eye shine */}
          <circle cx="61.5" cy="69" r="1.8" fill="#FFFFFF" opacity="0.9" />

          {/* Right eye white */}
          <ellipse cx="96" cy="72" rx="10" ry="11" fill="#FFFFFF" />
          {/* Right pupil */}
          <circle cx="96" cy="72" r="5" fill="#1A237E" />
          <circle cx="96" cy="72" r="2.5" fill="#0D0D0D" />
          {/* Right eye shine */}
          <circle cx="93.5" cy="69" r="1.8" fill="#FFFFFF" opacity="0.9" />
        </g>

        {/* ── Cute blush cheeks ── */}
        <ellipse cx="50" cy="90" rx="11" ry="6" fill="#FF8A80" opacity="0.25" />
        <ellipse cx="110" cy="90" rx="11" ry="6" fill="#FF8A80" opacity="0.25" />

        {/* ── Small nose ── */}
        <ellipse cx="80" cy="85" rx="3" ry="4" fill="#E8A87C" opacity="0.4" />

        {/* ── Friendly smile ── */}
        <path d="M68 98 Q80 110 92 98" fill="none" stroke="#C06840" strokeWidth="2" strokeLinecap="round" opacity="0.7">
          <animate attributeName="d" values="M68 98 Q80 110 92 98;M68 98 Q80 112 92 98;M68 98 Q80 110 92 98" dur="3s" repeatCount="indefinite" />
        </path>

        {/* ── Arc reactor at bottom of circle ── */}
        <circle cx="80" cy="130" r="14" fill="url(#ia-arcGlow)" filter="url(#ia-glowStrong)">
          <animate attributeName="r" values={mode === 'combat' ? '14;22;14' : '14;18;14'}
            dur={mode === 'combat' ? '0.5s' : '1.5s'} repeatCount="indefinite" />
        </circle>
        <circle cx="80" cy="130" r="9" fill="#003B4D" stroke="#00D4FF"
              strokeWidth={mode === 'combat' ? 2.5 : 1.5} filter="url(#ia-glow)" />
        <circle cx="80" cy="130" r="4.5" fill="#00D4FF" opacity="0.9">
          <animate attributeName="r" values={mode === 'combat' ? '4.5;8;4.5' : '4.5;6;4.5'}
            dur={mode === 'combat' ? '0.3s' : '1.5s'} repeatCount="indefinite" />
        </circle>
        <circle cx="80" cy="130" r="2" fill="#FFFFFF" opacity="0.7" />

        {/* ── HUD scan lines ── */}
        {(mode === 'combat' || mode === 'alert') && (
          <g opacity={mode === 'combat' ? 0.3 : 0.12}>
            <line x1="40" y1="58" x2="120" y2="58" stroke="#00D4FF" strokeWidth="0.5" />
            <line x1="38" y1="68" x2="122" y2="68" stroke="#00D4FF" strokeWidth="0.5" />
            <line x1="38" y1="78" x2="122" y2="78" stroke="#00D4FF" strokeWidth="0.5" />
            <line x1="40" y1="88" x2="120" y2="88" stroke="#00D4FF" strokeWidth="0.5" />
            <line x1="44" y1="98" x2="116" y2="98" stroke="#00D4FF" strokeWidth="0.5" />
          </g>
        )}

        {/* ── Combat targeting reticle ── */}
        {mode === 'combat' && (
          <g opacity="0.5">
            <rect x="32" y="40" width="8" height="8" fill="none" stroke="#FF4444" strokeWidth="1" />
            <rect x="120" y="40" width="8" height="8" fill="none" stroke="#FF4444" strokeWidth="1" />
            <rect x="32" y="102" width="8" height="8" fill="none" stroke="#FF4444" strokeWidth="1" />
            <rect x="120" y="102" width="8" height="8" fill="none" stroke="#FF4444" strokeWidth="1" />
            <line x1="36" y1="40" x2="36" y2="30" stroke="#FF4444" strokeWidth="0.6" opacity="0.5" />
            <line x1="124" y1="40" x2="124" y2="30" stroke="#FF4444" strokeWidth="0.6" opacity="0.5" />
          </g>
        )}

        {/* ── Status indicator dots ── */}
        <circle cx="42" cy="72" r="2"
              fill={mode === 'combat' ? '#FF4444' : '#00D4FF'}
              opacity={mode === 'combat' ? 1 : 0.3}>
          <animate attributeName="opacity"
            values={mode === 'combat' ? '1;0.3;1' : '0.3;0.8;0.3'}
            dur={mode === 'combat' ? '0.4s' : '1.5s'} repeatCount="indefinite" />
        </circle>
        <circle cx="118" cy="72" r="2"
              fill={mode === 'combat' ? '#FF4444' : '#00D4FF'}
              opacity={mode === 'combat' ? 1 : 0.3}>
          <animate attributeName="opacity"
            values={mode === 'combat' ? '1;0.3;1' : '0.3;0.8;0.3'}
            dur={mode === 'combat' ? '0.4s' : '1.5s'} repeatCount="indefinite" begin="0.2s" />
        </circle>

        {/* ── Decorative freckles ── */}
        <circle cx="55" cy="95" r="0.8" fill="#D4784A" opacity="0.2" />
        <circle cx="59" cy="98" r="0.8" fill="#D4784A" opacity="0.2" />
        <circle cx="52" cy="99" r="0.8" fill="#D4784A" opacity="0.2" />
        <circle cx="105" cy="95" r="0.8" fill="#D4784A" opacity="0.2" />
        <circle cx="101" cy="98" r="0.8" fill="#D4784A" opacity="0.2" />
        <circle cx="108" cy="99" r="0.8" fill="#D4784A" opacity="0.2" />
      </svg>

      <div className={statusClass}>{statusLabel}</div>
    </div>
  )
}