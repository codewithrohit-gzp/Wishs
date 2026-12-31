import Hearted from "./Hearted.jsx";
import { Heart } from "lucide-react";
import Section, { Reveal } from "./Section.jsx";

export default function Footer({
  title,
  text,
  sender,
  recipient,
  onCelebrate,
}) {
  return (
    <footer className="pb-24">
      <Section>
        <Reveal>
          <Heart
            className="beat mx-auto"
            size={96}
            fill="var(--rose)"
            color="var(--rose)"
            aria-hidden="true"
          />
          <h2 className="text-4xl md:text-6xl my-8">
            <span className="gradient-text">
              <Hearted text={title} />
            </span>
          </h2>
          <p className="serif italic text-2xl max-w-2xl mx-auto">{text}</p>
          <button className="btn mt-6" onClick={onCelebrate}>
            Send fireworks 🎆
          </button>
          <p className="script text-3xl mt-10" style={{ color: "var(--gold)" }}>
            For {recipient}, from {sender} Rohit.
          </p>
        </Reveal>
      </Section>
    </footer>
  );
}
