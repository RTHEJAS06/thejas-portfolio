import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

export function Hero() {
  const heroRef = useRef<HTMLDivElement | null>(null);

  // Parallax: hero content reacts max ~10px to cursor
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    let raf = 0;
    let tx = 0,
      ty = 0,
      x = 0,
      y = 0;
    const onMove = (e: PointerEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      tx = ((e.clientX - cx) / cx) * 10;
      ty = ((e.clientY - cy) / cy) * 10;
    };
    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-center justify-center px-6 pt-32 md:px-10"
    >
      <div ref={heroRef} className="relative z-10 mx-auto max-w-[1400px] text-center">
        {/* eyebrow */}
        <div
          className="mb-10 flex items-center justify-center gap-3 text-[10px] font-medium uppercase tracking-[0.4em] text-white/45"
          style={{ animation: "slow-fade-up 1.2s ease-out 0.05s both" }}
        >
          <span className="h-px w-8 bg-white/20" />
          Portfolio · MMXXVI
          <span className="h-px w-8 bg-white/20" />
        </div>

        <h1
          className="font-display font-bold leading-[0.86] text-white text-balance"
          style={{
            fontSize: "clamp(4.5rem, 18vw, 16rem)",
            letterSpacing: "-0.06em",
            animation: "slow-fade-up 1.4s cubic-bezier(.2,.7,.2,1) 0.15s both",
          }}
        >
          THEJAS
        </h1>

        <div
          className="mx-auto mt-10 max-w-[680px]"
          style={{ animation: "slow-fade-up 1.4s cubic-bezier(.2,.7,.2,1) 0.55s both" }}
        >
          <p className="font-display text-base font-medium uppercase tracking-[0.32em] text-white/70 md:text-lg">
            Frontend Engineer
          </p>
          <p className="mt-6 text-base font-light leading-relaxed text-white/55 md:text-lg">
            Crafting elegant digital experiences with precision, motion and clean
            engineering.
          </p>
        </div>

        <div
          className="mt-14 flex flex-wrap items-center justify-center gap-3"
          style={{ animation: "slow-fade-up 1.4s cubic-bezier(.2,.7,.2,1) 0.85s both" }}
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-all duration-[400ms] ease-out hover:scale-[1.02] hover:bg-white/90"
          >
            View Work
            <ArrowUpRight className="h-4 w-4 transition-transform duration-[400ms] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href="/resume.pdf"
            download
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-7 py-3.5 text-sm font-medium text-white/90 backdrop-blur-sm transition-all duration-[400ms] ease-out hover:scale-[1.02] hover:border-white/30 hover:bg-white/[0.06]"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white/70 transition-all duration-[400ms] ease-out hover:text-white"
          >
            Contact
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        aria-label="Scroll"
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-white/40 transition-colors hover:text-white/80"
        style={{ animation: "scroll-hint 2.6s ease-in-out infinite" }}
      >
        <ArrowDown className="h-5 w-5" />
      </a>
    </section>
  );
}