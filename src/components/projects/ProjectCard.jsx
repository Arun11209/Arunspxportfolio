import { FiGithub, FiExternalLink, FiFileText } from "react-icons/fi";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";

export default function ProjectCard({ project, onOpenCaseStudy }) {
  return (
    <GlassCard className="group flex h-full flex-col p-0" tilt={false}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-void)]/90 via-transparent to-transparent [html.light_&]:from-[var(--color-void-light)]/80" />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge tone="accent">{project.category}</Badge>
          {project.featured && <Badge tone="live">Featured</Badge>}
        </div>
        <span className="absolute bottom-3 right-3 font-mono text-xs text-white/70">{project.year}</span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-current/60">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="rounded-md border border-current/10 px-2 py-1 font-mono text-[10px] text-current/50">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-current/10 pt-4">
          {project.links.live && project.links.live !== "#" && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              className="glass flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:text-[var(--color-accent-cyan)]"
            >
              <FiExternalLink /> Live
            </a>
          )}
          {project.links.github && project.links.github !== "#" && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="glass flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:text-[var(--color-accent-cyan)]"
            >
              <FiGithub /> Code
            </a>
          )}
          {project.links.caseStudy && (
            <button
              onClick={() => onOpenCaseStudy(project)}
              data-cursor="view"
              className="ml-auto flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--color-accent-violet)] transition-colors hover:text-[var(--color-accent-cyan)]"
            >
              <FiFileText /> Case Study
            </button>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
