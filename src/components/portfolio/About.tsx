import { Reveal } from "./Reveal";

const stats = [
  { value: "5+", label: "Years crafting interfaces" },
  { value: "40+", label: "Shipped products" },
  { value: "12", label: "Studios & startups" },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-16 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-4" delay={0}>
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-white/40">
              ( 01 ) About
            </p>
          </Reveal>

          <div className="md:col-span-8">
            <Reveal
              as="h2"
              delay={100}
              className="font-display text-balance text-3xl font-medium leading-[1.1] text-white md:text-5xl lg:text-[3.5rem]"
            >
              I build interfaces that feel{" "}
              <span className="text-white/40">considered</span> — every motion,
              type ramp and pixel earning its place.
            </Reveal>

            <Reveal delay={250} className="mt-10 max-w-[640px]">
              <p className="text-base font-light leading-relaxed text-white/55 md:text-lg">
                I&apos;m Thejas, a frontend engineer focused on the craft side of
                product. I work across design systems, motion and performance —
                shipping interfaces for early-stage startups and design-led teams.
                I care about typography, restraint, and the small invisible
                details that separate good from inevitable.
              </p>
            </Reveal>

            <div className="mt-16 grid grid-cols-3 gap-6 md:gap-10">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={400 + i * 120}>
                  <div className="border-t border-white/10 pt-5">
                    <div className="font-display text-3xl font-medium text-white md:text-5xl">
                      {s.value}
                    </div>
                    <div className="mt-3 text-[11px] uppercase tracking-[0.18em] text-white/40">
                      {s.label}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}