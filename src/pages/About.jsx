import { Helmet } from "react-helmet-async";
import { FiDownload } from "react-icons/fi";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import CoverArt from "@/components/ui/CoverArt";
import { Icon } from "@/lib/iconMap";
import { profile, expertise } from "@/data/profile";
import { skillGroups, certifications, nonTechnicalSkills } from "@/data/skills";
import { education } from "@/data/experience";

export default function About() {
  useSetNavTone("light");
  return (
    <PageTransition>
      <Helmet>
        <title>About — Arun Gupta | Full-Stack, Data Science &amp; Marketing</title>
        <meta
          name="description"
          content="About Arun Gupta — BCA (Data Science) at GLA University. Full-stack web developer, ML engineer, and digital marketing & video creator."
        />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/about" />
      </Helmet>

      <div className="min-h-screen bg-[#fafbfd] text-[#0f172a]">
        <section className="hero-pastel-wash relative overflow-hidden pt-32 pb-16 sm:pt-36">
          <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="container-page relative">
            <Reveal>
              <span className="eyebrow text-[var(--color-accent)]">About</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="display-xl mt-3 max-w-4xl text-4xl sm:text-5xl md:text-6xl">
                The thinking behind the{" "}
                <span className="font-editorial font-normal text-[#4338ca]">code &amp; growth.</span>
              </h1>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
              <Reveal delay={0.14}>
                <p className="text-base leading-relaxed text-slate-700 sm:text-lg">{profile.shortBio}</p>
                <p className="mt-5 text-base leading-relaxed text-slate-600">{profile.summary}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={profile.resumeUrl}
                    download={profile.resumeFileName}
                    className="cta-pill-dark inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold hover:-translate-y-0.5"
                  >
                    <FiDownload /> Tech / Full-Stack Resume
                  </a>
                  <a
                    href={profile.marketingResumeUrl}
                    download={profile.marketingResumeFileName}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-slate-300"
                  >
                    <FiDownload /> Digital Marketing Resume
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="card-float overflow-hidden rounded-2xl p-3">
                  <div className="aspect-[16/10] overflow-hidden rounded-xl">
                    <CoverArt src="/assets/covers/hero-pill.jpg" alt="Studio collaboration" loading="eager" />
                  </div>
                  <div className="p-4">
                    <h3 className="eyebrow mb-3 text-slate-400">Core Expertise</h3>
                    <div className="flex flex-wrap gap-2">
                      {expertise.map((e) => (
                        <span key={e} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                          {e}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="container-page py-20">
          <SectionHeading
            eyebrow="Toolkit"
            title="Skills & Capabilities"
            description="Full-stack web development, Data Science/ML, digital marketing and production tools."
            align="left"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {skillGroups.map((group, gi) => (
              <Reveal key={group.id} delay={(gi % 2) * 0.08}>
                <div className="card-float h-full rounded-2xl p-6">
                  <h3 className="mb-5 font-[family-name:var(--font-display)] text-lg font-bold text-[#0f172a]">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-[var(--color-accent)]"
                      >
                        <Icon name={item.icon} className="text-base" />
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <div className="card-float rounded-2xl p-6">
              <h3 className="eyebrow mb-4 text-slate-400">Non-Technical Strengths</h3>
              <div className="flex flex-wrap gap-2.5">
                {nonTechnicalSkills.map((s) => (
                  <span key={s} className="rounded-full bg-[#0b132b] px-4 py-2 text-sm font-medium text-white">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Education + Certifications */}
        <section className="container-page pb-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Education" title="Academic Background" align="left" />
              <div className="flex flex-col gap-4">
                {education.map((ed) => (
                  <Reveal key={ed.id}>
                    <div className="card-float rounded-2xl p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs text-slate-400">{ed.period}</span>
                        {ed.current && (
                          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-accent)]">
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-[#0f172a]">
                        {ed.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-500">{ed.org}</p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{ed.detail}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading eyebrow="Certifications" title="Certifications" align="left" />
              <div className="flex flex-col gap-4">
                {certifications.map((c) => (
                  <Reveal key={c.title}>
                    <div className="card-float rounded-2xl p-6">
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-[#0f172a]">
                        {c.title}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[var(--color-accent)]">{c.org}</p>
                      <ul className="mt-3 flex flex-col gap-2">
                        {c.points.map((p) => (
                          <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
