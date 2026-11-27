
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  Network,
  Shield,
  ShieldCheck,
  ShieldEllipsis,
  Wallet,
} from "lucide-react";

const securityFeatures = [
  {
    icon: KeyRound,
    title: "You Control Your Keys",
    description:
      "Your wallet's private keys and recovery phrase should remain under your control. Never share them with websites, applications, or support agents.",
    label: "User Ownership",
    color: "text-blue-400",
    background: "bg-blue-400/10",
  },
  {
    icon: ShieldCheck,
    title: "Security-First Approach",
    description:
      "Build safer crypto habits through clear security guidance, responsible wallet practices, and transparent product experiences.",
    label: "Security Awareness",
    color: "text-emerald-400",
    background: "bg-emerald-400/10",
  },
  {
    icon: Eye,
    title: "Transparent Transactions",
    description:
      "Understand public blockchain activity through network explorers and transaction records without exposing your wallet credentials.",
    label: "Public Visibility",
    color: "text-cyan-400",
    background: "bg-cyan-400/10",
  },
  {
    icon: Fingerprint,
    title: "Privacy-Conscious Design",
    description:
      "Keep sensitive wallet information private and avoid unnecessary sharing of personal or financial information.",
    label: "Privacy",
    color: "text-purple-400",
    background: "bg-purple-400/10",
  },
];

const securityPrinciples = [
  {
    icon: LockKeyhole,
    title: "Never Share Recovery Phrases",
    description:
      "Your recovery phrase is the master backup to your wallet. Keep it offline and private.",
  },
  {
    icon: Network,
    title: "Verify Every Network",
    description:
      "Always confirm the blockchain network and destination address before sending assets.",
  },
  {
    icon: Wallet,
    title: "Use Trusted Wallets",
    description:
      "Connect only through official wallet applications and verified provider websites.",
  },
];

export default function SecuritySection() {
  return (
    <section
      id="security"
      className="section-border relative overflow-hidden py-24 sm:py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-blue-500/[0.08] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/[0.07] blur-[120px]" />

      <div className="section-container relative z-10">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-2 text-sm font-medium text-emerald-300"
          >
            <ShieldCheck size={15} />
            Security & Self-Custody
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Your assets.
            <span className="gradient-text"> Your responsibility.</span>
            <br />
            Your control.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg"
          >
            Digital asset ownership begins with understanding how your wallet
            works. Blockchain Vault promotes self-custody awareness,
            responsible asset management, and security-conscious decisions.
          </motion.p>
        </div>

        {/* Main security visual */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto flex w-full max-w-lg items-center justify-center"
          >
            <div className="absolute h-[320px] w-[320px] rounded-full border border-blue-400/10 sm:h-[390px] sm:w-[390px]" />
            <div className="absolute h-[250px] w-[250px] rounded-full border border-blue-400/10 sm:h-[320px] sm:w-[320px]" />

            <div className="absolute h-64 w-64 rounded-full bg-blue-500/10 blur-[80px] sm:h-80 sm:w-80" />

            <div className="relative flex h-64 w-64 items-center justify-center rounded-[3rem] border border-blue-400/20 bg-gradient-to-br from-[#193D68] via-[#102744] to-[#0B192B] shadow-2xl shadow-blue-950/50 sm:h-80 sm:w-80">
              <div className="absolute inset-3 rounded-[2.5rem] border border-white/[0.06]" />

              <div className="relative flex flex-col items-center">
                <div className="relative flex h-32 w-32 items-center justify-center rounded-[2rem] border border-blue-300/30 bg-blue-400/10 shadow-[0_0_60px_rgba(41,121,255,0.2)] sm:h-40 sm:w-40">
                  <Shield
                    size={88}
                    strokeWidth={1.1}
                    className="text-blue-300 sm:h-28 sm:w-28"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <LockKeyhole
                      size={34}
                      className="text-white sm:h-10 sm:w-10"
                    />
                  </div>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-lg font-semibold text-white">
                    Self-Custody First
                  </p>
                  <p className="mt-1 text-xs text-blue-200/60">
                    Ownership begins with you
                  </p>
                </div>
              </div>

              <div className="absolute -left-6 top-12 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#142B49] shadow-xl sm:-left-8">
                <KeyRound size={21} className="text-blue-300" />
              </div>

              <div className="absolute -right-6 bottom-16 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#142B49] shadow-xl sm:-right-8">
                <Fingerprint size={21} className="text-emerald-300" />
              </div>

              <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-emerald-400/20 bg-[#102A27] px-4 py-2 text-xs font-medium text-emerald-300 shadow-xl">
                <ShieldCheck size={14} />
                Security-conscious by design
              </div>
            </div>
          </motion.div>

          {/* Feature cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {securityFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group rounded-2xl border border-white/[0.07] bg-[#101E32]/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/25 hover:bg-[#13243B]"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${feature.background}`}
                  >
                    <Icon size={21} className={feature.color} />
                  </div>

                  <h3 className="mt-5 text-base font-semibold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {feature.description}
                  </p>

                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    <span className="text-xs font-medium text-slate-500">
                      {feature.label}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Security principles */}
        <div className="mt-24">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-blue-400">
                Protect What Matters
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Security starts with good habits.
              </h3>
            </div>

            <p className="max-w-md text-sm leading-6 text-slate-400">
              A few important practices can help you avoid common mistakes
              when managing digital assets.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {securityPrinciples.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="flex gap-4 rounded-2xl border border-white/[0.07] bg-[#101E32]/60 p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-400/10">
                    <Icon size={21} className="text-blue-300" />
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      {principle.title}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {principle.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Important security notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col gap-5 rounded-2xl border border-amber-400/15 bg-amber-400/[0.04] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/10">
            <ShieldEllipsis size={25} className="text-amber-300" />
          </div>

          <div className="flex-1">
            <h4 className="font-semibold text-white">
              Your recovery phrase is yours alone.
            </h4>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Every details you submitted in custody set up is yours 
              alone and is stored in the security blockchain for decentralized 
              posession which only you can acces and ensure not to share it with others.
            </p>
          </div>

          <Link
            href="https://xrpl.org/docs/concepts/accounts/cryptographic-keys"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-amber-300 transition-colors hover:text-amber-200"
          >
            Learn about keys
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Take control of your crypto journey.
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Explore Blockchain Vault and build a better understanding of
            digital asset ownership and wallet security.
          </p>

          <Link
            href="/connect"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#2979FF] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-500"
          >
            Explore Blockchain Vault
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
