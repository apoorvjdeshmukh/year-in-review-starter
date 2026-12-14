import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import NumberFlow from '@number-flow/react'
import Art from './Art'

// Swipe distance that commits a flip, or a shorter distance if flicked quickly (px, px/ms).
const SWIPE = 60
const FLICK = { distance: 20, speed: 0.4 }

function Stat({ stat, active }) {
  const { from, start = 0, value, decimals = 0, prefix = '', suffix = '', label } = stat
  const [shown, setShown] = useState(start)

  // Wait for the card to turn before counting, so the change is visible.
  useEffect(() => {
    const timer = setTimeout(() => setShown(active ? value : start), active ? 550 : 0)
    return () => clearTimeout(timer)
  }, [active, start, value])

  return (
    <span className="stat">
      <span className="stat-value">
        {from && <span className="stat-from">{from} →</span>}
        <NumberFlow
          value={shown}
          prefix={prefix}
          suffix={suffix}
          format={{ minimumFractionDigits: decimals, maximumFractionDigits: decimals }}
        />
      </span>
      <span className="stat-label">{label}</span>
    </span>
  )
}

export default function Card({ moment }) {
  const [turns, setTurns] = useState(0)
  const [turning, setTurning] = useState(false)
  const flipped = turns % 2 === 1
  const rest = -180 * turns // every flip turns the same way, right to left
  const reducedMotion = useReducedMotion()
  const ref = useRef(null)
  const swipe = useRef(null)
  const swiped = useRef(false)
  const near = useInView(ref, { once: true, margin: '100% 0px' })

  // Swap faces exactly half-way, when the card is edge-on. Tying this to the angle
  // (not a timer) stops the old face showing through.
  const angle = useMotionValue(0)
  const facing = (a) => Math.cos((a * Math.PI) / 180) > 0
  const frontVisibility = useTransform(angle, (a) => (facing(a) ? 'visible' : 'hidden'))
  const backVisibility = useTransform(angle, (a) => (facing(a) ? 'hidden' : 'visible'))

  const turnTo = (target, ease = [0.45, 0.05, 0.25, 1]) => {
    const left = Math.min(Math.abs(target - angle.get()) / 180, 1)
    setTurning(true)
    animate(angle, target, {
      duration: reducedMotion ? 0 : 0.25 + 0.4 * left,
      ease,
      onComplete: () => setTurning(false),
    })
  }

  // Fetch the reveal image before the first flip, so it doesn't stall the turn.
  useEffect(() => {
    if (near && moment.reveal) new Image().src = moment.reveal.src
  }, [near, moment.reveal])

  const flip = (ease) => {
    setTurns(turns + 1)
    turnTo(rest - 180, ease)
  }

  // A card only flips in the middle of the screen. Elsewhere, a tap brings it there.
  const isCentred = () => {
    const box = ref.current.getBoundingClientRect()
    // A card taller than the screen (phone held sideways) counts as long as it fills it.
    const room = Math.max(0, box.height - window.innerHeight) / 2 + window.innerHeight * 0.15
    return Math.abs(box.top + box.height / 2 - window.innerHeight / 2) < room
  }

  const onClick = (event) => {
    // A mouse drag also ends in a click. Keyboard clicks have detail 0.
    if (swiped.current && event.detail !== 0) return
    if (isCentred()) flip()
    else ref.current.closest('section').scrollIntoView({ block: 'center', behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  const onPointerDown = (event) => {
    if (!event.isPrimary || event.button !== 0) return
    swiped.current = false
    if (!isCentred()) return
    swipe.current = { x: event.clientX, y: event.clientY, time: event.timeStamp, active: false }
  }

  const onPointerMove = (event) => {
    const start = swipe.current
    if (!start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (!start.active) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return
      if (Math.abs(dy) >= Math.abs(dx)) {
        swipe.current = null // up or down: leave it to page scrolling
        return
      }
      start.active = true
      swiped.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
      angle.stop()
      setTurning(true)
    }
    // The card follows the finger.
    const pull = Math.max(-150, Math.min(0, (dx / event.currentTarget.offsetWidth) * 180))
    if (!reducedMotion) angle.set(rest + pull)
  }

  const onPointerEnd = (event) => {
    const start = swipe.current
    swipe.current = null
    if (!start?.active) return
    const dx = event.clientX - start.x
    const flicked = -dx > FLICK.distance && -dx / (event.timeStamp - start.time) > FLICK.speed
    const release = [0.2, 0.7, 0.3, 1] // carries on from the finger without a stall
    if (event.type === 'pointerup' && (-dx > SWIPE || flicked)) flip(release)
    else turnTo(rest, release)
  }

  return (
    <button
      ref={ref}
      type="button"
      className="card"
      onClick={onClick}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      aria-pressed={flipped}
      data-turning={turning || undefined}
    >
      <motion.span className="inner" style={{ rotateY: angle }}>
        <motion.span className="face front" style={{ visibility: frontVisibility }} aria-hidden={flipped}>
          <span className="title">{moment.title}</span>
          <span className="art"><Art moment={moment} /></span>
          <span className="foot">
            <span className="month">{moment.month}</span>
            <span className="hint">Tap or swipe</span>
          </span>
        </motion.span>

        <motion.span className="face back" style={{ visibility: backVisibility }} aria-hidden={!flipped}>
          <span className="back-title">{moment.title}</span>
          {moment.reveal && turns > 0 && (
            <span className="reveal">
              <img src={moment.reveal.src} alt={moment.reveal.alt} />
            </span>
          )}
          <span className="why">{moment.why}</span>
          {moment.stat && <Stat stat={moment.stat} active={flipped} />}
          <span className="foot">
            <span className="month">{moment.month}</span>
            <span className="hint">Tap or swipe to flip back</span>
          </span>
        </motion.span>
      </motion.span>
    </button>
  )
}
