import { ArrowUpRight, Github } from "lucide-react";
import { Reveal } from "./Reveal";

type Project = {
  title: string;
  year: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  accent: string;
};

const projects: Project[] = [
  {
    title: "Lumen — Editorial CMS",
    year: "2026",
    description:
      "A headless content studio for design-led publications. Real-time collaborative editor, custom typography engine and a print-grade preview canvas.",
    tech: ["Next.js", "TypeScript", "tRPC", "Postgres"],
    github: "https://github.com",
    live: "https://example.com",
    accent:
      "radial-gradient(600px 400px at 80% 20%, rgba(255,255,255,0.08), transparent 60%)",
  },
  {
    title: "Atlas Analytics",
    year: "2025",
    description:
      "Realtime product analytics dashboard for SaaS teams. Built a custom chart kit, virtualised tables and a query-builder DSL.",
    tech: ["React", "D3", "WebSockets", "Rust"],
    github: "https://github.com",
    live: "https://example.com",
    accent:
      "radial-gradient(600px 400px at 20% 80%, rgba(255,255,255,0.08), transparent 60%)",
  },
  {
    title: "Field — Booking Studio",
    year: "2025",
    description:
      "Marketplace for independent creative studios. Notion-grade scheduling, Stripe Connect payouts and a fully custom motion system.",
    tech: ["Next.js", "Tailwind", "Stripe", "Supabase"],
    github: "https://github.com",
    live: "https://example.com",
    accent:
      "radial-gradient(600px 400px at 50% 50%, rgba(255,255,255,0.07), transparent 60%)",
  },
  {
    title: "Halo OS",
    year: "2024",
    description:
      "Internal design system for a 40-engineer fintech. 80+ components, motion primitives and zero-runtime token pipeline.",
    tech: ["React", "Radix", "CVA", "Storybook"],
    github: "https://github.com",
    accent:
      "radial-gradient(600px 400px at 70% 70%, rgba(255,255,255,0.07), transparent 60%)",
  },
];

export function Projects() {
  return (
    <section id="work" className="relative px-6 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-20 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-white/40">
              ( 03 ) Selected Work
            </p>
          </Reveal>
          <Reveal
            as="h2"
            delay={100}
            className="font-display text-balance text-3xl font-medium leading-[1.1] text-white md:col-span-8 md:text-5xl"
          >
            A few things I&apos;ve recently shipped — for studios, founders and
            myself.
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article
                className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.015] p-8 transition-all duration-[600ms] ease-out hover:-translate-y-1 hover:scale-[1.01] hover:border-white/25 hover:bg-white/[0.04] md:p-10"
                style={{ minHeight: 360 }}
              >
                {/* hover accent light */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[700ms] group-hover:opacity-100"
                  style={{ background: p.accent }}
                />

                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-[10px] font-medium uppercase tracking-[0.32em] text-white/35">
                      {String(i + 1).padStart(2, "0")} · {p.year}
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-white/30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </div>

                  <h3 className="mt-8 font-display text-2xl font-medium leading-tight text-white md:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-4 max-w-[520px] text-sm font-light leading-relaxed text-white/55 md:text-base">
                    {p.description}
                  </p>

                  <div className="mt-auto pt-10">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/55"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-5 text-xs">
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white"
                        >
                          Live <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" /> GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}