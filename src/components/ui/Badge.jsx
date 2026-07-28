export default function Badge({ children, tone = "neutral", className = "" }) {
  const tones = {
    neutral: "border-white/15 text-current/75 bg-white/5",
    accent: "border-[var(--color-accent-violet)]/40 text-[var(--color-accent-cyan)] bg-[var(--color-accent-violet)]/10",
    live: "border-emerald-400/30 text-emerald-400 bg-emerald-400/10",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-mono tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
