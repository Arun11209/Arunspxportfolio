import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Hero from "@/components/sections/Hero";
import ServicesBand from "@/components/sections/ServicesBand";
import PillarsAccordion from "@/components/sections/PillarsAccordion";
import ProjectCard from "@/components/projects/ProjectCard";
import FeaturedVideo from "@/components/video/FeaturedVideo";
import VideoLightbox from "@/components/video/VideoLightbox";
import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";
import RadialPortalShowcase from "@/components/sections/RadialPortalShowcase";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { featuredVideo } from "@/data/videos";
import { experience } from "@/data/experience";
import { techMarquee } from "@/data/skills";

export default function Home() {
  useSetNavTone("light");
  const [activeVideo, setActiveVideo] = useState(null);

  const heroPair = featuredProjects.slice(0, 2);
  const darkPair = featuredProjects.slice(0, 4);

  return (
    <PageTransition>
      <Helmet>
        <title>Arun Gupta | Full-Stack Developer, Data Science &amp; Digital Marketing</title>
        <meta
          name="description"
          content="Arun Gupta — BCA (Data Science) at GLA University. Full-Stack Web Developer (React, Node/Express, MySQL/MongoDB/PostgreSQL), Data Science/ML, and Digital Marketing & Video Production."
        />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/" />
      </Helmet>

      {/* 1. Pastel iridescent 3D Hero */}
      <Hero onWatchReel={() => featuredVideo && setActiveVideo(featuredVideo)} />

      {/* 2. Pinned Radial Camera-Tunnel Burst + Center Portal Zoom Showcase (introduces Featured Work) */}
      <RadialPortalShowcase />

      {/* 3. Featured Projects & Case Studies (light floating white cards directly beneath Showcase) */}
      <section className="relative bg-white py-16 sm:py-20">
        <div className="container-page">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow text-[var(--color-accent)]">Highlights</span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
                Featured Projects &amp; Case Studies
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f172a] transition-colors hover:text-[var(--color-accent)]"
            >
              View all work <FiArrowUpRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {heroPair.map((p, i) => (
              <ProjectCard key={p.id} project={p} tone="light" index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services & Expertise — 3-column light band with hairline grid */}
      <ServicesBand />

      {/* 4. Deep-navy (#0b132b) Accordion Band + Selected Dark Case-Study Cards */}
      <section className="surface-navy relative overflow-hidden py-20 sm:py-28">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[130px]"
          aria-hidden="true"
        />

        <div className="container-page relative">
          {/* Accordion header */}
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow text-indigo-300">02. Core Capabilities</span>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
                How I build &amp;{" "}
                <span className="font-editorial font-normal text-indigo-200">scale products</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Three tightly integrated disciplines — eliminating hand-offs between AI modeling, web engineering and growth marketing.
            </p>
          </div>

          <PillarsAccordion />

          {/* Dark rounded case-study cards inside the deep-navy showcase (matching mockup) */}
          <div className="mt-24 border-t border-white/10 pt-20">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow text-indigo-300">03. Selected Projects</span>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Selected Projects
                </h2>
              </div>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/6 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#0b132b]"
              >
                Explore Case Studies <FiArrowRight />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {darkPair.map((p, i) => (
                <ProjectCard key={p.id} project={p} tone="navy" index={i} />
              ))}
            </div>
          </div>

          {/* Featured Showreel inside navy band */}
          {featuredVideo && (
            <div className="mt-24 border-t border-white/10 pt-20">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="eyebrow text-indigo-300">Video &amp; Commercial Reels</span>
                  <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Brand Films &amp; AI Promos
                  </h2>
                </div>
                <Link
                  to="/work?cat=Video+%26+Reels"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-300 hover:text-white"
                >
                  All video work <FiArrowUpRight />
                </Link>
              </div>
              <FeaturedVideo video={featuredVideo} onOpen={setActiveVideo} />
            </div>
          )}
        </div>
      </section>

      {/* 5. Experience & Resume strip (airy light band with hairline grid) */}
      <section className="relative overflow-hidden bg-[#fafbfd] py-20 sm:py-24">
        <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-page relative">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow text-slate-500">04. Career &amp; Track Record</span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
                Professional Experience
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition-colors hover:border-slate-300"
              >
                <FiDownload /> Tech Resume
              </a>
              <Link
                to="/experience"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-accent)] hover:underline"
              >
                Full timeline <FiArrowUpRight />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {experience.map((role, i) => (
              <Reveal key={role.id} delay={i * 0.08}>
                <div className="card-float flex h-full flex-col rounded-2xl p-7">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-medium text-[var(--color-accent)]">
                      {role.period}
                    </span>
                    {role.current && (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        Present
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#0f172a]">
                    {role.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-500">{role.org}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{role.summary}</p>
                  {role.relatedWork?.[0] && (
                    <Link
                      to={role.relatedWork[0].to}
                      className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#0f172a] hover:text-[var(--color-accent)]"
                    >
                      View {role.org.split(" ")[0]} work <FiArrowUpRight />
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-center text-[11px] text-slate-400">
            * Reach and project figures reflect combined portfolio, campaign, and academic project work (illustrative summary where exact platform attribution varies).
          </p>
        </div>
      </section>

      {/* 6. Crisp Toolkit Marquee */}
      <section className="border-y border-slate-200/80 bg-white py-7 text-[#0f172a]">
        <Marquee items={techMarquee} />
      </section>

      <VideoLightbox video={activeVideo} onClose={() => setActiveVideo(null)} />
    </PageTransition>
  );
}
