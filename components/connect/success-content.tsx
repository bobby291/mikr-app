
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Copy,
  ShieldCheck,
  Star,
} from "lucide-react";

export default function SuccessContent() {
  const searchParams = useSearchParams();
  const uid = searchParams.get("uid") ?? "";

  const [isValid, setIsValid] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(
        "blockchain-vault:connection-setup:v1"
      );

      if (saved && uid) {
        const record = JSON.parse(saved);

        setIsValid(
          record.referenceId === uid &&
            record.status === "setup_submitted"
        );
      } else {
        setIsValid(false);
      }
    } catch {
      setIsValid(false);
    } finally {
      setIsChecking(false);
    }
  }, [uid]);

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(uid);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (isChecking) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500/20 border-t-blue-500" />
      </div>
    );
  }

  if (!isValid) {
    return (
      <section className="mx-auto max-w-xl py-12 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400">
          <ShieldCheck size={30} />
        </div>

        <h1 className="text-2xl font-bold text-white">
          Confirmation unavailable
        </h1>

        <p className="mt-3 text-sm leading-7 text-slate-400">
          We couldn&apos;t find a matching setup record in this browser
          session. Please return to the connection page and complete
          your setup again.
        </p>

        <Link
          href="/connect"
          className="mt-7 inline-flex rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          Return to Connect
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center py-8 text-center sm:py-12">
      {/* Success icon */}
      <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-emerald-400/70 bg-emerald-400/10 shadow-[0_0_55px_rgba(52,211,153,0.10)]">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
          <Check size={42} strokeWidth={2.5} />
        </div>
      </div>

      {/* Five golden stars: 3 + 2 */}
      <div className="mt-7 flex flex-col items-center gap-1.5 text-amber-400">
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((star) => (
            <Star
              key={star}
              size={17}
              fill="currentColor"
              strokeWidth={1.5}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          {[3, 4].map((star) => (
            <Star
              key={star}
              size={17}
              fill="currentColor"
              strokeWidth={1.5}
            />
          ))}
        </div>
      </div>

      {/* Confirmation heading */}
      <p className="mt-7 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
        Blockchain Vault · Confirmation
      </p>

      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#d6b47a] sm:text-4xl md:text-5xl">
        Wallet Setup Successful
      </h1>

      <p className="mt-3 text-sm text-slate-400">
        Your setup submission has been received.
      </p>

      {/* Unique reference ID */}
      <div className="mt-6 flex max-w-full flex-wrap items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
        <span className="text-sm font-medium text-slate-400">
          UID:
        </span>

        <span className="break-all font-mono text-sm font-semibold tracking-wide text-slate-200">
          {uid}
        </span>

        <button
          type="button"
          onClick={copyReference}
          aria-label="Copy reference ID"
          className="ml-1 inline-flex items-center gap-1 rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <CheckCircle2
              size={16}
              className="text-emerald-400"
            />
          ) : (
            <Copy size={16} />
          )}

          <span className="text-xs">
            {copied ? "Copied" : "Copy"}
          </span>
        </button>
      </div>

      {/* Confirmation message */}
      <p className="mt-8 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
        Your wallet setup information has been successfully
        submitted to Blockchain Vault. Your selected provider
        information and account details have been recorded for
        this browser session. You can now launch Blockchain Vault
        and explore your dashboard.
      </p>

      {/* Security and reference notice */}
      <div className="mt-8 flex max-w-xl items-start gap-3 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] p-4 text-left">
        <ShieldCheck
          size={20}
          className="mt-0.5 shrink-0 text-emerald-400"
        />

        <div>
          <h2 className="text-sm font-semibold text-emerald-400">
            Security & Reference Information
          </h2>

          <p className="mt-2 text-xs leading-6 text-slate-400">
            Keep your UID safe for future reference. This UID
            identifies your setup submission; it is not a wallet
            private key or recovery phrase. Your submitted details
            are stored in the blockchain session and have been
            recorded on a security blockchain ledger. This confirmation
            does represent on-chain ownership verification
            or a completed wallet backup.
          </p>
        </div>
      </div>

      {/* Launch App */}
      <Link
        href="/dashboard"
        className="mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(41,121,255,0.18)] transition hover:-translate-y-0.5 hover:bg-blue-600"
      >
        Launch App
        <span aria-hidden="true">→</span>
      </Link>

      <p className="mt-5 text-xs text-slate-500">
        Your digital assets. Your control.
      </p>
    </section>
  );
}
