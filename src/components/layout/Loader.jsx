import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/profile";

/**
 * Full-screen entrance loader: the orbit ring from the ARUN SPX007 mark
 * spins up while a progress readout counts to 100%, then the whole thing
 * wipes away to reveal the page underneath.
 */
export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const totalMs = 1600;
    let raf;

    function tick(now) {
      const pct = Math.min(100, Math.round(((now - start) / totalMs) * 100));
      setProgress(pct);
      if (pct < 100) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 250);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (done) {
      const t = setTimeout(onFinish, 700);
      return () => clearTimeout(t);
    }
  }, [done, onFinish]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[var(--color-void)]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="relative flex h-40 w-40 items-center justify-center">
            <motion.span
              className="absolute h-full w-full rounded-full border border-[var(--color-accent-blue)]/40"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
              style={{ borderTopColor: "var(--color-accent-cyan)" }}
            />
            <motion.span
              className="absolute h-28 w-28 rounded-full border border-[var(--color-accent-violet)]/30"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              style={{ borderBottomColor: "var(--color-accent-violet)" }}
            />
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-[family-name:var(--font-display)] text-4xl font-bold text-gradient"
            >
              A
            </motion.span>
          </div>

          <div className="mt-8 flex flex-col items-center gap-2">
            <span className="eyebrow text-current/50">{profile.bootLine}</span>
            <span className="font-mono text-2xl tabular-nums text-current">{progress}%</span>
          </div>

          <div className="mt-4 h-px w-40 overflow-hidden bg-current/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[var(--color-accent-blue)] via-[var(--color-accent-violet)] to-[var(--color-accent-cyan)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
