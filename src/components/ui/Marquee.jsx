export default function Marquee({ items, className = "" }) {
  const doubled = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <div className="flex shrink-0 animate-[marquee_38s_linear_infinite] items-center gap-10 pr-10 hover:[animation-play-state:paused]">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-[family-name:var(--font-display)] text-base font-semibold tracking-tight text-slate-700 md:text-lg">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
