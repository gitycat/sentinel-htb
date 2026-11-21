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

async function fetchChartData(symbol: string) {
  let url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=15m&range=1d`;
  let res = await fetch(url, { headers: YAHOO_HEADERS, next: { revalidate: 30 } });
  let json = res.ok ? await res.json() : null;
  let chartResult = json?.chart?.result?.[0];

  let isFiveDay = false;
  if (!chartResult || !Array.isArray(chartResult.timestamp) || chartResult.timestamp.length < 2) {
    url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=30m&range=5d`;
    res = await fetch(url, { headers: YAHOO_HEADERS, next: { revalidate: 60 } });
    json = res.ok ? await res.json() : null;
    chartResult = json?.chart?.result?.[0];
    isFiveDay = true;
  }

  if (!chartResult || !Array.isArray(chartResult.timestamp) || chartResult.timestamp.length === 0) {
    return null;
  }

  return { chartResult, isFiveDay };
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawQuery = (searchParams.get("symbol") || searchParams.get("q") || "").trim();

    if (!rawQuery) {
      return NextResponse.json(
        { success: false, error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD" },
        { status: 404 }
      );
    }

    let symbol = rawQuery.replace(/^\$/, "").toUpperCase();
    let companyName = symbol;

    let chartData = await fetchChartData(symbol);
    if (!chartData) {
      const resolved = await resolveSymbol(rawQuery);
      if (resolved) {
        symbol = resolved.symbol;
        companyName = resolved.name;
        chartData = await fetchChartData(symbol);
      }
    }

    if (!chartData) {
      return NextResponse.json(
        { success: false, error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD" },
        { status: 404 }
      );
    }

    const { chartResult, isFiveDay } = chartData;
    const meta = chartResult.meta || {};
    const timestamps: number[] = chartResult.timestamp || [];
    const quoteData = chartResult.indicators?.quote?.[0] || {};
    const opens: (number | null)[] = quoteData.open || [];
    const highs: (number | null)[] = quoteData.high || [];
    const lows: (number | null)[] = quoteData.low || [];
    const closes: (number | null)[] = quoteData.close || [];
    const volumes: (number | null)[] = quoteData.volume || [];

    const isCrypto =
      meta.instrumentType === "CRYPTOCURRENCY" ||
      symbol.includes("-USD") ||
      symbol.startsWith("BTC") ||
      symbol.startsWith("ETH");

    const timeFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone: isCrypto ? "UTC" : "America/New_York",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const dateFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone: isCrypto ? "UTC" : "America/New_York",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    let targetIndices: number[] = [];
    if (isFiveDay && !isCrypto && timestamps.length > 0) {
      const lastTs = timestamps[timestamps.length - 1];
      const lastDate = dateFormatter.format(new Date(lastTs * 1000));
      timestamps.forEach((ts, idx) => {
        if (dateFormatter.format(new Date(ts * 1000)) === lastDate) {
          targetIndices.push(idx);
        }
      });
      if (targetIndices.length < 2) {
        targetIndices = timestamps.map((_, i) => i);
      }
    } else {
      targetIndices = timestamps.map((_, i) => i);
    }

    const candles: any[] = [];
    let minLow = Infinity;
    let maxHigh = -Infinity;

    for (const idx of targetIndices) {
      const o = opens[idx];
      const h = highs[idx];
      const l = lows[idx];
      const c = closes[idx];
      const v = volumes[idx] || 0;
      const ts = timestamps[idx];

      if (
        o === null ||
        h === null ||
        l === null ||
        c === null ||
        typeof o !== "number" ||
        typeof c !== "number" ||
        isNaN(o) ||
        isNaN(c)
      ) {
        continue;
      }

      const openVal = parseFloat(o.toFixed(2));
      const highVal = parseFloat(h.toFixed(2));
      const lowVal = parseFloat(l.toFixed(2));
      const closeVal = parseFloat(c.toFixed(2));
      const volVal = Math.round(v);

      if (lowVal < minLow) minLow = lowVal;
      if (highVal > maxHigh) maxHigh = highVal;

      const timeStr = timeFormatter.format(new Date(ts * 1000));

      candles.push({
        time: timeStr,
        timestamp: ts,
        open: openVal,
        high: highVal,
        low: lowVal,
        close: closeVal,
        price: closeVal,
        volume: volVal,
        botVolume: volVal,
        ohlcRange: [lowVal, highVal],
        insiderDump: false,
        insiderDumping: false,
      });
    }

    if (candles.length === 0) {
      return NextResponse.json(
        { success: false, error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD" },
        { status: 404 }
      );
    }

    const currentPrice = Number(meta.regularMarketPrice || candles[candles.length - 1].close);
    const prevClose = Number(meta.chartPreviousClose || meta.previousClose || candles[0].open);
    const change24h =
      meta.regularMarketChangePercent !== undefined && typeof meta.regularMarketChangePercent === "number"
        ? parseFloat(meta.regularMarketChangePercent.toFixed(2))
        : prevClose > 0
        ? parseFloat((((currentPrice - prevClose) / prevClose) * 100).toFixed(2))
        : 0;

    const dayHigh = Number(meta.regularMarketDayHigh || maxHigh);
    const dayLow = Number(meta.regularMarketDayLow || minLow);
    const volume = Number(meta.regularMarketVolume || candles.reduce((acc, c) => acc + c.volume, 0));

    return NextResponse.json({
      success: true,
      symbol,
      name: meta.shortName || meta.longName || companyName,
      price: currentPrice,
      change24h,
      volume,
      dayHigh: parseFloat(dayHigh.toFixed(2)),
      dayLow: parseFloat(dayLow.toFixed(2)),
      previousClose: parseFloat(prevClose.toFixed(2)),
      source: "live",
      instrumentType: meta.instrumentType || (isCrypto ? "CRYPTOCURRENCY" : "EQUITY"),
      minLow: parseFloat(minLow.toFixed(2)),
      maxHigh: parseFloat(maxHigh.toFixed(2)),
      candles,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD" },
      { status: 404 }
    );
  }
}
