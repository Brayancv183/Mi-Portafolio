"use client";

import React from "react";
import { motion } from "motion/react";
import { X, Globe } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { SidePanel } from "@/components/ui/side-panel";
import { translations } from "@/data/translations";

interface SettingsPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SettingsPanel({ open, onOpenChange }: SettingsPanelProps) {
  const { language, setLanguage } = useSettings();
  const t = translations[language].settings;
  const tc = translations[language].common;

  return (
    <SidePanel open={open} onOpenChange={onOpenChange} side="right">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold text-text-primary tracking-tight">{t.title}</h2>
          <button
            onClick={() => onOpenChange(false)}
            className="p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-text-primary/5 transition-all"
            aria-label={tc.close}
          >
            <X size={18} />
          </button>
        </div>

        {/* Language Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Globe size={16} className="text-text-primary/40" />
            <span className="text-sm font-medium text-text-secondary uppercase tracking-wider">
              {t.language}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setLanguage("es")}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 ${
                language === "es"
                  ? "bg-text-primary/10 border-text-primary/20 text-text-primary"
                  : "bg-text-primary/[0.03] border-text-primary/5 text-text-secondary hover:text-text-primary/70 hover:bg-text-primary/[0.06]"
              }`}
            >
              <span className="text-lg">🇨🇴</span>
              <span className="text-sm font-medium">{t.spanish}</span>
              {language === "es" && (
                <motion.div
                  layoutId="langIndicator"
                  className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#3fb950]"
                  transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
                />
              )}
            </button>

            <button
              onClick={() => setLanguage("en")}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 ${
                language === "en"
                  ? "bg-text-primary/10 border-text-primary/20 text-text-primary"
                  : "bg-text-primary/[0.03] border-text-primary/5 text-text-secondary hover:text-text-primary/70 hover:bg-text-primary/[0.06]"
              }`}
            >
              <span className="text-lg">🇺🇸</span>
              <span className="text-sm font-medium">{t.english}</span>
              {language === "en" && (
                <motion.div
                  layoutId="langIndicator"
                  className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#3fb950]"
                  transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
                />
              )}
            </button>
          </div>
        </div>

        {/* Preview */}
        <div className="mt-8 p-4 rounded-xl bg-text-primary/[0.03] border border-text-primary/5">
          <p className="text-xs text-text-primary/30 font-mono uppercase tracking-wider mb-2">
            Preview
          </p>
          <p className="text-sm text-text-secondary">
            {language === "es"
              ? "El sitio se mostrará en español."
              : "The site will display in English."}
          </p>
        </div>
      </div>
    </SidePanel>
  );
}
