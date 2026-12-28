import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import CoverArt from "@/components/ui/CoverArt";
import { services } from "@/data/services";

/**
 * 3-column light Services & Expertise band matching the uploaded mockup:
 * hairline architectural grid, eyebrow label, editorial display heading,
 * pill tag on the right, and 3 floating rounded white cards with real photos.
 */
export default function ServicesBand() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-slate-200/70 bg-[#fafbfd] py-20 sm:py-24"
    >
      {/* Hairline architectural grid */}
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />

      <div className="container-page relative">
        <div className="mb-12 flex flex-col items-start justify-between gap-5 sm:mb-14 md:flex-row md:items-end">
          <div>
            <span className="eyebrow text-slate-500">01. Services &amp; Expertise</span>
            <h2 className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0f172a] sm:text-4xl md:text-[2.75rem]">
              Your partner for digital{" "}
              <span className="font-editorial font-normal text-[#4338ca]">success &amp; growth</span>
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            Full-Stack Dev, AI, Marketing
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <Link
                to={service.to}
                className="card-float group flex h-full flex-col overflow-hidden rounded-2xl p-3 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_24px_55px_-20px_rgba(15,23,42,0.16)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                  <CoverArt
                    src={service.coverImage}
                    seed={service.title}
                    label={service.fallbackLabel}
                    imgClassName="group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/80 bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-700 backdrop-blur-md">
                    {service.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#0f172a]">
                      {service.title}
                    </h3>
                    <FiArrowUpRight className="mt-1 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-accent)]" />
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
