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
    <section aria-labelledby="about-heading" className="border-b-2 border-ink">
      <div id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading index="01 — About" title="Builder, end to end" id="about-heading" />
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-2xl leading-snug font-medium sm:text-3xl">
                I don&apos;t just build screens. I build the whole product —
                the database it stores data in, the API that moves that data,
                and the interface people actually use.
              </p>
              <p className="mt-8 font-display text-xl font-bold tracking-tight">
                Connecting what you touch to what runs behind it
              </p>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              <p>
                I got into software engineering to understand what happens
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
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-16">
            <RequestTrace />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {habits.map((habit) => (
            <Reveal key={habit.title}>
              <article className="h-full rounded-3xl border-2 border-ink bg-surface p-6 shadow-[6px_6px_0_0_var(--ink)]">
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {habit.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{habit.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
