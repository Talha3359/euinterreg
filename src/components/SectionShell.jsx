export default function SectionShell({ eyebrow, title, children }) {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
            {eyebrow}
          </p>
        ) : null}
        {title ? (
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            {title}
          </h2>
        ) : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
