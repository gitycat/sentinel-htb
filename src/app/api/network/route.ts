import { NextResponse } from "next/server";
import { MOCK_NETWORK_DATA } from "@/data/mockData";
import { analyzePostTextsWithGemini } from "@/lib/gemini";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ticker = searchParams.get("ticker")?.toUpperCase() || "NXTC";
  const analyzeWithLLM = searchParams.get("analyzeWithLLM") === "true";

  const data = MOCK_NETWORK_DATA[ticker] || MOCK_NETWORK_DATA["NXTC"];

  let aiAnalysis = null;

  // Extract raw posts from the graph nodes
  const posts = data.nodes
    .filter((n) => n.sampleMessage)
    .map((n) => ({
      handle: n.handle,
      text: n.sampleMessage || "",
      timestampOffset: n.timestampBucket,
    }));

  if (analyzeWithLLM && posts.length > 0) {
    aiAnalysis = await analyzePostTextsWithGemini(posts, ticker);
  }

  return NextResponse.json({
    success: true,
    data,
    aiAnalysis,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { ticker = "NXTC", posts = [] } = body;

    let targetPosts = posts;

    // If no custom posts provided in payload, use the pre-seeded node messages
    if (!targetPosts || targetPosts.length === 0) {
      const graphData = MOCK_NETWORK_DATA[ticker] || MOCK_NETWORK_DATA["NXTC"];
      targetPosts = graphData.nodes
        .filter((n) => n.sampleMessage)
        .map((n) => ({
          handle: n.handle,
          text: n.sampleMessage || "",
          timestampOffset: n.timestampBucket,
        }));
    }

    const result = await analyzePostTextsWithGemini(targetPosts, ticker);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Failed to analyze posts with LLM",
      },
      { status: 500 }
    );
  }
}
