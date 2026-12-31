import Section, { Reveal } from './Section.jsx'

export default function Countdown({ days, hours, minutes, seconds, done, onCelebrate }) {
  if (done)
    return (
      <Section title="It's 2027! 🎉" kicker="The wait is over">
        <p className="serif text-3xl glow">Happy New Year. May this be our most beautiful one yet.</p>
        <button className="btn mt-6" onClick={onCelebrate}>Celebrate again</button>
      </Section>
    )
  return (
    <Section title="Counting down to 2027" kicker="Almost there">
      <Reveal className="grid grid-cols-4 gap-2 sm:gap-5 max-w-2xl mx-auto">
        {Object.entries({ Days: days, Hours: hours, Minutes: minutes, Seconds: seconds }).map(([label, value]) => (
          <div key={label} className="glass rounded-2xl py-5">
            <div className="serif text-4xl sm:text-6xl font-bold tabular-nums glow">{String(value).padStart(2, '0')}</div>
            <div className="text-xs sm:text-sm opacity-70 mt-1">{label}</div>
          </div>
        ))}
      </Reveal>
      <p className="opacity-60 text-sm mt-5">Midnight, 1 January 2027, India Standard Time</p>
    </Section>
  )
}
