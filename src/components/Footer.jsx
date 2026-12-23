import React, { useState } from "react";
import { FaArrowUp, FaCheck } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const [copied, setCopied] = useState(false);
  const email = "Kamleshsaini1345@gmail.com";

  const copyEmail = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#0a0a0a] text-[#fee9ce] pt-20 sm:pt-28 pb-12 px-5 sm:px-8 md:px-12 lg:px-16 overflow-hidden">
      {/* Top Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/15 text-xs sm:text-sm font-medium text-white/75">
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${email}`}
            className="hover:text-white transition-colors"
          >
            {email}
          </a>
          <a
            href="https://github.com/Kamleshsaini1118"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Github ↗
          </a>
          <a
            href="https://www.linkedin.com/in/kamlesh-saini-a44268259/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://leetcode.com/u/Kamlesh_7418/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LeetCode ↗
          </a>
        </div>

        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 text-white/75 hover:text-[#ff5d1f] transition-colors cursor-pointer"
        >
          Back to top <FaArrowUp size={11} />
        </button>
      </div>

      {/* Massive Condensed Headline */}
      <div className="py-10 sm:py-14">
        <h2 className="font-condensed font-bold uppercase leading-[0.86] tracking-tight text-[clamp(3.6rem,14vw,13.5rem)] select-none">
          Let<span className="text-[#ff5d1f]">’</span>s have a chat
        </h2>
      </div>

      {/* Action Pills Row */}
      <div className="flex flex-wrap items-center gap-3 pb-16 border-b border-white/15">
        <button
          onClick={copyEmail}
          className="px-6 sm:px-8 py-4 rounded-full bg-[#1c1d20] border border-white/20 text-white text-sm font-medium hover:bg-white hover:text-[#0a0a0a] transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          {copied ? (
            <>
              <FaCheck size={12} className="text-[#ff5d1f]" /> Email copied
            </>
          ) : (
            email
          )}
        </button>

        <Link
          to="/contact"
          className="px-6 sm:px-8 py-4 rounded-full bg-[#ff5d1f] text-white text-sm font-semibold hover:bg-[#e44d13] transition-colors"
        >
          Start a conversation →
        </Link>

        <a
          href="https://drive.google.com/file/d/1K9LYIjx1HSWdOu6dxmbLqM27TkaPZj_A/view?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 sm:px-8 py-4 rounded-full bg-transparent border border-white/20 text-white text-sm font-medium hover:border-white transition-colors"
        >
          Resume ↗
        </a>
      </div>

      {/* Bottom Copyright Row */}
      <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
        <span>© 2026 Kamlesh Saini · Portfolio</span>
        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link to="/work" className="hover:text-white transition-colors">
            Work
          </Link>
          <Link to="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link to="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
        </div>
        <span>Design &amp; code by Kamlesh</span>
      </div>
    </footer>
  );
};

export default Footer;
