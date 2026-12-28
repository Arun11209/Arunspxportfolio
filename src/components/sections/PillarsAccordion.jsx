import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiPlus, FiMinus, FiArrowUpRight, FiCheck } from "react-icons/fi";
import { Link } from "react-router-dom";
import CoverArt from "@/components/ui/CoverArt";
import { accordionPillars } from "@/data/services";

/**
 * Deep-navy (#0b132b) accordion band featuring the 3 core pillars:
 *   01. Advanced Analytics
 *   02. Full-Stack Development
 *   03. Digital Marketing & Video
 */
export default function PillarsAccordion() {
  const [activeId, setActiveId] = useState(accordionPillars[0].id);
  const activePillar = accordionPillars.find((p) => p.id === activeId) || accordionPillars[0];

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      {/* Accordion items */}
      <div className="border-t border-white/12">
        {accordionPillars.map((pillar) => {
          const isOpen = pillar.id === activeId;
          return (
            <div key={pillar.id} className="border-b border-white/12">
              <button
                type="button"
                onClick={() => setActiveId(pillar.id)}
                aria-expanded={isOpen}
                className="group flex w-full items-center justify-between gap-4 py-6 text-left transition-colors"
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span
                    className={`font-mono text-xs transition-colors ${
                      isOpen ? "text-indigo-300" : "text-slate-500"
                    }`}
                  >
                    {pillar.index}
                  </span>
                  <div>
                    <h3
                      className={`font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight transition-colors sm:text-3xl ${
                        isOpen ? "text-white" : "text-slate-300 group-hover:text-white"
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs font-mono uppercase tracking-wider text-slate-400">
                      {pillar.eyebrow}
                    </p>
                  </div>
                </div>

                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-indigo-400/60 bg-indigo-500/20 text-indigo-200"
                      : "border-white/15 text-slate-400 group-hover:border-white/30 group-hover:text-white"
                  }`}
                >
                  {isOpen ? <FiMinus /> : <FiPlus />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-7 pl-8 sm:pl-11">
                      <p className="max-w-xl text-[15px] leading-relaxed text-slate-300">
                        {pillar.summary}
                      </p>

                      <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:gap-3">
                        {pillar.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200/90"
                          >
                            <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-500/25 text-indigo-300">
                              <FiCheck className="text-[10px]" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {pillar.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-white/12 bg-white/6 px-3 py-1 text-[11px] font-medium text-slate-200"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Synchronized framed preview panel */}
      <div className="lg:sticky lg:top-28">
        <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#121c3a] p-3 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.75)]">
          <div className="relative aspect-[16/11] overflow-hidden rounded-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full"
              >
                <CoverArt
                  src={activePillar.image}
                  seed={activePillar.title}
                  label={activePillar.eyebrow}
                  variant="navy"
                />
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b132b]/85 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-indigo-300">
                  {activePillar.metricLabel}
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-display)] text-base font-bold text-white">
                  {activePillar.metricValue}
                </p>
              </div>
              <Link
                to="/case-studies"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0b132b] transition-transform hover:scale-105"
                aria-label="Explore case studies"
              >
                <FiArrowUpRight />
              </Link>
            </div>
          </div>
          <p className="px-2 pt-3 pb-1 text-xs text-slate-400">{activePillar.imageCaption}</p>
        </div>
      </div>
    </div>
  );
}
