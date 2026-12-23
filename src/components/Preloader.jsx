import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WORDS = ["BUILD", "THINGS", "THAT", "MATTER", "WITH", "KAMLESH"];
const WORD_DURATION = 900;

const Preloader = ({ onFinish }) => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timers = [];

    WORDS.forEach((_, i) => {
      if (i > 0) {
        timers.push(
          setTimeout(() => {
            setIndex(i);
          }, i * WORD_DURATION)
        );
      }
    });

    // Hold final word briefly, then slide overlay up slowly
    timers.push(
      setTimeout(() => {
        setVisible(false);
      }, WORDS.length * WORD_DURATION + 520)
    );

    timers.push(
      setTimeout(() => {
        onFinish?.();
      }, WORDS.length * WORD_DURATION + 1500)
    );

    return () => timers.forEach(clearTimeout);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-115%" }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#000000] flex flex-col items-center justify-center select-none pointer-events-auto will-change-transform"
        >
          {/* Corner counter */}
          <span className="absolute top-6 right-6 sm:top-8 sm:right-10 font-mono-tech text-xs tracking-widest text-[#fee9ce]/50">
            0{index + 1} / 0{WORDS.length}
          </span>

          {/* Brand mark */}
          <span className="absolute top-6 left-6 sm:top-8 sm:left-10 font-display text-sm font-medium text-[#fee9ce]/70 tracking-tight">
            Kamlesh Saini
          </span>

          {/* Kinetic slideshow orange word */}
          <div className="overflow-hidden px-4">
            <AnimatePresence mode="wait">
              <motion.span
                key={WORDS[index]}
                initial={{ y: "85%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-85%", opacity: 0 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="block font-condensed font-extrabold uppercase tracking-tight leading-none text-[#ff5d1f] text-[clamp(4.2rem,16vw,13rem)]"
              >
                {WORDS[index]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Subtle progress bar */}
          <div className="mt-8 w-36 h-[2px] bg-white/10 overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-[#ff5d1f]"
              initial={{ width: "0%" }}
              animate={{ width: `${((index + 1) / WORDS.length) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>

          {/* Curved SVG bottom edge sweeping upward */}
          <svg
            viewBox="0 0 100 18"
            preserveAspectRatio="none"
            className="absolute left-0 right-0 -bottom-[17vh] w-full h-[18vh] pointer-events-none"
          >
            <path d="M0,0 L100,0 Q50,18 0,0 Z" fill="#000000" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
