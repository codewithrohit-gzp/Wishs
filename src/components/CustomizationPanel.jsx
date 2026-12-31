import { useState } from 'react'
import { Download, Plus, RotateCcw, Settings, Trash2, Upload, X } from 'lucide-react'
import { filesToMemories, readAsDataURL } from '../data/media.js'
import { exportSite, canExportHtml } from '../data/exportSite.js'

const Text = ({ label, value, onChange, rows }) => (
  <label className="block text-sm mb-3">
    {label}
    {rows ? <textarea className="field mt-1" rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
      : <input className="field mt-1" value={value} onChange={(e) => onChange(e.target.value)} />}
  </label>
)
const Toggle = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-2 py-1.5 capitalize"><input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />{label}</label>
)
const Group = ({ title, children, open }) => (
  <details className="glass rounded-2xl px-4 py-3 mb-3" open={open}><summary className="cursor-pointer font-semibold">{title}</summary><div className="pt-3">{children}</div></details>
)

export default function CustomizationPanel({ settings: s, update, reset, saveError }) {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)
  const edit = (key, i, patch) => update({ [key]: s[key].map((x, j) => (j === i ? { ...x, ...patch } : x)) })
  const uploadMusic = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 3e6) return setNote('That song is over 3 MB. Please pick a shorter or smaller MP3.')
    update({ music: await readAsDataURL(file), musicName: file.name })
    setNote('')
  }
  const replace = async (i, e) => {
    const [m] = await filesToMemories(e.target.files)
    if (m) edit('memories', i, { src: m.src })
  }
  return (
    <>
      <button className="glass fixed top-3 right-3 z-40 w-11 h-11 rounded-full text-white cursor-pointer flex items-center justify-center" aria-label="Customize website" onClick={() => setOpen(true)}><Settings size={20} /></button>
      {open && (
        <aside role="dialog" aria-label="Customize" className="fixed inset-y-0 right-0 z-50 w-full sm:w-[420px] overflow-y-auto p-4 text-left" style={{ background: 'var(--bg)', borderLeft: '1px solid rgba(255,255,255,.15)' }}>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-3xl m-0">Customize</h2>
            <button className="btn btn-ghost !px-3" aria-label="Close panel" onClick={() => setOpen(false)}><X size={18} /></button>
          </div>
          {saveError && <p role="alert" className="text-amber-300 text-sm">Browser storage is full or blocked, so these changes will be lost on refresh. Remove a photo or use a smaller song.</p>}
          <Group title="Names and headings" open>
            <Text label="Recipient's name" value={s.recipient} onChange={(v) => update({ recipient: v })} />
            <Text label="Name on the first screen" value={s.welcomeName} onChange={(v) => update({ welcomeName: v })} />
            <Text label="Your name" value={s.sender} onChange={(v) => update({ sender: v })} />
            <Text label="Welcome line" value={s.welcome} onChange={(v) => update({ welcome: v })} />
            <Text label="Main heading" value={s.heading} onChange={(v) => update({ heading: v })} />
            <Text label="Subtitle" value={s.subtitle} onChange={(v) => update({ subtitle: v })} />
          </Group>
          <Group title="Love messages">
            <Text label="Message card" rows={6} value={s.message} onChange={(v) => update({ message: v })} />
            <Text label="Envelope letter" rows={8} value={s.letter} onChange={(v) => update({ letter: v })} />
            <Text label="Final heading" value={s.finalTitle} onChange={(v) => update({ finalTitle: v })} />
            <Text label="Final line" rows={3} value={s.finalText} onChange={(v) => update({ finalText: v })} />
            {s.wishes.map((w, i) => <Text key={i} label={`Wish: ${w.title}`} value={w.text} onChange={(v) => edit('wishes', i, { text: v })} />)}
          </Group>
          <Group title="Memory cards">
            {s.memories.map((m, i) => (
              <div key={m.id} className="flex gap-2 items-center mb-2">
                <img src={m.src} alt="" className="w-12 h-12 object-cover rounded" />
                <input className="field" aria-label="Caption" value={m.caption} onChange={(e) => edit('memories', i, { caption: e.target.value })} />
                <label className="btn btn-ghost !px-3" title="Replace photo"><Upload size={16} /><input type="file" accept="image/*" className="sr-only" aria-label="Replace photo" onChange={(e) => replace(i, e)} /></label>
                <button className="btn btn-ghost !px-3" aria-label="Remove card" onClick={() => update({ memories: s.memories.filter((x) => x.id !== m.id) })}><Trash2 size={16} /></button>
              </div>
            ))}
            <label className="btn"><Plus size={16} /> Add photos<input type="file" accept="image/*" multiple className="sr-only" onChange={async (e) => { const a = await filesToMemories(e.target.files); update({ memories: [...s.memories, ...a] }) }} /></label>
          </Group>
          <Group title="Reasons">
            {s.reasons.map((r, i) => (
              <div key={i} className="mb-3">
                <input className="field mb-1" aria-label="Reason title" value={r.title} onChange={(e) => edit('reasons', i, { title: e.target.value })} />
                <input className="field" aria-label="Reason detail" value={r.text} onChange={(e) => edit('reasons', i, { text: e.target.value })} />
                <button className="btn btn-ghost !min-h-8 !py-1 text-xs mt-1" onClick={() => update({ reasons: s.reasons.filter((_, j) => j !== i) })}>Remove</button>
              </div>
            ))}
            <button className="btn" onClick={() => update({ reasons: [...s.reasons, { title: 'A new reason', text: 'Write why.' }] })}><Plus size={16} /> Add reason</button>
          </Group>
          <Group title="Music">
            <p className="text-sm mt-0">Now using: {s.musicName}</p>
            <input type="file" accept="audio/*" onChange={uploadMusic} aria-label="Choose background music" className="text-sm w-full" />
          </Group>
          <Group title="Look and sections">
            {Object.entries({ bg: 'Background', purple: 'Purple glow', rose: 'Rose', gold: 'Gold' }).map(([k, label]) => (
              <label key={k} className="flex justify-between py-1">{label}<input type="color" value={s.theme[k]} onChange={(e) => update({ theme: { ...s.theme, [k]: e.target.value } })} /></label>
            ))}
            <Toggle label="Animations" checked={s.animations} onChange={(v) => update({ animations: v })} />
            <hr className="opacity-20" />
            {Object.keys(s.sections).map((k) => <Toggle key={k} label={k} checked={s.sections[k]} onChange={(v) => update({ sections: { ...s.sections, [k]: v } })} />)}
          </Group>
          <div className="flex flex-wrap gap-2">
            {canExportHtml() && <button className="btn" onClick={() => exportSite(s)}><Download size={16} /> Download page to send</button>}
            <button className="btn btn-ghost" onClick={async () => {
              try { await navigator.clipboard.writeText(JSON.stringify({ ...s, locked: true })); setNote('Settings copied.') }
              catch { setNote('Copy was blocked by the browser.') }
            }}>Copy settings</button>
            <button className="btn btn-ghost" onClick={() => { if (confirmReset) { reset(); setConfirmReset(false) } else setConfirmReset(true) }}><RotateCcw size={16} /> {confirmReset ? 'Tap again to reset' : 'Reset'}</button>
          </div>
          <p role="status" className="text-sm">{note}</p>
          <p className="text-xs opacity-60">Changes are saved in this browser only. The person you send it to sees them when you send the downloaded page or put the settings into the build.</p>
        </aside>
      )}
    </>
  )
}
