import { Helmet } from "react-helmet-async";
import { FiAward } from "react-icons/fi";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ExperienceTimeline from "@/components/experience/ExperienceTimeline";
import { experience, extraCurricular } from "@/data/experience";

export default function Experience() {
  useSetNavTone("light");
  return (
    <PageTransition>
      <Helmet>
        <title>Experience — Arun Gupta | Web &amp; Digital Marketing</title>
        <meta
          name="description"
          content="Professional experience of Arun Gupta — Web Development & Digital Marketing Associate at TIRI Systems and Web Development Intern at Webninjaz Technology."
        />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/experience" />
      </Helmet>

      <div className="min-h-screen bg-[#fafbfd] text-[#0f172a]">
        <section className="hero-pastel-wash relative overflow-hidden pt-32 pb-16 sm:pt-36">
          <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="container-page relative">
            <Reveal>
              <span className="eyebrow text-[var(--color-accent)]">Experience</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="display-xl mt-3 text-4xl sm:text-6xl">
                Where I&apos;ve{" "}
                <span className="font-editorial font-normal text-[#4338ca]">worked.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Two roles at the intersection of full-stack web engineering and digital growth — building fast sites, then driving SEO, content and commercial video to them.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="container-page py-16">
          <ExperienceTimeline items={experience} />
        </section>

        <section className="container-page pb-24">
          <SectionHeading eyebrow="Beyond Work" title="Extra-Curricular" align="left" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {extraCurricular.map((e) => (
              <Reveal key={e}>
                <div className="card-float flex items-start gap-3.5 rounded-2xl p-6">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[var(--color-accent)]">
                    <FiAward />
                  </span>
                  <p className="leading-relaxed text-slate-700">{e}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
