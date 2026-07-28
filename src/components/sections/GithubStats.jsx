import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import { profile } from "@/data/profile";

// Rendered via the public github-readme-stats service — no backend of our
// own required, and it reflects the real, live GitHub profile.
const base = "https://github-readme-stats-nine-sage-36.vercel.app/api";

function StatImage({ src, alt, ratio = "16/9" }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative overflow-hidden rounded-xl" style={{ aspectRatio: ratio }}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-current/5" />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-contain transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

export default function GithubStats() {
  const u = profile.githubUsername;
  const common = `hide_border=true&bg_color=00000000&title_color=22d3ee&text_color=c9d1e0&icon_color=8b5cf6`;

  return (
    <section id="github-stats" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="GitHub Activity"
          index="05"
          title="Straight from the source."
          description="Live stats pulled from my GitHub profile — commits, streaks, and the languages I actually spend time in."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <GlassCard className="p-4 sm:p-6" tilt={false}>
              <StatImage src={`${base}?username=${u}&show_icons=true&${common}`} alt="GitHub stats summary" />
            </GlassCard>
          </Reveal>
          <Reveal delay={0.08}>
            <GlassCard className="p-4 sm:p-6" tilt={false}>
              <StatImage src={`${base}/top-langs/?username=${u}&layout=compact&${common}`} alt="Most used languages" />
            </GlassCard>
          </Reveal>
          <Reveal delay={0.16} className="lg:col-span-2">
            <GlassCard className="p-4 sm:p-6" tilt={false}>
              <StatImage
                src={`https://streak-stats.demolab.com/?user=${u}&hide_border=true&background=00000000&ring=8b5cf6&fire=22d3ee&currStreakLabel=22d3ee`}
                alt="GitHub contribution streak"
                ratio="21/6"
              />
            </GlassCard>
          </Reveal>
        </div>

        <p className="mt-6 text-center text-xs text-current/40">
          Stats refresh automatically from{" "}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" data-cursor="link" className="underline decoration-dotted hover:text-[var(--color-accent-cyan)]">
            github.com/{u}
          </a>
        </p>
      </div>
    </section>
  );
}
