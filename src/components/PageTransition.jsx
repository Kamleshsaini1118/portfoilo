import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";

const ROUTE_LABELS = {
  "/": "Home",
  "/work": "Work",
  "/projects": "Work",
  "/about": "About",
  "/contact": "Contact",
  "/experience": "Experience",
  "/skills": "Skills",
  "/achievements": "Recognitions",
};

const PageTransition = ({ theme = "light" }) => {
  const location = useLocation();
  const isFirstRender = useRef(true);
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState("");

  const isDark = theme === "dark";
  const bgColor = isDark ? "#ffffff" : "#000000";
  const textColor = isDark ? "#000000" : "#fee9ce";

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const nextLabel = ROUTE_LABELS[location.pathname] || "Portfolio";
    setLabel(nextLabel);
    setActive(true);

    const timer = setTimeout(() => {
      setActive(false);
    }, 620);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={`transition-${location.pathname}`}
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-115%" }}
          transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] flex items-center justify-center pointer-events-none select-none will-change-transform"
          style={{ backgroundColor: bgColor }}
        >
          {/* Top curved leading edge */}
          <svg
            viewBox="0 0 100 18"
            preserveAspectRatio="none"
            className="absolute left-0 right-0 -top-[14vh] w-full h-[15vh] pointer-events-none"
          >
            <path d="M0,18 Q50,0 100,18 Z" fill={bgColor} />
          </svg>

          {/* Route Destination Label */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="font-condensed font-extrabold uppercase tracking-tight text-[clamp(3.6rem,12vw,9rem)] leading-none flex items-center gap-4"
            style={{ color: textColor }}
          >
            <span className="w-3 h-3 rounded-full bg-[#ff5d1f]" />
            {label}
          </motion.span>

          {/* Bottom curved trailing edge */}
          <svg
            viewBox="0 0 100 18"
            preserveAspectRatio="none"
            className="absolute left-0 right-0 -bottom-[14vh] w-full h-[15vh] pointer-events-none"
          >
            <path d="M0,0 Q50,18 100,0 Z" fill={bgColor} />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageTransition;
