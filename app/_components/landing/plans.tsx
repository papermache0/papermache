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
    <Section labelledBy="plans-heading" className="border-t border-line">
      <h2 id="plans-heading" className="heading-2">
        Plans
      </h2>
      <ul className="mt-16 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
        {plans.map((plan) => (
          <li key={plan.name} className="flex flex-col border-t border-fg pt-6">
            <h3 className="text-[24px] leading-[1.2] font-medium tracking-[-0.02em]">
              {plan.name}
            </h3>
            <p className="mt-4 text-[16px] leading-[1.55] text-fg">
              {plan.audience}
            </p>
            <p className="mt-3 text-[16px] leading-[1.6] text-fg-muted">
              {plan.detail}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-16 text-[14px] text-fg-muted">
        Universities get a discount on paid add-ons. Prices publish at launch.
      </p>
    </Section>
  );
}
