import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { links } from "@/data/site";

export default function Contact() {
  return (
    <section aria-labelledby="contact-heading" className="bg-grid">
      <div id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="font-mono text-sm font-bold tracking-[0.25em] text-accent uppercase">
            04 — Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-4 max-w-3xl font-display text-5xl leading-[1.02] font-bold tracking-tight uppercase sm:text-7xl"
          >
            Let&apos;s build <span className="text-accent">something real.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Want to talk about a project, see the Nexus Shop admin dashboard
            walked through live, or just say hello? My inbox is open.
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal>
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.2em] text-muted uppercase">
                Or reach me directly
              </p>
              <div className="mt-5 flex flex-col items-start gap-4">
                <a
                  href={`mailto:${links.email}`}
                  className="rounded-full border-2 border-ink bg-accent px-7 py-3.5 font-bold text-accent-ink shadow-[5px_5px_0_0_var(--ink)] transition-transform hover:-translate-y-0.5"
                >
                  {links.email}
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
