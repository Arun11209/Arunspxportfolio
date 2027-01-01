import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

/* ============================================================================
 * SHOWCASE_CONFIG — Single editable source of truth.
 * Swap headline copy, the 12 orbiting images, the flagship portal media/link,
 * glowColor, scroll heights, or spring damping right here.
 * ============================================================================ */
const SHOWCASE_CONFIG = {
  eyebrow: "Selected Work",
  headlineLine1: "Ideas built",
  headlineLine2: "into real impact",

  /** Fixed navbar height in scrolled state (Navbar.jsx: py-3 + pill py-2 + h-9 + border). */
  navHeightPx: 78,

  /** Scroll travel distances & damped spring tuning (increase height for slower travel). */
  scroll: {
    desktopHeight: "340vh",
    tabletHeight: "280vh",
    mobileHeight: "220vh",
    spring: { stiffness: 110, damping: 24, mass: 0.22 },
  },

  /** Flagship expanding center portal (set mediaType: "video" to use a muted looping reel). */
  portalItem: {
    title: "EuroSAT Land-Use Classification",
    subtitle: "Hybrid CNN + Cross-Attention Vision Transformer on Sentinel-2 satellite imagery",
    mediaSrc: "/assets/covers/eurosat.jpg",
    posterSrc: "/assets/covers/film-studio.jpg",
    mediaType: "image", // "image" | "video"
    href: "/work/eurosat-land-use-classification",
    ctaLabel: "View Project",
    glowColor: "rgba(37, 99, 235, 0.42)",
    alt: "Earth cyclone viewed from orbit — EuroSAT satellite deep learning showcase",
  },

  /**
   * 12 borderless orbiting cards (7 outer foreground `fg` + 5 inner background `bg`).
   * Reuses local high-res assets from /public with distinct objectPosition crops so
   * every path resolves with zero external dependencies — swap any `src` anytime.
   * Coordinates are viewport offsets (`vw`, `vh`) relative to the optical center.
   */
  orbitCards: [
    // --- Outer Foreground (7 vivid cards, z-10) ---
    {
      id: "fg-tl",
      src: "/assets/covers/film-studio.jpg",
      alt: "Commercial film production set for brand reels",
      aspect: "3 / 4",
      widthVw: "12vw",
      layer: "fg",
      objectPosition: "38% 50%",
      bloomX: -34,
      bloomY: -22,
      exitX: -58,
      exitY: -48,
      baseScale: 0.22,
      maxOpacity: 1,
      eager: true,
      mobileVisible: true,
      mobileWidthVw: "26vw",
      mobileBloomX: -32,
      mobileBloomY: -22,
      mobileExitX: -62,
      mobileExitY: -50,
    },
    {
      id: "fg-ml",
      src: "/assets/covers/luna16.jpg",
      alt: "Medical CT lung nodule scan monitor — LUNA16 AI pipeline",
      aspect: "4 / 3",
      widthVw: "11.5vw",
      layer: "fg",
      objectPosition: "16% 50%",
      bloomX: -38,
      bloomY: 2,
      exitX: -62,
      exitY: 6,
      baseScale: 0.22,
      maxOpacity: 0.98,
      eager: true,
      mobileVisible: true,
      mobileWidthVw: "26vw",
      mobileBloomX: 0,
      mobileBloomY: -28,
      mobileExitX: -12,
      mobileExitY: -58,
    },
    {
      id: "fg-bl",
      src: "/assets/covers/priya-makeup-studio.jpg",
      alt: "Priya Makeup Studio luxury bridal website showcase",
      aspect: "1.15 / 1",
      widthVw: "11vw",
      layer: "fg",
      objectPosition: "76% 42%",
      bloomX: -25,
      bloomY: 27,
      exitX: -48,
      exitY: 52,
      baseScale: 0.22,
      maxOpacity: 0.96,
      eager: true,
      mobileVisible: true,
      mobileWidthVw: "25vw",
      mobileBloomX: -31,
      mobileBloomY: 22,
      mobileExitX: -60,
      mobileExitY: 50,
    },
    {
      id: "fg-tr",
      src: "/assets/covers/dev-workspace.jpg",
      alt: "Full-stack code editor on laptop workspace",
      aspect: "3 / 4",
      widthVw: "11.5vw",
      layer: "fg",
      objectPosition: "34% 48%",
      bloomX: 30,
      bloomY: -26,
      exitX: 56,
      exitY: -50,
      baseScale: 0.22,
      maxOpacity: 1,
      eager: true,
      mobileVisible: true,
      mobileWidthVw: "24vw",
      mobileBloomX: 32,
      mobileBloomY: -22,
      mobileExitX: 62,
      mobileExitY: -50,
    },
    {
      id: "fg-ufr",
      src: "/assets/covers/hero-pill.jpg",
      alt: "Creative collaboration and digital strategy session",
      aspect: "3 / 4",
      widthVw: "8.8vw",
      layer: "fg",
      objectPosition: "52% 28%",
      bloomX: 43,
      bloomY: -13,
      exitX: 68,
      exitY: -30,
      baseScale: 0.22,
      maxOpacity: 0.95,
      eager: false,
      mobileVisible: false,
    },
    {
      id: "fg-mr",
      src: "/assets/covers/analytics-workspace.jpg",
      alt: "Digital growth analytics and SEO planning workstation",
      aspect: "3 / 4",
      widthVw: "12vw",
      layer: "fg",
      objectPosition: "50% 44%",
      bloomX: 36,
      bloomY: 13,
      exitX: 62,
      exitY: 18,
      baseScale: 0.22,
      maxOpacity: 0.98,
      eager: false,
      mobileVisible: true,
      mobileWidthVw: "22vw",
      mobileBloomX: 0,
      mobileBloomY: 28,
      mobileExitX: 10,
      mobileExitY: 58,
    },
    {
      id: "fg-br",
      src: "/og-image.jpg",
      alt: "Arun SPX007 brand mark glowing electric blue",
      aspect: "1.1 / 1",
      widthVw: "10.5vw",
      layer: "fg",
      objectPosition: "42% 50%",
      bloomX: 22,
      bloomY: 29,
      exitX: 44,
      exitY: 54,
      baseScale: 0.22,
      maxOpacity: 0.97,
      eager: false,
      mobileVisible: true,
      mobileWidthVw: "25vw",
      mobileBloomX: 31,
      mobileBloomY: 22,
      mobileExitX: 60,
      mobileExitY: 50,
    },

    // --- Inner Background (5 muted cards, z-5) ---
    {
      id: "bg-tcl",
      src: "/assets/covers/luna16.jpg",
      alt: "Diagnostic imaging analysis session",
      aspect: "1 / 1",
      widthVw: "6.8vw",
      layer: "bg",
      objectPosition: "80% 35%",
      bloomX: -9,
      bloomY: -25,
      exitX: -22,
      exitY: -56,
      baseScale: 0.2,
      maxOpacity: 0.44,
      eager: false,
      mobileVisible: false,
    },
    {
      id: "bg-tcr",
      src: "/assets/covers/eurosat.jpg",
      alt: "Orbital cloud formation from Sentinel-2 showcase",
      aspect: "1 / 1",
      widthVw: "7vw",
      layer: "bg",
      objectPosition: "50% 62%",
      bloomX: 10,
      bloomY: -24,
      exitX: 26,
      exitY: -54,
      baseScale: 0.2,
      maxOpacity: 0.48,
      eager: false,
      mobileVisible: false,
    },
    {
      id: "bg-bli",
      src: "/assets/covers/film-studio.jpg",
      alt: "Studio lighting rig behind commercial video shoot",
      aspect: "4 / 5",
      widthVw: "7vw",
      layer: "bg",
      objectPosition: "82% 40%",
      bloomX: -15,
      bloomY: 24,
      exitX: -34,
      exitY: 52,
      baseScale: 0.2,
      maxOpacity: 0.36,
      eager: false,
      mobileVisible: false,
    },
    {
      id: "bg-bci",
      src: "/assets/covers/dev-workspace.jpg",
      alt: "Warm studio desk details behind React build workspace",
      aspect: "1 / 1",
      widthVw: "6.2vw",
      layer: "bg",
      objectPosition: "72% 35%",
      bloomX: 3,
      bloomY: 27,
      exitX: 8,
      exitY: 56,
      baseScale: 0.2,
      maxOpacity: 0.34,
      eager: false,
      mobileVisible: false,
    },
    {
      id: "bg-mri",
      src: "/assets/covers/analytics-workspace.jpg",
      alt: "Campaign architecture chalkboard strategy map",
      aspect: "4 / 5",
      widthVw: "6.8vw",
      layer: "bg",
      objectPosition: "18% 22%",
      bloomX: 25,
      bloomY: 20,
      exitX: 48,
      exitY: 44,
      baseScale: 0.2,
      maxOpacity: 0.42,
      eager: false,
      mobileVisible: false,
    },
  ],
};

