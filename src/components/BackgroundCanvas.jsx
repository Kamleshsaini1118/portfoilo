import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLocation } from "react-router-dom";

const BackgroundCanvas = () => {
  const { pathname } = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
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
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden contain-strict"
      >
        {/* 1. HOME — Drafting grid, GPU soft radial orbs (NO CSS filter:blur!), slow rotating compass ring & dots */}
        {isHome && (
          <>
            <div className="absolute inset-0 editorial-grid-bg" />

            <div
              className="ambient-orb ambient-orb-1 -top-40 -left-32 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 93, 31, 0.14) 0%, rgba(255, 93, 31, 0.05) 35%, rgba(255, 93, 31, 0) 68%)",
              }}
            />

            <div
              className="ambient-orb ambient-orb-2 top-[22%] -right-40 w-[480px] h-[480px] sm:w-[640px] sm:h-[640px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(245, 180, 140, 0.2) 0%, rgba(245, 180, 140, 0.06) 38%, rgba(245, 180, 140, 0) 70%)",
              }}
            />

            <div
              className="ambient-orb ambient-orb-3 bottom-[4%] left-[20%] w-[440px] h-[440px] sm:w-[580px] sm:h-[580px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 93, 31, 0.09) 0%, rgba(255, 93, 31, 0.03) 40%, rgba(255, 93, 31, 0) 70%)",
              }}
            />

            <svg
              viewBox="0 0 400 400"
              className="hidden md:block absolute -top-24 -right-24 w-[520px] h-[520px] opacity-[0.09] ambient-spin-slow"
              style={{ color: "var(--ink)" }}
            >
              <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 10" />
              <circle cx="200" cy="200" r="138" fill="none" stroke="currentColor" strokeWidth="0.6" />
              <circle cx="200" cy="200" r="90" fill="none" stroke="#ff5d1f" strokeWidth="0.8" strokeDasharray="2 6" />
              <line x1="200" y1="8" x2="200" y2="392" stroke="currentColor" strokeWidth="0.5" />
              <line x1="8" y1="200" x2="392" y2="200" stroke="currentColor" strokeWidth="0.5" />
            </svg>

            {[
              { top: "18%", left: "12%", size: 6, delay: "0s" },
              { top: "64%", left: "8%", size: 4, delay: "1.2s" },
              { top: "42%", left: "48%", size: 5, delay: "0.6s" },
              { top: "74%", left: "84%", size: 6, delay: "0.4s" },
              { top: "24%", left: "72%", size: 4, delay: "1.8s" },
            ].map((dot, i) => (
              <span
                key={i}
                className="absolute rounded-full ambient-float-dot"
                style={{
                  top: dot.top,
                  left: dot.left,
                  width: dot.size,
                  height: dot.size,
                  animationDelay: dot.delay,
                  backgroundColor: i % 2 === 0 ? "var(--accent)" : "var(--ink-subtle)",
                }}
              />
            ))}
          </>
        )}

        {/* 2. WORK / PROJECTS — Blueprint dot-matrix, GPU scan line & floating wireframe blocks */}
        {isWork && (
          <>
            <div className="absolute inset-0 editorial-dots-bg" />

            <div
              className="ambient-orb ambient-orb-2 -top-28 right-[8%] w-[520px] h-[520px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 93, 31, 0.12) 0%, rgba(255, 93, 31, 0.04) 40%, rgba(255, 93, 31, 0) 70%)",
              }}
            />

            <div
              className="ambient-orb ambient-orb-1 bottom-0 -left-32 w-[480px] h-[480px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(245, 180, 140, 0.15) 0%, rgba(245, 180, 140, 0.04) 42%, rgba(245, 180, 140, 0) 70%)",
              }}
            />

            <div
              className="absolute left-0 right-0 h-[1px] ambient-scanline"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255, 93, 31, 0.28) 50%, transparent 100%)",
              }}
            />

            <div
              className="hidden md:block absolute top-[22%] right-[6%] w-40 h-40 rounded-2xl opacity-[0.1] ambient-float-card"
              style={{ border: "1px solid var(--ink)" }}
            />
            <div
              className="hidden md:block absolute bottom-[22%] left-[5%] w-28 h-28 rounded-xl opacity-[0.16] ambient-float-card-alt"
              style={{ border: "1px dashed var(--accent)" }}
            />
          </>
        )}

        {/* 3. ABOUT / EXPERIENCE / SKILLS — Flowing contour waves & calm warm glow */}
        {isAbout && (
          <>
            <div className="absolute inset-0 editorial-grid-bg opacity-60" />

            <div
              className="ambient-orb ambient-orb-1 top-[8%] -left-32 w-[560px] h-[560px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(245, 180, 140, 0.18) 0%, rgba(245, 180, 140, 0.06) 40%, rgba(245, 180, 140, 0) 70%)",
              }}
            />

            <div
              className="ambient-orb ambient-orb-2 bottom-[10%] -right-32 w-[520px] h-[520px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 93, 31, 0.1) 0%, rgba(255, 93, 31, 0.03) 42%, rgba(255, 93, 31, 0) 70%)",
              }}
            />

            <svg
              viewBox="0 0 600 600"
              className="hidden md:block absolute -bottom-32 -right-32 w-[620px] h-[620px] opacity-[0.09] ambient-breathe"
              style={{ color: "var(--ink)" }}
            >
              <ellipse cx="300" cy="300" rx="260" ry="150" fill="none" stroke="currentColor" strokeWidth="0.8" />
              <ellipse cx="300" cy="300" rx="210" ry="118" fill="none" stroke="#ff5d1f" strokeWidth="0.8" strokeDasharray="6 8" />
              <ellipse cx="300" cy="300" rx="160" ry="88" fill="none" stroke="currentColor" strokeWidth="0.6" />
              <ellipse cx="300" cy="300" rx="105" ry="56" fill="none" stroke="currentColor" strokeWidth="0.6" />
            </svg>
          </>
        )}

        {/* 4. CONTACT — Expanding signal pulse rings & dot grid */}
        {isContact && (
          <>
            <div className="absolute inset-0 editorial-dots-bg opacity-80" />

            <div
              className="ambient-orb ambient-orb-3 top-[22%] left-[12%] w-[520px] h-[520px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 93, 31, 0.12) 0%, rgba(255, 93, 31, 0.04) 40%, rgba(255, 93, 31, 0) 70%)",
              }}
            />

            {[0, 2.5, 5].map((delay) => (
              <span
                key={delay}
                className="hidden sm:block absolute bottom-[12%] left-[10%] w-64 h-64 rounded-full ambient-pulse-ring"
                style={{
                  border: "1px solid var(--accent)",
                  animationDelay: `${delay}s`,
                }}
              />
            ))}

            <svg
              viewBox="0 0 360 360"
              className="hidden lg:block absolute top-12 -right-28 w-[420px] h-[420px] opacity-[0.09] ambient-spin-reverse"
              style={{ color: "var(--ink)" }}
            >
              <circle cx="180" cy="180" r="150" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 12" />
              <circle cx="180" cy="180" r="105" fill="none" stroke="#ff5d1f" strokeWidth="0.8" strokeDasharray="80 280" />
            </svg>
          </>
        )}
      </div>

      {/* Minimal Editorial Scroll Progress Line */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 pointer-events-none hidden sm:flex items-center gap-3">
        <div
          className="w-40 h-[2px] overflow-hidden rounded-full"
          style={{ backgroundColor: "var(--border-strong)" }}
        >
          <motion.div
            className="h-full origin-left will-change-transform"
            style={{ scaleX, backgroundColor: "var(--accent)" }}
          />
        </div>
      </div>
    </>
  );
};

export default BackgroundCanvas;
