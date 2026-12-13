import { Section } from "./section";

type Plan = { name: string; audience: string; detail: string };

const plans: Plan[] = [
  {
    name: "Open",
    audience: "For individuals, students, and universities.",
    detail: "Free. Papers you publish on Open are public.",
  },
  {
    name: "Lab",
    audience: "For funded labs and small R&D teams.",
    detail:
      "Internal-only publishing, larger data rooms, monthly compute credit, and access control. Priced per lab, not per person.",
  },
  {
    name: "Institution",
    audience:
      "For corporate R&D, government research, and universities with compliance needs.",
    detail:
      "Audit logs, retention, data residency, SSO, and self-hosting support. Custom pricing.",
  },
];

export function Plans() {
  return (
    <Section labelledBy="plans-heading">
      <h2 id="plans-heading" className="heading-2">
        Plans
      </h2>
      <ul className="mt-12 grid grid-cols-1 md:grid-cols-3">
        {plans.map((plan, index) => (
          <li
            key={plan.name}
            className={[
              "flex flex-col gap-3",
              // Mobile: stacked, hairline above every plan but the first.
              // Desktop: side by side, hairline to the left instead.
              index > 0
                ? "border-t border-line pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-8"
                : "",
              index < plans.length - 1 ? "pb-8 md:pr-8 md:pb-0" : "",
            ].join(" ")}
          >
            <h3 className="heading-3">{plan.name}</h3>
            <p className="body">{plan.audience}</p>
            <p className="body text-ink-muted">{plan.detail}</p>
          </li>
        ))}
      </ul>
      <p className="small mt-8 text-ink-muted md:mt-12">
        Universities get a discount on paid add-ons. Prices publish at launch.
      </p>
    </Section>
  );
}
