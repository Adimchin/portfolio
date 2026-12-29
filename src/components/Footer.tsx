import LocalTime from "@/components/LocalTime";
import { links } from "@/data/site";

/* Colophon: how this page was made, set like the last page of a book. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
      <div className="border-t-2 border-ink" />
      <div className="mt-[3px] border-t border-ink" />

      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4 pt-8">
        <p className="font-display text-2xl font-semibold tracking-tight">
          Nkoro <span className="italic">Fortune</span>
          <span className="text-copper">.</span>
        </p>
        <p className="field-label text-muted">
          <LocalTime />
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-3 font-mono text-sm text-muted">
        <p>
          Set in Fraunces &amp; IBM Plex. Built with Next.js, TypeScript and
          Tailwind — no template.
        </p>
        <p>
          © {year} Nkoro Fortune ·{" "}
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="link-line">
            GitHub
          </a>{" "}
          ·{" "}
          <a href="#top" className="link-line">
            Back to top ↑
          </a>
        </p>
      </div>
    </footer>
  );
}
