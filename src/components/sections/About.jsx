import { FiCalendar, FiGlobe, FiHeart, FiBookOpen } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import { profile, personalDetails } from "@/data/profile";
import { timeline } from "@/data/timeline";

const TYPE_STYLES = {
  education: { label: "Education", tone: "text-[var(--color-accent-blue)]", dot: "bg-[var(--color-accent-blue)]" },
  certification: { label: "Certification", tone: "text-[var(--color-accent-violet)]", dot: "bg-[var(--color-accent-violet)]" },
  achievement: { label: "Achievement", tone: "text-[var(--color-accent-cyan)]", dot: "bg-[var(--color-accent-cyan)]" },
};

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="About Me" index="01" title="Building things that hold up under real use." align="left" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_0.85fr]">
          {/* Narrative + timeline */}
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-current/70">{profile.summary}</p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <h3 className="mb-8 font-[family-name:var(--font-display)] text-xl font-semibold">Experience &amp; Education</h3>
              <ol className="relative border-l border-current/10 pl-6">
                {timeline.map((item, i) => {
                  const style = TYPE_STYLES[item.type];
                  return (
                    <Reveal as="li" key={item.id} delay={i * 0.05} className="relative mb-10 last:mb-0">
                      <span className={`absolute -left-[1.65rem] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[var(--color-void)] [html.light_&]:ring-[var(--color-void-light)] ${style.dot}`} />
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className={`eyebrow ${style.tone}`}>{style.label}</span>
                        {item.current && (
                          <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">Current</span>
                        )}
                        <span className="font-mono text-xs text-current/40">{item.period}</span>
                      </div>
                      <h4 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-semibold">{item.title}</h4>
                      <p className="text-sm text-current/50">{item.org}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-current/60">{item.detail}</p>
                    </Reveal>
                  );
                })}
              </ol>
            </Reveal>
          </div>

          {/* Quick facts card */}
          <Reveal direction="left" className="lg:sticky lg:top-28 lg:self-start">
            <GlassCard className="p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-current/40">whoami.json</span>
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
                </span>
              </div>

              <div className="mt-6 font-mono text-sm leading-relaxed">
                <p><span className="text-current/40">name:</span> <span className="text-current">"{profile.name}"</span></p>
                <p><span className="text-current/40">role:</span> <span className="text-[var(--color-accent-cyan)]">"{profile.currentRole}"</span></p>
                <p><span className="text-current/40">org:</span> <span className="text-current">"{profile.currentOrg}"</span></p>
                <p><span className="text-current/40">location:</span> <span className="text-current">"{profile.location}"</span></p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-current/10 pt-6">
                <div className="flex items-start gap-2.5">
                  <FiBookOpen className="mt-0.5 shrink-0 text-current/40" />
                  <div>
                    <p className="text-xs text-current/40">Studying</p>
                    <p className="text-sm font-medium">BCA — Data Science</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <FiCalendar className="mt-0.5 shrink-0 text-current/40" />
                  <div>
                    <p className="text-xs text-current/40">Graduating</p>
                    <p className="text-sm font-medium">Aug 2026</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <FiGlobe className="mt-0.5 shrink-0 text-current/40" />
                  <div>
                    <p className="text-xs text-current/40">Languages</p>
                    <p className="text-sm font-medium">{personalDetails.languages.join(", ")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <FiHeart className="mt-0.5 shrink-0 text-current/40" />
                  <div>
                    <p className="text-xs text-current/40">Interests</p>
                    <p className="text-sm font-medium">{personalDetails.interests.slice(0, 2).join(", ")}</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
