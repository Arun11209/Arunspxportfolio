import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiGithub, FiExternalLink, FiCheck } from "react-icons/fi";
import Badge from "@/components/ui/Badge";

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl text-current"
          >
            <button
              onClick={onClose}
              aria-label="Close case study"
              data-cursor="link"
              className="glass absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full"
            >
              <FiX />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden">
              <img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover" />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="accent">{project.category}</Badge>
                <span className="font-mono text-xs text-current/40">{project.year}</span>
              </div>

              <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold sm:text-3xl">{project.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-current/65 sm:text-base">{project.longDescription}</p>

              <div className="mt-6">
                <h3 className="eyebrow mb-3 text-current/40">Key Features</h3>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-current/70">
                      <FiCheck className="mt-0.5 shrink-0 text-[var(--color-accent-cyan)]" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h3 className="eyebrow mb-3 text-current/40">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="rounded-md border border-current/10 px-2.5 py-1 font-mono text-xs text-current/60">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-current/10 pt-6">
                {project.links.live && project.links.live !== "#" && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-accent-blue)] to-[var(--color-accent-violet)] px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <FiExternalLink /> Live Demo
                  </a>
                )}
                {project.links.github && project.links.github !== "#" && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="glass flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                  >
                    <FiGithub /> View Code
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
