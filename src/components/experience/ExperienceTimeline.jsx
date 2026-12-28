import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiBriefcase, FiArrowUpRight } from "react-icons/fi";

export default function ExperienceTimeline({ items }) {
  return (
    <div className="relative">
      <span className="absolute bottom-2 left-[11px] top-2 w-px bg-slate-200 md:left-[15px]" />
      <div className="flex flex-col gap-8">
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48 }}
            className="relative pl-10 md:pl-14"
          >
            <span
              className={`absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full shadow-sm md:h-8 md:w-8 ${
                item.current
                  ? "bg-[var(--color-accent)] text-white"
                  : "bg-[#0f172a] text-white"
              }`}
            >
              <FiBriefcase className="text-[11px] md:text-sm" />
            </span>

            <div className="card-float rounded-2xl p-6 md:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-medium text-[var(--color-accent)]">{item.period}</span>
                {item.current && (
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Present
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-[#0f172a] md:text-2xl">
                {item.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-500">{item.org}</p>
              {item.summary && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{item.summary}</p>
              )}

              <ul className="mt-5 flex flex-col gap-2.5">
                {item.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              {item.skills?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.skills.map((s) => (
                    <span key={s} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              )}

              {item.relatedWork?.length > 0 && (
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <p className="eyebrow mb-3 text-slate-400">Related Work</p>
                  <div className="flex flex-wrap gap-2.5">
                    {item.relatedWork.map((w) => (
                      <Link
                        key={w.to}
                        to={w.to}
                        className="group inline-flex items-center gap-1.5 rounded-full bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent)]"
                      >
                        {w.label}
                        <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
