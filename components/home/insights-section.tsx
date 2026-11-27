
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Gauge,
  Lightbulb,
  Search,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

const marketFactors = [
  {
    icon: TrendingUp,
    title: "Market Trends",
    description:
      "Study price direction, historical performance, and broader market movements before making decisions.",
    color: "text-emerald-400",
    background: "bg-emerald-400/10",
  },
  {
    icon: Activity,
    title: "Trading Volume",
    description:
      "Understand how trading activity and liquidity can influence price movements and market conditions.",
    color: "text-blue-400",
    background: "bg-blue-400/10",
  },
  {
    icon: Gauge,
    title: "Market Volatility",
    description:
      "Learn how rapidly prices can change and why volatility matters when managing digital assets.",
    color: "text-amber-400",
    background: "bg-amber-400/10",
  },
];

const insights = [
  {
    number: "01",
    category: "Market Analysis",
    title: "Understanding Bull and Bear Markets",
    description:
      "Explore the characteristics of rising and declining markets, and learn how market cycles influence investor behaviour.",
    icon: TrendingUp,
    color: "text-emerald-400",
    background: "bg-emerald-400/10",
    href: "https://www.investor.gov/introduction-investing",
    linkLabel: "Explore investing basics",
  },
  {
    number: "02",
    category: "Risk Management",
    title: "Why Portfolio Diversification Matters",
    description:
      "Understand the role of diversification, asset allocation, and risk exposure in managing a digital asset portfolio.",
    icon: ShieldAlert,
    color: "text-blue-400",
    background: "bg-blue-400/10",
    href: "https://www.investor.gov/introduction-investing/investing-basics",
    linkLabel: "Learn the fundamentals",
  },
  {
    number: "03",
    category: "Technical Analysis",
    title: "Reading Charts and Market Indicators",
    description:
      "Discover how price charts, support and resistance, and technical indicators are used in market analysis.",
    icon: BarChart3,
    color: "text-purple-400",
    background: "bg-purple-400/10",
    href: "https://www.investor.gov/",
    linkLabel: "Explore market education",
  },
];

const tradingPrinciples = [
  {
    icon: Search,
    title: "Do Your Research",
    description:
      "Understand an asset, its network, utility, and risks before investing.",
  },
  {
    icon: TrendingDown,
    title: "Prepare for Downside",
    description:
      "Crypto markets can experience significant losses as well as gains.",
  },
  {
    icon: Lightbulb,
    title: "Think Long Term",
    description:
      "Avoid making financial decisions based solely on hype or short-term noise.",
  },
];

export default function InsightsSection() {
  return (
    <section
      id="insights"
      className="section-border relative overflow-hidden py-24 sm:py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-500/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-purple-500/[0.07] blur-[120px]" />

      <div className="section-container relative z-10">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-sm font-medium text-blue-300"
            >
              <Activity size={15} />
              Crypto Intelligence
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Understand the market.
              <span className="gradient-text"> Make informed decisions.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 max-w-xl text-base leading-8 text-slate-400"
            >
              Explore the principles behind crypto markets, understand
              important market indicators, and develop a more informed
              approach to digital asset management.
            </motion.p>
          </div>

          <Link
            href="#markets"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
          >
            Explore Market Data
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Market analysis panel */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#142B49] via-[#101F35] to-[#0D192B] p-6 sm:p-9"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-blue-300">
                <BarChart3 size={17} />
                Market Research Framework
              </div>

              <h3 className="mt-5 max-w-lg text-2xl font-bold text-white sm:text-3xl">
                Look beyond the price.
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
                Understanding crypto markets requires more than watching
                prices move. Consider the wider market environment, trading
                activity, and the risks associated with each asset.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="#markets"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2979FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  View Market Overview
                  <ArrowRight size={16} />
                </Link>

                <a
                  href="https://www.coingecko.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/[0.08]"
                >
                  Market Research
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            {/* Research factors */}
            <div className="space-y-3">
              {marketFactors.map((factor, index) => {
                const Icon = factor.icon;

                return (
                  <motion.div
                    key={factor.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="flex gap-4 rounded-2xl border border-white/[0.07] bg-[#081626]/60 p-4 transition-colors hover:border-blue-400/20"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${factor.background}`}
                    >
                      <Icon size={21} className={factor.color} />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {factor.title}
                      </h4>
                      <p className="mt-1 text-xs leading-6 text-slate-400">
                        {factor.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Educational insights */}
        <div className="mt-20">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-blue-400">
                Knowledge & Education
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Explore crypto insights.
              </h3>
            </div>

            <p className="max-w-md text-sm leading-6 text-slate-400">
              Build a stronger foundation with essential concepts every
              digital asset participant should understand.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {insights.map((insight, index) => {
              const Icon = insight.icon;

              return (
                <motion.article
                  key={insight.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group flex flex-col rounded-2xl border border-white/[0.07] bg-[#101E32]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/25 hover:bg-[#13243B]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-slate-600">
                      / {insight.number}
                    </span>

                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${insight.background}`}
                    >
                      <Icon size={21} className={insight.color} />
                    </div>
                  </div>

                  <span className="mt-7 text-xs font-semibold uppercase tracking-wider text-blue-400">
                    {insight.category}
                  </span>

                  <h4 className="mt-3 text-lg font-semibold leading-7 text-white">
                    {insight.title}
                  </h4>

                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">
                    {insight.description}
                  </p>

                  <a
                    href={insight.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 border-t border-white/[0.07] pt-5 text-sm font-medium text-slate-300 transition-colors hover:text-blue-400"
                  >
                    {insight.linkLabel}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Trading principles */}
        <div className="mt-20 rounded-3xl border border-white/[0.07] bg-[#101E32]/60 p-6 sm:p-9">
          <div className="mb-9 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10">
              <BookOpen size={21} className="text-amber-300" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                Principles worth remembering.
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                A thoughtful approach to digital asset participation.
              </p>
            </div>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {tradingPrinciples.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-400/10">
                    <Icon size={19} className="text-blue-300" />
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

        {/* Disclaimer */}
        <div className="mt-8 flex gap-3 rounded-xl border border-amber-400/10 bg-amber-400/[0.035] p-5">
          <ShieldAlert
            size={19}
            className="mt-0.5 shrink-0 text-amber-300"
          />

          <p className="text-xs leading-6 text-slate-400">
            <span className="font-semibold text-slate-300">
              Important notice:{" "}
            </span>
            Market information and educational content are provided for
            general informational purposes only. Nothing on this platform
            constitutes financial or investment advice. Cryptocurrency
            investments involve significant risk, including the potential
            loss of your entire investment.
          </p>
        </div>

        {/* Closing CTA */}
        <div className="mt-16 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10">
            <Lightbulb size={23} className="text-blue-300" />
          </div>

          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Knowledge is part of your strategy.
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Stay curious, understand the risks, and make informed decisions
            throughout your digital asset journey.
          </p>

          <Link
            href="#markets"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#2979FF] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-500"
          >
            Explore Crypto Markets
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
