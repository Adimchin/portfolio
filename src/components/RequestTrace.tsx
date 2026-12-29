/*
  The signal path: one click followed through the whole stack.
  The example is real — adding a product in the Nexus Shop admin
  dashboard really does call POST /api/v1/products, check the admin
  role, insert into Postgres and return a JSON response.
  The copper line draws itself across the steps on scroll
  (see .trace-line in globals.css).
*/
const steps = [
  { label: "Click", detail: "Admin adds a product" },
  { label: "Request", detail: "POST /api/v1/products" },
  { label: "Check", detail: "Admin role verified" },
  { label: "Store", detail: "Row inserted in Postgres" },
  { label: "Response", detail: '{ "status": "success" }' },
];

export default function RequestTrace() {
  return (
    <div>
      <p className="field-label text-muted">
        Fig. 3 — One click, traced end to end (Nexus Shop)
      </p>

      <div className="relative mt-8">
        {/* The trace line and its nodes. */}
        <div aria-hidden="true" className="absolute top-[5px] right-0 left-0 hidden sm:block">
          <div className="trace-line h-px bg-copper" />
        </div>

        <ol className="grid gap-8 sm:grid-cols-5 sm:gap-4">
          {steps.map((step, i) => (
            <li key={step.label} className="relative sm:pt-8">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 hidden h-[11px] w-[11px] rounded-full border-2 border-copper bg-paper sm:block"
              />
              <p className="field-label text-accent">
                {String(i + 1).padStart(2, "0")} {step.label}
              </p>
              <p className="mt-2 font-mono text-sm leading-relaxed">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
