import ProfilePhoto from "@/components/ProfilePhoto";
import { links } from "@/data/site";

export default function Hero() {
  return (
    <section id="top" className="bg-grid border-b-2 border-ink">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-16 pb-24 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:pt-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-surface px-4 py-1.5 font-mono text-xs font-bold tracking-[0.2em] uppercase">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-accent-bright" />
            Full-stack developer
          </p>

          <h1 className="mt-7 font-display text-6xl leading-[0.95] font-bold tracking-tight uppercase sm:text-7xl lg:text-8xl">
            Nkoro
            <span className="text-outline block">Fortune</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            I build complete web products — database, API and interface — and
            ship them live. Next.js, React and TypeScript on the front;
            Node.js, Express and Postgres behind it.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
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

        <div className="mx-auto w-full max-w-sm lg:max-w-none">
          <ProfilePhoto />
        </div>
      </div>
    </section>
  );
}
