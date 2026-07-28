import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { achievements } from "@/data/achievements";

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Track Record" index="04" title="Numbers that back up the work." />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {achievements.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08} direction="scale">
              <GlassCard className="flex flex-col items-center gap-2 p-6 text-center sm:p-8" tilt={false}>
                <span className="font-[family-name:var(--font-display)] text-4xl font-bold text-gradient sm:text-5xl">
                  <AnimatedCounter value={item.value} suffix={item.suffix} decimals={item.decimals || 0} />
                </span>
                <span className="text-xs text-current/55 sm:text-sm">{item.label}</span>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
