import { NextResponse } from "next/server";
import { MOCK_DOSSIERS, MOCK_TICKERS, MOCK_FORM4_FILINGS, MOCK_VOLUME_ANOMALIES } from "@/data/mockData";
import { synthesizeDossierNarrativeWithGemini } from "@/lib/gemini";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ticker = searchParams.get("ticker")?.toUpperCase() || "NXTC";
  const useLLM = searchParams.get("useLLM") === "true";

  const dossier = MOCK_DOSSIERS[ticker] || MOCK_DOSSIERS["NXTC"];
  const tickerInfo = MOCK_TICKERS.find((t) => t.symbol === ticker) || MOCK_TICKERS[0];

  let llmSynthesis = null;

  if (useLLM) {
    const filings = MOCK_FORM4_FILINGS.filter((f) => f.tickerSymbol === ticker);
    const anomalies = MOCK_VOLUME_ANOMALIES.filter((a) => a.tickerSymbol === ticker);

    llmSynthesis = await synthesizeDossierNarrativeWithGemini({
      ticker,
      targetEntity: dossier.targetEntity,
      botScore: tickerInfo.botProbabilityScore,
      sybilAccountCount: dossier.evidence.flaggedBotAccounts,
      anomalies: anomalies.map((a) => ({
        timestamp: a.timestamp,
        volume: a.volume,
        expectedVolume: a.expectedVolume,
        deviationMultiple: a.deviationMultiple,
      })),
      form4Filings: filings.map((f) => ({
        reportingOwner: f.reportingOwner,
        officerTitle: f.officerTitle,
        transactionDate: f.transactionDate,
        shares: f.shares,
        totalValue: f.totalValue,
      })),
    });
  }

  return NextResponse.json({
    success: true,
    data: dossier,
    llmSynthesis,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      ticker = "NXTC",
      targetEntity = "NextGen Therapeutics Corp",
      botScore = 94.2,
      sybilAccountCount = 38,
      anomalies = [],
      form4Filings = [],
    } = body;

    const filingsToUse =
      form4Filings.length > 0
        ? form4Filings
        : MOCK_FORM4_FILINGS.filter((f) => f.tickerSymbol === ticker);

    const anomaliesToUse =
      anomalies.length > 0
        ? anomalies
        : MOCK_VOLUME_ANOMALIES.filter((a) => a.tickerSymbol === ticker);

    const synthesis = await synthesizeDossierNarrativeWithGemini({
      ticker,
      targetEntity,
      botScore,
      sybilAccountCount,
      anomalies: anomaliesToUse,
      form4Filings: filingsToUse,
    });

    return NextResponse.json({
      success: true,
      data: synthesis,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Failed to synthesize dossier with LLM",
      },
      { status: 500 }
    );
  }
}
