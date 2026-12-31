import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useSettings } from "./hooks/useSettings.js";
import { useCountdown } from "./hooks/useCountdown.js";
import { Ambient, Celebration } from "./components/Effects.jsx";
import WelcomeScreen from "./components/WelcomeScreen.jsx";
import HeroSection from "./components/HeroSection.jsx";
import Countdown from "./components/Countdown.jsx";
import LoveMessage from "./components/LoveMessage.jsx";
import MemoryGallery from "./components/MemoryGallery.jsx";
import SpecialReasons from "./components/SpecialReasons.jsx";
import LoveSurprise from "./components/LoveSurprise.jsx";
import WishesSection from "./components/WishesSection.jsx";
import Footer from "./components/Footer.jsx";
import MusicPlayer from "./components/MusicPlayer.jsx";
import CustomizationPanel from "./components/CustomizationPanel.jsx";

const stored = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const store = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage blocked: keep in memory */
  }
};

export default function App() {
  const { settings: s, update, reset, saveError } = useSettings();
  const time = useCountdown();
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(() => stored("ny2027-volume", 0.6));
  const [burst, setBurst] = useState(0);
  const [notice, setNotice] = useState("");
  const audio = useRef(null);
  const wasDone = useRef(time.done);
  const still =
    !s.animations ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const celebrate = () => setBurst((b) => b + 1);
  const play = () =>
    audio.current
      .play()
      .catch(() => setNotice("Music could not start. Tap play to try again."));

  useEffect(() => {
    Object.entries(s.theme).forEach(([k, v]) =>
      document.documentElement.style.setProperty(`--${k}`, v),
    );
  }, [s.theme]);
  useEffect(() => {
    audio.current.volume = volume;
    store("ny2027-volume", volume);
  }, [volume]);
  // A newly chosen song starts straight away if music was already on.
  useEffect(() => {
    if (playing) play();
  }, [s.music]);
  useEffect(() => {
    if (time.done && !wasDone.current) {
      wasDone.current = true;
      celebrate();
    }
  }, [time.done]);
  useEffect(() => {
    const show = (e) => setNotice(e.detail);
    window.addEventListener("notice", show);
    return () => window.removeEventListener("notice", show);
  }, []);

  const open = () => {
    play();
    setOpened(true);
    celebrate();
    window.scrollTo(0, 0);
  };
  const on = s.sections;

  return (
    <MotionConfig reducedMotion={still ? "always" : "never"}>
      <div className={still ? "no-anim" : ""}>
        {!still && <Ambient />}
        {!still && opened && <Celebration burst={burst} intense={time.done} />}
        <audio
          ref={audio}
          src={s.music}
          loop
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() =>
            setNotice(
              "The music file could not be loaded. Choose another in Customize.",
            )
          }
        />
        <AnimatePresence mode="wait">
          {!opened ? (
            <WelcomeScreen
              key="welcome"
              name={s.welcomeName || s.recipient}
              text={s.welcome}
              onOpen={open}
            />
          ) : (
            <motion.main
              key="site"
              className="relative z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
            >
              {on.hero && (
                <HeroSection
                  heading={s.heading}
                  subtitle={s.subtitle}
                  now={time.now}
                />
              )}
              {on.countdown && <Countdown {...time} onCelebrate={celebrate} />}
              {on.message && (
                <LoveMessage
                  message={s.message}
                  sender={s.sender}
                  recipient={s.recipient}
                  animate={!still}
                />
              )}
              {on.gallery && (
                <MemoryGallery
                  memories={s.memories}
                  locked={s.locked}
                  onChange={(memories) => update({ memories })}
                />
              )}
              {on.reasons && <SpecialReasons reasons={s.reasons} />}
              {on.surprise && (
                <LoveSurprise
                  letter={s.letter}
                  recipient={s.recipient}
                  sender={s.sender}
                  onReveal={celebrate}
                />
              )}
              {on.wishes && <WishesSection wishes={s.wishes} />}
              {on.final && (
                <Footer
                  title={s.finalTitle}
                  text={s.finalText}
                  sender={s.sender}
                  recipient={s.recipient}
                  onCelebrate={celebrate}
                />
              )}
            </motion.main>
          )}
        </AnimatePresence>
        {opened && (
          <MusicPlayer
            playing={playing}
            volume={volume}
            onToggle={() => (playing ? audio.current.pause() : play())}
            onVolume={setVolume}
          />
        )}

        {notice && (
          <button
            role="alert"
            className="fixed bottom-20 left-3 right-3 z-50 glass rounded-xl p-3 text-white"
            onClick={() => setNotice("")}
          >
            {notice} (tap to close)
          </button>
        )}
      </div>
    </MotionConfig>
  );
}
