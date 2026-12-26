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
          <p className="-mt-6 mb-14 max-w-2xl text-lg leading-relaxed text-muted">
            Production systems built end to end — from the interface people
            touch, through the API and backend logic, to the database
            underneath. Both are live; open them and click around.
          </p>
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
