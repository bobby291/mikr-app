
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bitcoin,
  BookOpen,
  Blocks,
  GraduationCap,
  KeyRound,
  Layers3,
  ShieldCheck,
  Wallet,
  Waves,
} from "lucide-react";

const learningCategories = [
  {
    icon: Blocks,
    title: "Blockchain Fundamentals",
    description:
      "Understand distributed ledgers, consensus mechanisms, blocks, nodes, and how blockchain networks operate.",
    topics: ["What is blockchain?", "How transactions work", "Proof of Stake vs Proof of Work"],
    color: "blue",
  },
  {
    icon: Bitcoin,
    title: "Cryptocurrency Basics",
    description:
      "Explore digital currencies, tokens, market capitalisation, liquidity, and the differences between major crypto assets.",
    topics: ["Bitcoin explained", "Coins vs tokens", "Stablecoins and their uses"],
    color: "orange",
  },
  {
    icon: Waves,
    title: "XRP & XRPL Education",
    description:
      "Learn about XRP, the XRP Ledger, its native features, transaction model, and developing ecosystem.",
    topics: ["Understanding XRP", "How the XRPL works", "Trustlines and the DEX"],
    color: "cyan",
  },
  {
    icon: Wallet,
    title: "Wallets & Self-Custody",
    description:
      "Discover how crypto wallets work, what private keys mean, and how to take responsibility for your assets.",
    topics: ["Hot vs cold wallets", "Public and private keys", "Recovery phrase safety"],
    color: "purple",
  },
  {
    icon: ShieldCheck,
    title: "Crypto Security",
    description:
      "Recognise common crypto threats and learn practical ways to protect your accounts, wallets, and transactions.",
    topics: ["Avoiding phishing attacks", "Scam detection", "Safe transaction practices"],
    color: "green",
  },
  {
    icon: Layers3,
    title: "DeFi & Digital Assets",
    description:
      "Explore decentralised finance, tokenisation, decentralised exchanges, liquidity pools, and smart contracts.",
    topics: ["What is DeFi?", "Understanding AMMs", "Real-world asset tokenisation"],
    color: "pink",
  },
];

const featuredResources = [
  {
    category: "BLOCKCHAIN FUNDAMENTALS",
    title: "How Does Blockchain Technology Work?",
    description:
      "Understand how decentralised networks record, validate, and preserve transaction information.",
    readingTime: "Beginner guide",
    icon: Blocks,
    href: "https://ethereum.org/en/developers/docs/intro-to-ethereum/",
  },
  {
    category: "XRP & XRPL",
    title: "Getting to Know the XRP Ledger",
    description:
      "Explore the XRP Ledger, its architecture, transactions, accounts, and native capabilities.",
    readingTime: "Official documentation",
    icon: Waves,
    href: "https://xrpl.org/docs",
  },
  {
    category: "WALLET SECURITY",
    title: "Understanding Crypto Wallet Security",
    description:
      "Learn about wallet ownership, keys, recovery phrases, and essential security practices.",
    readingTime: "Security resource",
    icon: KeyRound,
    href: "https://ethereum.org/en/wallets/",
  },
];

const iconStyles: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-300 border-blue-400/20",
  orange: "bg-orange-500/10 text-orange-300 border-orange-400/20",
  cyan: "bg-sky-500/10 text-sky-300 border-sky-400/20",
  purple: "bg-violet-500/10 text-violet-300 border-violet-400/20",
  green: "bg-emerald-500/10 text-emerald-300 border-emerald-400/20",
  pink: "bg-pink-500/10 text-pink-300 border-pink-400/20",
};

export default function EducationSection() {
  return (
    <section
      id="education"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-160px] top-20 h-[400px] w-[400px] rounded-full bg-blue-600/[0.07] blur-[140px]" />
        <div className="absolute bottom-0 left-[-160px] h-[350px] w-[350px] rounded-full bg-sky-500/[0.05] blur-[130px]" />
        <div className="site-grid absolute inset-0 opacity-[0.1]" />
      </div>

      <div className="section-container relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-sm font-medium text-blue-300">
            <GraduationCap size={16} />
            Blockchain Vault Academy
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Understand crypto.
            <span className="gradient-text"> Build knowledge.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            The digital asset ecosystem is evolving. Learn the fundamentals,
            understand emerging technologies, and develop the knowledge to
            navigate blockchain with greater confidence.
          </p>
        </motion.div>

        {/* Learning categories */}
        <div className="mb-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {learningCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
                className="group rounded-2xl border border-white/[0.07] bg-[#101e32]/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-[#12233b]"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${iconStyles[category.color]}`}
                  >
                    <Icon size={22} />
                  </div>

                  <BookOpen
                    size={18}
                    className="text-slate-600 transition-colors group-hover:text-blue-300"
                  />
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {category.title}
                </h3>

                <p className="mt-3 min-h-[76px] text-sm leading-7 text-slate-400">
                  {category.description}
                </p>

                <div className="my-5 h-px bg-white/[0.06]" />

                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  What you'll explore
                </p>

                <ul className="space-y-2.5">
                  {category.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-center gap-2 text-sm text-slate-300"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Featured resources */}
        <div>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-sm font-medium text-blue-300">
                Continue exploring
              </p>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Recommended learning resources
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                Start with these selected resources from established blockchain
                documentation and educational platforms.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-slate-400">
              <BookOpen size={14} />
              External learning resources
            </span>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {featuredResources.map((resource, index) => {
              const Icon = resource.icon;

              return (
                <motion.a
                  key={resource.title}
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group rounded-2xl border border-white/[0.07] bg-[#101e32]/60 p-6 transition-all duration-300 hover:border-blue-400/30 hover:bg-[#12233b]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300">
                      <Icon size={20} />
                    </div>
                    <ArrowUpRight
                      size={19}
                      className="text-slate-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300"
                    />
                  </div>

                  <p className="text-[10px] font-semibold tracking-[0.14em] text-blue-300">
                    {resource.category}
                  </p>

                  <h4 className="mt-3 text-lg font-semibold leading-7 text-white">
                    {resource.title}
                  </h4>

                  <p className="mt-3 min-h-[72px] text-sm leading-7 text-slate-400">
                    {resource.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="text-xs text-slate-500">
                      {resource.readingTime}
                    </span>
                    <span className="text-xs font-medium text-blue-300">
                      Explore resource
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-16 overflow-hidden rounded-3xl border border-blue-400/15 bg-gradient-to-r from-[#122744] via-[#10233b] to-[#101e32] p-8 text-center sm:p-12"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
            <GraduationCap size={24} />
          </div>

          <h3 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
            Knowledge is part of ownership.
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Make informed decisions by understanding the technology,
            opportunities, and responsibilities behind digital assets.
          </p>

          <Link
            href="#markets"
            className="blue-glow-hover mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2979ff] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Explore the crypto ecosystem
            <ArrowRight size={17} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
