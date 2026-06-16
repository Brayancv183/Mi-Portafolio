"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { Menu, X, Search, Settings } from "lucide-react";
import { usePathname } from "next/navigation";
import { SettingsPanel } from "./SettingsPanel";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const lastScrollY = useRef(0);
  const { language } = useSettings();
  const t = translations[language].nav;
  const navLinks = translations[language].navLinks;
  const tTerminal = translations[language].terminal;
  const terminalCommands = translations[language].terminalCommands;
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    `  ${tTerminal.welcome}`,
    `  ${tTerminal.helpTip}`,
    "",
  ]);
  const [terminalInput, setTerminalInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Scroll hide/show navbar
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    setIsAtTop(currentScrollY < 10);
    if (currentScrollY < 10) {
      setIsNavVisible(true);
    } else if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
      setIsNavVisible(false);
      setIsOpen(false);
    } else if (currentScrollY < lastScrollY.current) {
      setIsNavVisible(true);
    }
    lastScrollY.current = currentScrollY;
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Regenerate terminal history when language changes
  useEffect(() => {
    setTerminalHistory([
      `  ${tTerminal.welcome}`,
      `  ${tTerminal.helpTip}`,
      "",
    ]);
  }, [language, tTerminal.welcome, tTerminal.helpTip]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  const handleTerminalCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory = [...terminalHistory, `brayan@portfolio:~$ ${cmd}`];

    if (trimmed === "clear") {
      setTerminalHistory([language === "es" ? "  Terminal limpiada" : "  Terminal cleared", ""]);
      setTerminalInput("");
      return;
    }

    if (trimmed === "exit") {
      setIsSearchOpen(false);
      setTerminalHistory([language === "es" ? "  Terminal cerrada" : "  Terminal closed", ""]);
      setTerminalInput("");
      return;
    }

    if (trimmed === "open github") {
      window.open("https://github.com/Brayancv183", "_blank");
      newHistory.push(language === "es" ? "  Abriendo GitHub..." : "  Opening GitHub...", "");
      setTerminalHistory(newHistory);
      setTerminalInput("");
      return;
    }

    if (trimmed === "open linkedin") {
      window.open("https://linkedin.com/in/brayan-chaux-villarreal", "_blank");
      newHistory.push(language === "es" ? "  Abriendo LinkedIn..." : "  Opening LinkedIn...", "");
      setTerminalHistory(newHistory);
      setTerminalInput("");
      return;
    }

    if (trimmed === "history") {
      newHistory.push(language === "es" ? "  Historial de comandos:" : "  Command history:", ...commandHistory.map((c) => `    ${c}`), "");
      setTerminalHistory(newHistory);
      setTerminalInput("");
      return;
    }

    if (terminalCommands[trimmed as keyof typeof terminalCommands]) {
      const cmdOutput = terminalCommands[trimmed as keyof typeof terminalCommands];
      if (Array.isArray(cmdOutput)) {
        newHistory.push(...cmdOutput, "");
      }
    } else if (trimmed) {
      newHistory.push(`  bash: ${trimmed}: command not found`, `  ${tTerminal.helpTip}`, "");
    }

    if (trimmed) {
      setCommandHistory([...commandHistory, trimmed]);
    }

    setTerminalHistory(newHistory);
    setTerminalInput("");
    setHistoryIndex(-1);
  };

  const handleTerminalKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setTerminalInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setTerminalInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else {
        setHistoryIndex(-1);
        setTerminalInput("");
      }
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{
          y: isNavVisible ? 0 : -100,
          opacity: isNavVisible ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
        aria-label="Navegacion principal"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
          <div
            className={`flex items-center justify-between rounded-2xl border px-4 sm:px-6 py-3 transition-all duration-300 ${
              isAtTop
                ? "bg-[var(--navbar-bg)] backdrop-blur-xl border-[var(--navbar-border)]"
                : "bg-[var(--navbar-bg)]/80 backdrop-blur-xl border-[var(--navbar-border)]"
            }`}
          >
            {/* Logo / Dots */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57] group-hover:scale-110 transition-transform" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e] group-hover:scale-110 transition-transform" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840] group-hover:scale-110 transition-transform" />
              </div>
              <span>
                <Image
                  src="/Logo_personal.png"
                  alt="Brayan Chaux"
                  width={100}
                  height={28}
                  className="h-7 w-auto object-contain"
                  priority
                />
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1" role="navigation" aria-label="Enlaces de navegacion">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-2 text-sm text-text-primary/50 hover:text-text-primary/70 rounded-xl hover:bg-text-primary/5 transition-all"
                aria-label="Abrir terminal de busqueda"
              >
                <Search size={16} />
                <span className="hidden lg:inline">{t.search}</span>
                <kbd className="hidden lg:flex items-center gap-1 px-1.5 py-0.5 bg-text-primary/10 rounded text-xs">
                  ⌘K
                </kbd>
              </button>

              <button
                onClick={() => setIsSettingsOpen(true)}
                className="flex items-center gap-2 px-3 py-2 text-sm text-text-primary/50 hover:text-text-primary/70 rounded-xl hover:bg-text-primary/5 transition-all"
                aria-label={t.settings}
              >
                <Settings size={16} />
              </button>

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${
                    pathname === link.href
                      ? "text-text-primary"
                      : "text-text-primary/60 hover:text-text-primary"
                  }`}
                >
                  {pathname === link.href && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-text-primary/10 rounded-xl"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-1 md:hidden">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="text-text-primary/50 hover:text-text-primary/70 transition-colors p-3"
                aria-label="Abrir terminal de busqueda"
              >
                <Search size={18} />
              </button>
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="text-text-primary/50 hover:text-text-primary/70 transition-colors p-3"
                aria-label={t.settings}
              >
                <Settings size={18} />
              </button>
              <button
                className="text-text-primary/70 hover:text-text-primary transition-colors p-3"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Cerrar menu" : "Abrir menu"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && isNavVisible && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-20 z-40 md:hidden px-6"
          >
            <div className="bg-surface-1/80 backdrop-blur-xl rounded-2xl border border-border-theme p-4 shadow-2xl">
              <nav className="flex flex-col gap-1" aria-label="Navegacion movil">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                        pathname === link.href
                          ? "text-text-primary bg-text-primary/10"
                          : "text-text-primary/60 hover:text-text-primary hover:bg-text-primary/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Terminal Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-50 bg-page-bg/80 backdrop-blur-xl"
              onClick={() => setIsSearchOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: -200, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.5, y: -200, filter: "blur(20px)" }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 20,
                mass: 1,
              }}
              className="fixed inset-x-3 top-16 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:top-[8%] z-50 w-auto sm:w-full sm:max-w-2xl h-[calc(100dvh-5rem)] sm:h-[75vh] sm:max-h-[650px]"
              role="dialog"
              aria-modal="true"
              aria-label="Terminal de busqueda"
            >
              <div className="h-full bg-surface-0 border border-border-subtle shadow-[0_0_80px_rgba(0,0,0,0.8)] rounded-2xl overflow-hidden flex flex-col">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-surface-0 border-b border-border-subtle">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-90 transition-all cursor-pointer" />
                    <div className="w-3 h-3 rounded-full bg-[#febc2e] hover:brightness-90 transition-all cursor-pointer" />
                    <div className="w-3 h-3 rounded-full bg-[#28c840] hover:brightness-90 transition-all cursor-pointer" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-text-muted text-xs font-mono">
                      brayan@portfolio:~
                    </span>
                  </div>
                  <div className="w-14" />
                </div>

                {/* Terminal Body */}
                <div
                  ref={terminalRef}
                  className="flex-1 overflow-y-auto p-3 sm:p-4 font-mono text-xs sm:text-sm"
                >
                  <div className="text-[#3fb950] mb-4 whitespace-pre text-[10px] sm:text-xs overflow-x-auto">
{`╔═══════════════════════════════════════╗
║  <\\CV/> Terminal v1.0                  ║
║  Brayan Chaux - Portfolio OS           ║
╚═══════════════════════════════════════╝`}
                  </div>

                  {terminalHistory.map((line, i) => (
                    <div
                      key={i}
                      className={`leading-relaxed text-[11px] sm:text-sm ${
                        line.startsWith("brayan@portfolio")
                          ? "text-[#3fb950]"
                          : line.startsWith("╔") ||
                            line.startsWith("║") ||
                            line.startsWith("╚") ||
                            line.startsWith("╭") ||
                            line.startsWith("│") ||
                            line.startsWith("╰") ||
                            line.startsWith("  ┌") ||
                            line.startsWith("  │") ||
                            line.startsWith("  └")
                            ? "text-[#79c0ff]"
                            : "text-[#c9d1d9]"
                      }`}
                    >
                      {line}
                    </div>
                  ))}

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleTerminalCommand(terminalInput);
                    }}
                    className="flex items-center gap-2 mt-1"
                  >
                    <span className="text-[#3fb950] whitespace-nowrap text-[11px] sm:text-sm">
                      brayan@portfolio:~$
                    </span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      onKeyDown={handleTerminalKeyDown}
                      className="flex-1 bg-transparent outline-none text-[#c9d1d9] caret-[#3fb950] font-mono text-[11px] sm:text-sm"
                      autoFocus
                      placeholder="Escribe un comando..."
                    />
                  </form>
                </div>

                {/* Terminal Footer */}
                <div className="px-4 py-2 bg-surface-0 border-t border-border-subtle flex items-center justify-between text-[10px] sm:text-xs text-text-muted">
                  <span>{t.history}</span>
                  <span>{t.escClose}</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Settings Panel */}
      <SettingsPanel open={isSettingsOpen} onOpenChange={setIsSettingsOpen} />
    </>
  );
}
