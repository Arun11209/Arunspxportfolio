import { techMarquee } from "@/data/skills";

export default function TechMarquee() {
  const items = [...techMarquee, ...techMarquee];

  return (
    <div className="relative overflow-hidden border-y border-current/10 py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-current/20 sm:text-3xl"
          >
            {tech} <span className="mx-3 text-current/10">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
