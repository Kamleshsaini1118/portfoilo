import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaTimes, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const ProjectSection = ({ showTitle = true }) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const productionWork = [
    {
      index: "01",
      title: "Accessories Portal — Jawa, Yezdi & BSA",
      company: "LoadInfoTech Solutions",
      period: "May 2026 – Present",
      role: "Frontend Developer",
      summary:
        "Role-based Motorcycle Accessories Portal in Angular supporting Dealer, Vendor, and Company dashboards across browsing, listing, ordering, cancellations, refunds, and returns.",
      highlights: [
        "Integrated 30–40 REST APIs with lazy loading and ngx-toastr feedback.",
        "Built fully responsive workflows across desktop, tablet, and mobile.",
      ],
      tech: ["Angular", "TypeScript", "REST APIs", "Lazy Loading"],
      artifactTitle: "portal_roles.json",
      artifact: `{
  "roles": ["Dealer", "Vendor", "Company"],
  "brands": ["Jawa", "Yezdi", "BSA"],
  "apis": "30–40 REST endpoints",
  "flows": ["Orders", "Refunds", "Returns"]
}`,
    },
    {
      index: "02",
      title: "LMS Training Portal — Jawa, Yezdi & BSA",
      company: "LoadInfoTech Solutions",
      period: "2026",
      role: "Full Stack / Frontend Developer",
      summary:
        "Multi-role Learning Management System for employee & dealer technician training across Jawa, Yezdi, and BSA brands — featuring batch creation, eligibility tracking, and multi-level reporting across three dedicated portals.",
      highlights: [
        "Dealer Portal: Manpower List and Workshop Manual access.",
        "Trainer Dashboard: Eligible Candidates, Create Batch, ASM Wise Status, Batch Training & Assessment Reports, Manpower Req vs Avl vs Trained, Summary Gap, and Plan vs Actual.",
        "Head Office Portal: Manpower Data, Manpower RAT, Summary Req vs Avl vs Gap, Region Wise & State Wise Status analytics.",
      ],
      tech: ["Angular", "TypeScript", "REST APIs", "RBAC", "Reporting"],
      artifactTitle: "lms_portals.json",
      artifact: `{
  "portals": ["Dealer", "Trainer", "Head Office"],
  "brands": ["Jawa", "Yezdi", "BSA"],
  "trainer_modules": [
    "Eligible Candidates",
    "Create Batch",
    "Assessment & Training Reports",
    "Plan vs Actual"
  ],
  "ho_analytics": ["Region Wise", "State Wise", "RAT"]
}`,
    },
    {
      index: "03",
      title: "BJP State Office Operations & Inventory App",
      company: "LoadInfoTech Solutions",
      period: "2026",
      role: "Developer & MSSQL Engineer",
      summary:
        "Windows Forms & enterprise state-office operations platform covering procurement, inventory, category/product management, vendor tracking, invoices/challans, fixed assets, and utility expenses/reminders — backed by production MSSQL stored procedures.",
      highlights: [
        "Built and maintained operational modules: Raise PO, Add Purchase, Goods Return, Quotation, Add Distribution, Issue Goods, Stock Report, Damage, Food Packets, and Fixed Assets.",
        "Implemented Category, Add Product, Add Vendor, Invoice/Challan workflows, Utility Expenses, Utility Reminders, and Reports.",
        "Authored production-level MSSQL CRUD operations and Stored Procedures (SPs) for reliable, high-integrity data processing.",
      ],
      tech: ["Windows Forms", "MSSQL", "Stored Procedures", "Inventory", "Invoices/Challans"],
      artifactTitle: "bjp_ops_modules.json",
      artifact: `{
  "platform": "Windows Forms + State Office App",
  "database": "MSSQL (CRUD + Production SPs)",
  "procurement": ["Raise PO", "Purchase", "Quotation", "Return"],
  "inventory": ["Products", "Category", "Stock", "Damage"],
  "finance_ops": ["Invoices/Challans", "Utilities", "Reports"]
}`,
    },
    {
      index: "04",
      title: "Acolyte Living & Smartflo Tech Admin",
      company: "Acolyte Technologies",
      period: "Nov 2025 – Apr 2026",
      role: "Full Stack Developer Intern",
      summary:
        "Frontend enhancements in Next.js, a critical MySQL → PostgreSQL migration across 55+ tables, GraphQL API adoption, and a Node.js admin panel serving 200–300 field agents.",
      highlights: [
        "Refactored backend controllers & migration scripts for 55+ tables.",
        "Automated service-request workflows, reducing manual coordination by ~40%.",
      ],
      tech: ["Next.js", "PostgreSQL", "GraphQL", "Node.js", "Express.js"],
      artifactTitle: "migration_metrics.json",
      artifact: `{
  "db_migration": "MySQL → PostgreSQL",
  "tables": 55,
  "api_layer": "GraphQL + REST",
  "agents": "200–300",
  "efficiency_gain": "~40% less manual ops"
}`,
    },
  ];

  const personalProjects = [
    {
      id: 1,
      num: "01",
      title: "EduLearning",
      category: "Full Stack",
      desc: "E-learning platform with structured courses, lesson progress tracking, quizzes, and user auth.",
      longDesc:
        "Built with React and TailwindCSS on the frontend and Node/Express + MongoDB on the backend. Includes course filtering, interactive video lectures, authentication, and responsive layouts.",
      img: "/project_img/p1.jpg",
      fallbackImg:
        "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=900&auto=format&fit=crop",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/Kamleshsaini1118/EduLearning",
      live: "https://edu-learning-pink.vercel.app/",
    },
    {
      id: 2,
      num: "02",
      title: "Food Delivery",
      category: "Full Stack",
      desc: "Food ordering web app with interactive menus, cart checkout, order pipeline, and seller tools.",
      longDesc:
        "Full-stack MERN application featuring JWT authentication, state management, payment-ready checkout structure, order status tracking, and a clean seller dashboard.",
      img: "/project_img/p2.jpg",
      fallbackImg:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=900&auto=format&fit=crop",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/Kamleshsaini1118/Food-Delivery",
      live: "https://food-delivery-delta-drab.vercel.app/",
    },
    {
      id: 3,
      num: "03",
      title: "Gemini AI Clone",
      category: "AI / ML",
      desc: "AI chat interface integrating Google Gemini API with prompt history and markdown rendering.",
      longDesc:
        "Direct integration with Google Gemini API featuring custom prompt handling, syntax-highlighted code blocks, markdown formatting, and persistent conversation state.",
      img: "/project_img/p5.jpg",
      fallbackImg:
        "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=900&auto=format&fit=crop",
      tech: ["React", "Gemini API", "JavaScript"],
      github: "https://github.com/Kamleshsaini1118/Gemini-Clone",
      live: "https://gemini-clone-three-mu.vercel.app/",
    },
    {
      id: 4,
      num: "04",
      title: "Cab Booking (Uber Clone)",
      category: "Full Stack",
      desc: "Ride-hailing system exploring driver matching, trip fare calculation, and live rider updates.",
      longDesc:
        "Includes socket communication architecture, geocoding integration, driver status flows, fare estimator, and a mobile-first booking UI.",
      img: "/project_img/p3.jpg",
      fallbackImg:
        "https://images.unsplash.com/photo-1556122071-e404eaedb77f?q=80&w=900&auto=format&fit=crop",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/Kamleshsaini1118/UBER/",
      live: null,
    },
    {
      id: 5,
      num: "05",
      title: "Cademy",
      category: "Full Stack",
      desc: "Course portal supporting video lectures, assignments, enrollment, and student dashboards.",
      longDesc:
        "Designed with clean Chakra UI components, authentication workflows, structured course search, and responsive student management views.",
      img: "/project_img/p4.jpg",
      fallbackImg:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=900&auto=format&fit=crop",
      tech: ["React", "ChakraUI", "Node.js", "MongoDB"],
      github: "https://github.com/Kamleshsaini1118/Cademy",
      live: null,
    },
  ];

  const categories = ["All", "Full Stack", "AI / ML"];
  const filteredPersonal =
    activeFilter === "All"
      ? personalProjects
      : personalProjects.filter((p) => p.category === activeFilter);

  return (
    <section className="py-8 sm:py-12 space-y-24 sm:space-y-32">
      {/* 01/ PRODUCTION WORK */}
      <div>
        {showTitle && (
          <div className="pb-10 editorial-border-b flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span
                className="font-mono-tech text-xs uppercase tracking-widest block mb-3"
                style={{ color: "var(--accent)" }}
              >
                01/ Production Work
              </span>
              <h1
                className="font-display font-medium uppercase leading-[0.88] tracking-[-0.04em] text-[clamp(3rem,8vw,6.8rem)]"
                style={{ color: "var(--ink)" }}
              >
                Projects
                <sup
                  className="text-xl sm:text-3xl font-mono-tech ml-2 align-super"
                  style={{ color: "var(--accent)" }}
                >
                  04
                </sup>
              </h1>
            </div>
            <p
              className="text-sm sm:text-base max-w-md leading-relaxed"
              style={{ color: "var(--ink-muted)" }}
            >
              Commercial portals, backend migrations, and workflow automation
              systems shipped in production teams.
            </p>
          </div>
        )}

        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {productionWork.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tech uppercase tracking-wider">
                  <span style={{ color: "var(--accent)" }}>{item.index} /</span>
                  <span style={{ color: "var(--ink)" }}>{item.company}</span>
                  <span style={{ color: "var(--ink-subtle)" }}>· {item.period}</span>
                </div>

                <h2
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
                  style={{ color: "var(--ink)" }}
                >
                  {item.title}
                </h2>

                <p
                  className="text-sm sm:text-base leading-relaxed max-w-2xl"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {item.summary}
                </p>

                <ul className="space-y-2 pt-1">
                  {item.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="text-sm flex items-start gap-2.5"
                      style={{ color: "var(--ink)" }}
                    >
                      <span style={{ color: "var(--accent)" }}>→</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs font-mono-tech"
                      style={{
                        border: "1px solid var(--border-strong)",
                        color: "var(--ink)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-[#111113] text-[#fee9ce] p-6 sm:p-7 border border-white/10">
                  <div className="flex items-center justify-between text-[11px] font-mono-tech text-white/45 mb-4">
                    <span>{item.artifactTitle}</span>
                    <span className="text-[#ff5d1f]">{item.role}</span>
                  </div>
                  <pre className="font-mono-tech text-xs leading-relaxed overflow-x-auto">
                    <code>{item.artifact}</code>
                  </pre>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* 02/ PERSONAL PROJECTS */}
      <div>
        <div className="pb-10 editorial-border-b flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span
              className="font-mono-tech text-xs uppercase tracking-widest block mb-3"
              style={{ color: "var(--accent)" }}
            >
              02/ Personal Projects
            </span>
            <h2
              className="font-display font-medium uppercase leading-[0.9] tracking-[-0.03em] text-[clamp(2.4rem,6vw,5rem)]"
              style={{ color: "var(--ink)" }}
            >
              Selected Builds
              <sup
                className="text-lg sm:text-2xl font-mono-tech ml-2 align-super"
                style={{ color: "var(--accent)" }}
              >
                0{personalProjects.length}
              </sup>
            </h2>
          </div>

          {/* Minimal Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className="px-4 py-2 rounded-full text-xs font-mono-tech uppercase tracking-wider transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? "var(--ink)" : "transparent",
                    color: active ? "var(--bg)" : "var(--ink-muted)",
                    border: `1px solid ${active ? "var(--ink)" : "var(--border-strong)"}`,
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Editorial Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
        >
          <AnimatePresence>
            {filteredPersonal.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col justify-between"
              >
                <div>
                  <div
                    className="flex items-center justify-between text-xs font-mono-tech mb-3 pb-2 editorial-border-b"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    <span>
                      <span style={{ color: "var(--accent)" }}>{project.num}</span> / 0
                      {personalProjects.length}
                    </span>
                    <span className="uppercase">{project.category}</span>
                  </div>

                  {/* Clean image frame */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="block w-full aspect-[16/10] rounded-xl overflow-hidden mb-5 cursor-pointer text-left"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.src = project.fallbackImg;
                      }}
                    />
                  </button>

                  <h3
                    className="font-display text-2xl font-semibold tracking-tight mb-2 group-hover:text-[#ff5d1f] transition-colors"
                    style={{ color: "var(--ink)" }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {project.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 editorial-border-t text-xs font-medium">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 hover:text-[#ff5d1f] transition-colors cursor-pointer"
                    style={{ color: "var(--ink)" }}
                  >
                    Details <FaArrowRight size={10} />
                  </button>

                  <div className="flex items-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 opacity-70 hover:opacity-100 transition-opacity"
                      style={{ color: "var(--ink)" }}
                    >
                      <FaGithub size={14} /> Code
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#ff5d1f] transition-colors"
                        style={{ color: "var(--ink)" }}
                      >
                        Live <FaExternalLinkAlt size={10} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Clean Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="rounded-2xl p-6 sm:p-10 max-w-2xl w-full relative max-h-[90vh] overflow-y-auto"
              style={{
                backgroundColor: "var(--bg)",
                border: "1px solid var(--border-strong)",
                color: "var(--ink)",
              }}
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                style={{ border: "1px solid var(--border-strong)", color: "var(--ink)" }}
              >
                <FaTimes size={14} />
              </button>

              <span
                className="font-mono-tech text-xs uppercase tracking-widest block mb-3"
                style={{ color: "var(--accent)" }}
              >
                {selectedProject.num} / {selectedProject.category}
              </span>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
                {selectedProject.title}
              </h2>

              <div
                className="w-full aspect-[16/9] rounded-xl overflow-hidden mb-6"
                style={{ border: "1px solid var(--border)" }}
              >
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = selectedProject.fallbackImg;
                  }}
                />
              </div>

              <p
                className="text-sm sm:text-base leading-relaxed mb-6"
                style={{ color: "var(--ink-muted)" }}
              >
                {selectedProject.longDesc || selectedProject.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-mono-tech"
                    style={{ border: "1px solid var(--border-strong)", color: "var(--ink)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-5 editorial-border-t">
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                    style={{ backgroundColor: "var(--accent)", color: "#fefff8" }}
                  >
                    Live Demo <FaExternalLinkAlt size={11} />
                  </a>
                )}
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full text-sm font-medium inline-flex items-center gap-2"
                  style={{ border: "1px solid var(--border-strong)", color: "var(--ink)" }}
                >
                  <FaGithub size={15} /> View Source
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectSection;
