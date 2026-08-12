import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectModal from "@/components/projects/ProjectModal";
import { projects, projectCategories } from "@/data/projects";

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [activeProject, setActiveProject] = useState(null);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        !query.trim() ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.tech.some((t) => t.toLowerCase().includes(query.toLowerCase()));
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  // Scroll speed scales with how many cards there are so it never feels
  // too fast (few cards) or too slow (many cards).
  const duration = `${Math.max(filtered.length * 6, 18)}s`;

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Selected Work"
          index="03"
          title="Projects built to actually be used, not just demoed."
          description="A mix of shipped work and self-directed builds spanning full-stack apps, machine learning, and data tooling."
        />

        <Reveal className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                data-cursor="link"
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  category === cat ? "text-white" : "text-current/60 hover:text-current"
                }`}
              >
                {category === cat && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--color-accent-blue)] to-[var(--color-accent-violet)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>

          <div className="glass flex items-center gap-2 rounded-full px-4 py-2.5 sm:w-64">
            <FiSearch className="text-current/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-current/40"
              aria-label="Search projects"
            />
          </div>
        </Reveal>
      </div>

      {filtered.length === 0 ? (
        <p className="container-page py-16 text-center text-sm text-current/50">
          No projects match that search — try a different term or filter.
        </p>
      ) : (
        <Reveal
          direction="fade"
          className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        >
          {/* Cards are rendered twice back-to-back so the marquee loop is
              seamless (translateX(-50%) always lands exactly on the second
              copy, whatever the filtered count is). Hover pauses it via the
              animation-play-state override below. */}
          <div
            className="flex w-max gap-6 px-6 animate-marquee hover:[animation-play-state:paused]"
            style={{ animationDuration: duration }}
          >
            {[...filtered, ...filtered].map((project, i) => (
              <div key={`${project.id}-${i}`} className="w-[320px] shrink-0 sm:w-[380px]">
                <ProjectCard project={project} onOpenCaseStudy={setActiveProject} />
              </div>
            ))}
          </div>
        </Reveal>
      )}

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
