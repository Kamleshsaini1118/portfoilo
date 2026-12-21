import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLocation } from "react-router-dom";

const BackgroundCanvas = () => {
  const { pathname } = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const isWork = pathname.startsWith("/work") || pathname.startsWith("/projects");
  const isAbout =
    pathname.startsWith("/about") ||
    pathname.startsWith("/experience") ||
    pathname.startsWith("/skills") ||
    pathname.startsWith("/achievements");
  const isContact = pathname.startsWith("/contact");
  const isHome = !isWork && !isAbout && !isContact;

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      >
        {/* 1. HOME — Drafting grid, warm drifting orbs, rotating compass ring & accent dots */}
        {isHome && (
          <>
            <div className="absolute inset-0 editorial-grid-bg" />

            <motion.div
              animate={{
                x: [0, 60, -30, 0],
                y: [0, -40, 50, 0],
                scale: [1, 1.12, 0.96, 1],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-32 -left-24 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full blur-[110px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 93, 31, 0.16) 0%, rgba(255, 93, 31, 0) 70%)",
              }}
            />

            <motion.div
              animate={{
                x: [0, -55, 35, 0],
                y: [0, 55, -35, 0],
                scale: [1, 0.94, 1.1, 1],
              }}
              transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[28%] -right-32 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full blur-[120px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(245, 180, 140, 0.22) 0%, rgba(245, 180, 140, 0) 70%)",
              }}
            />

            <motion.div
              animate={{ x: [0, 40, -50, 0], y: [0, -30, 40, 0] }}
              transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[10%] left-[25%] w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full blur-[120px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 93, 31, 0.1) 0%, rgba(255, 93, 31, 0) 70%)",
              }}
            />

            <motion.svg
              viewBox="0 0 400 400"
              animate={{ rotate: 360 }}
              transition={{ duration: 85, repeat: Infinity, ease: "linear" }}
              className="hidden md:block absolute -top-24 -right-24 w-[520px] h-[520px] opacity-[0.09]"
              style={{ color: "var(--ink)" }}
            >
              <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 10" />
              <circle cx="200" cy="200" r="138" fill="none" stroke="currentColor" strokeWidth="0.6" />
              <circle cx="200" cy="200" r="90" fill="none" stroke="#ff5d1f" strokeWidth="0.8" strokeDasharray="2 6" />
              <line x1="200" y1="8" x2="200" y2="392" stroke="currentColor" strokeWidth="0.5" />
              <line x1="8" y1="200" x2="392" y2="200" stroke="currentColor" strokeWidth="0.5" />
            </motion.svg>

            {[
              { top: "18%", left: "12%", size: 6, dur: 7, delay: 0 },
              { top: "64%", left: "8%", size: 4, dur: 9, delay: 1.2 },
              { top: "42%", left: "48%", size: 5, dur: 8, delay: 0.6 },
              { top: "74%", left: "84%", size: 6, dur: 10, delay: 0.4 },
              { top: "24%", left: "72%", size: 4, dur: 7.5, delay: 1.8 },
            ].map((dot, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -18, 0], opacity: [0.22, 0.55, 0.22] }}
                transition={{ duration: dot.dur, delay: dot.delay, repeat: Infinity, ease: "easeInOut" }}
                className="absolute rounded-full"
                style={{
                  top: dot.top,
                  left: dot.left,
                  width: dot.size,
                  height: dot.size,
                  backgroundColor: i % 2 === 0 ? "var(--accent)" : "var(--ink-subtle)",
                }}
              />
            ))}
          </>
        )}

        {/* 2. WORK / PROJECTS — Blueprint dot-matrix, slow scan line & floating wireframe blocks */}
        {isWork && (
          <>
            <div className="absolute inset-0 editorial-dots-bg" />

            <motion.div
              animate={{ x: [0, -45, 25, 0], y: [0, 35, -25, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-20 right-[10%] w-[440px] h-[440px] rounded-full blur-[120px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 93, 31, 0.13) 0%, rgba(255, 93, 31, 0) 70%)",
              }}
            />

            <motion.div
              animate={{ x: [0, 50, -30, 0], y: [0, -40, 20, 0] }}
              transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[5%] -left-24 w-[400px] h-[400px] rounded-full blur-[120px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(245, 180, 140, 0.16) 0%, rgba(245, 180, 140, 0) 70%)",
              }}
            />

            {/* Slow subtle blueprint horizontal scanline */}
            <motion.div
              animate={{ y: ["-10vh", "110vh"] }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-[1px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255, 93, 31, 0.25) 50%, transparent 100%)",
              }}
            />

            {/* Floating architectural wireframe squares */}
            <motion.div
              animate={{ y: [0, -24, 0], rotate: [12, 20, 12] }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
              className="hidden md:block absolute top-[22%] right-[6%] w-40 h-40 rounded-2xl opacity-[0.1]"
              style={{ border: "1px solid var(--ink)" }}
            />
            <motion.div
              animate={{ y: [0, 22, 0], rotate: [-8, -16, -8] }}
              transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
              className="hidden md:block absolute bottom-[22%] left-[5%] w-28 h-28 rounded-xl opacity-[0.16]"
              style={{ border: "1px dashed var(--accent)" }}
            />
          </>
        )}

        {/* 3. ABOUT / EXPERIENCE / SKILLS — Flowing contour waves & calm warm glow */}
        {isAbout && (
          <>
            <div className="absolute inset-0 editorial-grid-bg opacity-60" />

            <motion.div
              animate={{ x: [0, 35, -25, 0], y: [0, 30, -30, 0] }}
              transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[10%] -left-24 w-[460px] h-[460px] rounded-full blur-[125px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(245, 180, 140, 0.22) 0%, rgba(245, 180, 140, 0) 70%)",
              }}
            />

            <motion.div
              animate={{ x: [0, -40, 20, 0], y: [0, -30, 35, 0] }}
              transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[15%] -right-24 w-[420px] h-[420px] rounded-full blur-[125px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 93, 31, 0.12) 0%, rgba(255, 93, 31, 0) 70%)",
              }}
            />

            {/* Gentle breathing editorial contour curves */}
            <motion.svg
              viewBox="0 0 600 600"
              animate={{ rotate: [-6, 6, -6], scale: [1, 1.04, 1] }}
              transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
              className="hidden md:block absolute -bottom-32 -right-32 w-[620px] h-[620px] opacity-[0.09]"
              style={{ color: "var(--ink)" }}
            >
              <ellipse cx="300" cy="300" rx="260" ry="150" fill="none" stroke="currentColor" strokeWidth="0.8" />
              <ellipse cx="300" cy="300" rx="210" ry="118" fill="none" stroke="#ff5d1f" strokeWidth="0.8" strokeDasharray="6 8" />
              <ellipse cx="300" cy="300" rx="160" ry="88" fill="none" stroke="currentColor" strokeWidth="0.6" />
              <ellipse cx="300" cy="300" rx="105" ry="56" fill="none" stroke="currentColor" strokeWidth="0.6" />
            </motion.svg>
          </>
        )}

        {/* 4. CONTACT — Expanding signal pulse rings & dot grid */}
        {isContact && (
          <>
            <div className="absolute inset-0 editorial-dots-bg opacity-80" />

            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[25%] left-[15%] w-[460px] h-[460px] rounded-full blur-[125px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 93, 31, 0.14) 0%, rgba(255, 93, 31, 0) 70%)",
              }}
            />

            {/* Expanding concentric signal pulse rings */}
            {[0, 2.5, 5].map((delay) => (
              <motion.div
                key={delay}
                initial={{ scale: 0.3, opacity: 0.32 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{
                  duration: 7.5,
                  delay,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="hidden sm:block absolute bottom-[12%] left-[10%] w-64 h-64 rounded-full"
                style={{ border: "1px solid var(--accent)" }}
              />
            ))}

            {/* Right subtle rotating orbital arc */}
            <motion.svg
              viewBox="0 0 360 360"
              animate={{ rotate: -360 }}
              transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
              className="hidden lg:block absolute top-12 -right-28 w-[420px] h-[420px] opacity-[0.09]"
              style={{ color: "var(--ink)" }}
            >
              <circle cx="180" cy="180" r="150" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 12" />
              <circle cx="180" cy="180" r="105" fill="none" stroke="#ff5d1f" strokeWidth="0.8" strokeDasharray="80 280" />
            </motion.svg>
          </>
        )}

        {/* Fine Tactile Film Grain Overlay on Every Page */}
        <div className="absolute inset-0 editorial-grain" />
      </div>

      {/* Minimal Editorial Scroll Progress Line */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 pointer-events-none hidden sm:flex items-center gap-3">
        <div
          className="w-40 h-[2px] overflow-hidden rounded-full"
          style={{ backgroundColor: "var(--border-strong)" }}
        >
          <motion.div
            className="h-full origin-left"
            style={{ scaleX, backgroundColor: "var(--accent)" }}
          />
        </div>
      </div>
    </>
  );
};

export default BackgroundCanvas;
