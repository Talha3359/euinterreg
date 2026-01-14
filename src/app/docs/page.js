import Link from "next/link";

export const metadata = {
  title: "Docs | euinterreg.org",
  description: "Documentation for euinterreg.org.",
};

export default function DocsPage() {
  return (
    <div className="bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h1 className="text-4xl font-semibold tracking-tight text-brand-navy sm:text-5xl">
          Documentation
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-navy/70">
          Guides, references, and examples to help you ship faster.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Quickstart",
              desc: "Create your account, set up a project, and make your first request.",
            },
            {
              title: "API Reference",
              desc: "Complete endpoints and schemas for reliable integrations.",
            },
            {
              title: "Security",
              desc: "Best practices for governance, sessions, and safe deployments.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft"
            >
              <p className="text-base font-semibold text-brand-navy">{card.title}</p>
              <p className="mt-2 text-sm leading-6 text-brand-navy/70">{card.desc}</p>
              <Link
                href="/signup"
                className="mt-5 inline-flex text-sm font-semibold text-brand-blue hover:underline"
              >
                Get started
              </Link>
            </div>
          ))}
        </div>


        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">Getting started checklist</p>
            <ol className="mt-4 space-y-3 text-sm text-brand-navy/80">
              <li>
                <span className="font-semibold text-brand-navy">1.</span> Create an account and confirm your email.
              </li>
              <li>
                <span className="font-semibold text-brand-navy">2.</span> Create a program workspace and invite stakeholders.
              </li>
              <li>
                <span className="font-semibold text-brand-navy">3.</span> Define roles, permissions, and approval checkpoints.
              </li>
              <li>
                <span className="font-semibold text-brand-navy">4.</span> Export a first report and share it with partners.
              </li>
            </ol>
          </div>
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">Need help?</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              If you’re evaluating EUInterreg for a program or procurement workflow, we can help with security questionnaires, onboarding, and reporting templates.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy2"
              >
                Contact support
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full border border-brand-line bg-white px-5 py-2.5 text-sm font-semibold text-brand-navy hover:bg-brand-surface"
              >
                View pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
