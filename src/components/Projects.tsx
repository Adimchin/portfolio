import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/site";

/* Selected work comes before biography: proof first. */
export default function Projects() {
  return (
    <section aria-labelledby="work-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <div id="work" className="scroll-mt-28">
        <Reveal>
          <SectionHeading index="01 — Selected work" title="Built, shipped, live" id="work-heading" />
          <p className="-mt-6 mb-14 max-w-2xl text-lg leading-relaxed text-muted">
            Two complete products, each shown as it actually runs. Open them
            and click around — the screenshots are the real sites, not mockups.
          </p>
        </Reveal>

        <div className="space-y-24">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
