
"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bitcoin,
  CalendarDays,
  CircleAlert,
  ExternalLink,
  Newspaper,
  RefreshCw,
  Rss,
  Sparkles,
} from "lucide-react";

interface CryptoNewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string | null;
  category: string;
}

interface NewsResponse {
  articles: CryptoNewsArticle[];
  updatedAt: string;
  sources: string[];
}

const categories = [
  "All News",
  "Bitcoin",
  "XRP & Payments",
  "Markets",
  "Regulation",
  "DeFi & Web3",
  "Altcoins",
  "Blockchain",
];

function formatDate(date: string | null) {
  if (!date) return "Date unavailable";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export default function NewsSection() {
  const [articles, setArticles] = useState<CryptoNewsArticle[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All News");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadNews() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("/api/crypto-news", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to retrieve crypto news.");
        }

        const data: NewsResponse = await response.json();

        setArticles(data.articles ?? []);
        setUpdatedAt(data.updatedAt ?? null);

        if (!data.articles?.length) {
          setError(
            "No articles are available right now. Please try again shortly."
          );
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          "We couldn't load the latest crypto headlines. Please try again."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadNews();

    return () => controller.abort();
  }, [refreshKey]);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "All News") return articles;

    return articles.filter(
      (article) => article.category === selectedCategory
    );
  }, [articles, selectedCategory]);

  const featuredArticle = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);

  return (
    <section
      id="news"
      className="section-border relative overflow-hidden py-24 sm:py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-500/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/[0.07] blur-[120px]" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-sm font-medium text-blue-300"
            >
              <Newspaper size={15} />
              Blockchain & Crypto News
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Stay informed.
              <span className="gradient-text"> Stay ahead.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 max-w-xl text-base leading-8 text-slate-400"
            >
              Follow the latest developments across digital assets,
              blockchain technology, institutional adoption, regulation,
              and the global crypto ecosystem.
            </motion.p>
          </div>

          <button
            type="button"
            onClick={() => setRefreshKey((current) => current + 1)}
            disabled={loading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-blue-400/30 hover:bg-blue-400/[0.07] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh News
          </button>
        </div>

        {/* News source information */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#101E32]/60 px-4 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              News feed
            </span>

            <span className="h-4 w-px bg-white/10" />

            <span className="text-xs text-slate-400">
              CoinDesk
            </span>

            <span className="text-xs text-slate-600">•</span>

            <span className="text-xs text-slate-400">
              Cointelegraph
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Rss size={14} />
            {updatedAt
              ? `Feed checked ${formatDate(updatedAt)}`
              : "Waiting for news feed"}
          </div>
        </div>

        {/* Category filters */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                selectedCategory === category
                  ? "border-blue-400/40 bg-blue-500/15 text-blue-300"
                  : "border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading state */}
        {loading && articles.length === 0 && (
          <div className="grid gap-5 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-white/[0.07] bg-[#101E32]/70 p-6"
              >
                <div className="h-4 w-24 rounded bg-white/10" />
                <div className="mt-8 h-6 w-full rounded bg-white/10" />
                <div className="mt-3 h-6 w-4/5 rounded bg-white/10" />
                <div className="mt-8 h-3 w-full rounded bg-white/[0.06]" />
                <div className="mt-3 h-3 w-2/3 rounded bg-white/[0.06]" />
              </div>
            ))}
          </div>
        )}

        {/* Error / empty state */}
        {!loading && articles.length === 0 && (
          <div className="rounded-2xl border border-white/[0.08] bg-[#101E32]/70 px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10">
              <CircleAlert size={25} className="text-amber-300" />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-white">
              News temporarily unavailable
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              {error ||
                "There are no articles available at the moment."}
            </p>

            <button
              type="button"
              onClick={() => setRefreshKey((current) => current + 1)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#2979FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Try again
              <RefreshCw size={15} />
            </button>
          </div>
        )}

        {/* No matching category */}
        {!loading &&
          articles.length > 0 &&
          filteredArticles.length === 0 && (
            <div className="rounded-2xl border border-white/[0.07] bg-[#101E32]/60 px-6 py-12 text-center">
              <Newspaper
                size={28}
                className="mx-auto text-slate-500"
              />
              <h3 className="mt-4 font-semibold text-white">
                No articles in this category
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Try another category to explore more headlines.
              </p>
            </div>
          )}

        {/* Featured article */}
        {!loading && featuredArticle && (
          <motion.a
            key={featuredArticle.id}
            href={featuredArticle.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative mb-6 block overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#142B49] via-[#101F35] to-[#0D192B] p-7 transition-all duration-300 hover:border-blue-400/40 sm:p-10"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-blue-300">
                    Featured Story
                  </span>

                  <span className="text-xs text-slate-400">
                    {featuredArticle.category}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-bold leading-tight text-white transition-colors group-hover:text-blue-200 sm:text-3xl lg:text-4xl">
                  {featuredArticle.title}
                </h3>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                  {featuredArticle.description ||
                    "Read the original report for more details and context."}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span className="font-semibold text-blue-300">
                    {featuredArticle.source}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <CalendarDays size={14} />
                    {formatDate(featuredArticle.publishedAt)}
                  </span>
                </div>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10 transition-all group-hover:bg-blue-400/20 lg:h-16 lg:w-16">
                <ArrowUpRight
                  size={28}
                  className="text-blue-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </div>
          </motion.a>
        )}

        {/* Remaining articles */}
        {!loading && remainingArticles.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {remainingArticles.map((article, index) => (
              <motion.a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group flex flex-col rounded-2xl border border-white/[0.07] bg-[#101E32]/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/25 hover:bg-[#13243B]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-blue-400/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-blue-300">
                    {article.category}
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-slate-500 transition-colors group-hover:text-blue-400"
                  />
                </div>

                <h4 className="mt-6 flex-1 text-lg font-semibold leading-7 text-white transition-colors group-hover:text-blue-200">
                  {article.title}
                </h4>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
                  {article.description ||
                    "Read the original report for more information."}
                </p>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <span className="text-xs font-semibold text-slate-300">
                    {article.source}
                  </span>

                  <span className="text-xs text-slate-500">
                    {formatDate(article.publishedAt)}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {/* Footer */}
        {!loading && articles.length > 0 && (
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-7 sm:flex-row">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Sparkles size={14} className="text-blue-400" />
              Showing {filteredArticles.length} of {articles.length} available
              articles
            </div>

            <a
              href="https://www.coindesk.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
            >
              Visit CoinDesk
              <ExternalLink size={15} />
            </a>
          </div>
        )}

        {/* Attribution and disclaimer */}
        <div className="mt-8 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
          <p className="text-xs leading-6 text-slate-500">
            News headlines and summaries are sourced from their respective
            publishers. Articles open on the original publisher's website.
            Blockchain Vault does not claim ownership of third-party
            reporting. News content is provided for informational purposes
            and should not be treated as investment advice.
          </p>
        </div>
      </div>
    </section>
  );
}
