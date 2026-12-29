import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { links } from "@/data/site";

/* Closing section: a large serif invitation, direct links on the
   left, the form on the right. */
export default function Contact() {
  return (
    <section aria-labelledby="contact-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <div id="contact" className="scroll-mt-28">
        <Reveal>
          <p className="field-label text-copper">04 — Contact</p>
          <h2
            id="contact-heading"
            className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl"
          >
            Let&apos;s build something <span className="italic">real</span>.
          </h2>
          <div className="mt-8 border-t-2 border-ink" />
          <div className="mt-[3px] border-t border-line" />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-muted">
              A product you want built end to end, a role you are hiring for,
              or a walkthrough of the Nexus Shop admin side — write to me.
              I reply from Aba, Nigeria (WAT).
            </p>

            <dl className="mt-10 divide-y divide-line-soft border-y border-line">
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="field-label text-muted">Email</dt>
                <dd>
                  <a href={`mailto:${links.email}`} className="link-line font-medium">
                    {links.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="field-label text-muted">GitHub</dt>
                <dd>
                  <a href={links.github} target="_blank" rel="noopener noreferrer" className="link-line font-medium">
                    github.com/Adimchin ↗
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="field-label text-muted">LinkedIn</dt>
                <dd>
                  <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="link-line font-medium">
                    Nkoro Fortune ↗
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
