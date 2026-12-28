import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ProjectCategoryFilter from "@/components/projects/ProjectCategoryFilter";
import FeaturedVideo from "@/components/video/FeaturedVideo";
import VideoGrid from "@/components/video/VideoGrid";
import VideoLightbox from "@/components/video/VideoLightbox";
import { projects, projectCategories } from "@/data/projects";
import { videos, videoCategories, featuredVideo } from "@/data/videos";

export default function Work() {
  useSetNavTone("light");
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("cat");
  const validInitial = projectCategories.includes(initialCat) ? initialCat : "All Work";

  const [cat, setCat] = useState(validInitial);
  const [vCat, setVCat] = useState("All");
  const [active, setActive] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get("cat");
    if (paramCat && projectCategories.includes(paramCat)) {
      setCat(paramCat);
    } else if (!paramCat) {
      setCat("All Work");
    }
  }, [searchParams]);

  function handleCategory(nextCat) {
    setCat(nextCat);
    if (nextCat === "All Work") setSearchParams({});
    else setSearchParams({ cat: nextCat });
  }

  const filtered = useMemo(
    () => (cat === "All Work" ? projects : projects.filter((p) => p.category === cat)),
    [cat]
  );
  const filteredVideos = useMemo(
    () => (vCat === "All" ? videos : videos.filter((v) => v.category === vCat)),
    [vCat]
  );

  return (
    <PageTransition>
      <Helmet>
        <title>Work — Arun Gupta | Full-Stack, AI/ML &amp; Video Portfolio</title>
        <meta
          name="description"
          content="Selected projects by Arun Gupta across LUNA16, EuroSAT, React/Appwrite full-stack apps, Alexa sentiment NLP, digital marketing and commercial reels."
        />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/work" />
      </Helmet>

      <div className="min-h-screen bg-[#fafbfd] text-[#0f172a]">
        <section className="hero-pastel-wash relative overflow-hidden pt-32 pb-16 sm:pt-36">
          <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="container-page relative">
            <Reveal>
              <span className="eyebrow text-[var(--color-accent)]">Portfolio</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="display-xl mt-3 text-4xl sm:text-6xl">
                Selected{" "}
                <span className="font-editorial font-normal text-[#4338ca]">Work</span>
              </h1>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                AI/ML research pipelines, full-stack web applications, SEO builds, and commercial video campaigns — filterable by discipline.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="container-page py-14">
          <div className="mb-10">
            <ProjectCategoryFilter categories={projectCategories} active={cat} onChange={handleCategory} />
          </div>
          <ProjectGrid projects={filtered} tone="light" />
        </section>

        {/* Deep-navy Video & Reels showcase */}
        <section className="surface-navy py-20">
          <div className="container-page">
            <SectionHeading
              eyebrow="Video & Commercial Reels"
              title="Brand Films & AI Promos"
              description="Commercial reels and promo work spanning Tiri Innovative, Makphalt and Fanbe. Click any tile to play in the lightbox."
              align="left"
            />
            <div className="mb-14">
              <FeaturedVideo video={featuredVideo} onOpen={setActive} />
            </div>
            <div className="mb-8">
              <ProjectCategoryFilter
                categories={videoCategories}
                active={vCat}
                onChange={setVCat}
                layoutId="video-filter"
              />
            </div>
            <VideoGrid videos={filteredVideos} onOpen={setActive} tone="navy" />
          </div>
        </section>
      </div>

      <VideoLightbox video={active} onClose={() => setActive(null)} />
    </PageTransition>
  );
}
