
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeftRight,
  ArrowUpRight,
  Bell,
  Check,
  CheckCircle2,
  CircleHelp,
  Copy,
  LayoutDashboard,
  LockKeyhole,
  Menu,
  Network,
  Plus,
  Search,
  ShieldCheck,
  Wallet,
  X,
} from "lucide-react";

type SetupRecord = {
  referenceId?: string;
  providerId?: string;
  providerName?: string;
  category?: string;
  email?: string;
  status?: string;
  createdAt?: string;
};

const navigation = [
  {
    label: "Overview",
    href: "#overview",
    icon: LayoutDashboard,
  },
  {
    label: "Portfolio",
    href: "#portfolio",
    icon: Wallet,
  },
  {
    label: "Transactions",
    href: "#activity",
    icon: ArrowLeftRight,
  },
  {
    label: "Security",
    href: "#security",
    icon: ShieldCheck,
  },
];

const networks = [
  {
    name: "XRP Ledger",
    symbol: "XRPL",
    description: "Monitor XRP accounts and transactions",
    color: "text-sky-400",
    background: "bg-sky-400/10",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    description: "Monitor Ethereum and EVM addresses",
    color: "text-indigo-400",
    background: "bg-indigo-400/10",
  },
  {
    name: "Bitcoin",
    symbol: "BTC",
    description: "Monitor Bitcoin public addresses",
    color: "text-amber-400",
    background: "bg-amber-400/10",
  },
];

