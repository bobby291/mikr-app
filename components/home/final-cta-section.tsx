
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Fingerprint,
  LockKeyhole,
  ShieldCheck,
  Wallet,
  Waves,
  Zap,
} from "lucide-react";

export default function FinalCTASection() {
  return (
    <section
      id="get-started"
      className="relative isolate overflow-hidden border-t border-white/[0.06] py-24 sm:py-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.09] blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-sky-500/[0.05] blur-[120px]" />
        <div className="site-grid absolute inset-0 opacity-[0.13]" />
      </div>

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-[#122b4b] via-[#0d1c30] to-[#081321] px-6 py-16 text-center shadow-2xl shadow-blue-950/20 sm:px-12 sm:py-20 lg:px-20"
        >
          {/* Decorative orbits */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-[-240px] h-[480px] w-[480px] -translate-x-1/2 rounded-full border border-blue-300/[0.08]" />
            <div className="absolute left-1/2 top-[-190px] h-[380px] w-[380px] -translate-x-1/2 rounded-full border border-blue-300/[0.08]" />
            <div className="absolute bottom-[-280px] left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-blue-300/[0.07]" />
          </div>

          {/* Top label */}
          <div className="relative z-10 mb-8 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
            <Zap size={14} />
            Your crypto journey starts here
          </div>

          {/* Vault visual */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 mx-auto mb-9 flex h-24 w-24 items-center justify-center rounded-[2rem] border border-blue-300/20 bg-gradient-to-br from-blue-400/20 to-blue-600/10 shadow-[0_0_70px_rgba(41,121,255,0.2)]"
          >
            <div className="absolute inset-2 rounded-[1.5rem] border border-white/[0.08]" />
            <LockKeyhole size={39} className="text-blue-200" strokeWidth={1.5} />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-[2.4rem] border border-dashed border-blue-300/20"
            />
          </motion.div>

          {/* Heading */}
          <div className="relative z-10">
            <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              The future of your crypto journey begins with{" "}
              <span className="gradient-text">control.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore digital assets, understand the XRP Ledger, follow crypto
              markets, and put self-custody principles at the centre of how you
              navigate the digital economy.
            </p>
          </div>

          {/* Buttons */}
          <div className="relative z-10 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/dashboard"
              className="blue-glow-hover group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2979ff] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-500 sm:w-auto"
            >
              Launch Blockchain Vault
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#security"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white transition-all hover:border-blue-300/30 hover:bg-white/[0.08] sm:w-auto"
            >
              Explore our security approach
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Trust points */}
          <div className="relative z-10 mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-x-7 gap-y-4 border-t border-white/[0.08] pt-8">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <ShieldCheck size={16} className="text-emerald-400" />
              Self-custody principles
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Fingerprint size={16} className="text-blue-300" />
              Private-key awareness
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Wallet size={16} className="text-sky-300" />
              Digital asset insights
            </div>
          </div>
        </motion.div>

        {/* Closing brand statement */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-14 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10">
              <Waves size={17} className="text-blue-300" />
            </div>
            <span className="text-sm font-bold tracking-tight text-white">
              BLOCKCHAIN <span className="text-blue-400">VAULT</span>
            </span>
          </div>

          <p className="text-sm font-medium text-slate-400">
            Your Crypto. Your Keys. Your Control.
          </p>

          <p className="mt-3 text-xs text-slate-600">
            Explore responsibly. Understand the risks. Stay in control.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
