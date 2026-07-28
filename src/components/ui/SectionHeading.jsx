import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, description, align = "center", index }) {
  const alignClass = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col ${alignClass} gap-4 mb-14 md:mb-20`}>
      {eyebrow && (
        <Reveal direction="fade" className="flex items-center gap-3">
          {index && <span className="eyebrow text-[var(--color-accent-cyan)]">{index}</span>}
          <span className="eyebrow text-[var(--color-accent-violet)] flex items-center gap-2">
            <span className="h-px w-6 bg-current opacity-60" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16} className={align === "left" ? "max-w-2xl" : "max-w-2xl mx-auto"}>
          <p className="text-base md:text-lg text-current/60 leading-relaxed">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
