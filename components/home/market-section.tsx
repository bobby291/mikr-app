
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  RefreshCw,
} from "lucide-react";

type MarketAsset = {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number | null;
  total_volume: number;
  market_cap: number;
};

type ChartPoint = {
  timestamp: number;
  price: number;
};

const assets = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin" },
  { id: "ripple", symbol: "XRP", name: "XRP" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum" },
  { id: "solana", symbol: "SOL", name: "Solana" },
  { id: "stellar", symbol: "XLM", name: "Stellar" },
];

const ranges = [
  { label: "24H", days: "1" },
  { label: "7D", days: "7" },
  { label: "30D", days: "30" },
  { label: "90D", days: "90" },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 6 : 2,
  }).format(value);
}

function formatCompact(value: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatChartDate(timestamp: number, days: string) {
  const date = new Date(timestamp);

  if (days === "1") {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export default function MarketSection() {
  const [marketData, setMarketData] = useState<MarketAsset[]>([]);
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const [selectedAsset, setSelectedAsset] = useState("ripple");
  const [selectedRange, setSelectedRange] = useState("7");
  const [marketLoading, setMarketLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(true);
  const [marketError, setMarketError] = useState("");
  const [chartError, setChartError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const activeAsset = assets.find(
    (asset) => asset.id === selectedAsset
  )!;

  const activeMarket = marketData.find(
    (asset) => asset.id === selectedAsset
  );

  const refreshMarkets = useCallback(async () => {
    try {
      setMarketError("");

      const response = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ripple,ethereum,solana,stellar&order=market_cap_desc&per_page=5&page=1&sparkline=false&price_change_percentage=24h",
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("Market data is temporarily unavailable.");
      }

      const data: MarketAsset[] = await response.json();

      setMarketData(data);
      setLastUpdated(new Date());
    } catch (error) {
      setMarketError(
        error instanceof Error
          ? error.message
          : "Unable to load market data."
      );
    } finally {
      setMarketLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMarkets();

    const interval = setInterval(refreshMarkets, 60_000);

    return () => clearInterval(interval);
  }, [refreshMarkets]);

  useEffect(() => {
    let cancelled = false;

    async function loadChart() {
      setChartLoading(true);
      setChartError("");
      setChartData([]);

      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/${selectedAsset}/market_chart?vs_currency=usd&days=${selectedRange}`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Unable to load this asset's price history.");
        }

        const data = await response.json();

        const points: ChartPoint[] = data.prices.map(
          ([timestamp, price]: [number, number]) => ({
            timestamp,
            price,
          })
        );

        if (!cancelled) {
          setChartData(points);
        }
      } catch (error) {
        if (!cancelled) {
          setChartError(
            error instanceof Error
              ? error.message
              : "Chart data is unavailable."
          );
        }
      } finally {
        if (!cancelled) {
          setChartLoading(false);
        }
      }
    }

    loadChart();

    return () => {
      cancelled = true;
    };
  }, [selectedAsset, selectedRange]);

  const chartChange = useMemo(() => {
    if (chartData.length < 2) return null;

    const first = chartData[0].price;
    const last = chartData[chartData.length - 1].price;

    if (!first) return null;

    return ((last - first) / first) * 100;
  }, [chartData]);

  const chartIsPositive = (chartChange ?? 0) >= 0;

  return (
    <section id="markets" className="section-border relative overflow-hidden py-24">
      <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[110px]" />

      <div className="section-container relative">
        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#54b5ff]">
              <Activity size={15} />
              Live Crypto Market
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Markets at a <span className="gradient-text">glance.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Follow leading digital assets, monitor price movements
              and explore market trends from one place.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span
              className={`h-2 w-2 rounded-full ${
                marketData.length ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            {marketData.length ? "Market feed connected" : "Connecting to market feed"}
          </div>
        </div>

        {/* Market summary cards */}
        {marketError && (
          <div className="mb-6 flex flex-col gap-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-4 text-sm text-amber-200 sm:flex-row sm:items-center sm:justify-between">
            <p>{marketError} Please try refreshing shortly.</p>
            <button
              onClick={refreshMarkets}
              className="inline-flex items-center gap-2 font-semibold hover:text-white"
            >
              <RefreshCw size={14} />
              Retry
            </button>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {assets.map((asset) => {
            const market = marketData.find((item) => item.id === asset.id);
            const positive =
              (market?.price_change_percentage_24h ?? 0) >= 0;

            return (
              <button
                key={asset.id}
                onClick={() => setSelectedAsset(asset.id)}
                className={`blue-glow-hover rounded-2xl border p-5 text-left transition-all ${
                  selectedAsset === asset.id
                    ? "border-blue-400/50 bg-blue-500/[0.09]"
                    : "border-white/[0.08] bg-[#101e32]/70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-white">
                      {asset.symbol}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {asset.name}
                    </p>
                  </div>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[11px] font-bold text-[#54b5ff]">
                    {asset.symbol.slice(0, 1)}
                  </span>
                </div>

                <div className="mt-6">
                  {marketLoading && !market ? (
                    <div className="h-7 w-24 animate-pulse rounded bg-white/10" />
                  ) : (
                    <p className="text-lg font-bold tracking-tight text-white">
                      {market ? formatPrice(market.current_price) : "—"}
                    </p>
                  )}

                  <div className="mt-2 flex items-center gap-1.5 text-xs">
                    {market ? (
                      <>
                        {positive ? (
                          <ArrowUpRight
                            size={14}
                            className="text-emerald-400"
                          />
                        ) : (
                          <ArrowDownRight
                            size={14}
                            className="text-rose-400"
                          />
                        )}
                        <span
                          className={
                            positive ? "text-emerald-400" : "text-rose-400"
                          }
                        >
                          {market.price_change_percentage_24h?.toFixed(2) ?? "—"}%
                        </span>
                        <span className="text-slate-600">24h</span>
                      </>
                    ) : (
                      <span className="text-slate-500">
                        {marketLoading ? "Loading price..." : "Unavailable"}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main chart panel */}
        <div className="mt-7 overflow-hidden rounded-3xl border border-white/[0.09] bg-[#101e32]/75">
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.07] p-5 sm:p-7 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {activeAsset.name} / USD
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {activeMarket
                    ? formatPrice(activeMarket.current_price)
                    : "—"}
                </h3>

                {chartChange !== null && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      chartIsPositive
                        ? "bg-emerald-400/10 text-emerald-400"
                        : "bg-rose-400/10 text-rose-400"
                    }`}
                  >
                    {chartIsPositive ? (
                      <ArrowUpRight size={13} />
                    ) : (
                      <ArrowDownRight size={13} />
                    )}
                    {chartChange.toFixed(2)}%
                  </span>
                )}
              </div>

              <p className="mt-2 text-xs text-slate-500">
                {ranges.find((range) => range.days === selectedRange)?.label} price history
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.07] bg-[#08111f]/70 p-1">
              {ranges.map((range) => (
                <button
                  key={range.days}
                  onClick={() => setSelectedRange(range.days)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                    selectedRange === range.days
                      ? "bg-[#2979ff] text-white"
                      : "text-slate-500 hover:text-white"
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <BarChart3 size={15} className="text-[#54b5ff]" />
                Historical price chart
              </div>

              {lastUpdated && (
                <p className="text-[10px] text-slate-600">
                  Updated {lastUpdated.toLocaleTimeString()}
                </p>
              )}
            </div>

            <div className="h-[300px] w-full sm:h-[360px]">
              {chartLoading ? (
                <div className="flex h-full items-center justify-center">
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <RefreshCw size={17} className="animate-spin" />
                    Loading price history...
                  </div>
                </div>
              ) : chartError ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <p className="text-sm text-slate-400">{chartError}</p>
                  <button
                    onClick={() => setSelectedRange(selectedRange)}
                    className="text-xs font-semibold text-[#54b5ff] hover:text-white"
                  >
                    Try again
                  </button>
                </div>
              ) : chartData.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={chartData}
                    margin={{ top: 10, right: 8, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="marketGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#2979ff"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="95%"
                          stopColor="#2979ff"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="rgba(148,163,184,0.09)"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="timestamp"
                      tickFormatter={(value) =>
                        formatChartDate(value, selectedRange)
                      }
                      stroke="#475569"
                      tick={{ fill: "#64748b", fontSize: 10 }}
                      tickLine={false}
                      axisLine={false}
                      minTickGap={35}
                    />

                    <YAxis
                      orientation="right"
                      domain={["auto", "auto"]}
                      tickFormatter={(value) =>
                        `$${Number(value).toLocaleString("en-US", {
                          maximumFractionDigits: 2,
                        })}`
                      }
                      stroke="#475569"
                      tick={{ fill: "#64748b", fontSize: 10 }}
                      tickLine={false}
                      axisLine={false}
                      width={75}
                    />

                    <Tooltip
                      contentStyle={{
                        background: "#08111f",
                        border: "1px solid rgba(84,181,255,0.2)",
                        borderRadius: "12px",
                        color: "#fff",
                        fontSize: "12px",
                      }}
                      labelFormatter={(value) =>
                        new Date(Number(value)).toLocaleString()
                      }
                      formatter={(value) => [
                        formatPrice(Number(value)),
                        "Price",
                      ]}
                    />

                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke="#54b5ff"
                      strokeWidth={2}
                      fill="url(#marketGradient)"
                      activeDot={{
                        r: 5,
                        fill: "#54b5ff",
                        stroke: "#08111f",
                        strokeWidth: 2,
                      }}
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-slate-500">
                  No historical data available for this period.
                </div>
              )}
            </div>
          </div>

          {/* Market metrics */}
          <div className="grid grid-cols-1 border-t border-white/[0.07] sm:grid-cols-3">
            <div className="border-b border-white/[0.07] p-5 sm:border-b-0 sm:border-r">
              <p className="text-xs text-slate-500">Market capitalization</p>
              <p className="mt-2 text-lg font-bold text-white">
                {activeMarket
                  ? `$${formatCompact(activeMarket.market_cap)}`
                  : "—"}
              </p>
            </div>

            <div className="border-b border-white/[0.07] p-5 sm:border-b-0 sm:border-r">
              <p className="text-xs text-slate-500">24h trading volume</p>
              <p className="mt-2 text-lg font-bold text-white">
                {activeMarket
                  ? `$${formatCompact(activeMarket.total_volume)}`
                  : "—"}
              </p>
            </div>

            <div className="p-5">
              <p className="text-xs text-slate-500">24h price movement</p>
              <p
                className={`mt-2 text-lg font-bold ${
                  (activeMarket?.price_change_percentage_24h ?? 0) >= 0
                    ? "text-emerald-400"
                    : "text-rose-400"
                }`}
              >
                {activeMarket?.price_change_percentage_24h != null
                  ? `${activeMarket.price_change_percentage_24h.toFixed(2)}%`
                  : "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Attribution and disclaimer */}
        <div className="mt-5 flex flex-col justify-between gap-2 text-[11px] text-slate-600 sm:flex-row">
          <p>
            Market data provided by{" "}
            <a
              href="https://www.coingecko.com/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-[#54b5ff]"
            >
              CoinGecko
            </a>
            . Prices are indicative and may be delayed.
          </p>
          <p>Market information is educational, not investment advice.</p>
        </div>
      </div>
    </section>
  );
}