/* ----------------------------------------------------------------------------
 * Continuous math helpers (pure, zero allocation, 100% bidirectional)
 * ---------------------------------------------------------------------------- */
const clamp01 = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v);

function rangeLerp(p, start, end, from, to) {
  if (p <= start) return from;
  if (p >= end) return to;
  return from + ((p - start) / (end - start)) * (to - from);
}

function easeOutCubic(t) {
  const u = clamp01(t);
  return 1 - Math.pow(1 - u, 3);
}

function easeInOutCubic(t) {
  const u = clamp01(t);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}

/** Smooth C1 monotonic piecewise interpolation (zero overshoot, zero kink). */
function evalMonotoneCurve(p, xs, ys) {
  const n = xs.length;
  if (p <= xs[0]) return ys[0];
  if (p >= xs[n - 1]) return ys[n - 1];

  const slopes = new Array(n - 1);
  for (let i = 0; i < n - 1; i += 1) {
    slopes[i] = (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]);
  }

  const tangents = new Array(n);
  tangents[0] = slopes[0];
  tangents[n - 1] = slopes[n - 1];
  for (let i = 1; i < n - 1; i += 1) {
    if (slopes[i - 1] * slopes[i] <= 0) {
      tangents[i] = 0;
    } else {
      tangents[i] = (slopes[i - 1] + slopes[i]) * 0.5;
    }
  }

  // Fritsch-Carlson clamp for strict monotonicity
  for (let i = 0; i < n - 1; i += 1) {
    if (slopes[i] === 0) {
      tangents[i] = 0;
      tangents[i + 1] = 0;
    } else {
      const a = tangents[i] / slopes[i];
      const b = tangents[i + 1] / slopes[i];
      const s = a * a + b * b;
      if (s > 9) {
        const tau = 3 / Math.sqrt(s);
        tangents[i] = tau * a * slopes[i];
        tangents[i + 1] = tau * b * slopes[i];
      }
    }
  }

  let idx = 0;
  for (let i = 0; i < n - 1; i += 1) {
    if (p >= xs[i] && p <= xs[i + 1]) {
      idx = i;
      break;
    }
  }

  const h = xs[idx + 1] - xs[idx];
  const t = (p - xs[idx]) / h;
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    (2 * t3 - 3 * t2 + 1) * ys[idx] +
    (t3 - 2 * t2 + t) * h * tangents[idx] +
    (-2 * t3 + 3 * t2) * ys[idx + 1] +
    (t3 - t2) * h * tangents[idx + 1]
  );
}

