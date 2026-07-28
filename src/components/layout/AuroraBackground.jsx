/**
 * Fixed, full-viewport ambient background: three soft aurora blobs drifting
 * slowly behind a faint noise layer. Pure CSS animation (see index.css
 * `--animate-aurora`) so it costs nothing on the JS thread.
 */
export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[var(--color-void)] transition-colors duration-500 [html.light_&]:bg-[var(--color-void-light)]" />

      <div
        className="absolute -top-1/4 -left-1/4 h-[60vw] w-[60vw] max-h-[720px] max-w-[720px] rounded-full opacity-40 blur-[110px] animate-aurora"
        style={{ background: "radial-gradient(circle, var(--color-accent-blue), transparent 70%)" }}
      />
      <div
        className="absolute top-1/3 -right-1/4 h-[55vw] w-[55vw] max-h-[640px] max-w-[640px] rounded-full opacity-35 blur-[110px] animate-aurora"
        style={{ background: "radial-gradient(circle, var(--color-accent-violet), transparent 70%)", animationDelay: "-8s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[50vw] w-[50vw] max-h-[560px] max-w-[560px] rounded-full opacity-30 blur-[110px] animate-aurora"
        style={{ background: "radial-gradient(circle, var(--color-accent-cyan), transparent 70%)", animationDelay: "-14s" }}
      />

      <div className="absolute inset-0 noise-layer" />

      {/* Faint grid, dark mode only — gives depth without competing with content */}
      <div
        className="absolute inset-0 opacity-[0.035] [html.light_&]:opacity-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
