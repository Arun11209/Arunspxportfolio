import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiPlay, FiStar } from "react-icons/fi";
import AuroraBackground from "@/components/layout/AuroraBackground";
import CoverArt from "@/components/ui/CoverArt";
import { profile } from "@/data/profile";

/**
 * Airy, pastel-iridescent hero matching the uploaded mockup:
 * - Floating R3F 3D iridescent geometry behind crisp headline typography
 * - Inline real-life photo pill (`/assets/covers/hero-pill.jpg`)
 * - Rounded dark CTA pill with soft purple underglow + white "Watch Reel" pill
 * - Bottom-left avatar proof strip + CGPA rating badge
 * - Bottom-right floating "Latest Launch: LUNA16 AI Medical Pipeline" card
 */

const PROOF_AVATARS = [
  { src: "/assets/covers/dev-workspace.jpg", alt: "Full-stack engineering" },
  { src: "/assets/covers/luna16.jpg", alt: "Medical AI pipeline" },
  { src: "/assets/covers/film-studio.jpg", alt: "Video production" },
];

export default function Hero({ onWatchReel }) {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-20">
      <AuroraBackground />

      <div className="container-page relative z-10 flex flex-col items-center text-center">
        {/* Top identity pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="glass-pill mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-slate-700 sm:text-[13px]"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
          <span>{profile.badge}</span>
          <span className="hidden text-slate-300 sm:inline">•</span>
          <span className="hidden text-slate-500 sm:inline">{profile.educationTag}</span>
        </motion.div>

        {/* Display headline with inline photo pill */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[920px] font-[family-name:var(--font-display)] text-[clamp(2.35rem,6.2vw,4.85rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0f172a]"
        >
          <span className="block">Crafting high-impact</span>

          <span className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4">
            <span
              className="inline-flex h-[0.95em] w-[2.15em] shrink-0 overflow-hidden rounded-full border-2 border-white shadow-[0_14px_30px_-10px_rgba(15,23,42,0.28)]"
              aria-hidden="true"
            >
              <CoverArt
                src="/assets/covers/hero-pill.jpg"
                alt="Creative collaboration studio"
                loading="eager"
              />
            </span>
            <span>
              digital products with{" "}
              <span className="font-editorial font-normal text-[#4338ca]">AI,</span>
            </span>
          </span>

          <span className="block">
            code &amp;{" "}
            <span className="font-editorial font-normal text-[#0f172a]">cinematic vision.</span>
          </span>
        </motion.h1>

        {/* Supporting copy */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-6 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-[17px]"
        >
          {profile.heroSupport}
        </motion.p>

        {/* Pill CTAs (dark pill with purple underglow + white outline pill) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Link
            to="/work"
            className="cta-pill-dark inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold hover:-translate-y-0.5 hover:bg-[#1e293b]"
          >
            View Projects <FiArrowRight />
          </Link>

          <button
            type="button"
            onClick={onWatchReel}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#0f172a] shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 text-[#0f172a]">
              <FiPlay className="ml-0.5 text-[10px]" />
            </span>
            Watch Reel
          </button>
        </motion.div>

        {/* Bottom row: Avatar proof strip (left) & floating Latest Launch card (right) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="mt-14 grid w-full max-w-[1060px] grid-cols-1 items-end gap-5 md:grid-cols-[auto_1fr_auto] lg:mt-16"
        >
          {/* Proof strip */}
          <div className="glass-pill mx-auto flex flex-wrap items-center justify-center gap-4 rounded-2xl px-5 py-3.5 text-left md:mx-0 md:rounded-full">
            <div className="flex -space-x-2.5">
              {PROOF_AVATARS.map((av) => (
                <div
                  key={av.src}
                  className="h-9 w-9 overflow-hidden rounded-full border-2 border-white shadow-sm"
                >
                  <CoverArt src={av.src} alt={av.alt} loading="eager" />
                </div>
              ))}
            </div>

            <div className="flex items-center gap-5 divide-x divide-slate-200/80">
              {profile.stats.map((st, idx) => (
                <div key={st.label} className={idx > 0 ? "pl-5" : ""}>
                  <p className="font-[family-name:var(--font-display)] text-lg font-bold leading-none text-[#0f172a]">
                    {st.value}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-slate-500">{st.label}</p>
                </div>
              ))}
              <div className="hidden items-center gap-1.5 pl-5 sm:flex">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-[var(--color-accent)]">
                  <FiStar className="fill-current text-[11px]" />
                </span>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold leading-none text-[#0f172a]">
                    {profile.rating.score} {profile.rating.scale}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">{profile.rating.note}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:block" />

          {/* Floating Latest Launch card (Morrow/mockup framed card) */}
          <Link
            to="/work/luna16-lung-nodule-pipeline"
            className="card-float group mx-auto w-full max-w-[270px] overflow-hidden rounded-2xl p-2.5 text-left hover:-translate-y-1 md:mx-0"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-100">
              <CoverArt
                src="/assets/covers/luna16.jpg"
                alt="LUNA16 diagnostic workstation"
                loading="eager"
                imgClassName="group-hover:scale-105"
              />
            </div>
            <div className="px-1.5 pt-2.5 pb-1">
              <p className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                <span>Latest Launch</span>
                <span className="rounded-full bg-indigo-50 px-2 py-0.5 font-mono text-[10px] text-[var(--color-accent)]">
                  AI / ML
                </span>
              </p>
              <p className="mt-1 flex items-center justify-between font-[family-name:var(--font-display)] text-sm font-bold text-[#0f172a]">
                <span>LUNA16 AI Medical Pipeline</span>
                <FiArrowRight className="shrink-0 text-xs text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]" />
              </p>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
