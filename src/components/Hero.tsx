import type { CSSProperties } from "react";
import ProfilePhoto from "@/components/ProfilePhoto";
import { links } from "@/data/site";

/*
  Masthead hero. The name is set like a newspaper title, the
  statement reads like a standfirst, and a spec strip along the
  bottom states the facts a recruiter scans for.
  Entrance is one quiet rise per block (see .rise in globals.css),
  staggered with inline animation-delay.
*/
const specs = [
  { label: "Role", value: "Full-stack developer" },
  { label: "Background", value: "Electronics engineering" },
  { label: "Core stack", value: "Next.js · Node · Postgres" },
  { label: "Products live", value: "2 — both below" },
];

function delay(ms: number): CSSProperties {
  return { animationDelay: `${ms}ms` };
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-20">
      <p className="field-label rise text-accent" style={delay(0)}>
        Portfolio — Nkoro Fortune
      </p>

      <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <h1
            className="rise font-display text-[17vw] leading-[0.92] font-semibold tracking-tight sm:text-8xl lg:text-[7.5rem]"
            style={delay(100)}
          >
            Nkoro
            <br />
            <span className="italic">Fortune</span>
            <span className="text-copper">.</span>
          </h1>

          <p
            className="rise mt-8 max-w-2xl font-display text-2xl leading-snug sm:text-[2rem]"
            style={delay(250)}
          >
            I build the whole product — the interface people touch, the API
            that moves the data, and the database underneath.
          </p>

          <p className="rise mt-5 max-w-xl text-lg leading-relaxed text-muted" style={delay(350)}>
            Complete products, built end to end and shipped live. Not a demo,
            not half a system waiting on someone else.
          </p>

          <div className="rise mt-9 flex flex-wrap gap-x-8 gap-y-3" style={delay(450)}>
            <a href="#work" className="field-label link-line font-medium text-accent">
              See the work ↓
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="field-label link-line"
            >
              GitHub ↗
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="field-label link-line"
            >
              LinkedIn ↗
            </a>
            <a href={`mailto:${links.email}`} className="field-label link-line">
              {links.email}
            </a>
          </div>
        </div>

        <div className="rise lg:col-span-4 lg:pt-4" style={delay(300)}>
          <ProfilePhoto />
        </div>
      </div>

      {/* Spec strip: the datasheet summary table. */}
      <dl className="rise mt-16 grid grid-cols-2 border-y border-line lg:grid-cols-4" style={delay(550)}>
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="border-line-soft px-1 py-5 not-last:border-r sm:px-5"
          >
            <dt className="field-label text-muted">{spec.label}</dt>
            <dd className="mt-2 font-medium">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
