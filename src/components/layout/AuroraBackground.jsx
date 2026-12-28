import { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/**
 * Lightweight Three.js / React Three Fiber iridescent 3D background.
 * - Floating translucent glass torus, sphere, and curved ribbon arcs.
 * - Smooth mouse parallax following pointer coordinates.
 * - Respects `prefers-reduced-motion` (freezes animation calmly).
 * - Automatically falls back to a crisp static iridescent mesh if WebGL
 *   is unavailable, loses context, throws, or FPS drops persistently.
 */

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onFail?.();
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

function canUseWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

function FpsWatchdog({ onLowFps }) {
  const frames = useRef(0);
  const start = useRef(performance.now());
  const strikes = useRef(0);

  useFrame(() => {
    frames.current += 1;
    const elapsed = performance.now() - start.current;
    if (elapsed >= 2000) {
      const fps = (frames.current * 1000) / elapsed;
      frames.current = 0;
      start.current = performance.now();
      if (fps < 18) {
        strikes.current += 1;
        if (strikes.current >= 2) onLowFps();
      } else {
        strikes.current = 0;
      }
    }
  });
  return null;
}

function IridescentShapes({ mouse, reducedMotion }) {
  const groupRef = useRef();

  const ribbonGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.9, -0.5, 0),
      new THREE.Vector3(-0.35, 0.35, 0.25),
      new THREE.Vector3(0.45, 0.5, -0.1),
      new THREE.Vector3(1.0, -0.15, 0.2),
    ]);
    return new THREE.TubeGeometry(curve, 48, 0.14, 16, false);
  }, []);

  useEffect(() => {
    return () => ribbonGeo.dispose();
  }, [ribbonGeo]);

  const glassMaterialProps = useMemo(
    () => ({
      color: "#eef2ff",
      roughness: 0.12,
      metalness: 0.08,
      transmission: 0.82,
      thickness: 0.9,
      ior: 1.42,
      iridescence: 1,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [140, 520],
      transparent: true,
      opacity: 0.92,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    }),
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const targetX = mouse.current.x * 0.38;
    const targetY = mouse.current.y * 0.28;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, Math.min(delta * 2.5, 0.1));
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY * 0.65, Math.min(delta * 2.5, 0.1));
    groupRef.current.position.y = Math.sin(t * 0.45) * 0.08;
  });

  const floatSpeed = reducedMotion ? 0 : 1.1;
  const floatIntensity = reducedMotion ? 0 : 0.45;
  const rotIntensity = reducedMotion ? 0 : 0.32;

  return (
    <group ref={groupRef}>
      {/* Left translucent iridescent torus (matching hero mockup) */}
      <Float speed={floatSpeed} rotationIntensity={rotIntensity} floatIntensity={floatIntensity}>
        <mesh position={[-3.35, 1.05, -0.4]} rotation={[0.6, 0.5, 0.25]}>
          <torusGeometry args={[0.72, 0.28, 32, 64]} />
          <meshPhysicalMaterial {...glassMaterialProps} color="#f5f3ff" />
        </mesh>
      </Float>

      {/* Right glassy pearl sphere */}
      <Float speed={floatSpeed * 0.9} rotationIntensity={rotIntensity * 0.6} floatIntensity={floatIntensity * 1.15}>
        <mesh position={[3.45, 1.15, -0.7]}>
          <sphereGeometry args={[0.68, 40, 40]} />
          <meshPhysicalMaterial {...glassMaterialProps} color="#e0f2fe" />
        </mesh>
      </Float>

      {/* Lower-left sweeping iridescent ribbon */}
      <Float speed={floatSpeed * 0.8} rotationIntensity={rotIntensity * 0.7} floatIntensity={floatIntensity * 0.8}>
        <mesh geometry={ribbonGeo} position={[-3.65, -0.9, -0.8]} rotation={[0.25, 0.45, 0.9]} scale={[0.92, 0.65, 0.42]}>
          <meshPhysicalMaterial {...glassMaterialProps} color="#fce7f3" />
        </mesh>
      </Float>

      {/* Lower-right curved arch/torus segment */}
      <Float speed={floatSpeed * 1.05} rotationIntensity={rotIntensity * 0.8} floatIntensity={floatIntensity * 0.9}>
        <mesh position={[2.85, -1.2, -0.9]} rotation={[0.4, -0.55, 0.75]}>
          <torusGeometry args={[0.85, 0.16, 24, 56, Math.PI * 1.05]} />
          <meshPhysicalMaterial {...glassMaterialProps} color="#ede9fe" />
        </mesh>
      </Float>

      {/* Subtle accent mini-sphere */}
      <Float speed={floatSpeed * 1.3} rotationIntensity={rotIntensity} floatIntensity={floatIntensity * 1.3}>
        <mesh position={[-1.4, -1.85, -1.3]}>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshPhysicalMaterial {...glassMaterialProps} color="#bae6fd" />
        </mesh>
      </Float>
    </group>
  );
}

function StaticMeshFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Iridescent CSS torus left */}
      <div
        className="absolute -left-10 top-[14%] h-40 w-40 rounded-full opacity-75 sm:left-[4%] sm:h-48 sm:w-48"
        style={{
          background:
            "conic-gradient(from 140deg, rgba(251,207,232,0.55), rgba(191,219,254,0.65), rgba(221,214,254,0.65), rgba(254,215,170,0.45), rgba(251,207,232,0.55))",
          boxShadow: "inset 0 0 28px rgba(255,255,255,0.9), 0 24px 50px -18px rgba(99,102,241,0.28)",
          WebkitMaskImage: "radial-gradient(circle, transparent 41%, black 43%)",
          maskImage: "radial-gradient(circle, transparent 41%, black 43%)",
        }}
      />
      {/* Iridescent pearl sphere right */}
      <div
        className="absolute -right-8 top-[16%] h-36 w-36 rounded-full opacity-80 sm:right-[6%] sm:h-44 sm:w-44"
        style={{
          background:
            "radial-gradient(circle at 30% 28%, #ffffff 0%, rgba(224,242,254,0.85) 38%, rgba(221,214,254,0.65) 72%, rgba(253,230,248,0.5) 100%)",
          boxShadow: "0 28px 60px -20px rgba(56,189,248,0.28), inset -8px -12px 24px rgba(167,139,250,0.25)",
        }}
      />
      {/* Lower-left ribbon arc */}
      <div
        className="absolute bottom-[10%] left-[2%] h-24 w-44 -rotate-12 rounded-full opacity-60 blur-[1px]"
        style={{
          background: "linear-gradient(120deg, rgba(254,215,170,0.45), rgba(196,181,253,0.55), rgba(186,230,253,0.5))",
          border: "1px solid rgba(255,255,255,0.85)",
          boxShadow: "0 20px 40px -15px rgba(139,92,246,0.25)",
        }}
      />
    </div>
  );
}

export default function AuroraBackground({ className = "" }) {
  const [fallback, setFallback] = useState(() => !canUseWebGL());
  const [reducedMotion, setReducedMotion] = useState(false);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || fallback) return;
    function onMove(e) {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion, fallback]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Base pastel iridescent wash (always rendered instantly so no blank flash) */}
      <div className="hero-pastel-wash absolute inset-0" />

      {/* Crisp hairline architectural grid */}
      <div className="hairline-grid absolute inset-0 opacity-65" />

      {fallback ? (
        <StaticMeshFallback />
      ) : (
        <WebGLErrorBoundary fallback={<StaticMeshFallback />} onFail={() => setFallback(true)}>
          <div className="absolute inset-0">
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0, 6.2], fov: 42 }}
              gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener("webglcontextlost", (e) => {
                  e.preventDefault();
                  setFallback(true);
                });
              }}
            >
              <ambientLight intensity={1.05} />
              <directionalLight position={[5, 6, 4]} intensity={1.4} color="#fff7ed" />
              <directionalLight position={[-5, -2, 3]} intensity={1.0} color="#dbeafe" />
              <pointLight position={[0, 3, 2]} intensity={0.8} color="#f5d0fe" />

              <Environment resolution={128} frames={1}>
                <Lightformer form="circle" intensity={2.2} position={[-6, 4, 4]} scale={6} color="#fed7aa" />
                <Lightformer form="circle" intensity={2.4} position={[6, 3, 4]} scale={6} color="#bae6fd" />
                <Lightformer form="rect" intensity={1.6} position={[0, -4, 3]} scale={[12, 4, 1]} color="#ddd6fe" />
                <Lightformer form="ring" intensity={1.5} position={[0, 6, -2]} scale={8} color="#ffffff" />
              </Environment>

              <IridescentShapes mouse={mouse} reducedMotion={reducedMotion} />
              {!reducedMotion && <FpsWatchdog onLowFps={() => setFallback(true)} />}
            </Canvas>
          </div>
        </WebGLErrorBoundary>
      )}

      {/* Soft bottom fade to transition seamlessly into the white band below */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fafbfd] via-[#fafbfd]/60 to-transparent" />
    </div>
  );
}
