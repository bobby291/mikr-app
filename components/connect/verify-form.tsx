
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bitcoin,
  CheckCircle2,
  Info,
  LockKeyhole,
  ShieldCheck,
  Wallet,
} from "lucide-react";

type Network = "xrpl" | "ethereum" | "bitcoin";

type VerifyFormProps = {
  providerId: string;
  providerName: string;
  category: string;
  method: string;
};

const networks: {
  id: Network;
  name: string;
  symbol: string;
  description: string;
  placeholder: string;
}[] = [
  {
    id: "xrpl",
    name: "XRP Ledger",
    symbol: "XRP",
    description: "Classic XRPL account address",
    placeholder: "r................................",
  },
  {
    id: "ethereum",
    name: "Ethereum / EVM",
    symbol: "ETH",
    description: "Ethereum-compatible public address",
    placeholder: "0x........................................",
  },
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    description: "Bitcoin mainnet public address",
    placeholder: "Enter your Bitcoin address",
  },
];

function validateAddress(network: Network, address: string) {
  const value = address.trim();

  if (!value) {
    return "Enter a public wallet address.";
  }

  if (network === "xrpl") {
    // Classic XRPL addresses begin with r.
    if (!/^r[1-9A-HJ-NP-Za-km-z]{24,34}$/.test(value)) {
      return "Enter a valid-looking classic XRP Ledger address beginning with r.";
    }
  }

  if (network === "ethereum") {
    if (!/^0x[a-fA-F0-9]{40}$/.test(value)) {
      return "Enter an Ethereum/EVM address containing 40 hexadecimal characters after 0x.";
    }
  }

  if (network === "bitcoin") {
    const legacy = /^1[1-9A-HJ-NP-Za-km-z]{25,34}$/;
    const scriptHash = /^3[1-9A-HJ-NP-Za-km-z]{25,34}$/;
    const segwit = /^bc1[ac-hj-np-z02-9]{11,71}$/i;

    const hasMixedCaseBech32 =
      value.startsWith("bc1") &&
      value !== value.toLowerCase() &&
      value !== value.toUpperCase();

    if (
      hasMixedCaseBech32 ||
      !(legacy.test(value) || scriptHash.test(value) || segwit.test(value))
    ) {
      return "Enter a valid-looking Bitcoin mainnet address.";
    }
  }

  return "";
}

