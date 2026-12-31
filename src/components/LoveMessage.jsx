import { useEffect, useRef, useState } from 'react'
import Section, { Reveal } from './Section.jsx'

export default function LoveMessage({ message, sender, recipient, animate }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const [count, setCount] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.2 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!seen) return
    if (!animate) return setCount(message.length)
    setCount(0)
    const t = setInterval(() => setCount((c) => (c >= message.length ? (clearInterval(t), c) : c + 1)), 32)
    return () => clearInterval(t)
  }, [seen, message, animate])
  return (
    <Section title="From my heart" kicker="A little note">
      <Reveal>
        <div ref={ref} className="glass rounded-3xl p-7 md:p-12 max-w-2xl mx-auto text-left serif text-2xl leading-relaxed">
          <p className="script text-4xl mt-0" style={{ color: 'var(--rose)' }}>Dear {recipient},</p>
          <p className="relative m-0 whitespace-pre-line">
            <span className="sr-only">{message}</span>
            {/* The hidden remainder reserves the final height, so the page never jumps. */}
            <span aria-hidden="true">{message.slice(0, count)}<span style={{ opacity: 0 }}>{message.slice(count)}</span></span>
          </p>
          <p className="script text-3xl text-right mb-0" style={{ color: 'var(--gold)' }}>{sender}</p>
        </div>
      </Reveal>
    </Section>
  )
}
