import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiDownload, FiArrowRight, FiChevronDown } from "react-icons/fi";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useGsapTextReveal } from "@/hooks/useGsapTextReveal";
import { useGsapParallax } from "@/hooks/useGsapParallax";
import { profile } from "@/data/profile";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";
import logo from "@/assets/logo-mark.png";

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -76, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  const typed = useTypewriter(profile.taglineWords);
  const whatsappLink = buildWhatsAppLink({ subject: "Let's talk", message: "Hi Arun, I'd love to chat about an opportunity." });
  const headingRef = useGsapTextReveal({ delay: 0.35 });
  const orbitParallaxRef = useGsapParallax({ distance: 50 });

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 lg:pt-24">
      <div className="container-page grid w-full grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-xs text-current/70">{profile.availability}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="eyebrow text-[var(--color-accent-violet)]"
          >
            {profile.bootLine}
          </motion.p>

          <h1
            ref={headingRef}
            className="mt-4 font-[family-name:var(--font-display)] text-[13vw] leading-[0.95] font-semibold tracking-tight sm:text-6xl md:text-7xl lg:text-[5.2rem]"
          >
            Hi, I&apos;m
            <br />
            <span className="text-gradient">{profile.name}</span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-5 flex h-9 items-center font-[family-name:var(--font-mono)] text-lg text-current/70 sm:text-xl"
          >
            <span>{typed}</span>
            <span className="ml-1 inline-block h-6 w-[2px] animate-blink bg-[var(--color-accent-cyan)]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-current/60 md:text-lg"
          >
            {profile.shortBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button variant="primary" size="lg" icon={<FiArrowRight />} onClick={() => scrollToSection("contact")} data-cursor="link">
              Hire Me
            </Button>
            <Button
              as="a"
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              data-cursor="link"
            >
              Let&apos;s Talk
            </Button>
            <Button as="a" href={profile.resumeUrl} download variant="ghost" size="lg" icon={<FiDownload />} iconPosition="left" data-cursor="link">
              Resume
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-current/55"
          >
            <a href={profile.github} target="_blank" rel="noopener noreferrer" data-cursor="link" className="flex items-center gap-2 hover:text-[var(--color-accent-cyan)]">
              <FiGithub /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="link" className="flex items-center gap-2 hover:text-[var(--color-accent-cyan)]">
              <FiLinkedin /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} data-cursor="link" className="flex items-center gap-2 hover:text-[var(--color-accent-cyan)]">
              <FiMail /> {profile.email}
            </a>
            <span className="flex items-center gap-2">
              <FiMapPin /> {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Orbiting brand mark */}
        <motion.div
          ref={orbitParallaxRef}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto hidden aspect-square w-full max-w-md items-center justify-center lg:flex"
        >
          <div className="absolute inset-0 rounded-full bg-[var(--color-accent-violet)]/20 blur-[100px]" />

          <div className="absolute h-full w-full rounded-full border border-current/10 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="absolute h-[78%] w-[78%] rounded-full border border-dashed border-current/15" style={{ animation: "orbit 60s linear infinite" }} />

          {/* orbiting nodes */}
          <motion.div className="absolute h-full w-full" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 16, ease: "linear" }}>
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--color-accent-cyan)] shadow-[0_0_16px_4px_var(--color-accent-cyan)]" />
          </motion.div>
          <motion.div className="absolute h-[78%] w-[78%]" animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 22, ease: "linear" }}>
            <span className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[var(--color-accent-violet)] shadow-[0_0_16px_4px_var(--color-accent-violet)]" />
          </motion.div>

          <motion.div
            className="relative flex h-56 w-56 items-center justify-center rounded-[2rem] glass p-3 animate-float sm:h-64 sm:w-64"
          >
            <img src={logo} alt="ARUN SPX007 emblem" className="h-full w-full rounded-[1.5rem] object-cover" />
          </motion.div>

          {/* floating tech chips */}
          <motion.span
            className="glass absolute -left-4 top-6 rounded-xl px-3 py-2 font-mono text-xs animate-float-slow"
            style={{ animationDelay: "-1s" }}
          >
            React.js
          </motion.span>
          <motion.span
            className="glass absolute -right-6 bottom-16 rounded-xl px-3 py-2 font-mono text-xs animate-float-slow"
            style={{ animationDelay: "-3s" }}
          >
            TensorFlow
          </motion.span>
          <motion.span
            className="glass absolute bottom-0 left-6 rounded-xl px-3 py-2 font-mono text-xs animate-float-slow"
            style={{ animationDelay: "-5s" }}
          >
            Python
          </motion.span>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        onClick={() => scrollToSection("about")}
        data-cursor="link"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-current/40 sm:flex"
      >
        <span className="eyebrow">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <FiChevronDown />
        </motion.span>
      </motion.button>
    </section>
  );
}