export default function VerifyForm({
  providerId,
  providerName,
  category,
  method,
}: VerifyFormProps) {
  const router = useRouter();

  const [network, setNetwork] = useState<Network>("xrpl");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedNetwork = networks.find((item) => item.id === network)!;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!providerId || !providerName) {
      setError("Provider information is missing. Return to provider selection and try again.");
      return;
    }

    const normalizedAddress = address.trim();
    const validationError = validateAddress(network, normalizedAddress);

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      const existingSetup = sessionStorage.getItem(
        "blockchain-vault:connection-setup:v1"
      );

      const setup = existingSetup ? JSON.parse(existingSetup) : {};

      // Store only public wallet information and the account email.
      // Never store passwords, private keys, or recovery phrases.
      sessionStorage.setItem(
        "blockchain-vault:wallet:v1",
        JSON.stringify({
          providerId,
          providerName,
          category,
          method,
          network,
          networkName: selectedNetwork.name,
          address: normalizedAddress,
          email: typeof setup.email === "string" ? setup.email : "",
          addedAt: new Date().toISOString(),
          addressFormatChecked: true,
          ownershipVerified: false,
        })
      );

      const params = new URLSearchParams({
        provider: providerId,
        name: providerName,
        category,
        network,
      });

      router.push(`/dashboard?${params.toString()}`);
    } catch {
      setError(
        "Unable to save your public address in this browser session. Check your browser storage settings and try again."
      );
      setIsSubmitting(false);
    }
  }

  if (!providerId || !providerName) {
    return (
      <section className="rounded-2xl border border-white/10 bg-[#101e32] p-8 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
          <Info size={26} />
        </div>

        <h1 className="text-2xl font-bold">Connection details missing</h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">
          We couldn't identify the provider for this verification request.
          Return to the connection page and start again.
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
        href={`/connect/setup?${new URLSearchParams({
          provider: providerId,
          name: providerName,
          category,
          ...(method ? { method } : {}),
        }).toString()}`}
        className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to setup
      </Link>

      <div className="mb-8">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
          <Wallet size={25} />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          Wallet verification · Step 2 of 2
        </p>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Add your public address
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
          Select your blockchain network and provide a public wallet address
          to prepare your portfolio monitoring.
        </p>
      </div>

      <div className="mb-6 rounded-2xl border border-white/10 bg-[#101e32] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Selected provider
            </p>
            <h2 className="mt-2 text-lg font-bold">{providerName}</h2>
            <p className="mt-1 text-sm text-slate-400">
              {category || "Digital asset provider"}
            </p>
          </div>

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
            <ShieldCheck size={21} />
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/10 bg-[#101e32] p-5 shadow-xl sm:p-7"
      >
        <div className="mb-7">
          <h2 className="text-lg font-semibold">Choose your network</h2>
          <p className="mt-1 text-sm text-slate-400">
            Select the blockchain that holds the address you want to monitor.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {networks.map((item) => {
            const active = network === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setNetwork(item.id);
                  setAddress("");
                  setError("");
                }}
                aria-pressed={active}
                className={`rounded-xl border p-4 text-left transition ${
                  active
                    ? "border-blue-500 bg-blue-500/10 ring-1 ring-blue-500/30"
                    : "border-white/10 bg-[#08111f] hover:border-white/20"
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      active
                        ? "bg-blue-500/15 text-blue-400"
                        : "bg-white/5 text-slate-400"
                    }`}
                  >
                    {item.id === "bitcoin" ? (
                      <Bitcoin size={20} />
                    ) : (
                      <Wallet size={20} />
                    )}
                  </span>

                  {active && (
                    <CheckCircle2 size={17} className="text-blue-400" />
                  )}
                </div>

                <p className="text-sm font-semibold">{item.name}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-7 space-y-2">
          <label
            htmlFor="wallet-address"
            className="text-sm font-medium text-slate-200"
          >
            {selectedNetwork.name} public address
          </label>

          <input
            id="wallet-address"
            type="text"
            autoComplete="off"
            spellCheck={false}
            required
            value={address}
            onChange={(event) => {
              setAddress(event.target.value);
              setError("");
            }}
            placeholder={selectedNetwork.placeholder}
            className="h-12 w-full rounded-xl border border-white/10 bg-[#08111f] px-4 font-mono text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />

          <p className="text-xs leading-5 text-slate-500">
            Only enter a public address. Never enter a seed phrase, private
            key, password, or recovery phrase.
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

        <div className="mt-6 rounded-xl border border-blue-400/15 bg-blue-500/5 p-4">
          <div className="flex items-start gap-3">
            <Info size={19} className="mt-0.5 shrink-0 text-blue-400" />

            <div>
              <p className="text-sm font-semibold text-blue-300">
                What this verification checks
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-400">
                Blockchain Vault checks whether the address matches the
                selected network's expected format. This does not prove
                ownership, confirm that the account exists on-chain, or
                authorize transactions. On-chain lookup will be handled
                separately.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-4">
          <div className="flex items-start gap-3">
            <LockKeyhole
              size={19}
              className="mt-0.5 shrink-0 text-emerald-400"
            />

            <div>
              <p className="text-sm font-semibold text-emerald-300">
                Public address only
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-400">
                Your address can be used for read-only monitoring. Blockchain
                Vault does not need your wallet password, private keys, or
                recovery information.
              </p>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2979ff] px-5 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving address..." : "Continue to dashboard"}
          {!isSubmitting && <ArrowRight size={17} />}
        </button>
      </form>

      <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-slate-500">
        <ShieldCheck size={14} />
        <span>Read-only address setup · No wallet access required</span>
      </div>
    </div>
  );
}
