import { FiGithub, FiLinkedin, FiInstagram, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { profile } from "@/data/profile";
import Reveal from "@/components/ui/Reveal";
import logo from "@/assets/logo-mark.png";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "tech-stack", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = [
  { href: profile.github, icon: FiGithub, label: "GitHub" },
  { href: profile.linkedin, icon: FiLinkedin, label: "LinkedIn" },
  { href: profile.instagram, icon: FiInstagram, label: "Instagram" },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -76, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function Footer() {
  return (
    <footer className="relative border-t border-current/10 pt-20 pb-8">
      <div className="container-page">
        <Reveal className="grid grid-cols-1 gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img src={logo} alt="ARUN SPX007 logo" className="h-9 w-9 rounded-lg object-cover" />
              <span className="font-[family-name:var(--font-display)] text-lg font-semibold">
                ARUN <span className="text-gradient">SPX007</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-current/55">{profile.summary}</p>
            <p className="eyebrow mt-5 text-current/40">{profile.footerLine}</p>
          </div>

          <div>
            <h3 className="eyebrow mb-5 text-current/50">Navigate</h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    data-cursor="link"
                    className="text-sm text-current/65 transition-colors hover:text-[var(--color-accent-cyan)]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-5 text-current/50">Get in Touch</h3>
            <ul className="flex flex-col gap-3 text-sm text-current/65">
              <li className="flex items-center gap-2.5">
                <FiMail className="shrink-0 text-current/40" />
                <a href={`mailto:${profile.email}`} data-cursor="link" className="hover:text-[var(--color-accent-cyan)]">
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="shrink-0 text-current/40" />
                <a href={`tel:${profile.phone}`} data-cursor="link" className="hover:text-[var(--color-accent-cyan)]">
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMapPin className="shrink-0 text-current/40" />
                {profile.location}
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  aria-label={label}
                  className="glass flex h-9 w-9 items-center justify-center rounded-full text-current/70 transition-colors hover:text-[var(--color-accent-cyan)]"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-current/10 pt-6 text-xs text-current/40 sm:flex-row">
          <span>© {new Date().getFullYear()} Arun Gupta. All rights reserved.</span>
          <span className="font-mono">Built with React, Tailwind &amp; Framer Motion.</span>
        </div>
      </div>
    </footer>
  );
}
