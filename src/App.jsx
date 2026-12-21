import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackgroundCanvas from "./components/BackgroundCanvas";
import Preloader from "./components/Preloader";
import PageTransition from "./components/PageTransition";

import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ExperiencePage from "./pages/ExperiencePage";
import SkillsPage from "./pages/SkillsPage";
import ProjectsPage from "./pages/ProjectsPage";
import AchievementsPage from "./pages/AchievementsPage";
import ContactPage from "./pages/ContactPage";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<ProjectsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        {/* Keep legacy routes working seamlessly */}
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });
  const [showPreloader, setShowPreloader] = useState(() => {
    return !sessionStorage.getItem("ks_intro_seen");
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handlePreloaderFinish = () => {
    sessionStorage.setItem("ks_intro_seen", "true");
    setShowPreloader(false);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <Router>
      {/* Initial Kinetic Word-Flash Preloader (BUILD -> THINGS -> THAT -> MATTER) */}
      {showPreloader && <Preloader onFinish={handlePreloaderFinish} />}

      {/* Curved SVG Route Transition Overlay */}
      <PageTransition theme={theme} />

      <div
        className="relative min-h-screen transition-colors duration-300 selection:bg-[#ff5d1f] selection:text-white"
        style={{ backgroundColor: "var(--bg)", color: "var(--ink)" }}
      >
        {/* Context-aware editorial background + scroll progress line */}
        <BackgroundCanvas />

        {/* Persistent Editorial Navigation */}
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        {/* Route Views */}
        <AnimatedRoutes />

        {/* Full-bleed Dark Closing Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
