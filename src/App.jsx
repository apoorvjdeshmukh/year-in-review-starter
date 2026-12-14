import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MotionConfig, motion, useInView, useScroll } from 'motion/react'
import confetti from 'canvas-confetti'
import Card from './Card'
import { moments, settings } from './moments'

const rise = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: 'easeOut' },
}

function Finale() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!inView) return
    const css = getComputedStyle(document.documentElement)
    // canvas-confetti only takes hex colours.
    const hex = (name) => '#' + css.getPropertyValue(name).split(',').map((n) => Number(n).toString(16).padStart(2, '0')).join('')
    confetti({
      particleCount: 140,
      spread: 80,
      origin: { y: 0.65 },
      colors: [hex('--a'), hex('--b')],
      disableForReducedMotion: true,
    })
  }, [inView])

  // Phones open their share sheet. Elsewhere the link is copied.
  const share = async () => {
    const data = { title: document.title, url: window.location.href.split('#')[0] }
    try {
      if (navigator.share) await navigator.share(data)
      else {
        await navigator.clipboard.writeText(data.url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      // The person closed the share sheet, or the browser blocked copying.
    }
  }

  return (
    <section ref={ref} className="screenful">
      <motion.div className="intro" {...rise}>
        <h2 className="thanks">{settings.outro.title}</h2>
        <p className="sub">{settings.outro.line}</p>
        <div className="actions">
          <button type="button" className="cta" onClick={share}>{copied ? 'Link copied' : 'Share'}</button>
          <button type="button" className="ghost" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Replay ↺
          </button>
        </div>
        {settings.link && <a className="text-link" href={settings.link.url}>{settings.link.label}</a>}
        {settings.madeWith && <a className="made-with" href={settings.madeWith}>Make your own</a>}
      </motion.div>
    </section>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = settings.theme
    document.title = `${settings.name}: ${settings.year} in review`
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <main>
        <header className="screenful">
          <motion.div
            className="intro"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="kicker">{settings.name}</p>
            <h1 className="year">{settings.year}</h1>
            <p className="sub">{settings.tagline.replace('{count}', moments.length)}</p>
            <a href="#moment-1" className="cta">Start the story ↓</a>
          </motion.div>
        </header>

        {moments.map((moment, i) => (
          <section key={moment.title} id={`moment-${i + 1}`} className="screenful" aria-label={moment.title}>
            <motion.div className="slot" {...rise}>
              <p className="count">{i + 1} / {moments.length}</p>
              <Card moment={moment} />
            </motion.div>
          </section>
        ))}

        <Finale />
      </main>
    </MotionConfig>
  )
}
