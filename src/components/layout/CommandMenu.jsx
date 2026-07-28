import { useEffect, useMemo, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiHome, FiUser, FiCode, FiFolder, FiAward, FiMessageSquare, FiMail,
  FiSun, FiMoon, FiGithub, FiLinkedin, FiDownload, FiCopy, FiSearch, FiCornerDownLeft,
} from "react-icons/fi";
import { useTheme } from "@/context/ThemeContext";
import { profile } from "@/data/profile";

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const { toggleTheme, isDark } = useTheme();

  const commands = useMemo(
    () => [
      { id: "home", label: "Go to Home", icon: FiHome, action: () => scrollToSection("home"), group: "Navigate" },
      { id: "about", label: "Go to About", icon: FiUser, action: () => scrollToSection("about"), group: "Navigate" },
      { id: "skills", label: "Go to Tech Stack", icon: FiCode, action: () => scrollToSection("tech-stack"), group: "Navigate" },
      { id: "projects", label: "Go to Projects", icon: FiFolder, action: () => scrollToSection("projects"), group: "Navigate" },
      { id: "achievements", label: "Go to Achievements", icon: FiAward, action: () => scrollToSection("achievements"), group: "Navigate" },
      { id: "testimonials", label: "Go to Testimonials", icon: FiMessageSquare, action: () => scrollToSection("testimonials"), group: "Navigate" },
      { id: "contact", label: "Go to Contact", icon: FiMail, action: () => scrollToSection("contact"), group: "Navigate" },
      {
        id: "theme",
        label: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
        icon: isDark ? FiSun : FiMoon,
        action: toggleTheme,
        group: "Actions",
      },
      { id: "resume", label: "Download Resume", icon: FiDownload, action: () => window.open(profile.resumeUrl, "_blank"), group: "Actions" },
      { id: "github", label: "Open GitHub Profile", icon: FiGithub, action: () => window.open(profile.github, "_blank"), group: "Actions" },
      { id: "linkedin", label: "Open LinkedIn Profile", icon: FiLinkedin, action: () => window.open(profile.linkedin, "_blank"), group: "Actions" },
      {
        id: "email",
        label: "Copy Email Address",
        icon: FiCopy,
        action: () => navigator.clipboard?.writeText(profile.email),
        group: "Actions",
      },
    ],
    [isDark, toggleTheme]
  );

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter((c) => c.label.toLowerCase().includes(q));
  }, [commands, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const run = useCallback(
    (cmd) => {
      cmd?.action?.();
      close();
    },
    [close]
  );

  useEffect(() => {
    function handleKeyDown(e) {
      const isMeta = e.metaKey || e.ctrlKey;
      if (isMeta && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      if (!open) return;

      if (e.key === "Escape") close();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter") {
        e.preventDefault();
        run(filtered[activeIndex]);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filtered, activeIndex, close, run]);

  useEffect(() => setActiveIndex(0), [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-start justify-center bg-black/60 backdrop-blur-sm px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-lg overflow-hidden rounded-2xl text-current shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-current/10 px-4 py-3">
              <FiSearch className="text-current/50" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                className="w-full bg-transparent font-mono text-sm outline-none placeholder:text-current/40"
              />
              <kbd className="rounded border border-current/15 px-1.5 py-0.5 font-mono text-[10px] text-current/50">esc</kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-current/50">No matching commands.</p>
              )}
              {filtered.map((cmd, i) => {
                const Icon = cmd.icon;
                const active = i === activeIndex;
                return (
                  <button
                    key={cmd.id}
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => run(cmd)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      active ? "bg-white/10 text-[var(--color-accent-cyan)]" : "text-current/80"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="text-base" />
                      {cmd.label}
                    </span>
                    {active && <FiCornerDownLeft className="text-xs opacity-60" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
