"use client";

import PasswordChecks from "@/src/components/layouts/password-checks";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { z } from "zod";
import { useAuth } from "../../../hooks/useAuth";
import { getPasswordChecks } from "../../../utils/password";

const formSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

const LoginPage = () => {
  const router = useRouter();
  const { login, isAuthenticated, isInitializing } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  if (!isInitializing && isAuthenticated) router.replace("/dashboard");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const parsed = formSchema.parse({ email, password });
      await login(parsed);
      router.replace("/dashboard");
    } catch (err) {
      if (err instanceof z.ZodError) {
        const shape: Record<string, string> = {};
        err.issues.forEach((issue) => {
          const key = issue.path[0];
          if (typeof key === "string" && !shape[key]) {
            shape[key] = issue.message;
          }
        });
        setFieldErrors(shape);
      } else {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to login. Please try again.";
        setError(message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const checks = getPasswordChecks(password);

  return (
    <div className="w-full">
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Login to Draftline
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 underline underline-offset-4 transition-colors"
          >
            Create one for free.
          </Link>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Email address
          </label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
            required
            className="block w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 dark:text-slate-100 outline-none ring-0 transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/50 dark:placeholder:text-slate-600 dark:focus:border-indigo-500 dark:focus:bg-slate-900"
          />
          {fieldErrors.email && (
            <p className="text-xs font-medium text-rose-500">{fieldErrors.email}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Password
            </label>
          </div>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            required
            className="block w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 dark:text-slate-100 outline-none ring-0 transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/50 dark:placeholder:text-slate-600 dark:focus:border-indigo-500 dark:focus:bg-slate-900"
          />
          <PasswordChecks checks={checks} />

          {fieldErrors.password && (
            <p className="text-xs font-medium text-rose-500">{fieldErrors.password}</p>
          )}
        </div>

        {error && (
          <div className="rounded-md bg-rose-50 p-3 dark:bg-rose-950/30">
            <p className="text-sm text-rose-600 dark:text-rose-400">
              {error}
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Signing in..." : "Continue with email"}
        </button>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400">
          By continuing, you agree to our{" "}
          <Link href="#" className="hover:text-slate-900 dark:hover:text-slate-200 underline">Terms of Service</Link>
          {" "}and{" "}
          <Link href="#" className="hover:text-slate-900 dark:hover:text-slate-200 underline">Privacy Policy</Link>.
        </p>
      </form>
    </div>
  );
};

export default LoginPage;

