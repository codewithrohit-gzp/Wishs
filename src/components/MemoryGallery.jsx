import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Plus, Trash2, X } from 'lucide-react'
import Section, { Reveal } from './Section.jsx'
import { filesToMemories } from '../data/media.js'

export default function MemoryGallery({ memories, locked, onChange }) {
  const [open, setOpen] = useState(null)
  const step = (d) => setOpen((i) => (i + d + memories.length) % memories.length)
  useEffect(() => {
    if (open === null) return
    const key = (e) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open, memories.length])
  const add = async (e) => {
    const input = e.target
    const added = await filesToMemories(input.files)
    input.value = ''
    if (added.length) onChange([...memories, ...added])
  }
  const photo = memories[open]
  return (
    <Section title="Our Beautiful Memories" kicker="Moments to keep">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
        {memories.map((m, i) => (
          <Reveal key={m.id} delay={(i % 3) * 0.1}>
            <figure className="relative m-0 group glass rounded-2xl overflow-hidden aspect-[4/5]">
              <button className="block w-full h-full p-0 border-0 bg-transparent cursor-zoom-in" onClick={() => setOpen(i)} aria-label={`View ${m.caption || 'photo'}`}>
                <img src={m.src} alt={m.caption} loading="lazy" className="w-full h-full object-cover transition duration-700 group-hover:scale-110" onError={(e) => (e.currentTarget.style.opacity = 0)} />
              </button>
              <figcaption className="absolute bottom-0 inset-x-0 p-3 pt-8 serif text-lg bg-gradient-to-t from-black/80 to-transparent pointer-events-none">{m.caption}</figcaption>
              {!locked && (
                <button className="absolute top-2 right-2 rounded-full w-9 h-9 border-0 bg-black/55 text-white cursor-pointer" aria-label="Remove photo" onClick={() => onChange(memories.filter((x) => x.id !== m.id))}><Trash2 size={16} /></button>
              )}
            </figure>
          </Reveal>
        ))}
      </div>
      {!locked && (
        <label className="btn mt-8"><Plus size={18} /> Add photos<input type="file" accept="image/*" multiple onChange={add} className="sr-only" /></label>
      )}
      {photo && (
        <motion.div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setOpen(null)}>
          <img src={photo.src} alt={photo.caption} className="max-w-full max-h-[75vh] rounded-2xl" onClick={(e) => e.stopPropagation()} />
          <p className="serif text-2xl">{photo.caption}</p>
          <div className="flex gap-3" onClick={(e) => e.stopPropagation()}>
            <button className="btn btn-ghost" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft /></button>
            <button className="btn btn-ghost" aria-label="Close" autoFocus onClick={() => setOpen(null)}><X /></button>
            <button className="btn btn-ghost" aria-label="Next photo" onClick={() => step(1)}><ChevronRight /></button>
          </div>
        </motion.div>
      )}
    </Section>
  )
}
