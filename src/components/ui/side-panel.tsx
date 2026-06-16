"use client";

import React, { ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

interface SidePanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  side?: "right" | "left";
}

export function SidePanel({
  open,
  onOpenChange,
  children,
  side = "right",
}: SidePanelProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
            onClick={() => onOpenChange(false)}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: side === "right" ? "100%" : "-100%", opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: side === "right" ? "100%" : "-100%", opacity: 0 }}
            transition={{ type: "spring", bounce: 0.08, duration: 0.5 }}
            className={`fixed top-0 ${side === "right" ? "right-0" : "left-0"} z-[201] h-full w-[300px] sm:w-[340px] bg-surface-0 border-l border-border-subtle shadow-[-20px_0_60px_rgba(0,0,0,0.8)] overflow-y-auto`}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
