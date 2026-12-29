import Image from "next/image";
import Reveal from "@/components/Reveal";
import type { Project } from "@/data/site";

/*
  One project as an editorial spread: a large figure (the real
  screenshot, captioned like a datasheet figure) beside the text.
  Alternate projects flip sides so the page has a rhythm.
  Problem first, then what was built, then the stack as a spec line.
*/
export default function ProjectCard({
  project,
  flip,
}: {
  project: Project;
  flip: boolean;
}) {
  return (
    <article>
      {/* Spread header: index, name, status, across a rule. */}
      <Reveal>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line pt-6">
          <h3 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            <span className="mr-4 align-middle font-mono text-sm font-normal text-copper">
              {project.index}
            </span>
            {project.name}
          </h3>
          <p className="field-label text-muted">
            Status — <span className="text-accent">{project.status}</span>
          </p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Figure: screenshot linking to the live site. */}
        <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <figure>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} live site`}
              className="block overflow-hidden border border-line bg-surface p-2"
            >
              <span className="reveal-figure block overflow-hidden">
                <Image
                  src={project.screenshot}
                  alt={project.screenshotAlt}
                  width={1352}
                  height={560}
                  className="figure-img h-auto w-full"
                />
              </span>
            </a>
            <figcaption className="field-label mt-3 flex flex-wrap justify-between gap-2 text-muted">
              <span>
                <span className="text-copper">Fig. {project.index}</span> —{" "}
                {project.name}, as deployed
              </span>
              <span>{project.liveLabel}</span>
            </figcaption>
          </figure>
        </Reveal>

        {/* Text column. */}
        <Reveal className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
          <div>
            <p className="field-label text-muted">The problem</p>
            <p className="mt-3 font-display text-2xl leading-snug">
              {project.problem}
            </p>

            <p className="field-label mt-9 text-muted">What I built</p>
            <ul className="mt-3 divide-y divide-line-soft border-y border-line-soft">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 py-3 leading-relaxed">
                  <span aria-hidden="true" className="font-mono text-accent">
                    +
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {project.note ? (
              <p className="mt-6 border-l-2 border-copper pl-4 leading-relaxed text-muted italic">
                {project.note}
              </p>
            ) : null}

            <p className="field-label mt-9 text-muted">Stack</p>
            <p className="mt-2 font-mono text-sm leading-relaxed">
              {project.stack.join("  ·  ")}
            </p>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="field-label link-line font-medium text-accent"
              >
                Visit live site ↗
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="field-label link-line"
              >
                Source on GitHub ↗
              </a>
              {project.apiUrl ? (
                <a
                  href={project.apiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="field-label link-line"
                >
                  Backend API ↗
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
