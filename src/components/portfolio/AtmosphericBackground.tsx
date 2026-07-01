import { useEffect, useRef } from "react";

/**
 * Living atmospheric background:
 *  - subtle drifting "dust" particles
 *  - slow ambient gradient clouds
 *  - cursor-following studio spotlight
 *  - vignette + grain
 * Entirely GPU-friendly (canvas + transforms).
 */
export function AtmosphericBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  // Cursor spotlight with inertia
  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };
    const tick = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      el.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Particle dust field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.scale(dpr, dpr);
    };
    resize();

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const count = reduce
      ? 40
      : window.innerWidth < 768
        ? 70
        : 120;

    type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; aDir: number };
    const particles: P[] = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.1 + 0.4,
      vy: -(Math.random() * 0.25 + 0.05),
      vx: (Math.random() - 0.5) * 0.08,
      a: Math.random() * 0.06 + 0.02,
      aDir: Math.random() > 0.5 ? 1 : -1,
    }));

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx;
        p.a += p.aDir * 0.0008;
        if (p.a > 0.08) p.aDir = -1;
        if (p.a < 0.015) p.aDir = 1;
        if (p.y < -5) {
          p.y = window.innerHeight + 5;
          p.x = Math.random() * window.innerWidth;
        }
        if (p.x < -5) p.x = window.innerWidth + 5;
        if (p.x > window.innerWidth + 5) p.x = -5;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    if (!reduce) raf = requestAnimationFrame(draw);
    else draw();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {/* Base gradient wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 800px at 50% -10%, #0c0c0c 0%, #050505 50%, #000 100%)",
        }}
      />

      {/* Ambient drifting clouds */}
      <div
        className="absolute -inset-[20%]"
        style={{
          background:
            "radial-gradient(600px 600px at 20% 30%, rgba(255,255,255,0.05), transparent 60%)",
          filter: "blur(60px)",
          animation: "ambient-cloud 32s ease-in-out infinite",
        }}
      />
      <div
        className="absolute -inset-[20%]"
        style={{
          background:
            "radial-gradient(700px 700px at 80% 70%, rgba(255,255,255,0.04), transparent 60%)",
          filter: "blur(80px)",
          animation: "ambient-cloud 40s ease-in-out infinite reverse",
        }}
      />

      {/* Slow rotating hero spotlight */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2"
        style={{
          width: "100vmax",
          height: "100vmax",
          background:
            "radial-gradient(closest-side, rgba(255,255,255,0.07), transparent 70%)",
          animation: "drift-spotlight 30s ease-in-out infinite",
        }}
      />

      {/* Dust particle field */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Cursor light */}
      <div
        ref={spotlightRef}
        className="absolute left-0 top-0 hidden md:block"
        style={{
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.07), transparent 60%)",
          willChange: "transform",
        }}
      />

      {/* Vignette + grain */}
      <div className="vignette-layer" />
      <div className="grain-layer" />
    </div>
  );
}