import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiArrowRight, FiChevronDown, FiDownload, FiSearch } from "react-icons/fi";
import { profile } from "@/data/profile";
import { services } from "@/data/services";
import { projects } from "@/data/projects";

const DROPDOWNS = {
  Works: [
    { label: "All Projects", desc: "ML, Full-Stack, Web & Video", to: "/work" },
    ...projects.slice(0, 3).map((p) => ({
      label: p.title,
      desc: p.category,
      to: `/work/${p.slug}`,
    })),
  ],
  Services: services.map((s) => ({
    label: s.title,
    desc: s.tag,
    to: s.to,
  })),
};

const NAV_LINKS = [
  { to: "/work", label: "Works", dropdown: "Works" },
  { to: "/work?cat=Website+Development", label: "Services", dropdown: "Services" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
];

export default function Navbar({ onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const closeTimer = useRef(null);
  const location = useLocation();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function handleEnter(key) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(key);
  }
  function handleLeave() {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "py-3" : "py-4 sm:py-5"
        }`}
      >
        <nav className="container-page flex justify-center">
          <div
            className={`glass-pill flex w-full max-w-[1060px] items-center justify-between rounded-full px-3 py-2 transition-all duration-300 sm:px-5 ${
              scrolled ? "bg-white/90 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.18)]" : "bg-white/75"
            }`}
          >
            {/* Brand mark */}
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2.5 pl-1"
              aria-label="Arun Gupta — Home"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0f172a] text-white shadow-sm">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M12 3.2L4.2 19.5h3.5L12 10.2l4.3 9.3h3.5L12 3.2z" />
                  <circle cx="12" cy="18.2" r="2" fill="#a5b4fc" />
                </svg>
              </span>
              <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.06em] text-[#0f172a]">
                {profile.brandMark}
              </span>
            </Link>

            {/* Center links + hover dropdowns */}
            <div className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => {
                const hasDropdown = Boolean(link.dropdown);
                const isOpen = openMenu === link.dropdown;
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => hasDropdown && handleEnter(link.dropdown)}
                    onMouseLeave={() => hasDropdown && handleLeave()}
                  >
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                          isActive && !link.to.includes("?")
                            ? "bg-slate-900/6 text-[#0f172a]"
                            : "text-slate-600 hover:bg-slate-900/4 hover:text-[#0f172a]"
                        }`
                      }
                    >
                      {link.label}
                      {hasDropdown && (
                        <FiChevronDown
                          className={`text-xs opacity-60 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </NavLink>

                    <AnimatePresence>
                      {hasDropdown && isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="absolute left-1/2 top-full z-50 mt-2.5 w-72 -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.22)] backdrop-blur-xl"
                        >
                          {DROPDOWNS[link.dropdown].map((item) => (
                            <Link
                              key={item.to + item.label}
                              to={item.to}
                              onClick={() => setOpenMenu(null)}
                              className="group flex flex-col gap-0.5 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-slate-50"
                            >
                              <span className="text-sm font-semibold text-slate-900 group-hover:text-[var(--color-accent)]">
                                {item.label}
                              </span>
                              <span className="text-xs text-slate-500">{item.desc}</span>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  aria-label="Open command menu (Ctrl+K)"
                  className="hidden h-9 items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 text-xs font-medium text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900 xl:inline-flex"
                >
                  <FiSearch className="text-xs" />
                  <span>Ctrl K</span>
                </button>
              )}

              <Link
                to="/contact"
                className="hidden items-center gap-1.5 rounded-full bg-[#0f172a] px-4 py-2 text-[13px] font-medium text-white shadow-[0_10px_24px_-10px_rgba(91,92,230,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#1e293b] sm:inline-flex"
              >
                Get In Touch <FiArrowRight className="text-xs" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 lg:hidden"
              >
                <FiMenu />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-white/98 text-[#0f172a] backdrop-blur-xl lg:hidden"
          >
            <div className="container-page flex items-center justify-between py-5">
              <Link to="/" onClick={() => setMobileOpen(false)} className="font-[family-name:var(--font-display)] text-base font-bold tracking-wide">
                {profile.name}
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200"
              >
                <FiX />
              </button>
            </div>

            <div className="container-page mt-4 flex flex-col">
              {[
                { to: "/", label: "Home" },
                { to: "/work", label: "Work & Projects" },
                { to: "/case-studies", label: "Case Studies" },
                { to: "/about", label: "About" },
                { to: "/experience", label: "Experience" },
                { to: "/contact", label: "Contact" },
              ].map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block border-b border-slate-100 py-4 font-[family-name:var(--font-display)] text-2xl font-semibold ${
                        isActive ? "text-[var(--color-accent)]" : "text-slate-800"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="cta-pill-dark inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  Get In Touch <FiArrowRight />
                </Link>
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-6 py-3.5 text-sm font-medium text-slate-800"
                >
                  <FiDownload /> Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
