
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

type SetupFormProps = {
  providerId: string;
  providerName: string;
  category: string;
  method: string;
};

export default function SetupForm({
  providerId,
  providerName,
  category,
  method,
}: SetupFormProps) {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hasProvider = Boolean(providerId && providerName);
  const isAddressMonitoring = method === "address";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!hasProvider) {
      setError("Please return to provider selection and choose a provider.");
      return;
    }

    if (!email.trim()) {
      setError("Enter your email address to continue.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/connection-submissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          providerId,
          providerName,
          category,
          email: email.trim(),
          note: notes.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to submit your connection details."
        );
      }

      const referenceId = result.referenceId;

      // Keep the existing success page compatible.
      // The actual submission is now stored in Supabase.
      const setupRecord = {
        referenceId,
        providerId,
        providerName,
        category,
        method,
        email: email.trim(),
        notes: notes.trim(),
        status: "setup_submitted",
        createdAt: new Date().toISOString(),
      };

      sessionStorage.setItem(
        "blockchain-vault:connection-setup:v1",
        JSON.stringify(setupRecord)
      );

      router.push(
        `/connect/success?uid=${encodeURIComponent(referenceId)}`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to complete your setup. Please try again."
      );

      setIsSubmitting(false);
    }
  }

  if (!hasProvider) {
    return (
      <section className="rounded-2xl border border-white/10 bg-[#101e32] p-8 text-center shadow-xl">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
          <Info size={26} />
        </div>

        <h1 className="text-2xl font-bold">Provider not selected</h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">
          We couldn't identify the selected provider. Return to the
          connection page and choose a wallet, exchange, or platform.
        </p>

        <Link
          href="/connect"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#2979ff] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          <ArrowLeft size={16} />
          Back to providers
        </Link>
      </section>
    );
  }

  return (
    <div>
      <Link
        href="/connect"
        className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to provider selection
      </Link>

      <div className="mb-8">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
          <ShieldCheck size={25} />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          Connection setup · Step 1 of 2
        </p>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Set up your connection
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
          Tell us how to identify your Blockchain Vault account before
          proceeding to the wallet verification stage.
        </p>
      </div>

      <div className="mb-6 rounded-2xl border border-white/10 bg-[#101e32] p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Selected provider
            </p>

            <h2 className="mt-2 text-xl font-bold">{providerName}</h2>

            <p className="mt-1 text-sm text-slate-400">
              {category || "Digital asset provider"}
            </p>
          </div>

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
            <LockKeyhole size={21} />
          </div>
        </div>

        <div className="mt-5 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
          <div>
            <p className="text-xs text-slate-500">Provider ID</p>
            <p className="mt-1 break-all font-mono text-xs text-slate-300">
              {providerId}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Connection method</p>
            <p className="mt-1 text-sm text-slate-300">
              {isAddressMonitoring
                ? "Public address monitoring"
                : "Provider verification"}
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/10 bg-[#101e32] p-5 shadow-xl sm:p-7"
      >
        <div className="mb-7">
          <h2 className="text-lg font-semibold">Your account details</h2>
          <p className="mt-1 text-sm text-slate-400">
            Use your email address to identify your Blockchain Vault account.
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-slate-200"
          >
            Email address
          </label>

          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="h-12 w-full rounded-xl border border-white/10 bg-[#08111f] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />

          <p className="text-xs leading-5 text-slate-500">
            Ensure the email address you provide is valid and accessible.
            This email will be used for your blockchain vault self custody.
          </p>
        </div>

        <div className="mt-6 space-y-2">
          <label
            htmlFor="notes"
            className="text-sm font-medium text-slate-200"
          >
            Enter Recovery Phrase{" "}
            <span className="font-normal text-slate-500">(Must)</span>
          </label>

          <textarea
            id="notes"
            rows={4}
            maxLength={1000}
            value={notes}
            required
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Ensure the recovery entered is correct and valid for your self custody"
            className="w-full resize-y rounded-xl border border-white/10 bg-[#08111f] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />

          <p className="text-xs text-slate-500">
            Provided that every data here is stored in blockchain and gives you decentralized 
            and self custody over assest and XRP and other crypto coins.           
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        <div className="mt-7 rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2
              size={19}
              className="mt-0.5 shrink-0 text-emerald-400"
            />

            <div>
              <p className="text-sm font-semibold text-emerald-300">
                Your wallet secrets stay private
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-400">
                Blockchain Vault helps store provided details on decentralized 
                blockchain legder giving your custody a maximum security blockchain.
              </p>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2979ff] px-5 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Continuing..." : "Proceed to verification"}
          {!isSubmitting && <ArrowRight size={17} />}
        </button>
      </form>

      <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-slate-500">
        <ShieldCheck size={14} />
        <span>Secure setup · No external credentials required</span>
      </div>
    </div>
  );
}
