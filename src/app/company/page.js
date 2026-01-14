export const metadata = {
  title: "Company | euinterreg.org",
  description: "Learn about euinterreg.org.",
};

export default function CompanyPage() {
  return (
    <div className="bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h1 className="text-4xl font-semibold tracking-tight text-brand-navy sm:text-5xl">
          Company
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-navy/70">
          EUInterreg is focused on helping cross-border programs plan, execute, and demonstrate impact.
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Mission",
              desc: "Make collaboration simple—across borders, institutions, and reporting requirements.",
            },
            {
              title: "Values",
              desc: "Transparency, reliability, and measurable outcomes for every stakeholder.",
            },
            {
              title: "Security",
              desc: "Governance-first foundations so your data and workflows stay protected.",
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

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">How we work</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              We partner with institutions to modernize delivery while respecting governance, procurement, and reporting constraints.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-brand-navy/80">
              <li>
                <span className="font-semibold text-brand-navy">Governance-first:</span> clear roles, permissions, and traceable approvals.
              </li>
              <li>
                <span className="font-semibold text-brand-navy">Operational clarity:</span> predictable workflows that reduce spreadsheet drift.
              </li>
              <li>
                <span className="font-semibold text-brand-navy">Stakeholder-ready:</span> exports and evidence capture designed for audits.
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">Who it’s for</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              Built for program coordinators, implementing partners, evaluators, and public-sector innovation teams.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy2"
              >
                View plans
              </a>
              <a
                href="/docs"
                className="inline-flex items-center justify-center rounded-full border border-brand-line bg-white px-5 py-2.5 text-sm font-semibold text-brand-navy hover:bg-brand-surface"
              >
                Explore docs
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
