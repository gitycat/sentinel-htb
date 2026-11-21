import { NextResponse } from "next/server";
import { LiveQuote } from "@/types";
import { MOCK_TICKERS } from "@/data/mockData";

export const dynamic = "force-dynamic";

const YAHOO_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  Accept: "application/json",
};

const quoteCache = new Map<string, { quote: LiveQuote; timestamp: number }>();
const CACHE_TTL_MS = 30 * 1000;

async function resolveSymbol(query: string): Promise<{ symbol: string; name: string } | null> {
  const clean = query.trim().toUpperCase().replace(/^\$/, "");
  try {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(clean)}&quotesCount=5`,
      { headers: YAHOO_HEADERS, next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const quotes = Array.isArray(data?.quotes) ? data.quotes : [];
    const preferred =
      quotes.find((q: any) => ["EQUITY", "CRYPTOCURRENCY", "ETF"].includes(q.quoteType)) ||
      quotes[0];
    if (!preferred || !preferred.symbol) return null;
    return {
      symbol: preferred.symbol.toUpperCase(),
      name: preferred.shortname || preferred.longname || preferred.symbol,
    };
  } catch {
    return null;
  }
}

async function fetchFromYahooFinance(symbol: string): Promise<LiveQuote | null> {
  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1d&range=1d`;
    const res = await fetch(url, { headers: YAHOO_HEADERS, next: { revalidate: 30 } });
    if (!res.ok) return null;
    const json = await res.json();
    const meta = json?.chart?.result?.[0]?.meta;
    if (!meta || typeof meta.regularMarketPrice !== "number" || meta.regularMarketPrice <= 0) {
      return null;
    }

    const price = Number(meta.regularMarketPrice);
    const prevClose = Number(meta.chartPreviousClose || meta.previousClose || price);
    const change24h =
      meta.regularMarketChangePercent !== undefined && typeof meta.regularMarketChangePercent === "number"
        ? parseFloat(meta.regularMarketChangePercent.toFixed(2))
        : prevClose > 0
        ? parseFloat((((price - prevClose) / prevClose) * 100).toFixed(2))
        : 0;

    const volume = Number(meta.regularMarketVolume || 0);
    const high = Number(meta.regularMarketDayHigh || meta.dayHigh || price);
    const low = Number(meta.regularMarketDayLow || meta.dayLow || price);
    const name = meta.shortName || meta.longName || symbol;

    return {
      symbol: symbol.toUpperCase(),
      name,
      price: parseFloat(price.toFixed(2)),
      change24h,
      volume,
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      previousClose: parseFloat(prevClose.toFixed(2)),
      source: "live",
      timestamp: Date.now(),
    };
  } catch {
    return null;
  }
}

async function resolveQuote(sym: string, allowMockFallback: boolean = false): Promise<LiveQuote | null> {
  const clean = sym.trim().toUpperCase().replace(/^\$/, "");

  const cached = quoteCache.get(clean);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.quote;
  }

  let quote = await fetchFromYahooFinance(clean);

  if (!quote) {
    const resolved = await resolveSymbol(sym);
    if (resolved) {
      quote = await fetchFromYahooFinance(resolved.symbol);
      if (quote && !quote.name) {
        quote.name = resolved.name;
      }
    }
  }

  if (quote) {
    quoteCache.set(quote.symbol, { quote, timestamp: Date.now() });
    return quote;
  }

  if (allowMockFallback) {
    const mockMatch = MOCK_TICKERS.find((t) => t.symbol.toUpperCase() === clean);
    if (mockMatch) {
      const mockQuote: LiveQuote = {
        symbol: mockMatch.symbol,
        name: mockMatch.name,
        price: mockMatch.price,
        change24h: mockMatch.change24h,
        volume: mockMatch.currentVolume,
        high: parseFloat((mockMatch.price * 1.05).toFixed(2)),
        low: parseFloat((mockMatch.price * 0.95).toFixed(2)),
        previousClose: mockMatch.price,
        source: "simulated",
        timestamp: Date.now(),
      };
      quoteCache.set(clean, { quote: mockQuote, timestamp: Date.now() });
      return mockQuote;
    }
  }

  return null;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get("symbol") || searchParams.get("q");
    const symbols = searchParams.get("symbols");

    if (symbols) {
      const symList = symbols
        .split(",")
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean);

      const quotePromises = symList.map((s) => resolveQuote(s, true));
      const results = await Promise.all(quotePromises);

      const quotesMap: Record<string, LiveQuote> = {};
      results.forEach((q) => {
        if (q) quotesMap[q.symbol] = q;
      });

      return NextResponse.json({
        success: true,
        count: Object.keys(quotesMap).length,
        quotes: quotesMap,
      });
    }

    if (symbol) {
      const quote = await resolveQuote(symbol, false);

      if (!quote) {
        return NextResponse.json(
          {
            success: false,
            error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD",
          },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        quote,
      });
    }

    const defaultSymbols = MOCK_TICKERS.map((t) => t.symbol);
    const results = await Promise.all(defaultSymbols.map((s) => resolveQuote(s, true)));
    const quotesMap: Record<string, LiveQuote> = {};
    results.forEach((q) => {
      if (q) quotesMap[q.symbol] = q;
    });

    return NextResponse.json({
      success: true,
      count: Object.keys(quotesMap).length,
      quotes: quotesMap,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD",
      },
      { status: 404 }
    );
  }
}
