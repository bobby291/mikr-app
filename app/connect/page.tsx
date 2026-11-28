
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Globe2,
  LockKeyhole,
  Search,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";

type Category =
  | "All"
  | "Exchanges"
  | "Software Wallets"
  | "Hardware Wallets"
  | "P2P"
  | "Brokers"
  | "Regional";

type Provider = {
  id: string;
  name: string;
  category: Exclude<Category, "All">;
  description: string;
  domain: string;
  popular?: boolean;
};

const categories: Category[] = [
  "All",
  "Exchanges",
  "Software Wallets",
  "Hardware Wallets",
  "P2P",
  "Brokers",
  "Regional",
];

const providers: Provider[] = [
  // CENTRALIZED EXCHANGES
  {
    id: "binance",
    name: "Binance",
    category: "Exchanges",
    description: "Global cryptocurrency exchange",
    domain: "binance.com",
    popular: true,
  },
  {
    id: "coinbase",
    name: "Coinbase",
    category: "Exchanges",
    description: "Cryptocurrency exchange",
    domain: "coinbase.com",
    popular: true,
  },
  {
    id: "kraken",
    name: "Kraken",
    category: "Exchanges",
    description: "Global cryptocurrency exchange",
    domain: "kraken.com",
    popular: true,
  },
  {
    id: "okx",
    name: "OKX",
    category: "Exchanges",
    description: "Digital asset exchange",
    domain: "okx.com",
    popular: true,
  },
  {
    id: "bybit",
    name: "Bybit",
    category: "Exchanges",
    description: "Cryptocurrency trading platform",
    domain: "bybit.com",
    popular: true,
  },
  {
    id: "crypto-com",
    name: "Crypto.com",
    category: "Exchanges",
    description: "Cryptocurrency exchange and financial platform",
    domain: "crypto.com",
  },
  {
    id: "gate",
    name: "Gate.io",
    category: "Exchanges",
    description: "Digital asset trading platform",
    domain: "gate.io",
  },
  {
    id: "blockchain-com",
    name: "Blockchain.com",
    category: "Exchanges",
    description: "Crypto exchange and blockchain services",
    domain: "blockchain.com",
  },
  {
    id: "kucoin",
    name: "KuCoin",
    category: "Exchanges",
    description: "Global cryptocurrency exchange",
    domain: "kucoin.com",
  },
  {
    id: "bitget",
    name: "Bitget",
    category: "Exchanges",
    description: "Crypto exchange and trading platform",
    domain: "bitget.com",
  },
  {
    id: "mexc",
    name: "MEXC",
    category: "Exchanges",
    description: "Digital asset exchange",
    domain: "mexc.com",
  },
  {
    id: "htx",
    name: "HTX",
    category: "Exchanges",
    description: "Global digital asset exchange",
    domain: "htx.com",
  },
  {
    id: "bitstamp",
    name: "Bitstamp",
    category: "Exchanges",
    description: "Cryptocurrency exchange",
    domain: "bitstamp.net",
  },
  {
    id: "gemini",
    name: "Gemini",
    category: "Exchanges",
    description: "Cryptocurrency exchange and custodian",
    domain: "gemini.com",
  },
  {
    id: "bitfinex",
    name: "Bitfinex",
    category: "Exchanges",
    description: "Digital asset trading platform",
    domain: "bitfinex.com",
  },
  {
    id: "uphold",
    name: "Uphold",
    category: "Exchanges",
    description: "Multi-asset trading platform",
    domain: "uphold.com",
  },
  {
    id: "coinex",
    name: "CoinEx",
    category: "Exchanges",
    description: "Global cryptocurrency exchange",
    domain: "coinex.com",
  },
  {
    id: "whitebit",
    name: "WhiteBIT",
    category: "Exchanges",
    description: "Digital asset exchange",
    domain: "whitebit.com",
  },
  {
    id: "bitmart",
    name: "BitMart",
    category: "Exchanges",
    description: "Cryptocurrency trading platform",
    domain: "bitmart.com",
  },
  {
    id: "phemex",
    name: "Phemex",
    category: "Exchanges",
    description: "Crypto trading and derivatives platform",
    domain: "phemex.com",
  },
  {
    id: "bingx",
    name: "BingX",
    category: "Exchanges",
    description: "Cryptocurrency trading platform",
    domain: "bingx.com",
  },
  {
    id: "lbank",
    name: "LBank",
    category: "Exchanges",
    description: "Global cryptocurrency exchange",
    domain: "lbank.com",
  },
  {
    id: "poloniex",
    name: "Poloniex",
    category: "Exchanges",
    description: "Cryptocurrency exchange",
    domain: "poloniex.com",
  },
  {
    id: "xt",
    name: "XT.com",
    category: "Exchanges",
    description: "Digital asset trading platform",
    domain: "xt.com",
  },
  {
    id: "bitvavo",
    name: "Bitvavo",
    category: "Exchanges",
    description: "European cryptocurrency exchange",
    domain: "bitvavo.com",
  },

  // SOFTWARE WALLETS
  {
    id: "lobstr",
    name: "LOBSTR",
    category: "Software Wallets",
    description: "Stellar ecosystem wallet",
    domain: "lobstr.co",
    popular: true,
  },
  {
    id: "xaman",
    name: "Xaman",
    category: "Software Wallets",
    description: "XRP Ledger and Xahau wallet",
    domain: "xaman.app",
    popular: true,
  },
  {
    id: "exodus",
    name: "Exodus",
    category: "Software Wallets",
    description: "Multi-asset cryptocurrency wallet",
    domain: "exodus.com",
    popular: true,
  },
  {
    id: "trust-wallet",
    name: "Trust Wallet",
    category: "Software Wallets",
    description: "Multi-chain self-custody wallet",
    domain: "trustwallet.com",
    popular: true,
  },
  {
    id: "safepal-software",
    name: "SafePal Software",
    category: "Software Wallets",
    description: "Multi-chain software wallet",
    domain: "safepal.com",
  },
  {
    id: "coinbase-wallet",
    name: "Coinbase Wallet",
    category: "Software Wallets",
    description: "Self-custody wallet",
    domain: "coinbase.com",
  },
  {
    id: "metamask",
    name: "MetaMask",
    category: "Software Wallets",
    description: "Ethereum and EVM-compatible wallet",
    domain: "metamask.io",
    popular: true,
  },
  {
    id: "atomic-wallet",
    name: "Atomic Wallet",
    category: "Software Wallets",
    description: "Multi-asset cryptocurrency wallet",
    domain: "atomicwallet.io",
  },
  {
    id: "guarda",
    name: "Guarda",
    category: "Software Wallets",
    description: "Multi-currency cryptocurrency wallet",
    domain: "guarda.com",
  },
  {
    id: "zengo",
    name: "Zengo",
    category: "Software Wallets",
    description: "Keyless self-custody wallet",
    domain: "zengo.com",
  },
  {
    id: "phantom",
    name: "Phantom",
    category: "Software Wallets",
    description: "Solana and multi-chain wallet",
    domain: "phantom.com",
    popular: true,
  },
  {
    id: "solflare",
    name: "Solflare",
    category: "Software Wallets",
    description: "Solana ecosystem wallet",
    domain: "solflare.com",
  },
  {
    id: "rabby",
    name: "Rabby Wallet",
    category: "Software Wallets",
    description: "EVM-compatible crypto wallet",
    domain: "rabby.io",
  },
  {
    id: "bluewallet",
    name: "BlueWallet",
    category: "Software Wallets",
    description: "Bitcoin wallet",
    domain: "bluewallet.io",
  },
  {
    id: "electrum",
    name: "Electrum",
    category: "Software Wallets",
    description: "Bitcoin wallet software",
    domain: "electrum.org",
  },
  {
    id: "sparrow",
    name: "Sparrow Wallet",
    category: "Software Wallets",
    description: "Bitcoin-focused wallet",
    domain: "sparrowwallet.com",
  },
  {
    id: "unstoppable",
    name: "Unstoppable Wallet",
    category: "Software Wallets",
    description: "Multi-asset self-custody wallet",
    domain: "unstoppable.money",
  },
  {
    id: "edge",
    name: "Edge Wallet",
    category: "Software Wallets",
    description: "Multi-asset mobile wallet",
    domain: "edge.app",
  },
  {
    id: "gem-wallet",
    name: "Gem Wallet",
    category: "Software Wallets",
    description: "Multi-chain cryptocurrency wallet",
    domain: "gemwallet.com",
  },
  {
    id: "atomicdex",
    name: "AtomicDEX",
    category: "Software Wallets",
    description: "Decentralized trading and wallet software",
    domain: "atomicdex.io",
  },

  // HARDWARE WALLETS
  {
    id: "dcent",
    name: "D'CENT Wallet",
    category: "Hardware Wallets",
    description: "Multi-chain hardware wallet",
    domain: "dcentwallet.com",
  },
  {
    id: "ledger-nano-s-plus",
    name: "Ledger Nano S Plus",
    category: "Hardware Wallets",
    description: "Ledger hardware wallet",
    domain: "ledger.com",
    popular: true,
  },
  {
    id: "ledger-nano-x",
    name: "Ledger Nano X",
    category: "Hardware Wallets",
    description: "Bluetooth-enabled Ledger hardware wallet",
    domain: "ledger.com",
  },
  {
    id: "ledger-flex",
    name: "Ledger Flex",
    category: "Hardware Wallets",
    description: "Secure touchscreen hardware wallet",
    domain: "ledger.com",
  },
  {
    id: "ledger-stax",
    name: "Ledger Stax",
    category: "Hardware Wallets",
    description: "E-ink touchscreen hardware wallet",
    domain: "ledger.com",
  },
  {
    id: "trezor-safe-3",
    name: "Trezor Safe 3",
    category: "Hardware Wallets",
    description: "Trezor hardware wallet",
    domain: "trezor.io",
    popular: true,
  },
  {
    id: "trezor-safe-5",
    name: "Trezor Safe 5",
    category: "Hardware Wallets",
    description: "Touchscreen hardware wallet",
    domain: "trezor.io",
  },
  {
    id: "trezor-model-t",
    name: "Trezor Model T",
    category: "Hardware Wallets",
    description: "Trezor touchscreen hardware wallet",
    domain: "trezor.io",
  },
  {
    id: "safepal-s1",
    name: "SafePal S1",
    category: "Hardware Wallets",
    description: "Air-gapped hardware wallet",
    domain: "safepal.com",
  },
  {
    id: "safepal-x1",
    name: "SafePal X1",
    category: "Hardware Wallets",
    description: "Bluetooth hardware wallet",
    domain: "safepal.com",
  },
  {
    id: "keystone",
    name: "Keystone",
    category: "Hardware Wallets",
    description: "Air-gapped hardware wallet",
    domain: "keyst.one",
  },
  {
    id: "ellipal",
    name: "ELLIPAL Titan",
    category: "Hardware Wallets",
    description: "Air-gapped hardware wallet",
    domain: "ellipal.com",
  },
  {
    id: "tangem",
    name: "Tangem",
    category: "Hardware Wallets",
    description: "Card-based hardware wallet",
    domain: "tangem.com",
  },
  {
    id: "onekey",
    name: "OneKey",
    category: "Hardware Wallets",
    description: "Hardware wallet ecosystem",
    domain: "onekey.so",
  },
  {
    id: "bitbox02",
    name: "BitBox02",
    category: "Hardware Wallets",
    description: "Swiss-made hardware wallet",
    domain: "bitbox.swiss",
  },

  // P2P PLATFORMS
  {
    id: "binance-p2p",
    name: "Binance P2P",
    category: "P2P",
    description: "Peer-to-peer crypto marketplace",
    domain: "binance.com",
  },
  {
    id: "paxful",
    name: "Paxful",
    category: "P2P",
    description: "Peer-to-peer marketplace",
    domain: "paxful.com",
  },

  // BROKERS
  {
    id: "etoro",
    name: "eToro",
    category: "Brokers",
    description: "Multi-asset investment platform",
    domain: "etoro.com",
  },

  // REGIONAL PLATFORMS
  {
    id: "yellow-card",
    name: "Yellow Card",
    category: "Regional",
    description: "African digital asset platform",
    domain: "yellowcard.io",
    popular: true,
  },
  {
    id: "luno",
    name: "Luno",
    category: "Regional",
    description: "Cryptocurrency platform serving African markets",
    domain: "luno.com",
    popular: true,
  },
  {
    id: "quidax",
    name: "Quidax",
    category: "Regional",
    description: "African cryptocurrency exchange",
    domain: "quidax.com",
  },
  {
    id: "busha",
    name: "Busha",
    category: "Regional",
    description: "African digital asset platform",
    domain: "busha.co",
  },
];

