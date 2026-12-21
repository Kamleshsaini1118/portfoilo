import React, { useState } from "react";
import axios from "axios";
import { FaCommentDots, FaTimes, FaPaperPlane, FaRobot } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi there! I'm Kamlesh's AI Assistant. Ask me anything about his skills, projects, or background!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:4000/api/chat", {
        messages: [...messages, userMsg],
      });

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: res.data.reply || "I am currently running in offline portfolio mode." },
      ]);
    } catch (err) {
      console.log("Chat backend endpoint error:", err);
      // Fallback assistant intelligent responses for portfolio showcase
      const text = userMsg.content.toLowerCase();
      let reply = "Kamlesh is a skilled Full Stack Developer with expertise in MERN stack, Node.js, React, and C++. He graduated from NIT Hamirpur (CGPA 8.5) and has solved 150+ DSA problems!";

      if (text.includes("project") || text.includes("work")) {
        reply = "Kamlesh has built 20+ projects including an Online Learning Platform, Food Delivery App, Cab Booking System, and a Gemini AI Clone!";
      } else if (text.includes("contact") || text.includes("hire") || text.includes("email")) {
        reply = "You can reach out to Kamlesh directly via email at Kamleshsaini1345@gmail.com or through the Contact form on this site!";
      } else if (text.includes("education") || text.includes("college") || text.includes("nit")) {
        reply = "Kamlesh graduated from NIT Hamirpur (batch 2022–2024) with an 8.5 CGPA in Computer Science related coursework.";
      }

      setTimeout(() => {
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
        setLoading(false);
      }, 500);
      return;
    }
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="AI Assistant Chat"
        className="p-4 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold shadow-2xl shadow-emerald-500/30 flex items-center gap-2 cursor-pointer border border-white/20"
      >
        {isOpen ? <FaTimes size={20} /> : <FaCommentDots size={22} />}
      </motion.button>

      {/* Chat Box Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-16 right-0 w-80 sm:w-96 glass-panel border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[450px]"
          >
            {/* Chat Header */}
            <div className="p-4 border-b border-white/10 bg-slate-950/80 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <FaRobot />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">AI Portfolio Assistant</h4>
                  <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online & Ready
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <FaTimes />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 font-light text-xs sm:text-sm">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl ${
                      m.role === "user"
                        ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-semibold rounded-br-none"
                        : "glass-panel border border-white/10 text-slate-200 rounded-bl-none"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="glass-panel border border-white/10 p-3 rounded-2xl text-slate-400 text-xs flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce" />
                    Assistant is typing...
                  </div>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t border-white/10 bg-slate-950/80 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask a question..."
                className="flex-1 px-3 py-2 rounded-xl glass-panel border border-white/10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500/50"
              />
              <button
                onClick={sendMessage}
                disabled={loading}
                className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold hover:scale-105 transition-transform"
              >
                <FaPaperPlane size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
