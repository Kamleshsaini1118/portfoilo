import React from "react";
import { motion } from "framer-motion";

const TechSection = ({ showTitle = true }) => {
  const capabilities = [
    {
      group: "FRONTEND & DESKTOP",
      items: "React.js · Angular · Next.js · TypeScript · Tailwind CSS · Windows Forms",
      note: "Role-based enterprise portals, LMS dashboards, responsive UI & desktop ops apps.",
    },
    {
      group: "BACKEND & APIs",
      items: "Node.js · Express.js · GraphQL · REST APIs · JWT Auth · Webhooks",
      note: "Modular microservices, admin panels, reducing over-fetching.",
    },
    {
      group: "DATABASES",
      items: "MSSQL (Stored Procedures) · PostgreSQL · MySQL · MongoDB",
      note: "Production SPs, CRUD operations & 55+ table MySQL → PostgreSQL migrations.",
    },
    {
      group: "LANGUAGES & CS",
      items: "JavaScript (ES6+) · TypeScript · C++ · Python",
      note: "Data Structures & Algorithms (150+ solved across LeetCode & GFG).",
    },
    {
      group: "AUTOMATION & TOOLS",
      items: "n8n · Puppeteer · Git · Postman · Vercel",
      note: "Headless scraping, workflow automation, API testing & deployments.",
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
              03/
            </span>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-tight"
              style={{ color: "var(--ink)" }}
            >
              Capabilities
            </h2>
          </div>
          <span
            className="text-xs font-mono-tech uppercase tracking-wider"
            style={{ color: "var(--ink-muted)" }}
          >
            Production Stack
          </span>
        </div>
      )}

      <div className="divide-y" style={{ borderColor: "var(--border)" }}>
        {capabilities.map((cap, idx) => (
          <motion.div
            key={cap.group}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
            style={{ borderColor: "var(--border)" }}
          >
            <h3
              className="md:col-span-3 font-mono-tech text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              {cap.group}
            </h3>
            <p
              className="md:col-span-5 font-display text-base sm:text-lg font-medium"
              style={{ color: "var(--ink)" }}
            >
              {cap.items}
            </p>
            <p
              className="md:col-span-4 text-sm leading-relaxed"
              style={{ color: "var(--ink-muted)" }}
            >
              {cap.note}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TechSection;
