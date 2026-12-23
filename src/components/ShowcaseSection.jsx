import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const SHOWCASE_PROJECTS = [
  {
    id: "accessories",
    tab: "Accessories",
    badge: "LoadInfoTech · Angular",
    title: "Accessories Portal",
    subtitle: "Jawa, Yezdi & BSA — multi-role catalog, orders, refunds & returns.",
    stats: [
      { label: "Roles", value: "3" },
      { label: "REST APIs", value: "30–40" },
      { label: "Brands", value: "3" },
    ],
    modules: ["Dealer Portal", "Vendor Listing", "Company Console", "Refunds & Returns"],
  },
  {
    id: "lms",
    tab: "LMS Portal",
    badge: "LoadInfoTech · 3 Portals",
    title: "LMS Training Portal",
    subtitle: "Employee & technician training with batches, assessments & gap reports.",
    stats: [
      { label: "Portals", value: "3" },
      { label: "Brands", value: "3" },
      { label: "Reports", value: "7+" },
    ],
    modules: ["Dealer Manpower", "Trainer Batches", "Assessment Reports", "HO Analytics"],
  },
  {
    id: "bjp",
    tab: "BJP Office",
    badge: "LoadInfoTech · WinForms + MSSQL",
    title: "BJP State Office App",
    subtitle: "Procurement, inventory, invoices/challans & utilities powered by MSSQL SPs.",
    stats: [
      { label: "Modules", value: "17+" },
      { label: "Database", value: "MSSQL" },
      { label: "Logic", value: "SPs" },
    ],
    modules: ["Raise PO", "Stock Report", "Invoices & Challans", "Utility Reminders"],
  },
];

const SKILLS_STRIP = [
  "Angular",
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "GraphQL",
  "PostgreSQL",
  "MSSQL SPs",
  "MongoDB",
  "Windows Forms",
  "n8n",
];

const ShowcaseSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SHOWCASE_PROJECTS[activeIndex];

  return (
    <section className="editorial-border-t overflow-hidden">
      {/* Main Split Interactive Showcase */}
      <div className="px-5 sm:px-8 md:px-12 lg:px-16 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span
                className="font-display text-lg sm:text-xl font-medium"
                style={{ color: "var(--accent)" }}
              >
                04/
              </span>
              <span
                className="font-mono-tech text-xs uppercase tracking-widest"
                style={{ color: "var(--ink-muted)" }}
              >
                Interactive Preview
              </span>
            </div>

            <h2
              className="font-display font-bold tracking-[-0.03em] leading-[1.02] text-[clamp(2.4rem,4.6vw,4.1rem)]"
              style={{ color: "var(--ink)" }}
            >
              Hi, I’m Kamlesh.
              <br />I build things that{" "}
              <span style={{ color: "var(--accent)" }}>hold up.</span>
            </h2>

            <p
              className="text-base sm:text-lg leading-relaxed max-w-md"
              style={{ color: "var(--ink-muted)" }}
            >
              Full Stack Developer and Problem Solver, crafting reliable systems
              for real-world products.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="px-7 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                style={{ backgroundColor: "var(--accent)", color: "#fefff8" }}
              >
                Let’s talk <FaArrowRight size={12} />
              </Link>
              <Link
                to="/work"
                className="px-6 py-3.5 rounded-full text-sm font-medium transition-colors"
                style={{
                  border: "1px solid var(--border-strong)",
                  color: "var(--ink)",
                }}
              >
                See all projects
              </Link>
            </div>
          </motion.div>

          {/* Right: Starburst Accent + Tabbed Project Switcher Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 relative"
          >
            {/* Slowly Spinning Geometric Starburst Accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="showcase-star hidden sm:block absolute -top-9 -right-6 w-20 h-20 z-10 pointer-events-none"
            >
              <path
                fill="#ff5d1f"
                d="M50 0L60 38L100 50L60 62L50 100L40 62L0 50L40 38Z"
              />
            </svg>

            <div
              className="rounded-[28px] p-5 sm:p-7 relative"
              style={{
                backgroundColor: "var(--bg-elevated)",
                border: "1px solid var(--border-strong)",
              }}
            >
              {/* Tab Buttons with Framer Motion shared active pill */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                {SHOWCASE_PROJECTS.map((proj, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={isActive}
                      className="relative py-3 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap overflow-hidden text-ellipsis"
                      style={{
                        color: isActive ? "#fefff8" : "var(--ink)",
                        border: isActive
                          ? "1px solid var(--accent)"
                          : "1px solid var(--border-strong)",
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="showcaseActiveTab"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-xl -z-0"
                          style={{ backgroundColor: "var(--ink)" }}
                        />
                      )}
                      <span
                        className="relative z-10"
                        style={{ color: isActive ? "var(--bg)" : "var(--ink)" }}
                      >
                        {proj.tab}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Project Preview Surface */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Visual Architectural Preview Box */}
                  <div className="rounded-2xl bg-[#111113] text-[#fee9ce] p-5 sm:p-6 border border-white/10">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10 text-[11px] font-mono-tech">
                      <span className="flex items-center gap-2 text-white/60">
                        <span className="w-2 h-2 rounded-full bg-[#ff5d1f]" />
                        {active.badge}
                      </span>
                      <span className="text-[#ff5d1f]">0{activeIndex + 1} / 03</span>
                    </div>

                    {/* Key Metrics Row */}
                    <div className="grid grid-cols-3 gap-4 py-6">
                      {active.stats.map((s) => (
                        <div key={s.label}>
                          <p className="font-condensed font-bold text-3xl sm:text-4xl text-[#fee9ce] leading-none">
                            {s.value}
                          </p>
                          <p className="mt-1 text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-wider text-white/50">
                            {s.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Module Chips */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {active.modules.map((m) => (
                        <span
                          key={m}
                          className="px-3 py-1.5 rounded-lg text-[11px] font-mono-tech bg-white/5 border border-white/10 text-[#fee9ce]/90"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Caption */}
                  <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                      <h3
                        className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
                        style={{ color: "var(--ink)" }}
                      >
                        {active.title}
                      </h3>
                      <p
                        className="text-sm sm:text-base mt-1"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {active.subtitle}
                      </p>
                    </div>
                    <Link
                      to="/work"
                      className="text-xs font-mono-tech uppercase tracking-wider shrink-0 inline-flex items-center gap-1.5 hover:text-[#ff5d1f] transition-colors"
                      style={{ color: "var(--ink)" }}
                    >
                      Inspect <FaArrowRight size={10} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Bleed GPU Infinite Skills Marquee Strip */}
      <div className="bg-[#111113] text-[#fee9ce] py-5 sm:py-6 overflow-hidden border-y border-white/10 select-none">
        <div className="showcase-marquee flex w-max items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-10 sm:gap-14 pr-10 sm:pr-14"
            >
              {SKILLS_STRIP.map((skill) => (
                <span
                  key={`${dup}-${skill}`}
                  className="font-display font-bold text-2xl sm:text-3xl tracking-tight whitespace-nowrap flex items-center gap-10 sm:gap-14"
                >
                  <span>{skill}</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5d1f] inline-block" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
