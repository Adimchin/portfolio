import Image from "next/image";
import type { Project } from "@/data/site";

/*
  One project, presented as a big browser-frame panel.
  The "panel" variant is inverted (dark in light mode, light in
  dark mode) so the two projects feel different from each other.
  Each card pairs the project with a real screenshot of the live site.
*/
export default function ProjectCard({ project }: { project: Project }) {
  const isPanel = project.variant === "panel";

  /* Colour classes switch as a group based on the variant. */
  const colours = isPanel
    ? {
        frame: "border-ink bg-panel text-panel-ink shadow-[8px_8px_0_0_var(--accent-bright)]",
        bar: "border-panel-ink/30",
        muted: "text-panel-muted",
        accent: "text-panel-accent",
        chip: "border-panel-ink/50",
        note: "border-panel-accent bg-transparent text-panel-ink",
        liveButton:
          "border-panel-ink bg-panel-accent text-panel hover:-translate-y-0.5",
        githubButton:
          "border-panel-ink text-panel-ink hover:bg-panel-ink hover:text-panel",
      }
    : {
        frame: "border-ink bg-surface text-ink shadow-[8px_8px_0_0_var(--ink)]",
        bar: "border-ink/20",
        muted: "text-muted",
        accent: "text-accent",
        chip: "border-ink/40",
        note: "border-accent bg-transparent text-ink",
        liveButton:
          "border-ink bg-accent text-accent-ink hover:-translate-y-0.5",
        githubButton: "border-ink text-ink hover:bg-ink hover:text-paper",
      };

  return (
    <article className={`overflow-hidden rounded-3xl border-2 ${colours.frame}`}>
      {/* Browser bar */}
      <div className={`flex items-center gap-3 border-b-2 px-5 py-3.5 sm:px-8 ${colours.bar}`}>
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-accent-bright" />
          <span className="h-3 w-3 rounded-full border border-current opacity-50" />
          <span className="h-3 w-3 rounded-full border border-current opacity-50" />
        </span>
        <span className={`truncate font-mono text-xs sm:text-sm ${colours.muted}`}>
          {project.liveLabel}
        </span>
        <span className={`ml-auto shrink-0 font-mono text-xs font-bold tracking-widest uppercase ${colours.accent}`}>
          {project.status}
        </span>
      </div>

      {/* Real screenshot of the live site, inside the browser frame. */}
      <div className={`border-b-2 ${colours.bar}`}>
        <Image
          src={project.screenshot}
          alt={project.screenshotAlt}
          width={1352}
          height={560}
          className="h-auto w-full"
        />
      </div>

      <div className="px-5 py-10 sm:px-8 sm:py-12">
        <p className={`font-mono text-sm font-bold tracking-[0.25em] uppercase ${colours.accent}`}>
          Project {project.index}
        </p>

        <h3 className="mt-4 font-display text-5xl font-bold tracking-tight uppercase sm:text-6xl">
          {project.name}
        </h3>

        {/* Problem first, then the detail. */}
        <p className="mt-6 max-w-3xl text-xl leading-relaxed font-medium sm:text-2xl">
          {project.problem}
        </p>

        <ul className={`mt-8 grid max-w-3xl gap-3 text-base leading-relaxed sm:grid-cols-2 ${colours.muted}`}>
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5">
              <span aria-hidden="true" className={`font-bold ${colours.accent}`}>
                →
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {project.note && (
          <p className={`mt-8 max-w-3xl rounded-2xl border-2 border-dashed p-5 leading-relaxed ${colours.note}`}>
            <strong className="font-bold">Worth knowing: </strong>
            {project.note}
          </p>
        )}

        <ul aria-label={`${project.name} technology stack`} className="mt-8 flex flex-wrap gap-2.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-sm ${colours.chip}`}
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full border-2 px-7 py-3.5 font-bold transition-transform ${colours.liveButton}`}
          >
            Visit live site <span aria-hidden="true">↗</span>
            <span className="sr-only">
              {project.name} (opens in a new tab)
            </span>
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full border-2 px-7 py-3.5 font-bold transition-colors ${colours.githubButton}`}
          >
            GitHub <span aria-hidden="true">↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          {project.apiUrl && (
            <a
              href={project.apiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full border-2 px-7 py-3.5 font-bold transition-colors ${colours.githubButton}`}
            >
              Backend API <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
