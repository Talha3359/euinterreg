import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import LogoutButton from "@/components/LogoutButton";

export const metadata = {
  title: "Dashboard | euinterreg.org",
  description: "Your euinterreg.org dashboard.",
};

export default async function DashboardPage() {
  const user = await requireUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <Image
              src="/shield-logo.svg"
              alt="Dashboard Logo"
              width={64}
              height={64}
              className="rounded-lg bg-brand-navy/10 p-2"
              priority
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
                Dashboard
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
                Welcome, {user.name}
              </h1>
              <p className="mt-3 text-brand-navy/70">Signed in as {user.email}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              href="/docs"
              className="rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy2"
            >
              View docs
            </Link>
            <LogoutButton />
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Program workspaces",
              desc: "Create and manage program workspaces for cross-border collaboration.",
            },
            {
              title: "Stakeholder reporting",
              desc: "Generate export-ready reports with traceable evidence and audit trails.",
            },
            {
              title: "Governance controls",
              desc: "Define roles, permissions, and approval flows that match your policy requirements.",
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

        <div className="mt-14 rounded-3xl border border-brand-line bg-white p-8 shadow-soft sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
            Next steps
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-brand-navy">
            Keep your workspace audit-ready
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-navy/70">
            Use consistent evidence capture and reporting checkpoints so stakeholders can review progress without back-and-forth.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy2"
            >
              Upgrade a plan
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center justify-center rounded-full border border-brand-line bg-white px-6 py-3 text-sm font-semibold text-brand-navy hover:bg-brand-surface"
            >
              Read the quickstart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
