import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const AchivementSection = () => {
  const achievements = [
    {
      index: "01",
      title: "Oracle Cloud Data Science Professional 2025",
      category: "Certification",
      desc: "Earned Oracle Cloud Infrastructure (OCI) 2025 Data Science Professional Certification alongside C++ credentials.",
      url: "https://drive.google.com/drive/u/0/folders/1MjofasEjtJpmvH4H1A7FgEUc-sLFrF8O",
      linkLabel: "View Certificates",
    },
    {
      index: "02",
      title: "150+ Data Structures & Algorithms Solved",
      category: "Problem Solving",
      desc: "Solved 150+ algorithmic problems across LeetCode, GeeksforGeeks, and CodeStudio in C++ and JavaScript.",
      url: "https://leetcode.com/u/Kamlesh_7418/",
      linkLabel: "LeetCode Profile",
    },
    {
      index: "03",
      title: "HackerRank JavaScript (Basics) Certificate",
      category: "Certification",
      desc: "Verified proficiency in core JavaScript fundamentals, async operations, scope, closures, and problem-solving.",
      url: "https://www.hackerrank.com/certificates/6f3923b29d64",
      linkLabel: "Verify Certificate",
    },
    {
      index: "04",
      title: "Frontend Mastery Training — NamasteDev",
      category: "Advanced Skills",
      desc: "Deep dive into React internals, JavaScript engine execution, web performance, and machine coding.",
      url: "https://namastedev.com/kamleshsaini1345",
      linkLabel: "NamasteDev Profile",
    },
  ];

  return (
    <section className="py-12 sm:py-16 editorial-border-t">
      <div className="mb-10 flex items-baseline justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className="font-display text-lg font-medium"
            style={{ color: "var(--accent)" }}
          >
            04/
          </span>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-tight"
            style={{ color: "var(--ink)" }}
          >
            Recognitions
          </h2>
        </div>
        <span
          className="text-xs font-mono-tech uppercase tracking-wider"
          style={{ color: "var(--ink-muted)" }}
        >
          Credentials &amp; Milestones
        </span>
      </div>

      <div className="divide-y" style={{ borderColor: "var(--border)" }}>
        {achievements.map((ach, idx) => (
          <motion.div
            key={ach.index}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="md:col-span-2 flex items-center gap-3 text-xs font-mono-tech uppercase">
              <span style={{ color: "var(--accent)" }}>{ach.index}</span>
              <span style={{ color: "var(--ink-subtle)" }}>{ach.category}</span>
            </div>

            <div className="md:col-span-7 space-y-1.5">
              <h3
                className="font-display text-xl sm:text-2xl font-semibold tracking-tight"
                style={{ color: "var(--ink)" }}
              >
                {ach.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                {ach.desc}
              </p>
            </div>

            <div className="md:col-span-3 md:text-right">
              <a
                href={ach.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider hover:text-[#ff5d1f] transition-colors"
                style={{ color: "var(--ink)" }}
              >
                {ach.linkLabel} <FaExternalLinkAlt size={10} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AchivementSection;
