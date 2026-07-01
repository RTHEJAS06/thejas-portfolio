import { Reveal } from "./Reveal";

type Skill = {
  name: string;
  slug: string; // simpleicons slug
  color: string; // hex without #
};

const skills: Skill[] = [
  { name: "HTML5", slug: "html5", color: "E34F26" },
  { name: "CSS3", slug: "css3", color: "1572B6" },
  { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
  { name: "TypeScript", slug: "typescript", color: "3178C6" },
  { name: "React", slug: "react", color: "61DAFB" },
  { name: "Next.js", slug: "nextdotjs", color: "FFFFFF" },
  { name: "Tailwind CSS", slug: "tailwindcss", color: "06B6D4" },
  { name: "Node.js", slug: "nodedotjs", color: "5FA04E" },
  { name: "Git", slug: "git", color: "F05032" },
  { name: "GitHub", slug: "github", color: "FFFFFF" },
  { name: "Figma", slug: "figma", color: "F24E1E" },
  { name: "VS Code", slug: "vscodium", color: "2F80ED" },
];

export function Skills() {
  return (
    <section id="skills" className="relative px-6 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-20 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-white/40">
              ( 02 ) Toolkit
            </p>
          </Reveal>
          <Reveal as="h2" delay={100} className="font-display text-balance text-3xl font-medium leading-[1.1] text-white md:col-span-8 md:text-5xl">
            A small, sharp set of tools — chosen for clarity, not collection.
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {skills.map((s, i) => (
            <Reveal key={s.name} delay={i * 40}>
              <div className="group relative flex aspect-square flex-col items-center justify-center gap-3 bg-black p-6 transition-all duration-500 ease-out hover:bg-white/[0.03]">
                <img
                  src={`https://cdn.simpleicons.org/${s.slug}/${s.color}`}
                  alt={s.name}
                  loading="lazy"
                  width={40}
                  height={40}
                  className="h-10 w-10 transition-all duration-500 ease-out [filter:grayscale(0.85)_brightness(0.85)] group-hover:rotate-[2deg] group-hover:scale-[1.08] group-hover:[filter:grayscale(0)_brightness(1)]"
                />
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/40 transition-colors duration-500 group-hover:text-white/80">
                  {s.name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}