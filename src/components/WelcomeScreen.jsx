import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function WelcomeScreen({ name, text, onOpen }) {
  return (
    <motion.main
      className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 gap-7"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
    >
      <Heart
        className="beat"
        size={104}
        fill="var(--rose)"
        color="var(--rose)"
        aria-hidden="true"
      />
      <p
        className="script text-4xl md:text-5xl m-0"
        style={{ color: "var(--gold)" }}
      >
        For {name}
      </p>
      <h1 className="glow text-4xl md:text-6xl m-0 max-w-2xl leading-tight">
        {text}
      </h1>
      <button className="btn text-lg" onClick={onOpen}>
        Open Your Surprise ❤️
      </button>
    </motion.main>
  );
}
