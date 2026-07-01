import { createFileRoute } from "@tanstack/react-router";
import { AtmosphericBackground } from "@/components/portfolio/AtmosphericBackground";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Thejas — Frontend Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Thejas — a frontend engineer crafting elegant digital experiences with precision, motion and clean engineering.",
      },
      { property: "og:title", content: "Thejas — Frontend Engineer" },
      {
        property: "og:description",
        content:
          "Selected work, toolkit and contact for Thejas — frontend engineer focused on craft, motion and performance.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-black text-white">
      <AtmosphericBackground />
      <div className="relative z-10">
        <Nav />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}
