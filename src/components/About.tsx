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
              I&apos;m curious about what happens{" "}
              <em className="text-accent not-italic">after the click</em> —
              and I like building both sides of that moment.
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
                the scenes, until the two feel like one product instead of
                two separate worlds. Interface, API, database — I think in
                complete systems, not isolated pieces.
              </p>
              <p>
                I ask how things work underneath, pull them apart, and put
                them back together until I can explain every part. Curiosity
                starts it; finishing properly — the loading states, the
                error states, the details most people skip — is what makes
                it real.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
