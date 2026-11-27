
"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Layers3,
  Network,
  ArrowUpRight,
  LockKeyhole,
  Wallet,
  ChartNoAxesCombined,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Secure Ownership",
    description:
      "Your digital assets should remain under your control. Blockchain Vault is designed around self-custody, helping you monitor supported wallets without handing over your private keys.",
    points: [
      "Keep control of your wallet credentials",
      "Monitor public wallet information",
      "Understand your asset activity",
    ],
    accent: "from-blue-500/20 to-blue-500/0",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Layered Protection",
    description:
      "Security is more than a password. Explore a security-focused environment with wallet verification guidance, backup education and tools that help you make informed decisions.",
    points: [
      "Security-conscious wallet connections",
      "Backup and recovery education",
      "Clear visibility into connection status",
    ],
    accent: "from-sky-400/20 to-sky-400/0",
  },
  {
    number: "03",
    icon: Network,
    title: "Unified Management",
    description:
      "Bring supported blockchain accounts and digital asset information together. Explore your portfolio, follow market movements and understand your activity from one interface.",
    points: [
      "Multi-asset portfolio overview",
      "Supported wallet monitoring",
      "Market and transaction insights",
    ],
    accent: "from-indigo-400/20 to-indigo-400/0",
  },
];

const capabilities = [
  {
    icon: Wallet,
    label: "Wallet monitoring",
  },
  {
    icon: LockKeyhole,
    label: "Self-custody focused",
  },
  {
    icon: ChartNoAxesCombined,
    label: "Market insights",
  },
];

export default function IntroSection() {
  return (
    <section
      id="products"
      className="section-border relative overflow-hidden py-24 sm:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[110px]" />

      <div className="section-container relative">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#54b5ff]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#54b5ff]" />
            Introducing Blockchain Vault
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Own it. Protect it.{" "}
            <span className="gradient-text">Manage it.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
            A unified environment for understanding and managing your
            digital assets. Built around self-custody, transparency and
            greater visibility into your blockchain activity.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid gap-5 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                }}
                className="blue-glow-hover group relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#101e32]/65 p-7 sm:p-8"
              >
                {/* Card glow */}
                <div
                  className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${feature.accent} blur-3xl`}
                />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-[#54b5ff] transition-transform duration-300 group-hover:scale-110">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <span className="font-mono text-xs text-slate-600">
                      / {feature.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-bold tracking-tight text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-4 min-h-[112px] text-sm leading-7 text-slate-400">
                    {feature.description}
                  </p>

                  <div className="my-7 h-px bg-white/[0.08]" />

                  <ul className="space-y-4">
                    {feature.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-xs leading-6 text-slate-300"
                      >
                        <ShieldCheck
                          size={15}
                          className="mt-1 shrink-0 text-[#54b5ff]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Capabilities strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-6 py-7 md:flex-row md:px-9"
        >
          <div>
            <p className="text-sm font-semibold text-white">
              One platform. A clearer view of your crypto.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Explore the capabilities of Blockchain Vault.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-xs text-slate-400"
                >
                  <Icon size={15} className="text-[#54b5ff]" />
                  {item.label}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/connect"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#54b5ff] transition-colors hover:text-white"
          >
            Explore the platform
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
