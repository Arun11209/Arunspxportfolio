import { Link } from "react-router-dom";
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin, FiDownload, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { profile } from "@/data/profile";
import { whatsappChatLink } from "@/lib/whatsapp";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work & Projects" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
];

const SOCIALS = [
  { href: profile.linkedin, icon: FiLinkedin, label: "LinkedIn" },
  { href: profile.github, icon: FiGithub, label: "GitHub" },
  { href: whatsappChatLink, icon: FaWhatsapp, label: "WhatsApp" },
  { href: `mailto:${profile.email}`, icon: FiMail, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="surface-royal relative overflow-hidden text-white">
      {/* Subtle light rings in the royal-blue gradient */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-10 h-80 w-80 rounded-full bg-sky-400/15 blur-[90px]"
        aria-hidden="true"
      />

      <div className="container-page relative pt-20 pb-10 sm:pt-24">
        {/* Big "Let's talk" hero row */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow inline-flex items-center gap-2 text-sky-200/90">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Available for opportunities
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl font-bold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              Let&apos;s{" "}
              <span className="font-editorial font-normal text-sky-200">talk.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-blue-100/80 sm:text-base">
              Looking for someone to ship full-stack web apps, build AI/ML pipelines, or direct high-converting digital marketing &amp; video campaigns? Reach out directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappChatLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#1da851]"
            >
              <FaWhatsapp className="text-lg" /> WhatsApp Me
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0b1f6b] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-sky-50"
            >
              Start a Conversation <FiArrowRight />
            </Link>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-[#0b1f6b]">
                {profile.initials}
              </span>
              <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight">
                {profile.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-blue-100/75">
              {profile.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0b1f6b]"
              >
                <FiDownload /> Tech Resume
              </a>
              <a
                href={profile.marketingResumeUrl}
                download={profile.marketingResumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-blue-100 transition-colors hover:border-white hover:text-white"
              >
                <FiDownload /> Marketing Resume
              </a>
            </div>
          </div>

          <div>
            <h3 className="eyebrow mb-4 text-sky-200/75">Explore</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1 text-sm text-blue-100/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-4 text-sky-200/75">Direct Contact</h3>
            <ul className="flex flex-col gap-3 text-sm text-blue-100/85">
              <li className="flex items-center gap-2.5">
                <FiMail className="shrink-0 text-sky-300" />
                <a href={`mailto:${profile.email}`} className="hover:text-white hover:underline">
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="shrink-0 text-sky-300" />
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-white hover:underline">
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMapPin className="shrink-0 text-sky-300" />
                <span>{profile.location}</span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2.5">
              {SOCIALS.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#0b1f6b]"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-blue-100/65 sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span className="font-mono text-[11px] tracking-wider opacity-80">{profile.footerLine}</span>
          <Link to="/contact" className="inline-flex items-center gap-1 hover:text-white">
            Book a call <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </footer>
  );
}
