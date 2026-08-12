import { FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import { posts } from "@/data/blog";

export default function Blog() {
  const duration = `${Math.max(posts.length * 8, 24)}s`;

  return (
    <section id="blog" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Writing"
          index="07"
          title="Notes on building & learning in public."
          description="Short write-ups on whatever I was deep in that month — mostly ML internals and full-stack decisions."
        />
      </div>

      <Reveal
        direction="fade"
        className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      >
        {/* Posts rendered twice for a seamless loop — see Projects.jsx for
            the same pattern with more detail in the comments. */}
        <div
          className="flex w-max gap-6 px-6 animate-marquee hover:[animation-play-state:paused]"
          style={{ animationDuration: duration }}
        >
          {[...posts, ...posts].map((post, i) => (
            <article key={`${post.id}-${i}`} className="w-[300px] shrink-0 sm:w-[340px]">
              <GlassCard className="group flex h-full flex-col p-0" tilt={false}>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-void)]/85 to-transparent [html.light_&]:from-[var(--color-void-light)]/75" />
                  <Badge tone="accent" className="absolute top-3 left-3">{post.category}</Badge>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 font-mono text-xs text-current/40">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug">{post.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-current/60">{post.excerpt}</p>
                  <span
                    data-cursor="link"
                    className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-[var(--color-accent-violet)] transition-colors group-hover:text-[var(--color-accent-cyan)]"
                  >
                    Read article <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </GlassCard>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
