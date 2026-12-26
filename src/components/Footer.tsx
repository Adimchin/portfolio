import { links } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-ink bg-panel text-panel-ink">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
        <p className="font-display text-lg font-bold tracking-tight">
          Nkoro Fortune<span className="text-panel-accent">.</span>
        </p>
        <p className="font-mono text-sm text-panel-muted">
          © {year} · Built with Next.js, TypeScript and Tailwind CSS
        </p>
        <ul className="flex gap-6 font-mono text-sm tracking-wide uppercase">
          <li>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-panel-accent hover:underline"
            >
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-panel-accent hover:underline"
            >
              LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a
              href="#top"
              className="underline-offset-4 hover:text-panel-accent hover:underline"
            >
              Top ↑
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