// Radial progress parameter k: 0 = center, 1 = bloom (p=0.48), 2 = exit (p=0.86)
const FG_K_XS = [0, 0.08, 0.16, 0.28, 0.48, 0.68, 0.86, 0.96, 1.0];
const FG_K_YS = [0, 0, 0.18, 0.54, 1.0, 1.46, 2.0, 2.34, 2.48];

const BG_K_XS = [0, 0.06, 0.16, 0.30, 0.48, 0.68, 0.86, 0.96, 1.0];
const BG_K_YS = [0, 0, 0.22, 0.58, 1.0, 1.48, 2.0, 2.32, 2.46];

const PORTAL_SCALE_XS = [0, 0.62, 0.70, 0.74, 0.84, 0.94, 1.0];
const PORTAL_SCALE_YS = [0.26, 0.26, 0.36, 0.42, 0.76, 1.0, 1.0];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}

/* ----------------------------------------------------------------------------
 * Individual borderless orbiting card (GPU transform + opacity only)
 * ---------------------------------------------------------------------------- */
function OrbitCard({ card, smoothP, isMobile }) {
  const isBg = card.layer === "bg";

  const bloomX = isMobile && card.mobileBloomX !== undefined ? card.mobileBloomX : card.bloomX;
  const bloomY = isMobile && card.mobileBloomY !== undefined ? card.mobileBloomY : card.bloomY;
  const exitX = isMobile && card.mobileExitX !== undefined ? card.mobileExitX : card.exitX;
  const exitY = isMobile && card.mobileExitY !== undefined ? card.mobileExitY : card.exitY;
  const widthVw = isMobile && card.mobileWidthVw ? card.mobileWidthVw : card.widthVw;

  const transform = useTransform(smoothP, (p) => {
    const k = isBg
      ? evalMonotoneCurve(p, BG_K_XS, BG_K_YS)
      : evalMonotoneCurve(p, FG_K_XS, FG_K_YS);

    let x;
    let y;
    if (k <= 1) {
      x = bloomX * k;
      y = bloomY * k;
    } else {
      const m = k - 1;
      x = bloomX + (exitX - bloomX) * m;
      y = bloomY + (exitY - bloomY) * m;
    }

    let scale;
    if (isBg) {
      if (p <= 0.06) {
        scale = card.baseScale;
      } else if (p <= 0.48) {
        scale = rangeLerp(p, 0.06, 0.48, card.baseScale, 0.68);
      } else {
        scale = rangeLerp(p, 0.48, 0.86, 0.68, 0.9) + Math.max(0, p - 0.86) * 0.55;
      }
    } else if (p <= 0.08) {
      scale = card.baseScale;
    } else if (p <= 0.48) {
      scale = rangeLerp(p, 0.08, 0.48, 0.24, 1.0);
    } else {
      scale = rangeLerp(p, 0.48, 0.86, 1.0, 1.28) + Math.max(0, p - 0.86) * 0.9;
    }

    return `translate3d(${x.toFixed(2)}vw, ${y.toFixed(2)}vh, 0) scale(${scale.toFixed(4)})`;
  });

  const opacity = useTransform(smoothP, (p) => {
    if (isBg) {
      if (p <= 0.06) return 0;
      if (p <= 0.16) return easeOutCubic((p - 0.06) / 0.1) * (card.maxOpacity * 0.68);
      if (p <= 0.28) return rangeLerp(p, 0.16, 0.28, card.maxOpacity * 0.68, card.maxOpacity);
      if (p <= 0.6) return card.maxOpacity;
      if (p <= 0.78) return (1 - easeInOutCubic((p - 0.6) / 0.18)) * card.maxOpacity;
      return 0;
    }
    // Outer foreground cards: rapid darkening on reverse scroll between 0.28 -> 0.10
    if (p <= 0.1) return 0;
    if (p <= 0.16) return easeOutCubic((p - 0.1) / 0.06) * (card.maxOpacity * 0.36);
    if (p <= 0.28) return rangeLerp(p, 0.16, 0.28, card.maxOpacity * 0.36, card.maxOpacity);
    if (p <= 0.78) return card.maxOpacity;
    if (p <= 0.92) return (1 - easeInOutCubic((p - 0.78) / 0.14)) * card.maxOpacity;
    return 0;
  });

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute overflow-hidden bg-[#09090b] transform-gpu ${
        isBg ? "z-[5] rounded-[14px]" : "z-[10] rounded-[16px]"
      }`}
      style={{
        width: widthVw,
        aspectRatio: card.aspect,
        transform,
        opacity,
        border: "none",
        backfaceVisibility: "hidden",
        willChange: "transform, opacity",
        filter: isBg ? "brightness(0.62) saturate(0.75)" : "brightness(0.98)",
      }}
    >
      <img
        src={card.src}
        alt={card.alt}
        loading={card.eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className="h-full w-full select-none object-cover"
        style={{ objectPosition: card.objectPosition || "50% 50%" }}
      />
    </motion.div>
  );
}

/* ----------------------------------------------------------------------------
 * Static accessible layout when `prefers-reduced-motion: reduce` is enabled
 * ---------------------------------------------------------------------------- */
function ReducedMotionShowcase() {
  const { eyebrow, headlineLine1, headlineLine2, orbitCards, portalItem } = SHOWCASE_CONFIG;
  const previewCards = orbitCards.filter((c) => c.layer === "fg").slice(0, 6);
  const isExternal = /^https?:\/\//i.test(portalItem.href);
  const linkClass =
    "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#020617] transition-transform hover:-translate-y-0.5";

  return (
    <section
      id="radial-portal-showcase"
      className="relative w-full bg-[#000000] px-5 py-24 text-white sm:px-8 sm:py-28"
    >
      <div className="mx-auto flex max-w-[1340px] flex-col items-center">
        <div className="text-center">
          <span className="eyebrow text-[#60a5fa]">{eyebrow}</span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.4rem,5.4vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
            <span className="block">{headlineLine1}</span>
            <span className="block bg-gradient-to-r from-[#3b82f6] via-[#4f7cff] to-[#818cf8] bg-clip-text text-transparent">
              {headlineLine2}
            </span>
          </h2>
        </div>

        {/* Tidy borderless responsive preview strip */}
        <div className="mt-12 grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {previewCards.map((card) => (
            <div
              key={card.id}
              className="aspect-[4/3] overflow-hidden rounded-[14px] bg-[#09090b]"
            >
              <img
                src={card.src}
                alt={card.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                style={{ objectPosition: card.objectPosition || "50% 50%" }}
              />
            </div>
          ))}
        </div>

        {/* Full rounded flagship portal card with ambient halo */}
        <div className="relative mt-14 w-full">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-12 rounded-full blur-[75px]"
            style={{
              background: `radial-gradient(ellipse 68% 60% at 50% 52%, ${portalItem.glowColor} 0%, rgba(37, 99, 235, 0.16) 45%, rgba(0, 0, 0, 0) 76%)`,
            }}
          />
          <div className="relative aspect-[16/9] max-h-[720px] w-full overflow-hidden rounded-[22px] bg-[#09090b]">
            {portalItem.mediaType === "video" ? (
              <video
                src={portalItem.mediaSrc}
                poster={portalItem.posterSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={portalItem.alt || portalItem.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={portalItem.mediaSrc}
                alt={portalItem.alt || portalItem.title}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6 sm:flex-row sm:items-end sm:p-8">
              <div className="max-w-xl">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                  {portalItem.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-200/90">{portalItem.subtitle}</p>
              </div>
              {isExternal ? (
                <a
                  href={portalItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {portalItem.ctaLabel} <FiArrowUpRight />
                </a>
              ) : (
                <Link to={portalItem.href} className={linkClass}>
                  {portalItem.ctaLabel} <FiArrowUpRight />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Main Pinned Radial Camera-Tunnel Burst + Center Portal Zoom Showcase
 * ---------------------------------------------------------------------------- */
export default function RadialPortalShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const containerRef = useRef(null);
  const [scrimActive, setScrimActive] = useState(false);

  const { eyebrow, headlineLine1, headlineLine2, navHeightPx, scroll, portalItem, orbitCards } =
    SHOWCASE_CONFIG;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothP = useSpring(scrollYProgress, scroll.spring);

  useMotionValueEvent(smoothP, "change", (latest) => {
    const active = latest >= 0.88;
    setScrimActive((prev) => (prev === active ? prev : active));
  });

  // Diffused ambient glow halo behind the portal (z-2)
  const glowOpacity = useTransform(smoothP, (p) => {
    if (p <= 0.72) return 0;
    if (p >= 0.96) return 1;
    return easeInOutCubic((p - 0.72) / 0.24);
  });

  const glowTransform = useTransform(smoothP, (p) => {
    const s = p <= 0.7 ? 0.66 : p >= 0.96 ? 1.04 : 0.66 + easeOutCubic((p - 0.7) / 0.26) * 0.38;
    return `scale(${s.toFixed(4)})`;
  });

  // Center portal card (z-15) — GPU scale + opacity + optically crisp rounded clip-path
  const portalScale = useTransform(smoothP, (p) =>
    evalMonotoneCurve(p, PORTAL_SCALE_XS, PORTAL_SCALE_YS)
  );

  const portalTransform = useTransform(portalScale, (s) => `scale(${s.toFixed(4)})`);

  const isMobileRef = useRef(isMobile);
  useEffect(() => {
    isMobileRef.current = isMobile;
  }, [isMobile]);

  const portalClipPath = useTransform(portalScale, (s) => {
    const mobile = isMobileRef.current;
    const targetVisualRadius = mobile ? 14 : 20;
    const finalRadius = mobile ? 18 : 22;
    const blend = clamp01((s - 0.26) / 0.74);
    const visualR = targetVisualRadius + (finalRadius - targetVisualRadius) * blend;
    const compensatedR = visualR / Math.max(s, 0.26);
    return `inset(0px round ${compensatedR.toFixed(1)}px)`;
  });

  const portalOpacity = useTransform(smoothP, (p) => {
    if (p <= 0.62) return 0;
    if (p <= 0.74) return easeOutCubic((p - 0.62) / 0.12) * 0.85;
    if (p <= 0.82) return 0.85 + ((p - 0.74) / 0.08) * 0.15;
    return 1;
  });

  // Dark emergence veil directly inside the portal lifts after double-exposure handoff
  const portalVeilOpacity = useTransform(smoothP, (p) => {
    if (p <= 0.7) return 0.62;
    if (p <= 0.8) return rangeLerp(p, 0.7, 0.8, 0.62, 0.48);
    if (p <= 0.9) return rangeLerp(p, 0.8, 0.9, 0.48, 0);
    return 0;
  });

  // Soft radial contrast cushion behind headline ONLY during double-exposure overlap (0.70 -> 0.86)
  const headlineCushionOpacity = useTransform(smoothP, (p) => {
    if (p <= 0.7) return 0;
    if (p <= 0.78) return rangeLerp(p, 0.7, 0.78, 0, 0.55);
    if (p <= 0.86) return rangeLerp(p, 0.78, 0.86, 0.55, 0);
    return 0;
  });

  // Subtle inner media counter-scale (1.12 -> 1.0) for cinematic dolly depth
  const portalMediaTransform = useTransform(smoothP, (p) => {
    const s = p <= 0.62 ? 1.12 : p >= 0.96 ? 1.0 : 1.12 - easeOutCubic((p - 0.62) / 0.34) * 0.12;
    return `scale(${s.toFixed(4)})`;
  });

  // Centered headline (z-20) — sits ABOVE portal for double-exposure dissolve
  const headlineOpacity = useTransform(smoothP, (p) => {
    if (p <= 0.74) return 1;
    if (p <= 0.81) return rangeLerp(p, 0.74, 0.81, 1, 0.3);
    if (p <= 0.86) return rangeLerp(p, 0.81, 0.86, 0.3, 0);
    return 0;
  });

  const headlineTransform = useTransform(smoothP, (p) => {
    const s = p <= 0.74 ? 1 : p >= 0.86 ? 0.96 : rangeLerp(p, 0.74, 0.86, 1, 0.96);
    return `scale(${s.toFixed(4)})`;
  });

  // Bottom scrim inside the expanded portal (fades in only after p >= 0.88)
  const scrimOpacity = useTransform(smoothP, (p) => {
    if (p <= 0.88) return 0;
    if (p >= 0.96) return 1;
    return easeOutCubic((p - 0.88) / 0.08);
  });

  const scrimTransform = useTransform(smoothP, (p) => {
    const y = p <= 0.88 ? 16 : p >= 0.96 ? 0 : (1 - easeOutCubic((p - 0.88) / 0.08)) * 16;
    return `translate3d(0, ${y.toFixed(2)}px, 0)`;
  });

  if (prefersReducedMotion) {
    return <ReducedMotionShowcase />;
  }

  const visibleCards = isMobile ? orbitCards.filter((c) => c.mobileVisible) : orbitCards;
  const isExternal = /^https?:\/\//i.test(portalItem.href);
  const ctaClass =
    "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#020617] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-blue-50 sm:px-5 sm:py-2.5 sm:text-sm";

  return (
    <section
      id="radial-portal-showcase"
      ref={containerRef}
      aria-label="Selected work visual showcase"
      className="relative w-full bg-[#000000] h-[var(--showcase-h-mobile)] md:h-[var(--showcase-h-tablet)] lg:h-[var(--showcase-h-desktop)]"
      style={{
        "--nav-h": `${navHeightPx}px`,
        "--showcase-h-desktop": scroll.desktopHeight,
        "--showcase-h-tablet": scroll.tabletHeight,
        "--showcase-h-mobile": scroll.mobileHeight,
        overflowX: "clip",
      }}
    >
      {/* Sticky 100vh stage (isolated stacking context so z-25 stays beneath Navbar z-50) */}
      <div
        className="sticky top-0 flex w-full items-center justify-center bg-[#000000]"
        style={{
          height: "100vh",
          minHeight: "100svh",
          maxHeight: "100svh",
          overflow: "clip",
          isolation: "isolate",
          paddingTop: "var(--nav-h, 78px)",
        }}
      >
        {/* z-0: Pure pitch-black canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[#000000]"
        />

        {/* Optical viewport center below the fixed navbar */}
        <div className="relative flex h-full w-full items-center justify-center">
          {/* z-2: Diffused atmospheric ambient glow halo behind portal (dual soft radial layers) */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute z-[2] transform-gpu"
            style={{
              width: isMobile ? "118vw" : "min(108vw, 1580px)",
              height: isMobile ? "min(76vh, 660px)" : "min(96vh, 920px)",
              opacity: glowOpacity,
              transform: glowTransform,
              backfaceVisibility: "hidden",
              willChange: "transform, opacity",
            }}
          >
            <div
              className="absolute inset-0 rounded-full blur-[80px]"
              style={{
                background: `radial-gradient(ellipse 66% 58% at 50% 50%, ${portalItem.glowColor} 0%, rgba(37, 99, 235, 0.19) 42%, rgba(0, 0, 0, 0) 76%)`,
              }}
            />
            <div
              className="absolute inset-[10%] rounded-full blur-[56px]"
              style={{
                background: `radial-gradient(ellipse 64% 56% at 50% 50%, ${portalItem.glowColor} 0%, rgba(79, 124, 255, 0.22) 38%, rgba(0, 0, 0, 0) 72%)`,
              }}
            />
          </motion.div>

          {/* z-5 (inner background) + z-10 (outer foreground): 12 borderless orbiting cards */}
          {visibleCards.map((card) => (
            <OrbitCard
              key={`${card.id}-${isMobile ? "m" : "d"}`}
              card={card}
              smoothP={smoothP}
              isMobile={isMobile}
            />
          ))}

          {/* z-15: Center Portal Hero Card (fixed final CSS size, GPU scale + clip-path only) */}
          <motion.div
            className="absolute z-[15] overflow-hidden bg-[#09090b] transform-gpu"
            style={{
              width: isMobile ? "92vw" : "min(92vw, 1340px)",
              height: isMobile
                ? "min(58vh, 460px)"
                : "min(76vh, calc(100vh - var(--nav-h, 78px) - 48px), 720px)",
              transform: portalTransform,
              opacity: portalOpacity,
              clipPath: portalClipPath,
              backfaceVisibility: "hidden",
              willChange: "transform, opacity, clip-path",
            }}
          >
            <motion.div
              className="h-full w-full transform-gpu"
              style={{
                transform: portalMediaTransform,
                backfaceVisibility: "hidden",
                willChange: "transform",
              }}
            >
              {portalItem.mediaType === "video" ? (
                <video
                  src={portalItem.mediaSrc}
                  poster={portalItem.posterSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={portalItem.alt || portalItem.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={portalItem.mediaSrc}
                  alt={portalItem.alt || portalItem.title}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full select-none object-cover"
                />
              )}
            </motion.div>

            {/* Dark emergence veil lifting smoothly as portal zooms forward */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#000000]"
              style={{ opacity: portalVeilOpacity, willChange: "opacity" }}
            />

            {/* z-25: Clean bottom gradient scrim overlay inside expanded portal (p >= 0.88) */}
            <motion.div
              className={`absolute inset-x-0 bottom-0 z-[25] flex flex-col justify-between gap-3 bg-gradient-to-t from-black/88 via-black/48 to-transparent px-5 pt-16 pb-5 sm:flex-row sm:items-end sm:gap-6 sm:px-8 sm:pr-24 sm:pt-20 sm:pb-7 lg:pr-24 ${
                scrimActive ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{
                opacity: scrimOpacity,
                transform: scrimTransform,
                willChange: "transform, opacity",
              }}
            >
              <div className="max-w-xl text-left">
                <p className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white sm:text-2xl">
                  {portalItem.title}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-200/90 sm:line-clamp-1 sm:text-sm">
                  {portalItem.subtitle}
                </p>
              </div>
              {isExternal ? (
                <a
                  href={portalItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={scrimActive ? 0 : -1}
                  className={ctaClass}
                >
                  {portalItem.ctaLabel} <FiArrowUpRight />
                </a>
              ) : (
                <Link
                  to={portalItem.href}
                  tabIndex={scrimActive ? 0 : -1}
                  className={ctaClass}
                >
                  {portalItem.ctaLabel} <FiArrowUpRight />
                </Link>
              )}
            </motion.div>
          </motion.div>

          {/* z-20: Centered Headline Block (intentionally above z-15 for double-exposure handoff) */}
          <motion.div
            className="pointer-events-none absolute z-[20] max-w-[92vw] px-4 text-center transform-gpu"
            style={{
              opacity: headlineOpacity,
              transform: headlineTransform,
              backfaceVisibility: "hidden",
              willChange: "transform, opacity",
            }}
          >
            {/* Invisible radial contrast cushion active only during double-exposure handoff */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-12 -inset-y-10 -z-10"
              style={{
                opacity: headlineCushionOpacity,
                background:
                  "radial-gradient(ellipse 68% 64% at 50% 50%, rgba(2, 6, 23, 0.72) 0%, rgba(2, 6, 23, 0) 74%)",
              }}
            />
            <span className="eyebrow inline-block text-[#60a5fa] drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]">
              {eyebrow}
            </span>
            <h2
              className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.35rem,6.4vw,5.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white sm:mt-4"
              style={{ textShadow: "0 6px 32px rgba(0, 0, 0, 0.58)" }}
            >
              <span className="block">{headlineLine1}</span>
              <span className="block bg-gradient-to-r from-[#3b82f6] via-[#4f7cff] to-[#818cf8] bg-clip-text text-transparent">
                {headlineLine2}
              </span>
            </h2>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
