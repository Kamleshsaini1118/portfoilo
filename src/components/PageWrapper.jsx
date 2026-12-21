import React, { useEffect } from "react";
import { motion } from "framer-motion";

const PageWrapper = ({ children, className = "" }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`min-h-[calc(100vh-80px)] pt-24 pb-20 px-5 sm:px-8 md:px-12 lg:px-16 w-full relative z-10 ${className}`}
    >
      {children}
    </motion.main>
  );
};

export default PageWrapper;
