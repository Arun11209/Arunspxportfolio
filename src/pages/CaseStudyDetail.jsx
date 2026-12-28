import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowLeft } from "react-icons/fi";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import CoverArt from "@/components/ui/CoverArt";
import { getCaseStudyBySlug } from "@/data/caseStudies";
import { getProjectBySlug } from "@/data/projects";

function Prose({ label, text }) {
  if (!text) return null;
  return (
    <section className="border-t border-slate-200/80 py-8">
      <h2 className="eyebrow mb-3 text-[var(--color-accent)]">{label}</h2>
      <p className="text-base leading-relaxed text-slate-700 sm:text-lg">{text}</p>
    </section>
  );
}

function ListBlock({ label, items }) {
  if (!items?.length) return null;
  return (
    <section className="border-t border-slate-200/80 py-8">
      <h2 className="eyebrow mb-4 text-[var(--color-accent)]">{label}</h2>
      <ul className="flex flex-col gap-3">
        {items.map((it, i) => (
          <li key={i} className="flex items-start gap-3 text-base leading-relaxed text-slate-700 sm:text-lg">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
            {it}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function CaseStudyDetail() {
  useSetNavTone("light");
  const { slug } = useParams();
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return <Navigate to="/case-studies" replace />;

  const related = (cs.relatedProjects || []).map(getProjectBySlug).filter(Boolean);

  return (
    <PageTransition>
      <Helmet>
        <title>{`${cs.title} — Case Study | Arun Gupta`}</title>
        <meta name="description" content={cs.summary} />
        <link rel="canonical" href={`https://arunspx007portfolio.netlify.app/case-studies/${cs.slug}`} />
      </Helmet>

      <div className="min-h-screen bg-[#fafbfd] pt-28 text-[#0f172a] sm:pt-32">
        <article className="container-page pb-20">
          <nav className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <Link to="/" className="hover:text-[var(--color-accent)]">Home</Link><span>/</span>
            <Link to="/case-studies" className="hover:text-[var(--color-accent)]">Case Studies</Link><span>/</span>
            <span className="text-slate-700">{cs.title}</span>
          </nav>

          <Reveal>
            <div className="flex items-center gap-3">
              <span className="eyebrow text-[var(--color-accent)]">{cs.category}</span>
              <span className="font-mono text-xs text-slate-400">{cs.year}</span>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="display-xl mt-3 max-w-4xl text-3xl sm:text-5xl md:text-6xl">{cs.title}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">{cs.summary}</p>
          </Reveal>

          <Reveal delay={0.16} className="mt-10">
            <div className="aspect-[16/8] overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-[0_20px_50px_-22px_rgba(15,23,42,0.16)]">
              <div className="h-full w-full overflow-hidden rounded-2xl">
                <CoverArt src={cs.coverImage} seed={cs.title} label={cs.client} variant="navy" loading="eager" />
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
            <div>
              <Prose label="Overview" text={cs.overview} />
              <Prose label="Context" text={cs.context} />
              <Prose label="Challenge" text={cs.challenge} />
              <Prose label="Objective" text={cs.objective} />
              <Prose label="Audience" text={cs.audience} />
              <ListBlock label="Strategy" items={cs.strategy} />
              <ListBlock label="Execution" items={cs.execution} />
              <ListBlock label="Deliverables" items={cs.deliverables} />
              <ListBlock label="Project Learnings" items={cs.learnings} />
            </div>

            <aside className="h-max lg:sticky lg:top-28">
              <div className="card-float rounded-2xl p-6">
                <div className="mb-6">
                  <h3 className="eyebrow mb-1.5 text-slate-400">Client / Scope</h3>
                  <p className="font-semibold text-[#0f172a]">{cs.client}</p>
                </div>
                {cs.tools?.length > 0 && (
                  <div className="mb-6">
                    <h3 className="eyebrow mb-3 text-slate-400">Tools &amp; Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {cs.tools.map((t) => (
                        <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {cs.platforms?.length > 0 && (
                  <div>
                    <h3 className="eyebrow mb-3 text-slate-400">Platforms</h3>
                    <div className="flex flex-wrap gap-2">
                      {cs.platforms.map((t) => (
                        <span key={t} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-16 border-t border-slate-200/80 pt-10">
              <h2 className="mb-6 font-[family-name:var(--font-display)] text-2xl font-bold">Related work</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
            <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f172a] hover:text-[var(--color-accent)]">
              <FiArrowLeft /> Back to case studies
            </Link>
          </div>
        </article>
      </div>
    </PageTransition>
  );
}
