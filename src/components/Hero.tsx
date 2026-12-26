import type { CSSProperties } from "react";
import ProfilePhoto from "@/components/ProfilePhoto";
import { links } from "@/data/site";

/*
  Hero entry animation is pure CSS (see globals.css). Each block
  below uses the `hero-enter` class plus an --enter-delay value, so
  the badge, name, intro and buttons rise in one after another.
  The badge text is split into letter spans for a fast
  letter-by-letter reveal; screen readers still get the plain words
  from the aria-label.
*/
const badgeText = "Full-stack developer";

export default function Hero() {
  return (
    <section id="top" className="bg-grid border-b-2 border-ink">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-16 pb-24 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:pt-24">
        <div>
          <p
            aria-label={badgeText}
            className="hero-enter inline-flex items-center gap-2 rounded-full border-2 border-ink bg-surface px-4 py-1.5 font-mono text-xs font-bold tracking-[0.2em] uppercase"
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-accent-bright" />
            <span aria-hidden="true">
              {badgeText.split("").map((letter, index) => (
                <span
                  key={index}
                  className="hero-letter"
                  style={{ "--i": index } as CSSProperties}
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>
              ))}
            </span>
          </p>

          <h1 className="mt-7 font-display text-6xl leading-[0.95] font-bold tracking-tight uppercase sm:text-7xl lg:text-8xl">
            <span
              className="hero-enter block"
              style={{ "--enter-delay": "350ms" } as CSSProperties}
            >
              Nkoro
            </span>
            <span
              className="text-outline hero-enter block"
              style={{ "--enter-delay": "500ms" } as CSSProperties}
            >
              Fortune
            </span>
          </h1>

          <p
            className="hero-enter mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
            style={{ "--enter-delay": "700ms" } as CSSProperties}
          >
            I build complete web products — database, API and interface — and
            ship them live. Next.js, React and TypeScript on the front;
            Node.js, Express and Postgres behind it.
          </p>

          <div
            className="hero-enter mt-10 flex flex-wrap items-center gap-4"
            style={{ "--enter-delay": "850ms" } as CSSProperties}
          >
            <a
              href="#projects"
              className="rounded-full border-2 border-ink bg-accent px-7 py-3.5 font-bold text-accent-ink shadow-[5px_5px_0_0_var(--ink)] transition-transform hover:-translate-y-0.5"
            >
              See my work
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-ink bg-surface px-7 py-3.5 font-bold transition-transform hover:-translate-y-0.5 hover:bg-ink hover:text-paper"
            >
              GitHub <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-ink bg-surface px-7 py-3.5 font-bold transition-transform hover:-translate-y-0.5 hover:bg-ink hover:text-paper"
            >
              LinkedIn <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="hero-photo-enter mx-auto w-full max-w-sm lg:max-w-none">
          <ProfilePhoto />
        </div>
      </div>
    </section>
  );
}
