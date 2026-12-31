import { Smile, HeartHandshake, Sun, Sparkles, Gift, Feather } from 'lucide-react'
import Section, { Reveal } from './Section.jsx'

const icons = [Smile, HeartHandshake, Sun, Sparkles, Gift, Feather]

export default function SpecialReasons({ reasons }) {
  return (
    <Section title="Why you are special" kicker="Let me count the ways">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {reasons.map((r, i) => {
          const Icon = icons[i % icons.length]
          return (
            <Reveal key={i} delay={(i % 3) * 0.12}>
              <article className="glass card rounded-3xl p-7">
                <Icon size={34} color="var(--rose)" aria-hidden="true" />
                <h3 className="text-2xl my-3">{r.title}</h3>
                <p className="opacity-75 m-0">{r.text}</p>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
