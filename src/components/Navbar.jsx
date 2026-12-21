import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiX, HiSun, HiMoon } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({ theme, toggleTheme }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: "Work", path: "/work", match: ["/work", "/projects"] },
    { name: "About", path: "/about", match: ["/about", "/experience", "/skills", "/achievements"] },
    { name: "Contact", path: "/contact", match: ["/contact"] },
  ];

  const isRouteActive = (item) =>
    item.match.some((p) => location.pathname === p || location.pathname.startsWith(`${p}/`));

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "var(--nav-bg)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 h-20 flex justify-between items-center">
        {/* Brand Name */}
        <Link
          to="/"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight flex items-center gap-1.5 group focus:outline-none"
          style={{ color: "var(--ink)" }}
        >
          <span
            className="w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: "var(--accent)" }}
          />
          <span>Kamlesh</span>
          <span className="hidden sm:inline opacity-50 font-normal group-hover:opacity-100 transition-opacity">
            Saini
          </span>
        </Link>

        {/* Center Editorial Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {navItems.map((item) => {
            const active = isRouteActive(item);
            return (
              <Link
                key={item.name}
                to={item.path}
                className="relative py-1 text-base font-medium tracking-tight transition-opacity duration-200 hover:opacity-100"
                style={{
                  color: "var(--ink)",
                  opacity: active ? 1 : 0.55,
                  fontWeight: active ? 600 : 500,
                }}
              >
                {item.name}
                {active && (
                  <motion.span
                    layoutId="navUnderline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px]"
                    style={{ backgroundColor: "var(--accent)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Socials & Theme Toggle */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden lg:flex items-center gap-5 text-sm font-medium">
            <a
              href="https://github.com/Kamleshsaini1118"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-65 hover:opacity-100 transition-opacity"
              style={{ color: "var(--ink)" }}
            >
              Github
            </a>
            <a
              href="https://www.linkedin.com/in/kamlesh-saini-a44268259/"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-65 hover:opacity-100 transition-opacity"
              style={{ color: "var(--ink)" }}
            >
              LinkedIn
            </a>
            <a
              href="mailto:Kamleshsaini1345@gmail.com"
              className="opacity-65 hover:opacity-100 transition-opacity"
              style={{ color: "var(--ink)" }}
            >
              Email
            </a>
          </div>

          <button
            onClick={toggleTheme}
            aria-label="Toggle light or dark theme"
            className="w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            style={{
              border: "1px solid var(--border-strong)",
              color: "var(--ink)",
            }}
          >
            {theme === "dark" ? <HiSun size={17} /> : <HiMoon size={17} />}
          </button>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            style={{
              border: "1px solid var(--border-strong)",
              color: "var(--ink)",
            }}
          >
            {open ? <HiX size={18} /> : <HiMenuAlt3 size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-0 top-20 z-50 px-6 py-10 flex flex-col justify-between"
            style={{ backgroundColor: "var(--bg)", borderTop: "1px solid var(--border)" }}
          >
            <div className="flex flex-col space-y-6">
              {[{ name: "Home", path: "/" }, ...navItems].map((item, idx) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="flex items-baseline gap-4 pb-4 editorial-border-b font-display text-4xl font-semibold tracking-tight"
                  style={{ color: "var(--ink)" }}
                >
                  <span
                    className="font-mono-tech text-xs font-medium"
                    style={{ color: "var(--accent)" }}
                  >
                    0{idx + 1}/
                  </span>
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 text-sm font-medium pt-6">
              <a
                href="https://github.com/Kamleshsaini1118"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--ink-muted)" }}
              >
                Github ↗
              </a>
              <a
                href="https://www.linkedin.com/in/kamlesh-saini-a44268259/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--ink-muted)" }}
              >
                LinkedIn ↗
              </a>
              <a
                href="mailto:Kamleshsaini1345@gmail.com"
                style={{ color: "var(--ink-muted)" }}
              >
                Email ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
