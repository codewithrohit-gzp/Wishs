import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Section from "./Section.jsx";

export default function LoveSurprise({ letter, recipient, sender, onReveal }) {
  const [stage, setStage] = useState(0); // 0 button, 1 sealed, 2 flap open, 3 letter
  const openEnvelope = () => {
    setStage(2);
    setTimeout(() => {
      setStage(3);
      onReveal();
    }, 1000);
  };
  return (
    <Section title="One more thing…" kicker="Only for you">
      {stage === 0 && (
        <button className="btn text-lg" onClick={() => setStage(1)}>
          Click Here For One More Surprise ❤️
        </button>
      )}
      {(stage === 1 || stage === 2) && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 60 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <button
            onClick={openEnvelope}
            disabled={stage === 2}
            aria-label="Open the envelope"
            className="relative block mx-auto w-72 h-48 p-0 border-0 cursor-pointer rounded-lg mt-20"
            style={{ background: "#e9a9bb", perspective: 800 }}
          >
            <motion.span
              className="absolute left-6 right-6 top-4 h-36 rounded bg-[#fff6ec]"
              animate={{ y: stage === 2 ? -80 : 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            />
            <span
              className="absolute inset-0 rounded-lg"
              style={{
                background: "#f4bccb",
                clipPath: "polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%)",
              }}
            />
            <motion.span
              className="absolute inset-x-0 top-0 h-28"
              style={{
                background: "#d98aa1",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                transformOrigin: "top",
              }}
              animate={{ rotateX: stage === 2 ? 180 : 0 }}
              transition={{ duration: 0.7 }}
            />
            {stage === 1 && (
              <Heart
                className="beat absolute left-1/2 top-20 -ml-6"
                size={48}
                fill="#b51f4c"
                color="#b51f4c"
              />
            )}
          </button>
          {stage === 1 && <p className="opacity-70">Tap the envelope</p>}
        </motion.div>
      )}
      {stage === 3 && (
        <motion.article
          initial={{ opacity: 0, y: 80, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="max-w-xl mx-auto rounded-2xl p-8 md:p-12 text-left serif text-2xl leading-relaxed"
          style={{
            background: "#fff6ec",
            color: "#3b1426",
            boxShadow: "0 0 70px var(--rose)",
          }}
        >
          <p className="script text-4xl mt-0">{recipient},</p>

          <p className="whitespace-pre-line">{letter}</p>

          <p>
            I Request you One More Thinks Plz Gussa Na Hua Kro Meri
            Jaan.&#129315;{" "}
          </p>

          <p>
            don't need a perfect relationship. I just want two imperfect people
            who never stop choosing each other.
          </p>
          <p>
            Sometimes, I don't need an explanation. I just need a little love,
            understanding, and reassurance from you.
          </p>
          <p>
            I may not express everything perfectly, but my feelings for you are
            always genuine.
          </p>
          <p>
            I don't want to win arguments with you. I want us to win together
            against every misunderstanding.
          </p>
          <p>
            Your happiness matters to me, but I hope my feelings matter to you
            too.
          </p>
          <p>
            I don't expect you to be available every moment. I just want to feel
            important even when life gets busy.
          </p>

          <p className="script text-3xl text-right mb-0">
            With all my love,
            <br />
            {sender} Rohit.
          </p>

          <button className="btn mt-6" onClick={() => setStage(1)}>
            Seal it again
          </button>
        </motion.article>
      )}
    </Section>
  );
}
