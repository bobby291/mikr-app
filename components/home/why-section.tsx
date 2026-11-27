"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Eye,
  Layers3,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Waves,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Ownership comes first",
    description:
      "Your digital assets should remain under your control. Blockchain Vault is built around self-custody principles and encourages safer wallet practices.",
    accent: "blue",
  },
  {
    number: "02",
    icon: Layers3,
    title: "A multi-asset perspective",
    description:
      "Explore major digital assets across the wider crypto ecosystem, with a growing focus on making portfolio information easier to understand.",
    accent: "cyan",
  },
  {
    number: "03",
    icon: Waves,
    title: "Built with XRPL in focus",
    description:
      "Follow the XRP and XRPL ecosystem, discover useful network resources, and learn about the tools and developments shaping the ledger.",
    accent: "blue",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Market visibility",
    description:
      "Access market information and price trends from public data sources to help you follow the market and make more informed decisions.",
    accent: "cyan",
  },
  {
    number: "05",
    icon: BookOpen,
    title: "Learn as you navigate",
    description:
      "Understand crypto concepts, wallet security, market behaviour, and blockchain technology through accessible educational insights.",
    accent: "blue",
  },
  {
    number: "06",
    icon: Eye,
    title: "Transparency by design",
    description:
      "Clear information about what is available, what is externally provided, and what is still developing. No misleading promises or hidden assumptions.",
    accent: "cyan",
  },
];

const principles = [
  "We never ask you to submit your seed phrase or private keys.",
  "External market information is identified as public-source data.",
  "Wallet connections should use trusted wallet interfaces.",
];

export default function WhySection() {
  return (
    <section
      id="why-blockchain-vault"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-180px] top-20 h-[420px] w-[420px] rounded-full bg-blue-600/[0.08] blur-[140px]" />
        <div className="absolute bottom-0 right-[-160px] h-[380px] w-[380px] rounded-full bg-sky-500/[0.06] blur-[130px]" />
        <div className="site-grid absolute inset-0 opacity-[0.12]" />
      </div>

      <div className="section-container relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-sm font-medium text-blue-300">
            <Sparkles size={15} />
            The Blockchain Vault difference
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            More clarity.
            <span className="gradient-text"> More control.</span>
            <br className="hidden sm:block" /> A smarter way to navigate crypto.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Crypto should be easier to understand and safer to navigate.
            Blockchain Vault brings self-custody principles, market awareness,
            XRPL resources, and education into one experience.
          </p>
        </motion.div>

        {/* Reasons grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.article
                key={reason.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.08,
                }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#101e32]/75 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-[#12233b]"
              >
                <div className="absolute right-5 top-5 font-mono text-xs text-slate-600">
                  {reason.number}
                </div>

                <div
                  className={`mb-7 flex h-12 w-12 items-center justify-center rounded-xl border ${
                    reason.accent === "cyan"
                      ? "border-sky-400/20 bg-sky-400/10 text-sky-300"
                      : "border-blue-400/20 bg-blue-500/10 text-blue-300"
                  } transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={22} strokeWidth={1.8} />
                </div>

                <h3 className="mb-3 text-lg font-semibold text-white">
                  {reason.title}
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  {reason.description}
                </p>

                <div className="mt-7 h-px w-full bg-gradient-to-r from-blue-500/30 via-white/[0.05] to-transparent" />
              </motion.article>
            );
          })}
        </div>

        {/* Trust and transparency panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-8 grid gap-8 overflow-hidden rounded-3xl border border-blue-400/15 bg-gradient-to-br from-[#122744] via-[#0d1b2e] to-[#101e32] p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
        >
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
              <LockKeyhole size={23} />
            </div>

            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Your security is not an afterthought.
            </h3>

            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
              Understanding how to protect your assets is just as important as
              understanding the assets themselves. We put security awareness
              and transparent practices at the centre of the experience.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-black/15 p-6 sm:p-7">
            <p className="mb-5 text-sm font-semibold text-white">
              Our security principles
            </p>

            <div className="space-y-5">
              {principles.map((principle) => (
                <div key={principle} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-400">
                    <ShieldCheck size={14} />
                  </div>
                  <p className="text-sm leading-6 text-slate-300">
                    {principle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="mb-3 text-sm font-medium text-blue-300">
            Take the next step
          </p>

          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Take a more informed approach to your crypto journey.
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Explore the Blockchain Vault experience and discover tools and
            resources designed to help you navigate digital assets with greater
            confidence.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/connect"
              className="blue-glow-hover inline-flex items-center justify-center gap-2 rounded-xl bg-[#2979ff] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-500"
            >
              Explore Blockchain Vault
              <ArrowRight size={17} />
            </Link>

            <Link
              href="#security"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-300 transition-colors hover:border-blue-400/30 hover:text-white"
            >
              Our security approach
              <ShieldCheck size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}