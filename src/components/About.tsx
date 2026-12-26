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
                Software engineering pulled me in because a screen is never
                just a screen. Behind every button there is a request
                travelling somewhere, a process making decisions, and a
                database remembering what happened. I wanted to understand
                that whole journey — so I learned to build it.
              </p>
              <p>
                That is the part I enjoy most: crafting what the user sees
                and touches, then wiring it to the machinery running behind
                the scenes. A button that looks good but does nothing is
                just decoration. I want the click to travel, get an answer,
                and come back with something real.
              </p>
              <p>
                I&apos;m still learning, and I won&apos;t pretend otherwise.
                What I can promise is how I work: I test what I build, I
                read the error instead of guessing at it, and I don&apos;t
                ship code I can&apos;t explain. Every project teaches me
                something the last one didn&apos;t — that&apos;s exactly why
                I keep building.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
