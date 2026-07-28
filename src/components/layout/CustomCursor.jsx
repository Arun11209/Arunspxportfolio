import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Two-part custom cursor: a tight dot that tracks instantly, and a looser
 * ring (spring-lagged) that scales up over interactive elements. Only
 * mounted on fine-pointer desktop viewports — see App.jsx.
 */
export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 22 });
  const ringY = useSpring(y, { stiffness: 260, damping: 22 });
  const [variant, setVariant] = useState("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleMove(e) {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (target.closest?.("[data-cursor='link']")) setVariant("link");
      else if (target.closest?.("[data-cursor='view']")) setVariant("view");
      else if (target.closest?.("[data-cursor='drag']")) setVariant("drag");
      else setVariant("default");
    }
    function handleLeaveWindow() {
      setVisible(false);
    }

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeaveWindow);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeaveWindow);
    };
  }, [x, y, visible]);

  const ringScale = { default: 1, link: 1.8, view: 2.6, drag: 2.2 }[variant];
  const label = { view: "View", drag: "Drag" }[variant];

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden lg:block" aria-hidden="true">
      <motion.div
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-[var(--color-accent-cyan)]"
        style={{ x, y, translateX: "-50%", translateY: "-50%", opacity: visible ? 1 : 0 }}
      />
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border border-[var(--color-accent-violet)]/70"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: 36,
          height: 36,
          opacity: visible ? 1 : 0,
        }}
        animate={{ scale: ringScale }}
        transition={{ scale: { type: "spring", stiffness: 300, damping: 20 } }}
      >
        {label && (
          <span className="font-mono text-[9px] tracking-wide text-[var(--color-accent-cyan)] scale-[0.45]">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
