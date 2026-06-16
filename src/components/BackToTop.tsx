"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollY / docHeight : 0;

      setScrollProgress(progress);
      setIsVisible(scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-[9990] group"
          aria-label="Volver arriba"
        >
          {/* Progress ring */}
          <div className="relative w-12 h-12">
            <svg
              className="w-12 h-12 -rotate-90"
              viewBox="0 0 48 48"
            >
              {/* Background circle */}
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="#21262d"
                strokeWidth="2"
              />
              {/* Progress circle */}
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="#3fb950"
                strokeWidth="2"
                strokeDasharray={`${2 * Math.PI * 20}`}
                strokeDashoffset={`${2 * Math.PI * 20 * (1 - scrollProgress)}`}
                strokeLinecap="round"
                className="transition-all duration-150"
              />
            </svg>

            {/* Button center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-9 h-9 rounded-full bg-[#161b22] border border-[#30363d] flex items-center justify-center group-hover:bg-[#3fb950]/10 group-hover:border-[#3fb950]/30 transition-all duration-200">
                <ArrowUp
                  size={16}
                  className="text-[#8b949e] group-hover:text-[#3fb950] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-3 py-1.5 text-xs font-mono text-[#8b949e] whitespace-nowrap shadow-lg">
              <span className="text-[#3fb950]">$</span> scroll --top
            </div>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
