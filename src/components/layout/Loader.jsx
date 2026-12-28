import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

/**
 * Light, airy intro curtain matching the pastel iridescent aesthetic.
 * Plays quickly once per tab session (and near-instant for reduced motion).
 */
export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("ag-intro-seen-v2") === "1";
      sessionStorage.setItem("ag-intro-seen-v2", "1");
    } catch {
      /* ignore */
    }
    const DURATION = reduced ? 200 : seen ? 600 : 1100;

    let ready = false;
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1800))]).then(() => {
      ready = true;
    });

    const start = performance.now();
    let raf;
    let doneTimer;

    function tick(now) {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      let p = Math.round(eased * 100);
      if (!ready) p = Math.min(p, 94);
      setProgress(p);
      if (p >= 100) {
        doneTimer = setTimeout(onDone, 180);
        return;
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, [onDone]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${progress}%`}
      className="hero-pastel-wash fixed inset-0 z-[95] flex flex-col justify-between p-6 sm:p-10"
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
        <span>{profile.name}</span>
        <span>Portfolio {new Date().getFullYear()}</span>
      </div>

      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0f172a] text-white shadow-[0_16px_34px_-12px_rgba(91,92,230,0.5)]">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M12 3.2L4.2 19.5h3.5L12 10.2l4.3 9.3h3.5L12 3.2z" />
            <circle cx="12" cy="18.2" r="2" fill="#a5b4fc" />
          </svg>
        </div>
        <p className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#0f172a]">
          {profile.name}
        </p>
        <p className="mt-1.5 text-sm text-slate-500">
          Full-Stack · AI / ML · Digital Growth
        </p>

        <div className="mt-7 h-[3px] w-48 overflow-hidden rounded-full bg-slate-200/80">
          <div
            className="h-full origin-left rounded-full bg-[#0f172a]"
            style={{ transform: `scaleX(${progress / 100})`, transition: "transform 70ms linear" }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <span>Loading experience</span>
        <span className="tabular-nums font-semibold text-[#0f172a]">{progress}%</span>
      </div>
    </motion.div>
  );
}
