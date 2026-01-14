import AuthForm from "@/components/AuthForm";

export const metadata = {
  title: "Log in | euinterreg.org",
  description: "Log in to your euinterreg.org account.",
};

export default function LoginPage() {
  return (
    <div className="bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex items-center justify-center">
          <AuthForm mode="login" />
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">Having trouble signing in?</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              Double-check your email and password. If you don’t have an account yet, create one in a minute.
            </p>
            <a
              href="/signup"
              className="mt-5 inline-flex text-sm font-semibold text-brand-blue hover:underline"
            >
              Create an account
            </a>
          </div>
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">Security</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              Sessions are stored in HTTP-only cookies and expire automatically. Use strong passwords and log out on shared devices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
