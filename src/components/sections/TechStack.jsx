import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import Skeleton from "@/components/ui/Skeleton";
import { Icon } from "@/lib/iconMap";
import { skillGroups } from "@/data/skills";
import TechMarquee from "./TechMarquee";

const SkillsRadar = lazy(() => import("./SkillsRadar"));

export default function TechStack() {
  return (
    <section id="tech-stack" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Tech Stack"
          index="02"
          title="A toolkit built for shipping and for reading data closely."
          description="From React front ends to TensorFlow notebooks — the stack I reach for most, grouped the way I actually use it."
        />
      </div>

      <Reveal direction="fade" className="mb-16">
        <TechMarquee />
      </Reveal>

      <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.06}>
              <GlassCard className="h-full p-6">
                <h3 className="mb-5 font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wide text-current/70">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <motion.div
                      key={item.name}
                      whileHover={{ y: -4, scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="glass flex items-center gap-2 rounded-xl px-3 py-2"
                      title={item.name}
                    >
                      <Icon name={item.icon} className="text-base text-[var(--color-accent-cyan)]" />
                      <span className="text-xs font-medium text-current/80">{item.name}</span>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal direction="left">
          <Suspense fallback={<Skeleton className="h-[26rem] w-full" />}>
            <SkillsRadar />
          </Suspense>
        </Reveal>
      </div>
    </section>
  );
}
