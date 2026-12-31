import { useState } from "react";

/**
 * Real-life media slot mapped to `/public/assets/covers/*`.
 * - Renders lazy-loaded <img> with crisp object-cover framing.
 * - Optional muted `autoPlay loop playsInline` video preview on hover.
 * - Safe `onError` fallback so missing local files NEVER break layouts or builds.
 */

const FALLBACK_GRADIENTS = [
  "linear-gradient(135deg, #e0e7ff 0%, #f0f9ff 45%, #fce7f3 100%)",
  "linear-gradient(135deg, #0b132b 0%, #1e293b 55%, #312e81 100%)",
  "linear-gradient(135deg, #dbeafe 0%, #ede9fe 50%, #ffedd5 100%)",
  "linear-gradient(135deg, #0f172a 0%, #1d4ed8 60%, #38bdf8 100%)",
];

function hash(str = "") {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i);
  return Math.abs(h);
}

const SLUG_MEDIA_MAP = {
  luna16: "/assets/covers/luna16.jpg",
  eurosat: "/assets/covers/eurosat.jpg",
  tiri: "/assets/covers/film-studio.jpg",
  film: "/assets/covers/film-studio.jpg",
  video: "/assets/covers/film-studio.jpg",
  makphalt: "/assets/covers/film-studio.jpg",
  fanbe: "/assets/covers/film-studio.jpg",
  priya: "/assets/covers/priya-makeup-studio.jpg",
  makeup: "/assets/covers/priya-makeup-studio.jpg",
  beauty: "/assets/covers/priya-makeup-studio.jpg",
  blog: "/assets/covers/dev-workspace.jpg",
  webninjaz: "/assets/covers/dev-workspace.jpg",
  frontend: "/assets/covers/dev-workspace.jpg",
  alexa: "/assets/covers/analytics-workspace.jpg",
  sentiment: "/assets/covers/analytics-workspace.jpg",
  marketing: "/assets/covers/analytics-workspace.jpg",
  seo: "/assets/covers/hero-pill.jpg",
};

function inferCover(seed = "", label = "") {
  const hay = `${seed} ${label}`.toLowerCase();
  for (const [key, src] of Object.entries(SLUG_MEDIA_MAP)) {
    if (hay.includes(key)) return src;
  }
  return "/assets/covers/dev-workspace.jpg";
}

export default function CoverArt({
  src,
  videoSrc,
  seed = "",
  label = "",
  alt,
  variant = "light", // "light" | "ink" | "navy"
  className = "",
  imgClassName = "",
  loading = "lazy",
}) {
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const resolvedSrc = src || inferCover(seed, label);
  const dark = variant === "ink" || variant === "navy";
  const gradient = FALLBACK_GRADIENTS[hash(seed) % FALLBACK_GRADIENTS.length];
  const isDarkFallback = gradient.includes("#0b132b") || gradient.includes("#0f172a");

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${dark ? "bg-[#0b132b]" : "bg-[#f1f5f9]"} ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {!failed ? (
        <img
          src={resolvedSrc}
          alt={alt || seed || label || "Portfolio showcase cover"}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col justify-between p-5"
          style={{ background: gradient }}
          role="img"
          aria-label={alt || label || seed}
        >
          <span
            className={`eyebrow ${isDarkFallback ? "text-white/70" : "text-slate-700/70"}`}
          >
            {label || "Showcase"}
          </span>
          <span
            className={`font-[family-name:var(--font-display)] text-lg font-semibold leading-tight ${
              isDarkFallback ? "text-white" : "text-slate-900"
            }`}
          >
            {seed || "Arun Gupta"}
          </span>
        </div>
      )}

      {/* Optional muted looping video preview on hover */}
      {videoSrc && hovered && !failed && (
        <video
          src={videoSrc}
          poster={resolvedSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
        />
      )}
    </div>
  );
}
