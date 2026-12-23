import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import HeroSection from "../components/HeroSection";
import ShowcaseSection from "../components/ShowcaseSection";
import PageWrapper from "../components/PageWrapper";

const Home = () => {
  const stackWords = [
    { label: "FRONTEND", accent: false },
    { label: "BACKEND", accent: false },
    { label: "FULLSTACK", accent: true },
    { label: "SYSTEMS", accent: false },
  ];

  const featuredJson = `{
  "production_apps": 4,
  "lms_portals": ["Dealer", "Trainer", "Head Office"],
  "databases": ["MSSQL SPs", "PostgreSQL", "MySQL"],
  "tables_migrated": "55+",
  "apis_integrated": "30–40 REST + GraphQL",
  "manual_effort_cut": "~40%",
  "brands": ["Jawa", "Yezdi", "BSA"]
}`;

  return (
    <PageWrapper className="pt-20 pb-0 px-0">
      {/* 01/ Hero */}
      <div className="px-5 sm:px-8 md:px-12 lg:px-16">
        <HeroSection />
      </div>

      {/* 02/ Expertise Statement + Stacked Words */}
      <section className="px-5 sm:px-8 md:px-12 lg:px-16 py-24 sm:py-32 editorial-border-t">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="flex items-start gap-4">
              <span
                className="font-display text-lg sm:text-xl font-medium shrink-0"
                style={{ color: "var(--accent)" }}
              >
                02/
              </span>
              <p
                className="text-sm sm:text-base font-medium uppercase tracking-wide leading-relaxed max-w-sm"
                style={{ color: "var(--ink)" }}
              >
                I engineer the infrastructure and interfaces behind seamless
                enterprise digital experiences.
              </p>
            </div>

            {/* Minimal geometric emblem pair */}
            <div className="flex items-center gap-4 pl-10">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--border)" }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ border: "2px solid var(--ink)" }}
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                </div>
              </div>

              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center font-mono-tech text-xs font-semibold"
                style={{ backgroundColor: "var(--accent)", color: "#fefff8" }}
              >
                {"{ }"}
              </div>
            </div>

            <div className="pl-10 pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-l-2xl rounded-r-none text-sm font-medium transition-all hover:gap-4"
                style={{
                  border: "1px solid var(--border-strong)",
                  color: "var(--ink)",
                }}
              >
                More About Me <FaArrowRight size={12} />
              </Link>
            </div>
          </motion.div>

          <div className="lg:col-span-7 flex flex-col items-start lg:items-end">
            {stackWords.map((item, idx) => (
              <motion.span
                key={item.label}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="font-display font-bold uppercase leading-[0.84] tracking-[-0.03em] text-[clamp(3.1rem,8.4vw,7.4rem)] select-none"
                style={{ color: item.accent ? "var(--accent)" : "var(--ink)" }}
              >
                {item.label}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* 03/ Flagship Production Work Preview (UI + Raw Data Artifact) */}
      <section className="px-5 sm:px-8 md:px-12 lg:px-16 py-24 sm:py-32 editorial-border-t">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <span
                className="font-display text-lg sm:text-xl font-medium"
                style={{ color: "var(--accent)" }}
              >
                03/
              </span>
              <span
                className="font-mono-tech text-xs uppercase tracking-widest"
                style={{ color: "var(--ink-muted)" }}
              >
                Flagship Production Work
              </span>
            </div>

            <h2
              className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[0.98]"
              style={{ color: "var(--ink)" }}
            >
              Enterprise Portals &amp; API Migrations
            </h2>

            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: "var(--ink-muted)" }}
            >
              From a multi-role Motorcycle Accessories Portal for{" "}
              <strong style={{ color: "var(--ink)" }}>Jawa, Yezdi &amp; BSA</strong>{" "}
              to migrating 55+ MySQL tables into PostgreSQL and introducing
              GraphQL APIs at{" "}
              <strong style={{ color: "var(--ink)" }}>Acolyte Technologies</strong>.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/work"
                className="px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                style={{ backgroundColor: "var(--ink)", color: "var(--bg)" }}
              >
                View All Work <FaArrowRight size={12} />
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-5"
          >
            {/* Visual Feature Card */}
            <div
              className="md:col-span-7 p-7 sm:p-8 rounded-2xl flex flex-col justify-between min-h-[280px]"
              style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--border)" }}
            >
              <div className="flex items-center justify-between text-xs font-mono-tech uppercase tracking-wider">
                <span style={{ color: "var(--accent)" }}>LoadInfoTech · 2026</span>
                <span style={{ color: "var(--ink-muted)" }}>Angular / TS</span>
              </div>

              <div className="my-8">
                <h3
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mb-3"
                  style={{ color: "var(--ink)" }}
                >
                  Accessories Portal — Jawa, Yezdi, BSA
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Role-based workflows for Dealer, Vendor, and Company accounts
                  covering catalog, orders, cancellations, refunds &amp; returns
                  across 30–40 integrated REST APIs.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-[11px] font-mono-tech">
                {["Dealer", "Vendor", "Company", "Lazy Loading", "REST APIs"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full"
                    style={{ border: "1px solid var(--border-strong)", color: "var(--ink)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Raw JSON Impact Snapshot (echoing douglus.site's JSON payload proof) */}
            <div className="md:col-span-5 p-6 sm:p-7 rounded-2xl bg-[#111113] text-[#f4f1ea] border border-white/10 flex flex-col justify-between min-h-[280px]">
              <div className="flex items-center justify-between text-[11px] font-mono-tech text-white/50">
                <span>impact_snapshot.json</span>
                <span className="text-[#ff5d1f]">2025–2026</span>
              </div>

              <pre className="font-mono-tech text-xs leading-relaxed overflow-x-auto text-[#fee9ce]/90 my-6">
                <code>{featuredJson}</code>
              </pre>

              <p className="text-[11px] font-mono-tech text-white/45">
                — Real production metrics across LoadInfoTech &amp; Acolyte.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 04/ Interactive Tabbed Project Switcher + Skills Marquee */}
      <ShowcaseSection />

      {/* 05/ Oversized Wordmark + Smooth Gradient Band into Black Outro
      <section className="pt-16 editorial-border-t overflow-hidden">
        <div className="px-5 sm:px-8 md:px-12 lg:px-16 pb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <span
              className="font-display text-lg font-medium"
              style={{ color: "var(--accent)" }}
            >
              05/
            </span>
            <p
              className="text-sm sm:text-base max-w-sm sm:text-right"
              style={{ color: "var(--ink-muted)" }}
            >
              Full Stack Developer + Problem Solver — crafting reliable systems
              for real-world products.
            </p>
          </div>

          <h2
            className="font-display font-semibold uppercase tracking-[-0.04em] leading-[0.82] text-[clamp(4rem,16vw,15rem)] select-none"
            style={{ color: "var(--ink)" }}
          >
            Kamlesh
          </h2>
        </div>

        <div
          className="h-32 sm:h-48 w-full"
          style={{
            background:
              "linear-gradient(180deg, var(--bg) 0%, #f5c9b0 34%, #ff5d1f 68%, #0a0a0a 100%)",
          }}
        />
      </section> */}
    </PageWrapper>
  );
};

export default Home;
