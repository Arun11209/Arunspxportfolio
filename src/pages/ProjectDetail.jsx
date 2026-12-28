import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowLeft, FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import CoverArt from "@/components/ui/CoverArt";
import VideoPlayer from "@/components/video/VideoPlayer";
import { getProjectBySlug, projects } from "@/data/projects";

function Block({ label, children }) {
  if (!children) return null;
  return (
    <div className="border-t border-slate-200/80 py-8">
      <h2 className="eyebrow mb-3 text-[var(--color-accent)]">{label}</h2>
      <div className="text-base leading-relaxed text-slate-700 sm:text-lg">{children}</div>
    </div>
  );
}

export default function ProjectDetail() {
  useSetNavTone("light");
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  if (!project) return <Navigate to="/work" replace />;

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const cover = project.coverImage || project.thumbnail;

  return (
    <PageTransition>
      <Helmet>
        <title>{`${project.title} — Arun Gupta`}</title>
        <meta name="description" content={project.description} />
        <link rel="canonical" href={`https://arunspx007portfolio.netlify.app/work/${project.slug}`} />
      </Helmet>

      <div className="min-h-screen bg-[#fafbfd] pt-28 text-[#0f172a] sm:pt-32">
        <article className="container-page pb-20">
          <nav className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <Link to="/" className="hover:text-[var(--color-accent)]">Home</Link><span>/</span>
            <Link to="/work" className="hover:text-[var(--color-accent)]">Work</Link><span>/</span>
            <span className="text-slate-700">{project.title}</span>
          </nav>

          <Reveal>
            <span className="eyebrow text-[var(--color-accent)]">{project.category}</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="display-xl mt-3 max-w-4xl text-3xl sm:text-5xl md:text-6xl">{project.title}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">{project.description}</p>
            {project.metricNote && (
              <p className="mt-3 inline-flex rounded-full border border-indigo-100 bg-indigo-50 px-3.5 py-1 text-xs font-medium text-indigo-700">
                {project.metricNote}
              </p>
            )}
          </Reveal>

          {/* Media frame */}
          <Reveal delay={0.16} className="mt-10">
            {project.videoUrl ? (
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#0b132b] p-2 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.28)]">
                <VideoPlayer video={{ ...project, type: project.type || "file", thumbnail: cover }} />
              </div>
            ) : (
              <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-[0_20px_50px_-22px_rgba(15,23,42,0.16)]">
                <div className="h-full w-full overflow-hidden rounded-2xl">
                  <CoverArt src={cover} seed={project.title} label={project.category} variant="light" loading="eager" />
                </div>
              </div>
            )}
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
            <div>
              <Block label="Objective">{project.objective}</Block>
              <Block label="Strategy">{project.strategy}</Block>
              <Block label="Execution">{project.execution}</Block>
              {project.deliverables?.length > 0 && (
                <div className="border-t border-slate-200/80 py-8">
                  <h2 className="eyebrow mb-4 text-[var(--color-accent)]">Deliverables</h2>
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {project.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-slate-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="h-max lg:sticky lg:top-28">
              <div className="card-float rounded-2xl p-6">
                {project.tools?.length > 0 && (
                  <div className="mb-6">
                    <h3 className="eyebrow mb-3 text-slate-400">Tools &amp; Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((t) => (
                        <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {project.platforms?.length > 0 && (
                  <div className="mb-6">
                    <h3 className="eyebrow mb-3 text-slate-400">Platforms</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.platforms.map((t) => (
                        <span key={t} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {project.publishedDate && (
                  <div className="mb-6">
                    <h3 className="eyebrow mb-1.5 text-slate-400">Year</h3>
                    <p className="font-mono text-sm font-medium text-[#0f172a]">{project.publishedDate}</p>
                  </div>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] hover:underline"
                  >
                    Visit live <FiExternalLink />
                  </a>
                )}
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-16 border-t border-slate-200/80 pt-10">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">More work</h2>
                <Link to="/work" className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-accent)]">
                  All work <FiArrowUpRight />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    to={`/work/${r.slug}`}
                    className="card-float group rounded-2xl p-5 hover:-translate-y-0.5 hover:border-indigo-200"
                  >
                    <span className="eyebrow text-[var(--color-accent)]">{r.category}</span>
                    <p className="mt-2 font-[family-name:var(--font-display)] font-bold text-[#0f172a] group-hover:text-[var(--color-accent)]">
                      {r.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12">
            <Link to="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f172a] hover:text-[var(--color-accent)]">
              <FiArrowLeft /> Back to all work
            </Link>
          </div>
        </article>
      </div>
    </PageTransition>
  );
}
