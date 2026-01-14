import Link from "next/link";
import StripeCheckoutButton from "@/components/StripeCheckoutButton";

export const metadata = {
  title: "Pricing | euinterreg.org",
  description: "Pricing plans for euinterreg.org.",
};

export default function PricingPage() {
  const tiers = [
    {
      name: "Starter",
      price: "$0",
      ctaLabel: "Start free",
      href: "/signup",
    },
    {
      name: "Growth",
      price: "$20",
      ctaLabel: "Get Started",
      href: "/signup",
    },
    {
      name: "Enterprise",
      price: "Custom",
      ctaLabel: "Contact us",
      href: "/contact",
    },
  ];

  return (
    <div className="bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h1 className="text-4xl font-semibold tracking-tight text-brand-navy sm:text-5xl">
          Pricing
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-navy/70">
          Transparent plans for institutions, partners, and programs of every size.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft"
            >
              <p className="text-base font-semibold text-brand-navy">{tier.name}</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy">
                {tier.price}
                {tier.name === "Growth" ? (
                  <span className="ml-2 text-sm font-medium text-brand-navy/60">/mo</span>
                ) : null}
              </p>
              <p className="mt-2 text-sm leading-6 text-brand-navy/70">
                Designed for teams that need predictable delivery and reporting.
              </p>
              <div className="mt-6 h-px bg-brand-line" />
              <ul className="mt-6 space-y-3 text-sm text-brand-navy/80">
                <li>Program workspaces</li>
                <li>Role-based access</li>
                <li>Audit-ready exports</li>
                <li>Support channels</li>
              </ul>
              {tier.name === "Growth" ? (
                <StripeCheckoutButton className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy2">
                  {tier.ctaLabel}
                </StripeCheckoutButton>
              ) : (
                <Link
                  href={tier.href}
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy2"
                >
                  {tier.ctaLabel}
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-brand-line bg-white p-8 shadow-soft sm:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
                Common questions
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-brand-navy sm:text-3xl">
                FAQ
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-navy/70">
                Answers to questions we often receive from public institutions, coordinators, and partner organizations.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy2"
            >
              Talk to sales
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                q: "Can we pay by invoice or procurement order?",
                a: "Yes. Enterprise plans support procurement workflows, invoicing, and security questionnaires.",
              },
              {
                q: "What does the Growth plan include?",
                a: "Growth is designed for active program delivery: workspace setup, stakeholder access, exportable reporting, and Stripe checkout for quick onboarding.",
              },
              {
                q: "Do you support audits and reporting requirements?",
                a: "EUInterreg is built for governance-first teams, with structured evidence capture and export-ready reporting for stakeholders.",
              },
            ].map((item) => (
              <div key={item.q} className="rounded-2xl border border-brand-line bg-brand-surface p-6">
                <p className="text-sm font-semibold text-brand-navy">{item.q}</p>
                <p className="mt-2 text-sm leading-6 text-brand-navy/70">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
