import { Helmet } from "react-helmet-async";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappChatLink } from "@/lib/whatsapp";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { profile } from "@/data/profile";

const DETAILS = [
  { icon: FaWhatsapp, label: "WhatsApp (Fastest)", value: profile.phone, href: whatsappChatLink, highlight: true },
  { icon: FiMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: FiPhone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: FiLinkedin, label: "LinkedIn", value: "in/arungupta258", href: profile.linkedin },
  { icon: FiGithub, label: "GitHub", value: profile.githubUsername, href: profile.github },
  { icon: FiMapPin, label: "Location", value: profile.location, href: null },
];

export default function Contact() {
  useSetNavTone("light");
  return (
    <PageTransition>
      <Helmet>
        <title>Contact — Arun Gupta</title>
        <meta
          name="description"
          content="Get in touch with Arun Gupta via WhatsApp or email for Full-Stack Development, AI/ML, Digital Marketing and Video Production roles or projects."
        />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/contact" />
      </Helmet>

      <div className="hero-pastel-wash relative min-h-screen pt-32 pb-24 text-[#0f172a] sm:pt-36">
        <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <section className="container-page relative">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <Reveal>
                <span className="eyebrow text-[var(--color-accent)]">Contact</span>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="display-xl mt-3 text-4xl sm:text-5xl md:text-6xl">
                  Have a project or role{" "}
                  <span className="font-editorial font-normal text-[#4338ca]">in mind?</span>
                </h1>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg">
                  Message me directly on WhatsApp or use the form — it pre-fills your details straight into a chat with me.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <ul className="mt-10 flex flex-col gap-4">
                  {DETAILS.map(({ icon: Icon, label, value, href, highlight }) => (
                    <li key={label} className="flex items-center gap-4">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-sm ${
                          highlight
                            ? "border-[#25D366]/30 bg-[#25D366]/10 text-[#1da851]"
                            : "border-slate-200 bg-white text-slate-600"
                        }`}
                      >
                        <Icon className="text-lg" />
                      </span>
                      <div>
                        <p className="eyebrow text-slate-400">{label}</p>
                        {href ? (
                          <a
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            className="font-medium text-[#0f172a] transition-colors hover:text-[var(--color-accent)]"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="font-medium text-[#0f172a]">{value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="card-float rounded-3xl p-6 sm:p-8">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
