import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiCommand } from "react-icons/fi";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Button from "@/components/ui/Button";
import logo from "@/assets/logo-mark.png";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "tech-stack", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "testimonials", label: "Testimonials" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -76, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}
      >
        <nav className="container-page">
          <div className={`glass flex items-center justify-between rounded-2xl px-4 py-2.5 transition-shadow duration-300 ${scrolled ? "shadow-lg shadow-black/10" : ""}`}>
            <button
              onClick={() => scrollToSection("home")}
              data-cursor="link"
              className="flex items-center gap-2.5"
              aria-label="Go to home"
            >
              <img src={logo} alt="ARUN SPX007 logo" className="h-9 w-9 rounded-lg object-cover" />
              <span className="hidden font-[family-name:var(--font-display)] text-sm font-semibold tracking-wide sm:block">
                ARUN <span className="text-gradient">SPX007</span>
              </span>
            </button>

            <div className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  data-cursor="link"
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    activeSection === link.id ? "text-current" : "text-current/55 hover:text-current"
                  }`}
                >
                  {activeSection === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }))}
                data-cursor="link"
                className="glass hidden items-center gap-2 rounded-full px-3 py-2 text-xs text-current/60 md:flex"
                aria-label="Open command menu"
              >
                <FiCommand className="text-sm" />
                <span className="font-mono">K</span>
              </button>
              <ThemeToggle />
              <div className="hidden sm:block">
                <Button size="sm" onClick={() => scrollToSection("contact")} data-cursor="link">
                  Hire Me
                </Button>
              </div>
              <button
                onClick={() => setMobileOpen(true)}
                data-cursor="link"
                aria-label="Open menu"
                className="glass flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
              >
                <FiMenu />
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[var(--color-void)]/98 backdrop-blur-xl lg:hidden [html.light_&]:bg-[var(--color-void-light)]/98"
          >
            <div className="container-page flex items-center justify-between py-5">
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-wide">
                ARUN <span className="text-gradient">SPX007</span>
              </span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="glass flex h-10 w-10 items-center justify-center rounded-full">
                <FiX />
              </button>
            </div>
            <div className="container-page mt-8 flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => {
                    scrollToSection(link.id);
                    setMobileOpen(false);
                  }}
                  className={`border-b border-current/10 py-4 text-left font-[family-name:var(--font-display)] text-2xl font-medium ${
                    activeSection === link.id ? "text-gradient" : "text-current/80"
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
