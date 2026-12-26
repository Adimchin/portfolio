import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  return (
    <section aria-labelledby="about-heading" className="border-b-2 border-ink">
      <div id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading index="01 — About" title="Builder, end to end" id="about-heading" />
          <div className="grid gap-10 lg:grid-cols-2">
            <p className="text-2xl leading-snug font-medium sm:text-3xl">
              I don&apos;t just build screens. I build the whole product —
              the database it stores data in, the API that moves that data,
              and the interface people actually use.
            </p>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              <p>
                My main project, Nexus Shop, is a live e-commerce platform
                with a public storefront and a protected admin dashboard for
                managing products, categories and stock. I built it across
                the full stack: Next.js and TypeScript on the frontend,
                Node.js, Express and Postgres on the backend, with JWT auth
                and email verification.
              </p>
              <p>
                Before that I built MovieWorld, a movie and TV browsing app
                powered by the TMDB API. Both projects are deployed and
                live — you can open them below and use them.
              </p>
              <p>
                I care about code I can explain, honest interfaces, and
                finishing things properly: loading states, error states and
                the details most people skip.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
