"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Receipt,
  Store,
  UserRound,
  Zap,
} from "lucide-react";
import { loginUser, registerUser } from "@/services/api/auth.api";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { saveToken } from "@/services/storage.service";

type AuthFormProps = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const isSignup = mode === "signup";
  const router = useRouter();
  const { saveLogin, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, router]);

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    agree: false,
  });

  const updateField = (field: keyof typeof form, value: string | boolean) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setError("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (isSignup && !form.agree) {
      setError("Please accept the Terms of Service and Privacy Policy.");
      return;
    }

    setLoading(true);

    try {
      if (isSignup) {
        const response = await registerUser(form);
        if (response.success) {
          router.replace("/login");
        }
      } else {
        const response = await loginUser(form);
        saveToken(response.data.accessToken);
        saveLogin(
          response.data.user,
          response.data.accessToken,
          response.data.refreshToken,
        );
        router.replace("/dashboard");
      }
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      {/* Left branding panel */}

      <section className="relative hidden min-h-screen overflow-hidden bg-linear-to-br from-slate-950 via-blue-950 to-indigo-950 p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -left-32 top-32 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute -bottom-20 right-0 h-96 w-96 rounded-full bg-indigo-500/25 blur-3xl" />

        <Link href="/" className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-sky-400 to-indigo-600 shadow-lg shadow-blue-500/20">
            <Receipt className="h-6 w-6" />
          </div>

          <span className="text-2xl font-black tracking-tight">
            Hisa<span className="text-sky-400">bly</span>
          </span>
        </Link>

        <div className="relative z-10 max-w-xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-sky-300 backdrop-blur">
            <Zap className="h-4 w-4" />
            YOUR BUSINESS, SIMPLIFIED
          </div>

          <h1 className="text-5xl font-black leading-[1.12] tracking-tight xl:text-6xl">
            Every sale.
            <br />
            Every product.
            <br />
            <span className="bg-linear-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              One simple app.d
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
            Manage your store, track inventory, create bills, and grow your
            business with Hisably.
          </p>

          <div className="mt-10 space-y-4">
            {[
              "Fast and simple billing",
              "Inventory at your fingertips",
              "Keep selling, even offline",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/15">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                </div>
                <span className="text-sm text-slate-200">{item}</span>
              </div>
            ))}
          </div>

          {/* Dashboard preview */}

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/6 p-5 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                  <Store className="h-5 w-5 text-sky-300" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Your store</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Business overview
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300">
                Ready to grow
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/5 p-4">
                <p className="text-xs text-slate-400">Manage sales</p>
                <p className="mt-2 text-lg font-bold">One dashboard</p>
              </div>
              <div className="rounded-xl bg-white/5 p-4">
                <p className="text-xs text-slate-400">Your business</p>
                <p className="mt-2 text-lg font-bold">Your control</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Hisably</p>
          <p>Scan. Sell. Print.</p>
        </div>
      </section>

      {/* Right form panel */}

      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:justify-center lg:px-12 xl:px-20">
        {/* Mobile logo */}

        <Link href="/" className="flex items-center gap-2.5 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-sky-400 via-blue-600 to-indigo-700 text-white">
            <Receipt className="h-5 w-5" />
          </div>

          <span className="text-2xl font-black tracking-tight text-slate-900">
            Hisa<span className="text-blue-600">bly</span>
          </span>
        </Link>

        <div className="mx-auto my-auto w-full max-w-md py-10 lg:my-0 lg:py-0">
          <div className="mb-8">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-blue-50 to-indigo-100 text-blue-600">
              {isSignup ? (
                <UserRound className="h-7 w-7" />
              ) : (
                <LockKeyhole className="h-7 w-7" />
              )}
            </div>

            <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              {isSignup ? "Create your account" : "Welcome back"}
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              {isSignup
                ? "Start managing your business smarter with Hisably."
                : "Sign in to continue managing your business."}
            </p>
          </div>

          {/* Login / Signup tabs */}

          <div className="mb-8 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <Link
              href="/login"
              className={`rounded-lg py-2.5 text-center text-sm font-semibold transition ${
                !isSignup
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Sign in
            </Link>

            <Link
              href="/signup"
              className={`rounded-lg py-2.5 text-center text-sm font-semibold transition ${
                isSignup
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Create account
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignup && (
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full name
                </label>

                <div className="relative">
                  <UserRound className="absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />

                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className={inputClass}
                    required
                    minLength={2}
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email address
              </label>

              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                {!isSignup && (
                  <Link
                    href="/forgot-password"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Forgot password?
                  </Link>
                )}
              </div>

              <div className="relative">
                <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  placeholder={
                    isSignup ? "At least 8 characters" : "Enter your password"
                  }
                  value={form.password}
                  onChange={(e) => updateField("password", e.target.value)}
                  className={`${inputClass} pr-12`}
                  required
                  minLength={isSignup ? 8 : undefined}
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {isSignup && (
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={(e) => updateField("agree", e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 accent-blue-600"
                  required
                />

                <span className="text-xs leading-5 text-slate-500">
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/25 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : isSignup
                  ? "Create account"
                  : "Sign in to Hisably"}

              {!loading && (
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              )}
            </button>
          </form>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs text-slate-400">SECURE ACCESS</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <p className="text-center text-sm text-slate-500">
            {isSignup ? "Already have an account?" : "New to Hisably?"}{" "}
            <Link
              href={isSignup ? "/login" : "/signup"}
              className="font-bold text-blue-600 hover:text-blue-700"
            >
              {isSignup ? "Sign in" : "Create an account"}
            </Link>
          </p>

          <p className="mt-10 text-center text-xs leading-5 text-slate-400">
            By using Hisably, you can manage your business from one place.
            <br />
            Scan. Sell. Print.
          </p>
        </div>
      </section>
    </main>
  );
}
