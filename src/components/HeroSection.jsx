import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const HeroSection = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="min-h-[calc(100vh-80px)] flex flex-col justify-between py-6 sm:py-10 relative">
      {/* Top Editorial Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className="font-display text-lg sm:text-xl font-medium"
            style={{ color: "var(--accent)" }}
          >
            01/
          </span>
          <span
            className="text-xs sm:text-sm font-mono-tech uppercase tracking-wider"
            style={{ color: "var(--ink-muted)" }}
          >
            Jaipur, India · NIT Hamirpur
          </span>
        </div>

        <div
          className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider"
          style={{ color: "var(--ink-muted)" }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          Available for work · 2026
        </div>
      </div>

      {/* Main Asymmetric Editorial Composition */}
      <div className="my-10 sm:my-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-end">
        {/* Left: Giant Display Type */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8 space-y-2"
        >
          <h1
            className="font-display font-medium uppercase leading-[0.88] tracking-[-0.04em] text-[clamp(3.2rem,8.8vw,7.6rem)]"
            style={{ color: "var(--ink)" }}
          >
            <span className="block">Fullstack</span>
            <span className="block">
              Developer<span style={{ color: "var(--accent)" }}>.</span>
            </span>
          </h1>

          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row sm:items-end gap-6 sm:gap-10">
            <div>
              <p
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight uppercase"
                style={{ color: "var(--ink)" }}
              >
                Kamlesh Saini
              </p>
              <p
                className="text-xs sm:text-sm font-mono-tech uppercase tracking-wider mt-1"
                style={{ color: "var(--ink-muted)" }}
              >
                Angular · React · Next.js · Node · PostgreSQL
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/work"
                className="px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--bg)",
                }}
              >
                Explore Work <FaArrowRight size={12} />
              </Link>
              <a
                href="https://drive.google.com/file/d/1K9LYIjx1HSWdOu6dxmbLqM27TkaPZj_A/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full text-sm font-medium transition-colors"
                style={{
                  border: "1px solid var(--border-strong)",
                  color: "var(--ink)",
                }}
              >
                Resume ↗
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Draggable Portrait Card (inspired by douglus.site DRAG ME) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 flex flex-col items-start lg:items-end"
        >
          <div className="relative select-none">
            {/* Subtle background offset stack */}
            <div
              className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl pointer-events-none"
              style={{
                backgroundColor: "var(--bg-elevated)",
                border: "1px solid var(--border)",
              }}
            />
            <div
              className="absolute inset-0 -translate-x-1.5 -translate-y-1.5 rounded-2xl pointer-events-none opacity-60"
              style={{
                border: "1px solid var(--accent)",
              }}
            />

            <motion.div
              drag
              dragSnapToOrigin
              dragElastic={0.25}
              whileHover={{ rotate: -1.5, scale: 1.02 }}
              whileDrag={{ scale: 1.05, rotate: 2, cursor: "grabbing" }}
              className="relative w-60 h-72 sm:w-68 sm:h-80 rounded-2xl overflow-hidden cursor-grab shadow-xl"
              style={{
                backgroundColor: "var(--bg-elevated)",
                border: "1px solid var(--border-strong)",
              }}
            >
              {!imgError ? (
                <img
                  src="/dp.jpg"
                  alt="Kamlesh Saini"
                  draggable={false}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div
                  className="w-full h-full flex flex-col items-center justify-center font-condensed font-bold text-7xl tracking-tight"
                  style={{ color: "var(--ink)" }}
                >
                  KS<span style={{ color: "var(--accent)" }}>.</span>
                </div>
              )}

              {/* Subtle DRAG ME corner label */}
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#0a0a0a]/85 text-[#fefff8] font-mono-tech text-[10px] uppercase tracking-widest">
                Drag me
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Statement Line */}
      <div className="pt-6 editorial-border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p
          className="text-sm sm:text-base max-w-2xl leading-relaxed"
          style={{ color: "var(--ink-muted)" }}
        >
          → I build role-based enterprise portals, resilient Node.js APIs, and
          production database migrations — turning complex workflows into calm,
          fast web experiences.
        </p>

        <div
          className="flex items-center gap-6 text-xs font-mono-tech uppercase tracking-wider shrink-0"
          style={{ color: "var(--ink-subtle)" }}
        >
          <span>8.5 CGPA · NIT Hamirpur</span>
          <span>150+ DSA</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
