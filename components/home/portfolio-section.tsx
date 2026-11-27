
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bitcoin,
  CircleDollarSign,
  Coins,
  Layers3,
  ShieldCheck,
  Wallet,
} from "lucide-react";

const assets = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    description: "The original decentralized digital currency.",
    initials: "₿",
    color: "#F7931A",
    category: "Digital Gold",
  },
  {
    symbol: "XRP",
    name: "XRP",
    description: "Digital asset built for fast global payments.",
    initials: "X",
    color: "#54B5FF",
    category: "Payments",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    description: "A foundation for smart contracts and Web3.",
    initials: "Ξ",
    color: "#8C9EFF",
    category: "Smart Contracts",
  },
  {
    symbol: "SOL",
    name: "Solana",
    description: "A high-performance blockchain ecosystem.",
    initials: "◎",
    color: "#A78BFA",
    category: "Layer 1",
  },
  {
    symbol: "XLM",
    name: "Stellar",
    description: "A network designed for efficient asset transfers.",
    initials: "*",
    color: "#DCE7F5",
    category: "Payments",
  },
  {
    symbol: "USDT",
    name: "Tether",
    description: "A widely used USD-pegged stablecoin.",
    initials: "₮",
    color: "#26A17B",
    category: "Stablecoin",
  },
  {
    symbol: "ADA",
    name: "Cardano",
    description: "A blockchain platform built around research.",
    initials: "₳",
    color: "#3478F6",
    category: "Layer 1",
  },
  {
    symbol: "DOGE",
    name: "Dogecoin",
    description: "A peer-to-peer cryptocurrency with a global community.",
    initials: "Ð",
    color: "#C2A633",
    category: "Digital Currency",
  },
];

export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="section-border relative overflow-hidden py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="section-container relative z-10">
        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-sm font-medium text-blue-300"
          >
            <Layers3 size={15} />
            Multi-Asset Ecosystem
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            One destination.
            <span className="gradient-text"> Multiple digital assets.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg"
          >
            Explore the digital asset ecosystem through a unified experience.
            Blockchain Vault is designed to bring visibility, organization,
            and self-custody awareness to your crypto journey.
          </motion.p>
        </div>

        {/* Asset cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {assets.map((asset, index) => (
            <motion.div
              key={asset.symbol}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: (index % 4) * 0.08,
              }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#101E32]/80 p-5 transition-all duration-300 hover:border-blue-400/30 hover:bg-[#13243B]"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-[0.07] blur-2xl transition-opacity duration-300 group-hover:opacity-20"
                style={{ backgroundColor: asset.color }}
              />

              <div className="relative flex items-start justify-between">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-2xl font-bold"
                  style={{ color: asset.color }}
                >
                  {asset.initials}
                </div>

                <span className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-slate-400">
                  {asset.category}
                </span>
              </div>

              <div className="relative mt-7">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-white">
                    {asset.name}
                  </h3>
                  <span className="font-mono text-xs text-slate-500">
                    {asset.symbol}
                  </span>
                </div>

                <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-400">
                  {asset.description}
                </p>
              </div>

              <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                <span className="text-xs text-slate-500">
                  Ecosystem asset
                </span>
                <ArrowUpRight
                  size={17}
                  className="text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-400"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Portfolio highlight */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-10 overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#142B49] via-[#10213A] to-[#0D192B] p-7 sm:p-10"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-500/15 blur-[90px]" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-2 text-sm font-medium text-blue-300">
                <Wallet size={17} />
                Your digital asset journey
              </div>

              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Your assets. Your visibility. Your control.
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
                Move toward a more organized crypto experience with a platform
                built around transparency, security awareness, and user
                ownership.
              </p>

              <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-emerald-400" />
                  Security-focused
                </span>
                <span className="flex items-center gap-2">
                  <Coins size={16} className="text-blue-400" />
                  Multi-asset direction
                </span>
                <span className="flex items-center gap-2">
                  <CircleDollarSign size={16} className="text-cyan-400" />
                  Market awareness
                </span>
              </div>
            </div>

            <Link
              href="/connect"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2979FF] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:bg-blue-500 hover:shadow-blue-500/30"
            >
              Explore Blockchain Vault
              <ArrowRight size={17} />
            </Link>
          </div>
        </motion.div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-500">
          Asset inclusion does not imply that every network, wallet, or
          transaction feature is currently integrated. Availability depends
          on supported services and future development.
        </p>
      </div>
    </section>
  );
}
