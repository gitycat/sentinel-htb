import { NextResponse } from "next/server";
import { calculateSqueezeRisk } from "@/lib/riskEngine";
import { MOCK_TICKERS } from "@/data/mockData";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ticker = searchParams.get("ticker")?.toUpperCase() || "NXTC";

  const matched = MOCK_TICKERS.find((t) => t.symbol === ticker) || MOCK_TICKERS[0];

  const borrowFee = parseFloat(searchParams.get("borrowFee") || matched.borrowFeeRate.toString());
  const shortInterest = parseFloat(searchParams.get("shortInterest") || matched.shortInterestPct.toString());
  const utilization = parseFloat(searchParams.get("utilization") || matched.utilizationRate.toString());
  const daysToCover = parseFloat(searchParams.get("daysToCover") || matched.daysToCover.toString());
  const floatShares = parseFloat(searchParams.get("float") || matched.floatShares.toString());
  const price = parseFloat(searchParams.get("price") || matched.price.toString());

  const riskResult = calculateSqueezeRisk({
    ticker,
    price,
    borrowFeeRate: borrowFee,
    shortInterestPct: shortInterest,
    utilizationRate: utilization,
    daysToCover,
    floatShares,
    socialSpikePct: matched.socialSpikePct,
  });

  return NextResponse.json({
    success: true,
    data: riskResult,
  });
}
