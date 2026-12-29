import LocalTime from "@/components/LocalTime";
import ThemeToggle from "@/components/ThemeToggle";
import { links } from "@/data/site";

/* Masthead: name left, contents centre, local time and theme right.
   A double rule underneath, like a newspaper nameplate. */
const contents = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#top" className="font-display text-xl font-semibold tracking-tight">
          Nkoro <span className="italic">Fortune</span>
          <span className="text-copper">.</span>
        </a>

        <nav aria-label="Contents" className="hidden items-center gap-7 md:flex">
          {contents.map((item, i) => (
            <a key={item.href} href={item.href} className="field-label link-line">
              <span className="mr-1.5 text-copper">0{i + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="field-label hidden text-muted lg:block">
            <LocalTime />
          </span>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="field-label link-line hidden sm:block"
          >
            GitHub ↗
          </a>
          <ThemeToggle />
        </div>
      </div>
      {/* Double rule: thick over thin, the newspaper nameplate. */}
      <div className="border-t-2 border-ink" />
      <div className="mt-[3px] border-t border-ink" />
    </header>
  );
}