export default function DashboardOverview() {
  const [setup, setSetup] = useState<SetupRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(
        "blockchain-vault:connection-setup:v1"
      );

      if (saved) {
        const parsed = JSON.parse(saved);

        if (
          parsed &&
          typeof parsed === "object" &&
          parsed.status === "setup_submitted"
        ) {
          setSetup(parsed as SetupRecord);
        }
      }
    } catch {
      setSetup(null);
    } finally {
      setLoading(false);
    }
  }, []);

  async function copyReference() {
    if (!setup?.referenceId) return;

    try {
      await navigator.clipboard.writeText(setup.referenceId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-[#08111f] text-[#f4f7fb]">
      <div className="flex min-h-screen">
        {/* Desktop sidebar */}
        <aside className="hidden w-[250px] shrink-0 flex-col border-r border-white/[0.07] bg-[#0a1627] lg:flex">
          <Link
            href="/"
            className="flex h-[78px] items-center gap-3 border-b border-white/[0.07] px-6"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2979ff]/15 text-[#54b5ff]">
              <ShieldCheck size={23} />
            </div>

            <div>
              <p className="text-sm font-bold tracking-wide">
                BLOCKCHAIN VAULT
              </p>
              <p className="mt-0.5 text-[10px] tracking-wider text-slate-500">
                YOUR ASSETS. YOUR CONTROL.
              </p>
            </div>
          </Link>

          <div className="px-4 pt-8">
            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Workspace
            </p>

            <nav className="space-y-1">
              {navigation.map((item, index) => {
                const Icon = item.icon;
                const active = index === 0;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                      active
                        ? "border border-blue-400/10 bg-blue-500/10 font-medium text-blue-300"
                        : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                    {item.label === "Overview" && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-400" />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="mt-9 px-4">
            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Discover
            </p>

            <Link
              href="/#markets"
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 transition hover:bg-white/[0.04] hover:text-white"
            >
              <Activity size={18} />
              Market overview
              <ArrowUpRight size={14} className="ml-auto" />
            </Link>
          </div>

          <div className="mt-auto p-4">
            <div className="rounded-2xl border border-blue-400/10 bg-gradient-to-br from-blue-500/10 to-transparent p-4">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                <LockKeyhole size={18} />
              </div>

              <p className="text-sm font-semibold">Your security matters</p>

              <p className="mt-2 text-xs leading-5 text-slate-400">
                Never share your wallet recovery phrase or private keys.
              </p>

              <a
                href="#security"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-300 hover:text-blue-200"
              >
                Security guidelines
                <ArrowUpRight size={13} />
              </a>
            </div>

            <Link
              href="/"
              className="mt-4 flex items-center gap-2 px-3 py-2 text-xs text-slate-500 transition hover:text-white"
            >
              <ArrowUpRight size={14} />
              Back to website
            </Link>
          </div>
        </aside>

        {/* Main application */}
        <div className="min-w-0 flex-1">
          {/* Top header */}
          <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-white/[0.07] bg-[#08111f]/90 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={mobileMenuOpen}
                className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden"
              >
                {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>

              <div>
                <p className="text-sm font-semibold">Dashboard</p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Your digital asset workspace
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <Link
                href="/#markets"
                aria-label="Search markets"
                className="hidden rounded-xl border border-white/10 p-2.5 text-slate-400 transition hover:bg-white/5 hover:text-white sm:inline-flex"
              >
                <Search size={17} />
              </Link>

              <button
                type="button"
                aria-label="Notifications"
                className="relative rounded-xl border border-white/10 p-2.5 text-slate-400 transition hover:bg-white/5 hover:text-white"
              >
                <Bell size={17} />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-blue-400" />
              </button>

              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/10 text-xs font-bold text-blue-300">
                BV
              </div>
            </div>
          </header>

          {/* Mobile navigation */}
          {mobileMenuOpen && (
            <div className="border-b border-white/10 bg-[#0a1627] px-4 py-4 lg:hidden">
              <nav className="space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-300 hover:bg-white/5"
                    >
                      <Icon size={18} />
                      {item.label}
                    </a>
                  );
                })}

                <Link
                  href="/#markets"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-300 hover:bg-white/5"
                >
                  <Activity size={18} />
                  Market overview
                </Link>
              </nav>
            </div>
          )}

          <main
            id="overview"
            className="mx-auto w-full max-w-[1500px] px-4 py-8 sm:px-7 lg:px-9 lg:py-10"
          >
            {/* Welcome */}
            <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
                  Your workspace
                </p>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Welcome to Blockchain Vault
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                  Monitor your digital assets, explore blockchain networks,
                  and stay informed from one secure workspace.
                </p>
              </div>

              <Link
                href="/connect"
                className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-[#2979ff] px-5 text-sm font-semibold text-white transition hover:bg-blue-600 sm:self-auto"
              >
                <Plus size={17} />
                Connect provider
              </Link>
            </section>

            {/* Portfolio overview */}
            <section id="portfolio" className="scroll-mt-28">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold">
                    Portfolio overview
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Your monitored digital assets
                  </p>
                </div>

                <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-slate-400">
                  All networks
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-blue-400/15 bg-gradient-to-br from-[#122b4b] to-[#101e32] p-5 sm:col-span-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-300">
                      Total portfolio value
                    </p>
                    <Wallet size={19} className="text-blue-300" />
                  </div>

                  <div className="mt-5">
                    <p className="text-3xl font-bold tracking-tight sm:text-4xl">
                      {loading ? "Loading..." : "—"}
                    </p>

                    <p className="mt-2 text-xs text-slate-400">
                      Add a public wallet address to view your balance.
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-xs text-blue-300">
                    <LockKeyhole size={14} />
                    <span>Portfolio data not connected</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-[#101e32] p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-400">
                      Monitored wallets
                    </p>
                    <Wallet size={18} className="text-sky-400" />
                  </div>

                  <p className="mt-6 text-3xl font-bold">0</p>
                  <p className="mt-2 text-xs text-slate-500">
                    Public addresses added
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-[#101e32] p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-400">
                      Available networks
                    </p>
                    <Network size={18} className="text-emerald-400" />
                  </div>

                  <p className="mt-6 text-3xl font-bold">3</p>
                  <p className="mt-2 text-xs text-slate-500">
                    XRPL · Ethereum · Bitcoin
                  </p>
                </div>
              </div>
            </section>

            {/* Wallet and setup information */}
            <section className="mt-9 grid gap-5 xl:grid-cols-[1.35fr_0.85fr]">
              <div className="rounded-2xl border border-white/[0.07] bg-[#101e32] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold">Your wallets</h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Public blockchain addresses
                    </p>
                  </div>

                  <Wallet size={19} className="text-blue-300" />
                </div>

                <div className="mt-6 rounded-xl border border-dashed border-white/10 bg-[#08111f]/60 px-5 py-9 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-300">
                    <Wallet size={22} />
                  </div>

                  <h3 className="mt-4 text-sm font-semibold">
                    No public wallets added yet
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-500">
                    Your wallet addresses and balances will appear here once
                    public-address monitoring is available.
                  </p>

                  <Link
                    href="/connect"
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-blue-300 transition hover:text-blue-200"
                  >
                    Explore providers
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#101e32] p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-semibold">
                      Connection setup
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Your latest setup submission
                    </p>
                  </div>

                  <CheckCircle2 size={19} className="text-emerald-400" />
                </div>

                {loading ? (
                  <div className="mt-6 h-28 animate-pulse rounded-xl bg-white/5" />
                ) : setup ? (
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">Provider</span>
                      <span className="text-sm font-medium text-slate-200">
                        {setup.providerName || "Selected provider"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">Category</span>
                      <span className="text-xs text-slate-300">
                        {setup.category || "—"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">Status</span>
                      <span className="rounded-full border border-emerald-400/15 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                        Setup submitted
                      </span>
                    </div>

                    {setup.referenceId && (
                      <div className="border-t border-white/[0.07] pt-4">
                        <p className="text-xs text-slate-500">
                          Setup reference
                        </p>

                        <div className="mt-2 flex items-center justify-between gap-2">
                          <p className="break-all font-mono text-[11px] text-slate-300">
                            {setup.referenceId}
                          </p>

                          <button
                            type="button"
                            onClick={copyReference}
                            aria-label="Copy setup reference"
                            className="shrink-0 rounded-lg border border-white/10 p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
                          >
                            {copied ? (
                              <Check size={14} className="text-emerald-400" />
                            ) : (
                              <Copy size={14} />
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-6 rounded-xl bg-[#08111f]/60 p-5">
                    <p className="text-sm font-medium">
                      No setup submission found
                    </p>
                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      Choose a provider to begin your Blockchain Vault setup.
                    </p>
                    <Link
                      href="/connect"
                      className="mt-4 inline-flex text-xs font-semibold text-blue-300 hover:text-blue-200"
                    >
                      Start setup <ArrowUpRight size={13} className="ml-1" />
                    </Link>
                  </div>
                )}
              </div>
            </section>

            {/* Supported networks */}
            <section className="mt-9">
              <div className="mb-4">
                <h2 className="text-base font-semibold">
                  Blockchain networks
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Networks planned for public-address monitoring
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {networks.map((network) => (
                  <div
                    key={network.symbol}
                    className="rounded-2xl border border-white/[0.07] bg-[#101e32] p-5 transition hover:border-white/15"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${network.background} ${network.color}`}
                      >
                        <Network size={21} />
                      </div>

                      <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-slate-500">
                        Available network
                      </span>
                    </div>

                    <h3 className="mt-5 text-sm font-semibold">
                      {network.name}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {network.description}
                    </p>

                    <p className="mt-4 font-mono text-[10px] tracking-wider text-slate-600">
                      {network.symbol}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Activity */}
            <section id="activity" className="mt-9 scroll-mt-28">
              <div className="mb-4">
                <h2 className="text-base font-semibold">Recent activity</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Your recent Blockchain Vault activity
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#101e32] p-7 text-center sm:p-10">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-slate-400">
                  <Activity size={21} />
                </div>

                <h3 className="mt-4 text-sm font-semibold">
                  No transactions to display
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-slate-500">
                  Transaction activity will appear here when blockchain
                  monitoring is connected to your public wallet addresses.
                </p>
              </div>
            </section>

            {/* Security */}
            <section id="security" className="mt-9 scroll-mt-28">
              <div className="rounded-2xl border border-blue-400/10 bg-gradient-to-r from-[#11294a] via-[#101e32] to-[#101e32] p-5 sm:p-7">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                    <ShieldCheck size={25} />
                  </div>

                  <div className="flex-1">
                    <h2 className="text-base font-semibold">
                      Your security comes first
                    </h2>

                    <p className="mt-2 max-w-2xl text-xs leading-6 text-slate-400">
                      Blockchain Vault is designed around transparency and
                      user control. Never share your private keys, recovery
                      phrases, or wallet passwords with anyone.
                    </p>
                  </div>

                  <Link
                    href="/#security"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-blue-300 hover:text-blue-200"
                  >
                    Security information
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="mt-12 flex flex-col gap-3 border-t border-white/[0.07] py-6 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
              <p> 
                  © 2026 Blockchain Vault. All rights reserved.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <Link href="/#security" className="hover:text-slate-300">
                  Security
                </Link>
                <Link href="/#insights" className="hover:text-slate-300">
                  Resources
                </Link>
                <Link href="/" className="hover:text-slate-300">
                  Website
                </Link>
                <span className="inline-flex items-center gap-1">
                  <CircleHelp size={13} />
                  Help center
                </span>
              </div>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
