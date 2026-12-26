/*
  A request-lifecycle trace: one click followed through the whole
  stack. The example is real — adding a product in the Nexus Shop
  admin dashboard really does call POST /api/v1/products, check the
  admin role, insert into Postgres and return a JSON response.
  It is a picture of the journey, not a live log, so there are no
  invented timings.
*/
const steps = [
  {
    title: "Button click",
    detail: '"Add product" in the admin dashboard',
    tag: "interface",
  },
  {
    title: "REST API",
    detail: "POST /api/v1/products",
    tag: "HTTPS / JSON",
  },
  {
    title: "Backend logic",
    detail: "Admin role checked before anything is saved",
    tag: "Express",
  },
  {
    title: "Postgres",
    detail: "INSERT INTO products",
    tag: "database",
  },
  {
    title: "JSON response",
    detail: '{ "status": "success" }',
    tag: "back to the screen",
  },
];

export default function RequestTrace() {
  return (
    <div className="overflow-hidden rounded-3xl border-2 border-ink bg-panel text-panel-ink shadow-[8px_8px_0_0_var(--accent-bright)]">
      <div className="flex items-center gap-3 border-b-2 border-panel-ink/30 px-5 py-3.5 sm:px-7">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-accent-bright" />
        <span className="font-mono text-xs sm:text-sm">request-lifecycle.trace</span>
        <span className="ml-auto rounded-full border border-panel-accent px-3 py-1 font-mono text-xs font-bold tracking-widest text-panel-accent uppercase">
          One click, whole journey
        </span>
      </div>

      <ol className="space-y-3 px-5 py-6 sm:px-7">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className={`flex flex-wrap items-baseline gap-x-4 gap-y-1 rounded-2xl border px-4 py-3.5 ${
              index === steps.length - 1
                ? "border-panel-accent bg-panel-ink/10"
                : "border-panel-ink/25"
            }`}
          >
            <span className="font-mono text-xs font-bold text-panel-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              {step.title}
            </span>
            <span className="font-mono text-sm text-panel-muted">{step.detail}</span>
            <span className="ml-auto font-mono text-xs tracking-widest text-panel-muted uppercase">
              {step.tag}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
