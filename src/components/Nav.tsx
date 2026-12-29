import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8"
      >
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight"
          aria-label="Nkoro Fortune — back to top"
        >
          NF<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-7 font-mono text-sm tracking-wide uppercase md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="underline-offset-4 transition-colors hover:text-accent hover:underline hover:decoration-2"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border-2 border-ink bg-ink px-5 py-2.5 text-sm font-bold text-paper transition-transform hover:-translate-y-0.5 sm:block"
          >
            Get in touch
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
