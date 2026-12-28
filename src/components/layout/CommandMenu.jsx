import { useEffect, useMemo, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiHome,
  FiFolder,
  FiBookOpen,
  FiUser,
  FiBriefcase,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiDownload,
  FiCopy,
  FiSearch,
  FiCornerDownLeft,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { whatsappChatLink } from "@/lib/whatsapp";

export default function CommandMenu({ open: controlledOpen, setOpen: controlledSetOpen }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = controlledSetOpen || setInternalOpen;

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const commands = useMemo(
    () => [
      { id: "home", label: "Home", icon: FiHome, action: () => navigate("/"), group: "Navigate" },
      { id: "work", label: "Work & Projects", icon: FiFolder, action: () => navigate("/work"), group: "Navigate" },
      { id: "case-studies", label: "Case Studies", icon: FiBookOpen, action: () => navigate("/case-studies"), group: "Navigate" },
      { id: "about", label: "About Arun", icon: FiUser, action: () => navigate("/about"), group: "Navigate" },
      { id: "experience", label: "Experience & Education", icon: FiBriefcase, action: () => navigate("/experience"), group: "Navigate" },
      { id: "contact", label: "Contact", icon: FiMail, action: () => navigate("/contact"), group: "Navigate" },
      ...projects.slice(0, 5).map((p) => ({
        id: p.id,
        label: p.title,
        icon: FiFolder,
        action: () => navigate(`/work/${p.slug}`),
        group: "Projects",
      })),
      {
        id: "whatsapp",
        label: "Chat on WhatsApp",
        icon: FaWhatsapp,
        action: () => window.open(whatsappChatLink, "_blank", "noopener,noreferrer"),
        group: "Actions",
      },
      {
        id: "resume",
        label: "Download Tech / Full-Stack Resume (PDF)",
        icon: FiDownload,
        action: () => {
          const a = document.createElement("a");
          a.href = profile.resumeUrl;
          a.download = profile.resumeFileName;
          a.click();
        },
        group: "Actions",
      },
      {
        id: "dm-resume",
        label: "Download Digital Marketing Resume (PDF)",
        icon: FiDownload,
        action: () => {
          const a = document.createElement("a");
          a.href = profile.marketingResumeUrl;
          a.download = profile.marketingResumeFileName;
          a.click();
        },
        group: "Actions",
      },
      {
        id: "github",
        label: "Open GitHub",
        icon: FiGithub,
        action: () => window.open(profile.github, "_blank", "noopener,noreferrer"),
        group: "Actions",
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        icon: FiLinkedin,
        action: () => window.open(profile.linkedin, "_blank", "noopener,noreferrer"),
        group: "Actions",
      },
      {
        id: "email",
        label: copied ? "Email Copied!" : `Copy Email (${profile.email})`,
        icon: FiCopy,
        action: () => {
          navigator.clipboard?.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
        group: "Actions",
      },
    ],
    [navigate, copied]
  );

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, [setOpen]);

  const run = useCallback(
    (cmd) => {
      if (!cmd) return;
      cmd.action?.();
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
        setActiveIndex((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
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
  }, [open, filtered, activeIndex, close, run, setOpen]);

  useEffect(() => setActiveIndex(0), [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-start justify-center bg-slate-900/40 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#0f172a] shadow-[0_32px_80px_-24px_rgba(15,23,42,0.35)]"
          >
            <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
              <FiSearch className="text-slate-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page, project, resume or WhatsApp…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <kbd className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                esc
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-slate-400">No matching commands.</p>
              )}
              {filtered.map((cmd, i) => {
                const Icon = cmd.icon;
                const active = i === activeIndex;
                return (
                  <button
                    key={cmd.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => run(cmd)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                      active ? "bg-indigo-50 text-[var(--color-accent)]" : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="text-base opacity-80" />
                      <span className="font-medium">{cmd.label}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-400">{cmd.group}</span>
                      {active && <FiCornerDownLeft className="text-xs opacity-70" />}
                    </span>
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
