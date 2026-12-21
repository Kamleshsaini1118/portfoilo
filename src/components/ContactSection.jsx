import React, { useRef, useState } from "react";
import { FaPaperPlane, FaCheck } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";

const ContactSection = () => {
  const form = useRef();
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = "Kamleshsaini1345@gmail.com";

  const copyEmail = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    const loadingToast = toast.loading("Sending your message...", {
      position: "top-center",
      style: {
        background: "#111113",
        color: "#fee9ce",
        border: "1px solid rgba(255, 255, 255, 0.14)",
        borderRadius: "12px",
      },
    });

    emailjs
      .sendForm(
        "service_6jhjx2w",
        "template_wx1r5yb",
        form.current,
        "EADXyW2jDJGacPRFc"
      )
      .then(
        () => {
          setSending(false);
          toast.update(loadingToast, {
            render: "Message sent! I'll get back to you within 24 hours.",
            type: "success",
            isLoading: false,
            autoClose: 3500,
            style: {
              background: "#111113",
              color: "#fee9ce",
              border: "1px solid #ff5d1f",
              borderRadius: "12px",
            },
          });
          if (form.current) form.current.reset();
        },
        () => {
          setSending(false);
          toast.update(loadingToast, {
            render: "Unable to send automatically. Please email Kamleshsaini1345@gmail.com directly.",
            type: "error",
            isLoading: false,
            autoClose: 4000,
            style: {
              background: "#111113",
              color: "#fee9ce",
              border: "1px solid #ef4444",
              borderRadius: "12px",
            },
          });
        }
      );
  };

  const words = ["REACH", "TALK", "BUILD", "CONNECT"];

  return (
    <section className="py-8 sm:py-12 relative">
      <ToastContainer />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Giant Editorial Stacked Words (douglus.site /contact style) */}
        <div className="lg:col-span-6 space-y-8">
          <div className="flex items-center gap-3">
            <span
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Get In Touch
            </span>
            <span
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider"
              style={{ color: "var(--ink-muted)" }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Available for work · 2026
            </span>
          </div>

          <div className="select-none leading-[0.84]">
            {words.map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="block font-display font-bold uppercase tracking-[-0.04em] text-[clamp(3.2rem,8.4vw,6.8rem)]"
                style={{
                  color: idx === 3 ? "var(--accent)" : "var(--ink-subtle)",
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>

          <p
            className="text-sm sm:text-base max-w-md leading-relaxed"
            style={{ color: "var(--ink-muted)" }}
          >
            Open to full-time software engineering roles, freelance product
            builds, and honest conversations about architecture &amp; web UI.
          </p>

          {/* Direct Key/Value Info */}
          <div className="pt-6 editorial-border-t space-y-4 text-sm">
            <div className="flex items-center justify-between gap-4 pb-3 editorial-border-b">
              <span
                className="font-mono-tech text-xs uppercase tracking-wider"
                style={{ color: "var(--ink-subtle)" }}
              >
                Email
              </span>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 font-medium hover:text-[#ff5d1f] transition-colors cursor-pointer"
                style={{ color: "var(--ink)" }}
              >
                {copied ? (
                  <>
                    <FaCheck size={11} style={{ color: "var(--accent)" }} /> Copied
                  </>
                ) : (
                  email
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 pb-3 editorial-border-b">
              <span
                className="font-mono-tech text-xs uppercase tracking-wider"
                style={{ color: "var(--ink-subtle)" }}
              >
                Based
              </span>
              <span style={{ color: "var(--ink)" }}>Jaipur, India (Remote / Relocation)</span>
            </div>

            <div className="flex items-center justify-between gap-4 pb-3 editorial-border-b">
              <span
                className="font-mono-tech text-xs uppercase tracking-wider"
                style={{ color: "var(--ink-subtle)" }}
              >
                Profiles
              </span>
              <div className="flex items-center gap-5 font-medium" style={{ color: "var(--ink)" }}>
                <a
                  href="https://github.com/Kamleshsaini1118"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ff5d1f] transition-colors"
                >
                  Github ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/kamlesh-saini-a44268259/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ff5d1f] transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://leetcode.com/u/Kamlesh_7418/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ff5d1f] transition-colors"
                >
                  LeetCode ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Minimalist Editorial Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="lg:col-span-6 lg:pl-12 lg:editorial-border-l"
        >
          <h2
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mb-2"
            style={{ color: "var(--ink)" }}
          >
            Send a message
          </h2>
          <p className="text-sm mb-10" style={{ color: "var(--ink-muted)" }}>
            Fill out the fields below and I’ll respond within 24 hours.
          </p>

          <form ref={form} onSubmit={sendEmail} className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label
                  className="block font-mono-tech text-[11px] uppercase tracking-wider mb-1"
                  style={{ color: "var(--ink-subtle)" }}
                >
                  01 / First Name *
                </label>
                <input
                  type="text"
                  name="first_name"
                  required
                  placeholder="John"
                  className="editorial-input"
                />
              </div>

              <div>
                <label
                  className="block font-mono-tech text-[11px] uppercase tracking-wider mb-1"
                  style={{ color: "var(--ink-subtle)" }}
                >
                  02 / Last Name *
                </label>
                <input
                  type="text"
                  name="last_name"
                  required
                  placeholder="Doe"
                  className="editorial-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label
                  className="block font-mono-tech text-[11px] uppercase tracking-wider mb-1"
                  style={{ color: "var(--ink-subtle)" }}
                >
                  03 / Email *
                </label>
                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder="john@example.com"
                  className="editorial-input"
                />
              </div>

              <div>
                <label
                  className="block font-mono-tech text-[11px] uppercase tracking-wider mb-1"
                  style={{ color: "var(--ink-subtle)" }}
                >
                  04 / Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  className="editorial-input"
                />
              </div>
            </div>

            <div>
              <label
                className="block font-mono-tech text-[11px] uppercase tracking-wider mb-1"
                style={{ color: "var(--ink-subtle)" }}
              >
                05 / Message *
              </label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Tell me about your role, project, or timeline..."
                className="editorial-input resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="px-8 py-4 rounded-full font-semibold text-sm inline-flex items-center gap-3 transition-colors cursor-pointer disabled:opacity-50"
              style={{
                backgroundColor: "var(--accent)",
                color: "#fefff8",
              }}
            >
              {sending ? "Sending..." : "Send Message"} <FaPaperPlane size={12} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
