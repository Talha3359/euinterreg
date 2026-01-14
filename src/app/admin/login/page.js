import AdminLoginForm from "@/components/AdminLoginForm";

export const metadata = {
  title: "Admin Login | euinterreg.org",
  description: "Admin portal login for euinterreg.org.",
};

export default function AdminLoginPage() {
  return (
    <div className="bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex items-center justify-center">
          <AdminLoginForm />
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">Admin access</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              The admin portal is restricted to authorized operators. Admin sessions are separate from user sessions.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">Audit note</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              Payment records are stored for transparency and reporting. For confirmed payments, connect Stripe webhooks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
