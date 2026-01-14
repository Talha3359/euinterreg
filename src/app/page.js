import { t } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18nServer";

export default function Home() {
  const locale = getLocaleFromCookies();
  return (
    <div className="bg-brand-surface">
      <section className="relative overflow-hidden px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16 bg-brand-navy text-white">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-blue/30 via-white/20 to-brand-navy blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_60%)]" />
        </div>

        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
              {t(locale, "hero_eyebrow")}
            </p>
            <h1 className="mt-8 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              {t(locale, "hero_title_1")}
              <span className="block text-white/90">{t(locale, "hero_title_2")}</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/80">
              {t(locale, "hero_subtitle")}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href="/signup"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-navy hover:bg-white/90"
              >
                {t(locale, "hero_primary")}
              </a>
              <a
                href="/docs"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                {t(locale, "hero_secondary")}
              </a>
            </div>
          </div>

          <div className="mt-14 grid gap-6 rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm sm:mt-20 sm:grid-cols-3 sm:p-8">
            {["71%+ partner coverage", "99.99% delivery uptime", "Audit-ready reporting"].map(
              (label) => (
                <div key={label} className="text-center">
                  <p className="text-2xl font-semibold tracking-tight text-white">
                    {label.split(" ")[0]}
                  </p>
                  <p className="mt-2 text-sm text-white/80">
                    {label.slice(label.indexOf(" ") + 1)}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
            One integrated platform
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "99.99% operational uptime",
                desc: "Reliable infrastructure and monitoring designed for public-sector expectations.",
              },
              {
                title: "Secure access models",
                desc: "Role-based permissions, governance-grade audit trails, and safe-by-default workflows.",
              },
              {
                title: "Move faster with clarity",
                desc: "Milestone tracking, stakeholder visibility, and exportable reporting—without the spreadsheet chaos.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft"
              >
                <p className="text-base font-semibold text-brand-navy">{card.title}</p>
                <p className="mt-2 text-sm leading-6 text-brand-navy/70">{card.desc}</p>
                <a
                  href="/signup"
                  className="mt-6 inline-flex text-sm font-semibold text-brand-blue hover:underline"
                >
                  Get started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl border border-brand-line bg-white p-8 shadow-soft sm:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
                Go to market in minutes
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
                Create your account and launch your first workspace.
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-brand-navy/70">
                Set up programs, invite stakeholders, and start capturing evidence from day one.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="/signup"
                className="inline-flex items-center justify-center rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy2"
              >
                Create your account
              </a>
              <a
                href="/docs"
                className="inline-flex items-center justify-center rounded-full border border-brand-line bg-white px-6 py-3 text-sm font-semibold text-brand-navy hover:bg-brand-surface"
              >
                Make your first request
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-brand-line bg-white p-8 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
                Partner outcomes
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-brand-navy sm:text-3xl">
                Designed for cross-border coordination
              </h2>
              <p className="mt-3 text-sm leading-6 text-brand-navy/70">
                Reduce status-chasing and reporting overhead by standardizing evidence capture, approvals, and exports.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {["Faster approvals", "Clear reporting", "Audit readiness"].map((kpi) => (
                  <div key={kpi} className="rounded-2xl border border-brand-line bg-brand-surface p-4">
                    <p className="text-sm font-semibold text-brand-navy">{kpi}</p>
                    <p className="mt-1 text-xs text-brand-navy/70">Built-in workflows for real teams.</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-brand-line bg-white p-8 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
                FAQ
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-brand-navy sm:text-3xl">
                Quick answers
              </h2>
              <div className="mt-6 space-y-6">
                {[
                  {
                    q: "Is EUInterreg only for large programs?",
                    a: "No—teams can start small and scale up as stakeholder requirements grow.",
                  },
                  {
                    q: "Can we export reports for evaluators?",
                    a: "Yes. Export-ready reporting is built in for stakeholders and audit needs.",
                  },
                  {
                    q: "How do we onboard partners?",
                    a: "Invite stakeholders to a workspace, assign roles, and define approval checkpoints.",
                  },
                ].map((item) => (
                  <div key={item.q} className="rounded-2xl border border-brand-line bg-brand-surface p-6">
                    <p className="text-sm font-semibold text-brand-navy">{item.q}</p>
                    <p className="mt-2 text-sm leading-6 text-brand-navy/70">{item.a}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy2"
                >
                  Contact us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
