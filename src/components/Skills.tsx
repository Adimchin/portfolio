import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/data/site";

/*
  The stack as a spec table: parameter on the left, values on the
  right, leader dots between — like the table in a datasheet.
*/
export default function Skills() {
  return (
    <section aria-labelledby="stack-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <div id="stack" className="scroll-mt-28">
        <Reveal>
          <SectionHeading index="03 — Stack" title="Specifications" id="stack-heading" />
        </Reveal>

        <div className="divide-y divide-line-soft border-y border-line">
          {skillGroups.map((group) => (
            <Reveal key={group.title}>
              <div className="grid gap-3 py-8 sm:grid-cols-12 sm:gap-6">
                <h3 className="field-label pt-1 text-accent sm:col-span-3">
                  {group.title}
                </h3>
                <ul className="sm:col-span-9">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-baseline gap-3 py-1.5">
                      <span className="font-display text-xl">{skill}</span>
                      <span
                        aria-hidden="true"
                        className="flex-1 border-b border-dotted border-line"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-6 font-mono text-sm text-muted">
            Also in the toolbox: MongoDB with Mongoose (learned, not yet
            shipped in a product — deployed work above is Postgres).
          </p>
        </Reveal>
      </div>
    </section>
  );
}
