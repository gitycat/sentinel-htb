import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const YAHOO_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  Accept: "application/json",
};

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

async function fetchQuoteData(symbol: string) {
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
      source: "live" as const,
      instrumentType: meta.instrumentType || "EQUITY",
      timestamp: Date.now(),
    };
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawQuery = (searchParams.get("symbol") || searchParams.get("q") || searchParams.get("query") || "").trim();

    if (!rawQuery) {
      return NextResponse.json(
        { success: false, error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD" },
        { status: 404 }
      );
    }

    let symbol = rawQuery.replace(/^\$/, "").toUpperCase();
    let quote = await fetchQuoteData(symbol);

    if (!quote) {
      const resolved = await resolveSymbol(rawQuery);
      if (resolved) {
        quote = await fetchQuoteData(resolved.symbol);
        if (quote && !quote.name) {
          quote.name = resolved.name;
        }
      }
    }

    if (!quote) {
      return NextResponse.json(
        { success: false, error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      quote,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD" },
      { status: 404 }
    );
  }
}
