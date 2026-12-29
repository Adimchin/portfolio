import RequestTrace from "@/components/RequestTrace";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

/* Engineering habits, stated plainly. Each one is a habit Fortune
   actually works by, not a claim about tools he has not used. */
const habits = [
  {
    title: "I test what I build",
    body: "Features get clicked through, refreshed, and tried on a phone screen before I call them done — not just compiled once and hoped for the best.",
  },
  {
    title: "I read errors, not guesses",
    body: "When something breaks, the error message and the logs speak first. I find the cause before I change code, so the fix fixes the real problem.",
  },
  {
    title: "No code shipped without understanding",
    body: "Every route, query and component in my projects is something I can explain line by line. If I cannot explain it, it does not ship.",
  },
];

export default function About() {
  return (
    <section aria-labelledby="about-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <div id="about" className="scroll-mt-28">
        <Reveal>
          <SectionHeading index="02 — About" title="Behind the screen" id="about-heading" />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-display text-3xl leading-snug">
              Connecting what you <span className="italic">touch</span> to
              what runs <span className="italic">behind it</span>.
            </p>
            <p className="field-label mt-8 text-muted">
              Electronics engineering → full-stack development
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              <p>
                <span className="float-left mr-3 font-display text-6xl leading-[0.85] font-semibold text-ink">
                  I
                </span>
                got into software engineering to understand what happens
                behind the screen — from the user&apos;s click to the backend
                logic and the database storing the result. I specialize in
                connecting clean interfaces to reliable machinery underneath.
              </p>
              <p>
                That means I can take a product from idea to live on my own:
                design the interface, build the backend, structure the
                database, secure the accounts, and deploy it for real users.
                Not a demo, not half a system waiting on someone else — a
                complete, working product.
              </p>
              <p>
                I&apos;m continuously learning, and I bring disciplined
                habits to every project: I test thoroughly, debug by reading
                the errors, and never ship code I can&apos;t explain.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-20 border-y border-line py-10">
            <RequestTrace />
          </div>
        </Reveal>

        {/* Operating principles: numbered rows, not cards. */}
        <div className="mt-16">
          <Reveal>
            <p className="field-label text-muted">Operating principles</p>
          </Reveal>
          <div className="mt-4 divide-y divide-line-soft border-y border-line">
            {habits.map((habit, i) => (
              <Reveal key={habit.title}>
                <article className="grid gap-2 py-7 sm:grid-cols-12 sm:gap-6">
                  <p className="font-mono text-sm text-copper sm:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-display text-2xl font-semibold tracking-tight sm:col-span-4">
                    {habit.title}
                  </h3>
                  <p className="leading-relaxed text-muted sm:col-span-7">
                    {habit.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
