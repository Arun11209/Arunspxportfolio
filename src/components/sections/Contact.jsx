import { useState } from "react";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiPhone, FiBriefcase, FiTag, FiMessageSquare, FiSend, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const FIELDS = [
  { name: "name", label: "Full Name", icon: FiUser, type: "text", required: true, placeholder: "Jane Doe" },
  { name: "email", label: "Email", icon: FiMail, type: "email", required: true, placeholder: "jane@company.com" },
  { name: "phone", label: "Phone Number", icon: FiPhone, type: "tel", required: false, placeholder: "+1 555 000 1234" },
  { name: "company", label: "Company", icon: FiBriefcase, type: "text", required: false, placeholder: "Acme Inc." },
  { name: "subject", label: "Subject", icon: FiTag, type: "text", required: true, placeholder: "Role / project opportunity" },
];

const initialForm = { name: "", email: "", phone: "", company: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "That email looks incomplete.";
    if (!form.subject.trim()) next.subject = "Give it a quick subject.";
    if (!form.message.trim()) next.message = "Say a little about why you're reaching out.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const link = buildWhatsAppLink(form);
    window.open(link, "_blank", "noopener,noreferrer");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Get In Touch"
          index="08"
          title="Have a role, project, or idea in mind?"
          description="Fill this out and it opens a WhatsApp chat with everything pre-filled — no forms disappearing into a void."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Direct contact panel */}
          <Reveal direction="right">
            <GlassCard className="flex h-full flex-col justify-between p-6 sm:p-8" tilt={false}>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">Prefer to reach out directly?</h3>
                <p className="mt-2 text-sm text-current/60">Every channel below goes straight to me — no recruiters' inbox in between.</p>

                <ul className="mt-8 flex flex-col gap-5">
                  <li className="flex items-center gap-3">
                    <span className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--color-accent-cyan)]"><FiMail /></span>
                    <div>
                      <p className="text-xs text-current/40">Email</p>
                      <a href={`mailto:${profile.email}`} data-cursor="link" className="text-sm font-medium hover:text-[var(--color-accent-cyan)]">{profile.email}</a>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--color-accent-cyan)]"><FiPhone /></span>
                    <div>
                      <p className="text-xs text-current/40">Phone</p>
                      <a href={`tel:${profile.phone}`} data-cursor="link" className="text-sm font-medium hover:text-[var(--color-accent-cyan)]">{profile.phone}</a>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--color-accent-cyan)]"><FiMapPin /></span>
                    <div>
                      <p className="text-xs text-current/40">Location</p>
                      <p className="text-sm font-medium">{profile.location}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <a
                href={buildWhatsAppLink({ subject: "Quick hello", message: "Hi Arun, saying hello from your portfolio!" })}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="mt-8 flex items-center justify-center gap-2 rounded-full bg-emerald-500/15 py-3 text-sm font-semibold text-emerald-400 transition-colors hover:bg-emerald-500/25"
              >
                <FaWhatsapp className="text-lg" /> Message on WhatsApp
              </a>
            </GlassCard>
          </Reveal>

          {/* Form */}
          <Reveal direction="left">
            <GlassCard className="p-6 sm:p-8" tilt={false}>
              <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {FIELDS.map((field) => (
                  <div key={field.name} className={field.name === "subject" ? "sm:col-span-2" : ""}>
                    <label htmlFor={field.name} className="mb-1.5 block text-xs font-medium text-current/60">
                      {field.label} {field.required && <span className="text-[var(--color-accent-cyan)]">*</span>}
                    </label>
                    <div className="glass flex items-center gap-2.5 rounded-xl px-3.5 py-3 focus-within:border-[var(--color-accent-cyan)]/60">
                      <field.icon className="shrink-0 text-current/40" />
                      <input
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        className="w-full bg-transparent text-sm outline-none placeholder:text-current/30"
                        aria-invalid={!!errors[field.name]}
                      />
                    </div>
                    {errors[field.name] && <p className="mt-1 text-xs text-red-400">{errors[field.name]}</p>}
                  </div>
                ))}

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-current/60">
                    Message <span className="text-[var(--color-accent-cyan)]">*</span>
                  </label>
                  <div className="glass flex items-start gap-2.5 rounded-xl px-3.5 py-3 focus-within:border-[var(--color-accent-cyan)]/60">
                    <FiMessageSquare className="mt-1 shrink-0 text-current/40" />
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me a bit about the role or project…"
                      className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-current/30"
                      aria-invalid={!!errors.message}
                    />
                  </div>
                  {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                </div>

                <div className="sm:col-span-2 mt-2 flex flex-wrap items-center gap-4">
                  <Button type="submit" variant="primary" size="lg" icon={<FiSend />} data-cursor="link">
                    Send via WhatsApp
                  </Button>
                  {sent && (
                    <motion.span
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-emerald-400"
                    >
                      Opening WhatsApp with your message ready to send…
                    </motion.span>
                  )}
                </div>
                <p className="sm:col-span-2 text-xs text-current/35">
                  This form doesn't connect to a server — submitting opens WhatsApp with your details pre-filled so you send it yourself.
                </p>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
