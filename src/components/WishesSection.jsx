import { Laugh, HeartPulse, Trophy, Feather, Users, Smile } from 'lucide-react'
import Section, { Reveal } from './Section.jsx'

const icons = [Laugh, HeartPulse, Trophy, Feather, Users, Smile]

export default function WishesSection({ wishes }) {
  return (
    <Section title="My wishes for you" kicker="For 2027">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
        {wishes.map((w, i) => {
          const Icon = icons[i % icons.length]
          return (
            <Reveal key={w.title} delay={(i % 3) * 0.12}>
              <article className="glass card rounded-3xl p-5 md:p-7">
                <Icon size={38} color="var(--gold)" className="beat mx-auto" aria-hidden="true" />
                <h3 className="text-2xl my-3">{w.title}</h3>
                <p className="opacity-75 m-0 text-sm md:text-base">{w.text}</p>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
