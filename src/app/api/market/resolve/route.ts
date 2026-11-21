import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const YAHOO_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  Accept: "application/json",
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get("q") || searchParams.get("query") || "").trim();

    if (!query) {
      return NextResponse.json(
        { success: false, error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD" },
        { status: 404 }
      );
    }

    const clean = query.replace(/^\$/, "");
    const res = await fetch(
      `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(clean)}&quotesCount=5`,
      { headers: YAHOO_HEADERS, next: { revalidate: 60 } }
    );

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD" },
        { status: 404 }
      );
    }

    const data = await res.json();
    const quotes = Array.isArray(data?.quotes) ? data.quotes : [];

    const preferred =
      quotes.find((q: any) => ["EQUITY", "CRYPTOCURRENCY", "ETF"].includes(q.quoteType)) ||
      quotes[0];

    if (!preferred || !preferred.symbol) {
      return NextResponse.json(
        { success: false, error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      symbol: preferred.symbol.toUpperCase(),
      name: preferred.shortname || preferred.longname || preferred.symbol,
      quoteType: preferred.quoteType || "EQUITY",
      exchange: preferred.exchange || "",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD" },
      { status: 404 }
    );
  }
}
