import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiPlay } from "react-icons/fi";
import CoverArt from "@/components/ui/CoverArt";

/**
 * Clean rounded project card supporting:
 *  - `light` / `cream`: floating white Morrow-style card with soft shadow
 *  - `ink` / `navy`: deep-navy mockup card with hairline border
 *  - Optional muted hover video loop when `project.videoUrl` is present
 */
export default function ProjectCard({ project, tone = "light", index = 0 }) {
  const dark = tone === "ink" || tone === "navy";
  const isVideo = Boolean(project.videoUrl);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        to={`/work/${project.slug}`}
        className={`group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 ${
          dark
            ? "border border-white/10 bg-[#121c3a] text-white shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)] hover:-translate-y-1 hover:border-indigo-400/50"
            : "card-float text-[#0f172a] hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_24px_55px_-20px_rgba(15,23,42,0.16)]"
        }`}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <CoverArt
            src={project.coverImage || project.thumbnail}
            videoSrc={project.videoUrl}
            seed={project.title}
            label={project.category}
            variant={dark ? "navy" : "light"}
            imgClassName="group-hover:scale-105"
          />

          {/* Top pill badge */}
          <span
            className={`absolute right-3.5 top-3.5 rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-md ${
              dark
                ? "border border-white/15 bg-[#0b132b]/75 text-white/90"
                : "border border-white/80 bg-white/90 text-slate-700 shadow-sm"
            }`}
          >
            {project.badge || project.category}
          </span>

          {isVideo && (
            <span className="absolute left-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0f172a] shadow-md transition-transform group-hover:scale-105">
              <FiPlay className="ml-0.5 text-sm" />
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2.5 p-6">
          <div className="flex items-center justify-between gap-3">
            <span className={`eyebrow ${dark ? "text-indigo-300" : "text-[var(--color-accent)]"}`}>
              {project.category}
            </span>
            {project.publishedDate && (
              <span className={`font-mono text-[11px] ${dark ? "text-slate-400" : "text-slate-400"}`}>
                {project.publishedDate}
              </span>
            )}
          </div>

          <h3 className="font-[family-name:var(--font-display)] text-xl font-bold leading-snug tracking-tight">
            {project.title}
          </h3>

          <p className={`text-sm leading-relaxed line-clamp-2 ${dark ? "text-slate-300/85" : "text-slate-600"}`}>
            {project.description}
          </p>

          <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-current/10">
            <div className="flex flex-wrap gap-1.5">
              {(project.tags || []).slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    dark
                      ? "bg-white/8 text-slate-200"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <span
              className={`inline-flex shrink-0 items-center gap-1 text-xs font-semibold ${
                dark ? "text-indigo-300" : "text-[#0f172a]"
              }`}
            >
              View
              <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
