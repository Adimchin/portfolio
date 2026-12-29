import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/data/site";

export default function Skills() {
  return (
    <section aria-labelledby="skills-heading" className="border-b-2 border-ink bg-surface">
      <div id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading index="02 — Skills" title="What I work with" id="skills-heading" />
          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border-2 border-ink bg-paper p-7 shadow-[6px_6px_0_0_var(--ink)] transition-transform hover:-translate-y-1"
              >
                <h3 className="font-display text-xl font-bold tracking-tight uppercase">
                  {group.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-ink px-3.5 py-1.5 font-mono text-sm"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
