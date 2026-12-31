import { Pause, Play, Volume2 } from 'lucide-react'

export default function MusicPlayer({ playing, volume, onToggle, onVolume }) {
  return (
    <div className={`glass fixed bottom-3 left-3 z-40 rounded-full flex items-center gap-3 px-3 py-2 ${playing ? 'playing' : ''}`}>
      <button className="btn !p-0 !min-h-10 w-10 h-10" onClick={onToggle} aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
      <span className="flex items-end gap-[3px] h-4" aria-hidden="true">{[0, 1, 2, 3].map((i) => <span key={i} className="bar" style={{ animationDelay: `${i * 0.17}s` }} />)}</span>
      <Volume2 size={16} aria-hidden="true" />
      <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => onVolume(Number(e.target.value))} aria-label="Volume" className="w-20 accent-pink-400" />
    </div>
  )
}
