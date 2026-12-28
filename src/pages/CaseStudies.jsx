import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import CoverArt from "@/components/ui/CoverArt";
import { caseStudies } from "@/data/caseStudies";

export default function CaseStudies() {
  useSetNavTone("light");
  return (
    <PageTransition>
      <Helmet>
        <title>Case Studies — Arun Gupta | Strategy &amp; Engineering</title>
        <meta
          name="description"
          content="Deep-dive case studies covering LUNA16, EuroSAT Hybrid CNN+ViT, Tiri Innovative digital growth & brand film, Webninjaz internship, and Alexa sentiment NLP."
        />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/case-studies" />
      </Helmet>

      <div className="min-h-screen bg-[#fafbfd] text-[#0f172a]">
        <section className="hero-pastel-wash relative overflow-hidden pt-32 pb-16 sm:pt-36">
          <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="container-page relative">
            <Reveal>
              <span className="eyebrow text-[var(--color-accent)]">Case Studies</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="display-xl mt-3 text-4xl sm:text-6xl">
                The thinking,{" "}
                <span className="font-editorial font-normal text-[#4338ca]">end to end.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Context, architecture, strategy, execution and honest learnings from AI/ML pipelines, full-stack builds and brand growth campaigns.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="container-page py-16">
          <div className="flex flex-col gap-6">
            {caseStudies.map((cs, i) => (
              <motion.div
                key={cs.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              >
                <Link
                  to={`/case-studies/${cs.slug}`}
                  className="card-float group grid grid-cols-1 overflow-hidden rounded-2xl p-3 hover:-translate-y-1 hover:border-indigo-200 md:grid-cols-[1fr_1.35fr]"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-xl md:aspect-auto md:min-h-[240px]">
                    <CoverArt
                      src={cs.coverImage}
                      seed={cs.title}
                      label={cs.category}
                      variant="light"
                      imgClassName="group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center gap-3.5 p-6 md:p-9">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="eyebrow text-[var(--color-accent)]">{cs.category}</span>
                      <span className="font-mono text-xs text-slate-400">{cs.year}</span>
                    </div>
                    <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-snug tracking-tight text-[#0f172a] md:text-3xl">
                      {cs.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{cs.summary}</p>
                    <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#0f172a] group-hover:text-[var(--color-accent)]">
                      Read case study
                      <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
