import { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Glass-morphic card with a subtle 3D mouse-tilt and a spotlight that
 * follows the pointer — the signature hover treatment used across tech,
 * project and testimonial cards.
 */
export default function GlassCard({ children, className = "", tilt = true, spotlight = true, as = "div" }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});
  const [spotStyle, setSpotStyle] = useState({ opacity: 0 });
  const Tag = motion[as] || motion.div;

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (tilt) {
      const rotateY = (px - 0.5) * 8;
      const rotateX = (0.5 - py) * 8;
      setStyle({ transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)` });
    }
    if (spotlight) {
      setSpotStyle({ opacity: 1, background: `radial-gradient(240px circle at ${px * 100}% ${py * 100}%, rgba(139,92,246,0.18), transparent 70%)` });
    }
  }

  function handleLeave() {
    setStyle({ transform: "perspective(900px) rotateX(0deg) rotateY(0deg)" });
    setSpotStyle((s) => ({ ...s, opacity: 0 }));
  }

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={`glass relative overflow-hidden rounded-2xl transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {spotlight && (
        <div className="pointer-events-none absolute inset-0 transition-opacity duration-300" style={spotStyle} />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
