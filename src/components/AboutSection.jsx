import React, { useState } from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";

const AboutSection = () => {
  const [imgError, setImgError] = useState(false);

  const stats = [
    { value: 20, suffix: "+", label: "Projects Built" },
    { value: 150, suffix: "+", label: "DSA Solved" },
    { value: 55, suffix: "+", label: "Tables Migrated" },
  ];

  return (
    <section className="py-8 sm:py-12">
      {/* Header */}
      <div className="pb-10 editorial-border-b flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span
            className="font-mono-tech text-xs uppercase tracking-widest block mb-3"
            style={{ color: "var(--accent)" }}
          >
            01/ Kamlesh Saini
          </span>
          <h1
            className="font-display font-medium uppercase leading-[0.88] tracking-[-0.04em] text-[clamp(3rem,8vw,6.8rem)]"
            style={{ color: "var(--ink)" }}
          >
            Hi There<span style={{ color: "var(--accent)" }}>.</span>
          </h1>
        </div>
        <p
          className="text-xs sm:text-sm font-mono-tech uppercase tracking-wider"
          style={{ color: "var(--ink-muted)" }}
        >
          NIT Hamirpur · Batch 2022–2024 · CGPA 8.5
        </p>
      </div>

      {/* Main Split */}
      <div className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <div
            className="aspect-[4/5] max-w-md rounded-2xl overflow-hidden"
            style={{
              backgroundColor: "var(--bg-elevated)",
              border: "1px solid var(--border)",
            }}
          >
            {!imgError ? (
              <img
                src="/dp.jpg"
                alt="Kamlesh Saini"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center font-condensed font-bold text-8xl"
                style={{ color: "var(--ink)" }}
              >
                KS<span style={{ color: "var(--accent)" }}>.</span>
              </div>
            )}
          </div>
          <p
            className="mt-3 text-xs font-mono-tech uppercase tracking-wider"
            style={{ color: "var(--ink-subtle)" }}
          >
            — Jaipur, India
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-8"
        >
          <p
            className="font-display text-2xl sm:text-3xl font-medium leading-snug tracking-tight"
            style={{ color: "var(--ink)" }}
          >
            I’m a Full Stack Software Developer focused on building reliable
            enterprise portals, clean APIs, and fast web interfaces.
          </p>

          <p
            className="text-base leading-relaxed"
            style={{ color: "var(--ink-muted)" }}
          >
            I completed my postgraduate degree at the{" "}
            <strong style={{ color: "var(--ink)" }}>
              National Institute of Technology (NIT) Hamirpur
            </strong>{" "}
            (2022–2024) with an 8.5 CGPA. Over the past year in production, I’ve
            built multi-role Angular portals, refactored Node.js &amp; Express
            backends, migrated 55+ MySQL tables to PostgreSQL, and introduced
            GraphQL endpoints for real-world products.
          </p>

          <p
            className="text-base leading-relaxed"
            style={{ color: "var(--ink-muted)" }}
          >
            Outside of work, I sharpen problem-solving in C++ across LeetCode
            and explore workflow automation with n8n and Puppeteer.
          </p>

          {/* Clean Hairline Numeric Strip */}
          <div className="pt-8 editorial-border-t grid grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p
                  className="font-display text-4xl sm:text-5xl font-semibold tracking-tight"
                  style={{ color: "var(--ink)" }}
                >
                  <CountUp start={0} end={stat.value} duration={2.2} enableScrollSpy scrollSpyOnce />
                  <span style={{ color: "var(--accent)" }}>{stat.suffix}</span>
                </p>
                <p
                  className="mt-1 text-xs font-mono-tech uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
