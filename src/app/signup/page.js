import AuthForm from "@/components/AuthForm";

export const metadata = {
  title: "Sign up | euinterreg.org",
  description: "Create your euinterreg.org account.",
};

export default function SignupPage() {
  return (
    <div className="bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex items-center justify-center">
          <AuthForm mode="signup" />
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">Password tips</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              Use a unique password with a mix of upper/lowercase letters, numbers, and symbols. Avoid reusing passwords across services.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
            <p className="text-base font-semibold text-brand-navy">What happens next?</p>
            <p className="mt-2 text-sm leading-6 text-brand-navy/70">
              After signup you’ll be redirected to your dashboard, where you can start a workspace and invite stakeholders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
