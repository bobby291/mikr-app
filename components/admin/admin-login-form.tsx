
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

export default function AdminLoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Invalid administrator credentials."
        );
      }

      setPassword("");

      router.replace("/admin");
      router.refresh();
    } catch (err) {
      setPassword("");

      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please try again."
      );

      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
          <ShieldCheck size={32} />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          Blockchain Vault
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-white">
          Admin Portal
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          Sign in to manage and review connection submissions.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/10 bg-[#101e32] p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-white">
            Administrator Sign In
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Enter your authorized administrator credentials.
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="admin-email"
            className="text-sm font-medium text-slate-200"
          >
            Email address
          </label>

          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            required
            maxLength={254}
            value={email}
            disabled={isSubmitting}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="admin@example.com"
            className="h-12 w-full rounded-xl border border-white/10 bg-[#08111f] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60"
          />
        </div>

        <div className="mt-5 space-y-2">
          <label
            htmlFor="admin-password"
            className="text-sm font-medium text-slate-200"
          >
            Password
          </label>

          <div className="relative">
            <LockKeyhole
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={1024}
              value={password}
              disabled={isSubmitting}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="h-12 w-full rounded-xl border border-white/10 bg-[#08111f] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60"
            />
          </div>
        </div>

        {error && (
          <div
            role="alert"
            aria-live="polite"
            className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2979ff] px-5 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Authenticating..." : "Sign in to dashboard"}

          {!isSubmitting && <ArrowRight size={17} />}
        </button>
      </form>

      <div className="mt-6 text-center">
        <Link
          href="/"
          className="text-xs text-slate-500 transition hover:text-white"
        >
          Return to Blockchain Vault
        </Link>
      </div>
    </div>
  );
}
