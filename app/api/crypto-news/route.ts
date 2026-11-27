
import Parser from "rss-parser";
import { NextResponse } from "next/server";


const parser = new Parser();

const NEWS_SOURCES = [
  {
    name: "CoinDesk",
    url: "https://www.coindesk.com/arc/outboundfeeds/rss/",
  },
  {
    name: "Cointelegraph",
    url: "https://cointelegraph.com/rss",
  },
];

export interface CryptoNewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string | null;
  category: string;
}

function getCategory(title: string, description: string) {
  const text = `${title} ${description}`.toLowerCase();

  if (/xrp|ripple|xrpl|stellar|payments/.test(text)) {
    return "XRP & Payments";
  }

  if (/bitcoin|btc|halving|mining/.test(text)) {
    return "Bitcoin";
  }

  if (/ethereum|eth\b|solana|cardano|altcoin/.test(text)) {
    return "Altcoins";
  }

  if (/regulation|sec\b|law|court|government|policy/.test(text)) {
    return "Regulation";
  }

  if (/defi|dex|staking|stablecoin|tokeniz/.test(text)) {
    return "DeFi & Web3";
  }

  if (/exchange|trading|market|price|etf|investment/.test(text)) {
    return "Markets";
  }

  return "Blockchain";
}

function cleanDescription(value?: string) {
  if (!value) return "";

  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 240);
}

async function fetchSource(source: (typeof NEWS_SOURCES)[number]) {
  try {
    const response = await fetch(source.url, {
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml",
        "User-Agent": "BlockchainVault/1.0",
      },
      next: {
        revalidate: 900,
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      throw new Error(`Feed returned ${response.status}`);
    }

    const xml = await response.text();
    const feed = await parser.parseString(xml);

    return (feed.items ?? []).flatMap((item, index) => {
      const title = item.title?.trim();
      const rawUrl = item.link?.trim();

      if (!title || !rawUrl) return [];

      let articleUrl: URL;

      try {
        articleUrl = new URL(rawUrl);
      } catch {
        return [];
      }

      if (!["http:", "https:"].includes(articleUrl.protocol)) {
        return [];
      }

      const description = cleanDescription(
        item.contentSnippet || item.content || item.summary
      );

      const parsedDate = item.isoDate || item.pubDate;
      const timestamp = parsedDate ? new Date(parsedDate) : null;

      const publishedAt =
        timestamp && !Number.isNaN(timestamp.getTime())
          ? timestamp.toISOString()
          : null;

      return [
        {
          id: `${source.name}-${item.guid || articleUrl.href || index}`,
          title,
          description,
          url: articleUrl.href,
          source: source.name,
          publishedAt,
          category: getCategory(title, description),
        },
      ];
    });
  } catch (error) {
    console.error(`Crypto news feed error (${source.name}):`, error);
    return [];
  }
}

export async function GET() {
  const results = await Promise.all(
    NEWS_SOURCES.map((source) => fetchSource(source))
  );

  const articles = results
    .flat()
    .sort((a, b) => {
      if (!a.publishedAt) return 1;
      if (!b.publishedAt) return -1;

      return (
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime()
      );
    })
    .slice(0, 12);

  return NextResponse.json(
    {
      articles,
      updatedAt: new Date().toISOString(),
      sources: NEWS_SOURCES.map((source) => source.name),
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
      },
    }
  );
}
