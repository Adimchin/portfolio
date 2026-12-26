import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <section aria-labelledby="projects-heading" className="border-b-2 border-ink">
      <div id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading index="03 — Projects" title="Selected work" id="projects-heading" />
        </Reveal>
        <div className="space-y-14">
          {projects.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
