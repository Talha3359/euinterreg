import Link from "next/link";
import SectionShell from "@/components/SectionShell";
import { MARKETING_PAGES } from "@/lib/marketing";

export default function MarketingPage({ params }) {
  const page = MARKETING_PAGES[params.slug];

  if (!page) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight text-brand-navy">
          Page not found
        </h1>
        <p className="mt-3 text-brand-navy/70">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy2"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
          Products
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-brand-navy sm:text-5xl">
          {page.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-navy/70">
          {page.subtitle}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy2"
          >
            Get started
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center justify-center rounded-full border border-brand-line bg-white px-5 py-2.5 text-sm font-semibold text-brand-navy hover:bg-brand-surface"
          >
            Explore docs
          </Link>
        </div>
      </div>

      <SectionShell eyebrow="Why it matters" title="Built for teams that operate at scale">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Reliability by default",
              desc: "Operational tooling designed for uptime targets, stakeholder reporting, and resilient delivery.",
            },
            {
              title: "Security built-in",
              desc: "Policies, permissions, and audit trails so your governance model stays intact.",
            },
            {
              title: "Fast onboarding",
              desc: "Get to a working implementation quickly with clear primitives and predictable APIs.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft"
            >
              <p className="text-base font-semibold text-brand-navy">{card.title}</p>
              <p className="mt-2 text-sm leading-6 text-brand-navy/70">{card.desc}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell eyebrow="How teams use it" title="Common workflows">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Partner onboarding",
              desc: "Invite organizations, assign roles, and establish shared reporting expectations from day one.",
            },
            {
              title: "Milestone delivery",
              desc: "Track milestones, approvals, and evidence in a single place to reduce coordination overhead.",
            },
            {
              title: "Stakeholder reporting",
              desc: "Prepare export-ready reports with traceability for evaluators and audit checkpoints.",
            },
          ].map((card) => (
            <div key={card.title} className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
              <p className="text-base font-semibold text-brand-navy">{card.title}</p>
              <p className="mt-2 text-sm leading-6 text-brand-navy/70">{card.desc}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell eyebrow="Resources" title="Explore next steps">
        <div className="grid gap-6 lg:grid-cols-3">
          <Link
            href="/docs"
            className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft hover:bg-brand-surface"
          >
            <p className="text-base font-semibold text-brand-navy">Read the docs</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              Quickstart guides and references for teams evaluating workflows.
            </p>
          </Link>
          <Link
            href="/pricing"
            className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft hover:bg-brand-surface"
          >
            <p className="text-base font-semibold text-brand-navy">Compare plans</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              Choose the plan that matches your partner count and reporting needs.
            </p>
          </Link>
          <Link
            href="/contact"
            className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft hover:bg-brand-surface"
          >
            <p className="text-base font-semibold text-brand-navy">Talk to our team</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              Procurement, security questionnaires, and onboarding support.
            </p>
          </Link>
        </div>
      </SectionShell>
    </div>
  );
}