function BrandLogo({ provider }: { provider: Provider }) {
  const initials = provider.name
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-white p-2">
      <span className="text-sm font-bold text-slate-800">{initials}</span>

      <img
        src={`https://www.google.com/s2/favicons?domain=${provider.domain}&sz=128`}
        alt={`${provider.name} logo`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
        className="absolute inset-0 h-full w-full bg-white p-1.5 object-contain"
      />
    </div>
  );
}

export default function ConnectPage() {
  const router = useRouter();

  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [search, setSearch] = useState("");
  const [selectedProvider, setSelectedProvider] =
    useState<Provider | null>(null);

  const filteredProviders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return providers.filter((provider) => {
      const matchesCategory =
        activeCategory === "All" ||
        provider.category === activeCategory;

      const matchesSearch =
        !query ||
        provider.name.toLowerCase().includes(query) ||
        provider.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  function continueWithProvider() {
    if (!selectedProvider) return;

    const params = new URLSearchParams({
      provider: selectedProvider.id,
      name: selectedProvider.name,
      category: selectedProvider.category,
    });

    router.push(`/connect/setup?${params.toString()}`);
  }

  function continueWithAddressMonitoring() {
    const params = new URLSearchParams({
      provider: "public-address",
      name: "Public Address Monitoring",
      category: "Wallets",
      method: "address",
    });

    router.push(`/connect/setup?${params.toString()}`);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08111f] text-white">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-180px] top-20 h-[420px] w-[420px] rounded-full bg-blue-600/[0.08] blur-[140px]" />
        <div className="absolute right-[-180px] top-[420px] h-[420px] w-[420px] rounded-full bg-sky-500/[0.06] blur-[140px]" />
        <div className="site-grid absolute inset-0 opacity-[0.12]" />
      </div>

      <div className="section-container relative z-10 py-10 sm:py-14">
        {/* Back navigation */}
        <button
          type="button"
          onClick={() => router.push("/")}
          className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Blockchain Vault
        </button>

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs font-semibold text-blue-300">
            <ShieldCheck size={15} />
            Secure connection setup
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Bring your crypto
            <span className="gradient-text"> into view.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Choose the wallet, exchange, or platform you use. Explore your
            connection options without submitting private credentials.
          </p>
        </div>

        {/* Security notice */}
        <div className="mx-auto mt-10 flex max-w-3xl items-start gap-4 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.045] p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
            <LockKeyhole size={20} />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">
              Your wallet secrets stay yours.
            </h2>
            <p className="mt-1 text-xs leading-6 text-slate-400 sm:text-sm">
              Blockchain Vault helps you maintain control over your digital assets by ensuring 
              that all details you submit during the custody setup are stored in a secure, decentralized blockchain. 
              This allows you to have full ownership and control over your information, ensuring it is never 
              shared with third parties. Digital assets are volatile and involve risk. 
              Information provided on this platform is educational and does not constitute financial advice. 
              Always verify transactions and wallet connections independently.
            </p>
          </div>
        </div>

        {/* Public address monitoring */}
        <div className="mx-auto mt-8 max-w-5xl">
          <button
            type="button"
            onClick={continueWithAddressMonitoring}
            className="group flex w-full flex-col gap-5 rounded-2xl border border-blue-400/20 bg-gradient-to-r from-[#122744] to-[#101e32] p-6 text-left transition-all hover:border-blue-400/40 sm:flex-row sm:items-center sm:justify-between sm:p-7"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                <Globe2 size={23} />
              </div>

              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold text-white">
                    Monitor a public wallet address
                  </h2>
                  <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-300">
                    No wallet login
                  </span>
                </div>

                <p className="max-w-2xl text-sm leading-6 text-slate-400">
                  Monitor publicly visible balances and transactions using a
                  public blockchain address, where the relevant network is
                  supported.
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-300 transition-all group-hover:gap-3">
              Monitor address
              <ArrowRight size={17} />
            </span>
          </button>
        </div>

        {/* Provider directory */}
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
                Provider directory
              </p>

              <h2 className="text-2xl font-bold text-white">
                Select your platform
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Browse wallets, exchanges, and hardware wallet brands.
              </p>

              <p className="mt-2 text-xs text-slate-500">
                {providers.length} listed providers and wallet products
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search providers..."
                className="h-12 w-full rounded-xl border border-white/10 bg-[#101e32] pl-11 pr-10 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-blue-400/50"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Category filters */}
          <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                  activeCategory === category
                    ? "border-blue-400/40 bg-blue-500/15 text-blue-300"
                    : "border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Provider cards */}
          {filteredProviders.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProviders.map((provider) => {
                const isSelected = selectedProvider?.id === provider.id;

                return (
                  <button
                    key={provider.id}
                    type="button"
                    onClick={() => setSelectedProvider(provider)}
                    aria-pressed={isSelected}
                    className={`group relative flex min-h-[112px] items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-blue-400/50 bg-blue-500/[0.09] shadow-[0_0_25px_rgba(41,121,255,0.08)]"
                        : "border-white/[0.07] bg-[#101e32]/75 hover:border-blue-400/25 hover:bg-[#12233b]"
                    }`}
                  >
                    <BrandLogo provider={provider} />

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-white">
                          {provider.name}
                        </h3>

                        {provider.popular && (
                          <span className="text-[9px] font-semibold uppercase tracking-wider text-blue-300">
                            Popular
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {provider.description}
                      </p>

                      <p className="mt-2 text-[10px] text-slate-600">
                        {provider.category}
                      </p>
                    </div>

                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        isSelected
                          ? "border-blue-400 bg-blue-500 text-white"
                          : "border-white/20 text-transparent"
                      }`}
                    >
                      {isSelected && <Check size={12} />}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-5 py-12 text-center">
              <Search className="mx-auto mb-3 text-slate-500" size={25} />

              <p className="text-sm font-medium text-white">
                No providers found
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Try another search term or select a different category.
              </p>
            </div>
          )}
        </div>

        {/* Selection footer */}
        <div className="mx-auto mt-10 max-w-5xl">
          <div className="flex flex-col gap-5 rounded-2xl border border-white/[0.07] bg-[#101e32]/80 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-xs text-slate-500">Selected provider</p>

              <p className="mt-1 text-sm font-semibold text-white">
                {selectedProvider?.name || "No provider selected"}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {selectedProvider
                  ? `${selectedProvider.category} · Continue to setup`
                  : "Select a provider above to continue"}
              </p>
            </div>

            <button
              type="button"
              disabled={!selectedProvider}
              onClick={continueWithProvider}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2979ff] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Setup Custody
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

        {/* Bottom reassurance */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck size={15} className="text-emerald-400" />
            Security-conscious setup
          </span>

          <span className="inline-flex items-center gap-2">
            <LockKeyhole size={15} className="text-blue-300" />
            Maximum blockchain data collection for web3 security
          </span>

          <span className="inline-flex items-center gap-2">
            <Zap size={15} className="text-sky-300" />
            Public data where supported
          </span>
        </div>
      </div>
    </main>
  );
}
