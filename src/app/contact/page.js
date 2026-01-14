export const metadata = {
  title: "Contact | euinterreg.org",
  description: "Contact euinterreg.org.",
};

export default function ContactPage() {
  return (
    <div className="bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h1 className="text-4xl font-semibold tracking-tight text-brand-navy sm:text-5xl">
          Contact
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-navy/70">
          Reach out for enterprise pricing, procurement, or security questionnaires.
        </p>
        <div className="mt-10 rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
          <p className="text-sm font-semibold text-brand-navy">Email</p>
          <p className="mt-2 text-sm text-brand-navy/70">contact@euinterreg.org</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">Reasons to reach out</p>
            <ul className="mt-4 space-y-3 text-sm text-brand-navy/80">
              <li>Enterprise pricing and procurement workflows</li>
              <li>Security questionnaires and data governance reviews</li>
              <li>Onboarding support for program coordinators and partners</li>
              <li>Reporting templates and audit-ready export requirements</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">What to include</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              To help us respond quickly, include program name, timeline, partner count, and any required reporting formats.
            </p>
            <div className="mt-6 rounded-2xl border border-brand-line bg-brand-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
                Typical response time
              </p>
              <p className="mt-2 text-sm text-brand-navy/80">1–2 business days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
