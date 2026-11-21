import { NextResponse } from "next/server";
import { getFallbackRadarAnalysis, analyzeCopyPastaWithGemini } from "@/lib/gemini";
import { MOCK_NETWORK_DATA } from "@/data/mockData";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ticker = searchParams.get("ticker")?.toUpperCase() || "NXTC";
  const useLLM = searchParams.get("useLLM") === "true";

  if (!useLLM) {
    const data = getFallbackRadarAnalysis(ticker);
    return NextResponse.json({
      success: true,
      data,
    });
  }

  // If useLLM is requested, extract posts and run dynamic copy-pasta analysis
  const graph = MOCK_NETWORK_DATA[ticker] || MOCK_NETWORK_DATA["NXTC"];
  const rawPosts = graph.nodes
    .filter((n) => n.sampleMessage)
    .map((n) => ({
      id: n.id,
      handle: n.handle,
      text: n.sampleMessage || "",
      timestamp: n.timestampBucket,
      followers: n.followers,
    }));

  const analysis = await analyzeCopyPastaWithGemini(rawPosts, ticker);

  return NextResponse.json({
    success: true,
    data: analysis,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { ticker = "NXTC", posts = [] } = body;

    let postsToScan = posts;
    if (!postsToScan || postsToScan.length === 0) {
      const graph = MOCK_NETWORK_DATA[ticker] || MOCK_NETWORK_DATA["NXTC"];
      postsToScan = graph.nodes
        .filter((n) => n.sampleMessage)
        .map((n) => ({
          id: n.id,
          handle: n.handle,
          text: n.sampleMessage || "",
          timestamp: n.timestampBucket,
          followers: n.followers,
        }));
    }

    const result = await analyzeCopyPastaWithGemini(postsToScan, ticker);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Failed to scan posts for copy-pasta",
      },
      { status: 500 }
    );
  }
}
