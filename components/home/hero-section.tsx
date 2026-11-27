
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  LockKeyhole,
  Bitcoin,
  CircleDollarSign,
  Blocks,
  Fingerprint,
} from "lucide-react";

const stats = [
  {
    value: "200+",
    label: "Providers supported",
  },
  {
    value: "1,025+",
    label: "Private keys stored on-chain",
  },
  {
    value: "24/7",
    label: "Market data access",
  },
];

const orbitNodes = [
  {
    icon: Bitcoin,
    label: "BTC",
    className: "left-[-8%] top-[18%]",
    delay: 0,
  },
  {
    icon: CircleDollarSign,
    label: "XRP",
    className: "right-[-7%] top-[25%]",
    delay: 0.5,
  },
  {
    icon: Blocks,
    label: "ETH",
    className: "bottom-[12%] left-[2%]",
    delay: 1,
  },
  {
    icon: Fingerprint,
    label: "SECURE",
    className: "bottom-[8%] right-[2%]",
    delay: 1.5,
  },
];

function VaultIllustration() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[510px] items-center justify-center">
      {/* Ambient glow */}
      <div className="absolute inset-[15%] rounded-full bg-blue-500/15 blur-[85px]" />

      {/* Background rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 55,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute h-[88%] w-[88%] rounded-full border border-dashed border-blue-400/20"
      />

      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 38,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute h-[72%] w-[72%] rounded-full border border-blue-300/10"
      >
        <span className="absolute left-[12%] top-[10%] h-2 w-2 rounded-full bg-[#54b5ff] shadow-[0_0_15px_#54b5ff]" />
        <span className="absolute bottom-[12%] right-[8%] h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_15px_#2979ff]" />
      </motion.div>

      {/* Orbiting provider nodes */}
      {orbitNodes.map((node) => {
        const Icon = node.icon;

        return (
          <motion.div
            key={node.label}
            className={`absolute ${node.className} z-20`}
            animate={{ y: [0, -9, 0] }}
            transition={{
              duration: 4,
              delay: node.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#101e32]/90 px-3 py-2.5 shadow-xl shadow-black/20 backdrop-blur-xl">
              <Icon size={16} className="text-[#54b5ff]" />
              <span className="text-[10px] font-bold tracking-wider text-slate-300">
                {node.label}
              </span>
            </div>
          </motion.div>
        );
      })}

      {/* Main vault */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 flex h-[55%] w-[55%] items-center justify-center rounded-[34px] border border-blue-300/30 bg-gradient-to-br from-[#193d70] via-[#102847] to-[#08111f] shadow-[0_0_80px_rgba(41,121,255,0.22)]"
      >
        {/* Inner border */}
        <div className="absolute inset-3 rounded-[26px] border border-blue-300/15" />

        {/* Vault door */}
        <div className="relative flex h-[75%] w-[75%] items-center justify-center rounded-full border-[5px] border-[#54b5ff]/40 bg-gradient-to-br from-[#183d6a] to-[#091626] shadow-[inset_0_0_35px_rgba(0,0,0,0.6),0_0_30px_rgba(41,121,255,0.15)]">
          <div className="absolute inset-3 rounded-full border border-blue-200/20" />

          {/* Vault handle */}
          <div className="relative flex h-[48%] w-[48%] items-center justify-center rounded-full border-2 border-blue-200/30 bg-[#0b1c31] shadow-inner">
            <div className="absolute inset-2 rounded-full border border-blue-300/20" />

            <ShieldCheck
              size={48}
              strokeWidth={1.4}
              className="relative z-10 text-[#54b5ff] drop-shadow-[0_0_12px_rgba(84,181,255,0.65)]"
            />
          </div>

          {/* Door bolts */}
          {[
            "top-[7%] left-1/2 -translate-x-1/2",
            "bottom-[7%] left-1/2 -translate-x-1/2",
            "left-[7%] top-1/2 -translate-y-1/2",
            "right-[7%] top-1/2 -translate-y-1/2",
          ].map((position) => (
            <span
              key={position}
              className={`absolute ${position} h-2.5 w-2.5 rounded-full border border-blue-200/30 bg-[#54b5ff]/40 shadow-[0_0_10px_rgba(84,181,255,0.35)]`}
            />
          ))}
        </div>

        {/* Top status */}
        <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-emerald-400/20 bg-[#0b1b2d] px-3 py-2 shadow-lg">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="text-[9px] font-bold tracking-[0.15em] text-emerald-300">
            VAULT SECURED
          </span>
        </div>
      </motion.div>

      {/* Bottom floating status */}
      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[4%] left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-white/10 bg-[#101e32]/95 px-4 py-3 shadow-2xl backdrop-blur-xl"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 text-[#54b5ff]">
          <LockKeyhole size={16} />
        </div>
        <div>
          <p className="text-[10px] font-semibold text-white">
            Self-custody focused
          </p>
          <p className="mt-0.5 text-[9px] text-slate-500">
            Your keys remain yours
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="site-grid relative isolate overflow-hidden">
      {/* Ambient background effects */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/[0.09] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-[500px] w-[500px] rounded-full bg-sky-400/[0.07] blur-[130px]" />

      <div className="section-container relative grid min-h-[690px] items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:py-24">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 max-w-[650px]"
        >
          {/* Brand badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2">
            <ShieldCheck size={15} className="text-[#54b5ff]" />
            <span className="text-[11px] font-semibold tracking-[0.08em] text-blue-200">
              YOUR CRYPTO. YOUR KEYS. YOUR CONTROL.
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-[clamp(2.8rem,5.5vw,5rem)] font-extrabold leading-[1.08] tracking-[-0.055em] text-white">
            Take Control of
            <br />
            Your{" "}
            <span className="gradient-text">Digital Assets.</span>
          </h1>

          {/* Supporting text */}
          <p className="mt-7 max-w-[560px] text-base leading-8 text-slate-400 sm:text-lg">
            Bring your crypto ecosystem into one secure view. Monitor
            your wallets, explore the XRP Ledger and take a more informed
            approach to digital asset ownership.
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/connect"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#2979ff] px-7 py-4 text-sm font-bold text-white shadow-[0_10px_35px_rgba(41,121,255,0.22)] transition-all hover:-translate-y-1 hover:bg-blue-500"
            >
              Connect to Blockchain
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-4 text-sm font-semibold text-slate-200 transition-all hover:border-blue-400/40 hover:bg-white/[0.07]"
            >
              Explore Blockchain Vault
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Trust note */}
          <div className="mt-7 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={15} className="shrink-0 text-emerald-400" />
            No centralized. No lose of assets. No external exchanges.
          </div>

          {/* Statistics */}
          <div className="mt-14 grid grid-cols-3 gap-4 border-t border-white/[0.09] pt-7">
            {stats.map((stat, index) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 max-w-[130px] text-[10px] leading-5 text-slate-500 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <VaultIllustration />
        </motion.div>
      </div>

      {/* Bottom transition */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08111f] to-transparent" />
    </section>
  );
}
