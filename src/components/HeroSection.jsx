import Hearted from './Hearted.jsx'
import { motion } from 'framer-motion'

const fmt = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', second: '2-digit' })

export default function HeroSection({ heading, subtitle, now }) {
  return (
    <header className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-5">
      <motion.h1 className="text-5xl sm:text-7xl md:text-8xl font-bold leading-[1.05] m-0 max-w-5xl" initial={{ opacity: 0, scale: 0.85, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.2 }}>
        <span className="gradient-text"><Hearted text={heading} /></span>
      </motion.h1>
      <motion.p className="serif italic text-2xl md:text-3xl mt-6 max-w-2xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.7 }}>{subtitle}</motion.p>
      <p className="glass rounded-full px-5 py-2 mt-8 text-sm">{fmt.format(now)} IST</p>
    </header>
  )
}
