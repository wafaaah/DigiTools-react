import { useState } from "react";
import { demoPassword, demoUsers } from "../data/mockUsers";
import BrandLogo from "../Component/BrandLogo";
import PreferenceControls from "../Component/PreferenceControls";
import useStorePreferences from "../context/useStorePreferences";

const Login = ({ onLogin }) => {
  const { t } = useStorePreferences();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email")).trim().toLowerCase();
    const password = formData.get("password");
    const account = demoUsers.find((user) => user.email === email);

    if (!account || password !== demoPassword) {
      setError(t("That email or password doesn't match a demo account."));
      return;
    }

    setError("");
    onLogin(account, formData.get("remember") === "on");
  };

  return (
    <main className="relative min-h-screen bg-[#f4eee6] p-4 sm:p-8">
      <div className="absolute right-6 top-6 z-20 sm:right-10 sm:top-10">
        <PreferenceControls />
      </div>
      <section className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl sm:min-h-[calc(100vh-4rem)] lg:grid-cols-2">
        <div className="relative hidden overflow-hidden bg-linear-to-br from-[#4b392f] via-[#765943] to-[#a28368] p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-24 -top-24 size-80 rounded-full border border-white/15" />
          <div className="absolute -bottom-36 -left-20 size-96 rounded-full border border-white/15" />

          <a href="#/" aria-label={t("DigiTools home")} className="relative z-10 flex w-fit text-2xl">
            <BrandLogo inverse />
          </a>

          <div className="relative z-10 max-w-md">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#eadbcb]">
              {t("Welcome back")}
            </p>
            <h1 className="text-5xl font-bold leading-tight">
              {t("Make space for your best work.")}
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#f4eee6]">
              {t("Sign in to explore your digital tools and keep your creative workflow moving.")}
            </p>
          </div>

          <p className="relative z-10 text-sm text-[#eadbcb]">
            {t("Your ideas, all in one place.")}
          </p>
        </div>

        <div className="flex items-center justify-center px-6 py-12 sm:px-12">
          <div className="w-full max-w-md">
            <a href="#/" aria-label={t("DigiTools home")} className="mb-10 inline-flex text-lg lg:hidden">
              <BrandLogo />
            </a>

            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#80634e]">
              {t("Your workspace awaits")}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#3d3027] sm:text-4xl">
              {t("Log in to your account")}
            </h2>
            <p className="mt-3 text-[#817367]">
              {t("Enter your details below to continue.")}
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#514237]">
                  {t("Email address")}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  list="demo-account-emails"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#dfd2c4] px-4 py-3 text-[#3d3027] outline-none transition focus:border-[#80634e] focus:ring-4 focus:ring-[#eadbcb]"
                />
                <datalist id="demo-account-emails">
                  {demoUsers.map((user) => <option key={user.email} value={user.email} />)}
                </datalist>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium text-[#514237]">
                    {t("Password")}
                  </label>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-[#dfd2c4] px-4 py-3 pr-20 text-[#3d3027] outline-none transition focus:border-[#80634e] focus:ring-4 focus:ring-[#eadbcb]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={t(showPassword ? "Hide password" : "Show password")}
                    className="absolute inset-y-0 right-4 text-sm font-medium text-[#6f5140] hover:text-[#4b392f]"
                  >
                    {t(showPassword ? "Hide" : "Show")}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-3 text-sm text-[#74665a]">
                <input
                  type="checkbox"
                  name="remember"
                  className="size-4 rounded border-[#dfd2c4] accent-[#6f5140]"
                />
                {t("Remember me")}
              </label>

              <button
                type="submit"
                className="gradient-brand w-full rounded-xl px-5 py-3.5 font-semibold text-white shadow-md transition hover:brightness-105 focus:outline-none focus:ring-4 focus:ring-[#eadbcb]"
              >
                {t("Log in")}
              </button>
              {error && (
                <p className="rounded-xl bg-[#f8ece8] p-3 text-sm text-[#8b3c2b]" role="alert">
                  {error}
                </p>
              )}
            </form>

            <p className="mt-5 rounded-xl bg-[#f8f3ed] p-3 text-xs leading-5 text-[#74665a]">
              {t("Demo account:")} <strong>ava.morgan@digitools.demo</strong><br />
              {t("Shared password:")} <strong>{demoPassword}</strong><br />
              {t("Demo sign-in creates a browser session only. Connect secure authentication before using real accounts.")}
            </p>

            <p className="mt-8 text-center text-sm text-[#817367]">
              <a href="#/" className="font-semibold text-[#6f5140] hover:text-[#4b392f]">
                {t("Back to DigiTools")}
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Login;
