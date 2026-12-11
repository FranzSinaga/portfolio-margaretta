import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// False while the intro covers the page; pages hold their own entrance until it lifts.
const IntroReady = createContext(true);
export const useIntroReady = () => useContext(IntroReady);

const LEAVE_AT = 1900; // ms: the curtain starts to lift
const READY_AT = 2200; // ms: page entrances start, once the content is uncovered

// Plays once per full page load (it lives in the root layout, so client navigation keeps it gone).
export function IntroGate({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [leaving, setLeaving] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduce) {
      setLeaving(true);
      setReady(true);
      return;
    }
    const timers = [
      setTimeout(() => setLeaving(true), LEAVE_AT),
      setTimeout(() => setReady(true), READY_AT),
    ];
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  return (
    <IntroReady.Provider value={ready}>
      {children}
      <AnimatePresence>{!leaving && <Intro key="intro" />}</AnimatePresence>
    </IntroReady.Provider>
  );
}

const word = "Margaretta";

function Intro() {
  const [typed, setTyped] = useState(0);
  useEffect(() => {
    const timers = [...word].map((_, i) =>
      setTimeout(() => setTyped(i + 1), 450 + i * 70),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      // intro-failsafe hides it after a few seconds if JavaScript never runs.
      className="intro-failsafe intro-ruled fixed inset-0 z-100 flex items-center justify-center border-b-2 border-ink bg-paper px-6 text-ink shadow-[0_6px_0_var(--color-ink)]"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-center gap-4 md:gap-5">
          <motion.span
            initial={{ opacity: 0, scale: 1.8, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="inline-flex size-16 shrink-0 items-center justify-center rounded-[18px] border-2 border-ink bg-rose-300 font-serif text-[26px] font-bold shadow-[3px_3px_0_var(--color-ink)] md:size-20 md:rounded-[22px] md:text-[32px] md:shadow-[4px_4px_0_var(--color-ink)]"
          >
            MR
          </motion.span>
          <span className="relative font-serif text-[clamp(2.75rem,8vw,4.5rem)] leading-none font-semibold tracking-[-0.02em]">
            {/* The invisible full word holds the width, so typing never shifts the layout. */}
            <span className="invisible">
              {word}
              <span>.</span>
            </span>
            <span className="absolute inset-0 flex items-center">
              {word.slice(0, typed)}
              {typed === word.length && (
                <motion.span
                  initial={{ opacity: 0, y: -24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 14 }}
                  className="text-brand"
                >
                  .
                </motion.span>
              )}
              <span className="ml-1 h-[0.8em] w-[3px] animate-caret bg-ink" />
            </span>
          </span>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.3 }}
          className="flex items-center gap-2.5 font-serif text-base font-semibold text-brand md:text-lg"
        >
          Quality Assurance
          <span className="size-1.5 rounded-full bg-ink" />
          Technical Writer
        </motion.p>
      </div>
    </motion.div>
  );
}
