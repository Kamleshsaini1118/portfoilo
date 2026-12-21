import React from "react";
import { motion } from "framer-motion";

const ExperienceSection = ({ showTitle = true }) => {
  const experiences = [
    {
      role: "Frontend Developer",
      company: "LoadInfoTech Solutions",
      location: "Jaipur, India",
      period: "May 2026 – Present",
      type: "Full-Time",
      project: "Accessories Portal, LMS Portal (3 Roles) & BJP State Office App",
      bullets: [
        "Built a role-based Motorcycle Accessories Portal in Angular for Jawa, Yezdi, and BSA brands (Dealer, Vendor, Company) integrating 30–40 REST APIs with lazy loading.",
        "Developed a 3-portal LMS Training platform for Jawa, Yezdi & BSA employee training — Dealer (Manpower List, Workshop Manual), Trainer (Eligible Candidates, Create Batch, Batch/Assessment Reports, Plan vs Actual), and Head Office (Manpower RAT, Region/State Wise Status).",
        "Worked on the BJP State Office Windows Forms & operations application covering products, categories, orders, inventory, Fixed Assets, Food Packets, Raise PO, Purchase, Goods Return, Quotation, Distribution, Issue Goods, Damage, Invoices/Challans, and Utility Expenses/Reminders.",
        "Authored MSSQL CRUD queries and production-level Stored Procedures (SPs) powering reporting and inventory transactions.",
      ],
      tech: ["Angular", "TypeScript", "Windows Forms", "MSSQL", "Stored Procedures", "REST APIs"],
    },
    {
      role: "Full Stack Developer – Intern",
      company: "Acolyte Technologies Pvt. Ltd.",
      location: "Jaipur, India",
      period: "Nov 2025 – Apr 2026",
      type: "Internship",
      project: "Acolyte Living & Smartflo Tech Admin",
      bullets: [
        "Delivered UI enhancements and resolved frontend bugs in Next.js for Acolyte Living.",
        "Led a MySQL → PostgreSQL migration across 55+ tables with refactored backend controllers.",
        "Introduced GraphQL APIs alongside REST endpoints to reduce over-fetching across key modules.",
        "Built a Node.js/Express Admin Panel for Smartflo Tech automating workflows for 200–300 agents (~40% less manual effort).",
      ],
      tech: ["Next.js", "PostgreSQL", "GraphQL", "Node.js", "Express.js", "MySQL", "MongoDB"],
    },
  ];

  return (
    <section className="py-12 sm:py-16 editorial-border-t">
      {showTitle && (
        <div className="mb-10 flex items-baseline justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="font-display text-lg font-medium"
              style={{ color: "var(--accent)" }}
            >
              02/
            </span>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-tight"
              style={{ color: "var(--ink)" }}
            >
              Experience
            </h2>
          </div>
          <span
            className="text-xs font-mono-tech uppercase tracking-wider"
            style={{ color: "var(--ink-muted)" }}
          >
            2025 – 2026
          </span>
        </div>
      )}

      <div className="divide-y" style={{ borderColor: "var(--border)" }}>
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="lg:col-span-4 space-y-1.5">
              <p
                className="font-mono-tech text-xs uppercase tracking-wider"
                style={{ color: "var(--accent)" }}
              >
                {exp.period}
              </p>
              <h3
                className="font-display text-2xl font-semibold tracking-tight"
                style={{ color: "var(--ink)" }}
              >
                {exp.company}
              </h3>
              <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
                {exp.role} · {exp.type}
              </p>
              <p
                className="text-xs font-mono-tech"
                style={{ color: "var(--ink-subtle)" }}
              >
                {exp.location}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <p
                className="text-sm font-medium"
                style={{ color: "var(--ink)" }}
              >
                Key Project:{" "}
                <span className="font-mono-tech text-xs" style={{ color: "var(--accent)" }}>
                  {exp.project}
                </span>
              </p>

              <ul className="space-y-2.5">
                {exp.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="text-sm leading-relaxed flex items-start gap-2.5"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    <span style={{ color: "var(--accent)" }}>→</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono-tech"
                    style={{ border: "1px solid var(--border-strong)", color: "var(--ink)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
