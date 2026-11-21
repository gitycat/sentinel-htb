import { NextResponse } from "next/server";
import { MOCK_TICKERS } from "@/data/mockData";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.toUpperCase() || "";
  const risk = searchParams.get("risk")?.toUpperCase();
  const minBotScore = parseFloat(searchParams.get("minBotScore") || "0");

  let filtered = MOCK_TICKERS;

  if (search) {
    filtered = filtered.filter(
      (t) =>
        t.symbol.toUpperCase().includes(search) ||
        t.name.toUpperCase().includes(search) ||
        t.sector.toUpperCase().includes(search)
    );
  }

  if (risk && risk !== "ALL") {
    filtered = filtered.filter((t) => t.riskLevel.toUpperCase() === risk);
  }

  if (minBotScore > 0) {
    filtered = filtered.filter((t) => t.botProbabilityScore >= minBotScore);
  }

  return NextResponse.json({
    success: true,
    count: filtered.length,
    data: filtered,
  });
}
