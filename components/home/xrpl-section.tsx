
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Wallet,
  Search,
  ArrowLeftRight,
  CandlestickChart,
  Waves,
  GitBranch,
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Wallet,
    title: "XRP Wallet",
    description:
      "Monitor your XRP account, view public balances and understand your activity on the XRP Ledger without sharing your secret keys.",
    tag: "Wallet monitoring",
    href: "/dashboard",
    action: "Explore wallet",
  },
  {
    number: "02",
    icon: Search,
    title: "XRPL Explorer",
    description:
      "Explore public ledger information, account activity, transactions and validated blocks using the XRPL ecosystem.",
    tag: "Blockchain transparency",
    href: "https://livenet.xrpl.org",
    action: "Open explorer",
  },
  {
    number: "03",
    icon: ArrowLeftRight,
    title: "Transaction Tracking",
    description:
      "Understand transaction hashes, account activity, ledger confirmations and payment movements on the XRP Ledger.",
    tag: "Transaction insights",
    href: "https://livenet.xrpl.org",
    action: "Track transactions",
  },
  {
    number: "04",
    icon: CandlestickChart,
    title: "Native DEX",
    description:
      "Learn about the XRP Ledger's built-in decentralized exchange and how on-ledger order books facilitate asset trading.",
    tag: "Decentralized exchange",
    href: "https://xrpl.org/docs/concepts/tokens/decentralized-exchange",
    action: "Explore XRPL DEX",
  },
  {
    number: "05",
    icon: Waves,
    title: "AMM Pools",
    description:
      "Explore Automated Market Makers on XRPL, liquidity pools and how the network's AMM functionality works.",
    tag: "Liquidity ecosystem",
    href: "https://xrpl.org/docs/concepts/tokens/decentralized-exchange/automated-market-makers",
    action: "Learn about AMMs",
  },
  {
    number: "06",
    icon: GitBranch,
    title: "Trustlines",
    description:
      "Understand how XRPL trustlines let accounts establish relationships with issued currencies and other tokens.",
    tag: "Issued assets",
    href: "https://xrpl.org/docs/concepts/tokens/fungible-tokens",
    action: "Explore trustlines",
  },
];

export default function XRPLSection() {
  return (
    <section
      id="xrpl"
      className="section-border relative overflow-hidden py-24 sm:py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-sky-500/[0.07] blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-blue-600/[0.06] blur-[120px]" />

      <div className="section-container relative">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#54b5ff]">
              <span className="h-2 w-2 rounded-full bg-[#54b5ff]" />
              XRP & XRPL Ecosystem
            </div>

            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Built for the{" "}
              <span className="gradient-text">XRP Ledger.</span>
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
            Go beyond simply holding XRP. Explore the infrastructure,
            tools and on-ledger capabilities that make the XRP Ledger
            an important part of the digital asset ecosystem.
          </p>
        </motion.div>

        {/* XRPL highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mb-7 overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#112d50] via-[#0d1d32] to-[#101e32] p-7 sm:p-10"
        >
          <div className="pointer-events-none absolute -right-10 -top-28 h-80 w-80 rounded-full border border-blue-300/10" />
          <div className="pointer-events-none absolute -right-2 -top-20 h-64 w-64 rounded-full border border-blue-300/10" />

          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-200">
                <ShieldCheck size={13} />
                XRP Ledger focused
              </div>

              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Explore the network. Understand the ledger.
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Discover public XRP Ledger activity, explore account
                information and learn how the network supports digital
                assets, decentralized exchange and liquidity.
              </p>
            </div>

            <a
              href="https://livenet.xrpl.org"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#2979ff] px-6 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-blue-500"
            >
              Open XRPL Explorer
              <ExternalLink size={16} />
            </a>
          </div>
        </motion.div>

        {/* Feature cards */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const external = feature.href.startsWith("https://");

            return (
              <motion.article
                key={feature.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.1,
                }}
                className="blue-glow-hover group flex min-h-[310px] flex-col rounded-3xl border border-white/[0.08] bg-[#101e32]/70 p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-[#54b5ff] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className="font-mono text-xs text-slate-600">
                    / {feature.number}
                  </span>
                </div>

                <div className="mt-7">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#54b5ff]">
                    {feature.tag}
                  </span>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-auto pt-7">
                  {external ? (
                    <a
                      href={feature.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors hover:text-[#54b5ff]"
                    >
                      {feature.action}
                      <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <Link
                      href={feature.href}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors hover:text-[#54b5ff]"
                    >
                      {feature.action}
                      <ArrowUpRight size={15} />
                    </Link>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom disclaimer */}
        <p className="mt-8 text-center text-xs leading-6 text-slate-600">
          XRPL information and external resources are provided for
          educational purposes. Features requiring wallet or network
          integrations will become available as they are implemented.
        </p>
      </div>
    </section>
  );
}
