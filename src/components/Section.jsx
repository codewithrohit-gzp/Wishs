import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay }}>
      {children}
    </motion.div>
  )
}

export default function Section({ title, kicker, children, className = '' }) {
  return (
    <section className={`relative px-5 py-20 md:py-28 max-w-5xl mx-auto text-center ${className}`}>
      {title && (
        <Reveal className="mb-10">
          {kicker && <p className="script text-3xl m-0" style={{ color: 'var(--gold)' }}>{kicker}</p>}
          <h2 className="text-4xl md:text-5xl font-bold m-0 mt-1">{title}</h2>
        </Reveal>
      )}
      {children}
    </section>
  )
}
