import { ArrowUpRight, Download } from "lucide-react";
import { Reveal } from "./Reveal";

const links = [
  { label: "Email", value: "hello@thejas.dev", href: "mailto:hello@thejas.dev" },
  { label: "GitHub", value: "github.com/thejas", href: "https://github.com" },
  { label: "LinkedIn", value: "linkedin.com/in/thejas", href: "https://linkedin.com" },
  { label: "Read.cv", value: "read.cv/thejas", href: "https://read.cv" },
];

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-16">
          <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-white/40">
            ( 04 ) Contact
          </p>
        </Reveal>

        <Reveal
          as="h2"
          delay={120}
          className="font-display text-balance text-5xl font-medium leading-[0.95] text-white md:text-7xl lg:text-[7.5rem]"
        >
          Let&apos;s make something{" "}
          <span className="italic text-white/45">lasting.</span>
        </Reveal>

        <div className="mt-20 grid gap-16 md:grid-cols-12">
          <Reveal delay={200} className="md:col-span-7">
            <a
              href="mailto:hello@thejas.dev"
              className="group inline-flex flex-wrap items-baseline gap-3 font-display text-3xl font-medium text-white md:text-5xl"
            >
              hello@thejas.dev
              <ArrowUpRight className="h-7 w-7 text-white/50 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white md:h-10 md:w-10" />
            </a>
            <p className="mt-6 max-w-[480px] text-sm font-light leading-relaxed text-white/55 md:text-base">
              Currently taking on a small number of frontend engagements for
              Q1 — design systems, product launches and motion work welcome.
            </p>

            <a
              href="/resume.pdf"
              download
              className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3 text-sm font-medium text-white/85 backdrop-blur-sm transition-all duration-[400ms] ease-out hover:scale-[1.02] hover:border-white/30 hover:bg-white/[0.06]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </Reveal>

          <Reveal delay={320} className="md:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <div className="font-display text-sm font-medium text-white">
                    Thejas
                  </div>
                  <div className="mt-0.5 text-[11px] uppercase tracking-[0.22em] text-white/40">
                    Frontend Engineer
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/50">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Available
                </div>
              </div>

              <ul className="mt-2 divide-y divide-white/10">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group flex items-center justify-between py-4 transition-colors"
                    >
                      <span className="text-[11px] uppercase tracking-[0.22em] text-white/40">
                        {l.label}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors group-hover:text-white">
                        {l.value}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <footer className="mt-32 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[11px] uppercase tracking-[0.22em] text-white/35 md:flex-row md:items-center">
          <div>© MMXXVI — Thejas. All rights reserved.</div>
          <div>Designed & engineered in Bengaluru</div>
        </footer>
      </div>
    </section>
  );
}