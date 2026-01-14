import Image from "next/image";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import AdminLogoutButton from "@/components/AdminLogoutButton";
import { t } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18nServer";

export const metadata = {
  title: "Admin Dashboard | euinterreg.org",
  description: "Admin dashboard for euinterreg.org.",
};

function formatAmount(amount, currency) {
  const value = typeof amount === "number" ? amount : 0;
  const curr = (currency || "usd").toUpperCase();
  return `${curr} ${(value / 100).toFixed(2)}`;
}

export default async function AdminDashboardPage() {
  const locale = getLocaleFromCookies();
  const ok = await isAdminAuthenticated();
  if (!ok) {
    redirect("/admin/login");
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const payments = await prisma.payment.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const totalUsers = await prisma.user.count();
  const totalPayments = await prisma.payment.count();

  return (
    <div className="bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <Image
              src="/shield-logo.svg"
              alt="Admin Portal Logo"
              width={64}
              height={64}
              className="rounded-lg bg-brand-navy/10 p-2"
              priority
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
                {t(locale, "admin_dashboard_eyebrow")}
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
                {t(locale, "admin_dashboard_title")}
              </h1>
              <p className="mt-3 text-brand-navy/70">
                {t(locale, "admin_dashboard_subtitle")}
              </p>
            </div>
          </div>
          <AdminLogoutButton />
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <section className="rounded-3xl border border-brand-line bg-white p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-brand-navy">{t(locale, "admin_user_accounts")}</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-line text-brand-navy/70">
                    <th className="py-2 pr-4">{t(locale, "table_name")}</th>
                    <th className="py-2 pr-4">{t(locale, "table_email")}</th>
                    <th className="py-2 pr-4">{t(locale, "table_created")}</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-brand-line/60">
                      <td className="py-2 pr-4 font-medium text-brand-navy">{u.name}</td>
                      <td className="py-2 pr-4 text-brand-navy/80">{u.email}</td>
                      <td className="py-2 pr-4 text-brand-navy/70">
                        {new Date(u.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 ? (
                    <tr>
                      <td className="py-4 text-brand-navy/70" colSpan={3}>
                        {t(locale, "table_no_users")}
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-3xl border border-brand-line bg-white p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-brand-navy">{t(locale, "admin_payment_records")}</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-line text-brand-navy/70">
                    <th className="py-2 pr-4">{t(locale, "table_session")}</th>
                    <th className="py-2 pr-4">{t(locale, "table_amount")}</th>
                    <th className="py-2 pr-4">{t(locale, "table_status")}</th>
                    <th className="py-2 pr-4">{t(locale, "table_created")}</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((p) => (
                    <tr key={p.id} className="border-b border-brand-line/60">
                      <td className="py-2 pr-4 font-medium text-brand-navy">
                        {p.stripeSessionId}
                      </td>
                      <td className="py-2 pr-4 text-brand-navy/80">
                        {formatAmount(p.amount, p.currency)}
                      </td>
                      <td className="py-2 pr-4 text-brand-navy/70">
                        {p.status} / {p.paymentStatus}
                      </td>
                      <td className="py-2 pr-4 text-brand-navy/70">
                        {new Date(p.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  {payments.length === 0 ? (
                    <tr>
                      <td className="py-4 text-brand-navy/70" colSpan={4}>
                        {t(locale, "table_no_payments")}
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">Totals</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-brand-navy">{totalUsers}</p>
            <p className="mt-1 text-sm text-brand-navy/70">Total user accounts</p>
          </div>
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">Totals</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-brand-navy">{totalPayments}</p>
            <p className="mt-1 text-sm text-brand-navy/70">Checkout sessions recorded</p>
          </div>
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">Note</p>
            <p className="mt-3 text-sm leading-6 text-brand-navy/70">
              Payment status reflects Stripe session creation. To track confirmed payments automatically, add Stripe webhooks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
