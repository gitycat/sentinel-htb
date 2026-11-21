import { SqueezeRiskCalculation, ProxyHedgeRecommendation } from "@/types";

export function calculateSqueezeRisk(params: {
  ticker: string;
  price: number;
  borrowFeeRate: number; // e.g. 84.5%
  shortInterestPct: number; // e.g. 42.0%
  utilizationRate: number; // e.g. 98.5%
  daysToCover: number; // e.g. 6.8 days
  floatShares: number; // e.g. 2,400,000
  socialSpikePct?: number; // e.g. +750%
}): SqueezeRiskCalculation {
  const {
    ticker,
    price,
    borrowFeeRate,
    shortInterestPct,
    utilizationRate,
    daysToCover,
    floatShares,
    socialSpikePct = 100,
  } = params;

  // Composite Weighted Risk Model
  // 1. Borrow Fee component (30% weight) - 100% fee = full saturation
  const feeScore = Math.min(100, (borrowFeeRate / 100) * 100);

  // 2. Utilization component (25% weight) - >90% is critical
  const utilScore = Math.min(100, Math.max(0, utilizationRate));

  // 3. Short Interest % of Float component (25% weight) - >40% is critical
  const siScore = Math.min(100, (shortInterestPct / 40) * 100);

  // 4. Days To Cover component (10% weight) - >6 days is very high
  const dtcScore = Math.min(100, (daysToCover / 6) * 100);

  // 5. Illiquidity / Micro-float penalty (10% weight) - float < 5M adds squeeze vulnerability
  const floatPenalty = floatShares < 3000000 ? 100 : floatShares < 8000000 ? 60 : 20;

  // Calculate raw weighted squeeze score
  const rawScore =
    feeScore * 0.30 +
    utilScore * 0.25 +
    siScore * 0.25 +
    dtcScore * 0.10 +
    floatPenalty * 0.10;

  // Social velocity booster if active coordinated astroturfing detected
  const socialBooster = socialSpikePct > 300 ? 1.08 : 1.0;
  const squeezeRiskScore = Math.min(100, Math.round(rawScore * socialBooster * 10) / 10);

  // Determine Risk Tier
  let riskTier: SqueezeRiskCalculation["riskTier"] = "LOW";
  if (squeezeRiskScore >= 80) riskTier = "EXTREME_SQUEEZE";
  else if (squeezeRiskScore >= 60) riskTier = "HIGH_RISK";
  else if (squeezeRiskScore >= 40) riskTier = "MODERATE";

  const isHardToBorrow = borrowFeeRate > 20 || utilizationRate > 85;

  // Carry Cost calculations for $100,000 short notional
  const notional = 100000;
  const annualBorrowCostPer100k = Math.round(notional * (borrowFeeRate / 100));
  const monthlyBorrowCostPer100k = Math.round(annualBorrowCostPer100k / 12);
  const dailyBorrowCostPer100k = Math.round(annualBorrowCostPer100k / 360);

  // Forced buy-in inflection threshold (broker margin maintenance trigger)
  // Higher CTB and low float compresses the tolerance before broker recall
  const squeezeTolerancePct = Math.max(12, 50 - borrowFeeRate * 0.25);
  const marginCallInflectionPrice = Math.round(price * (1 + squeezeTolerancePct / 100) * 100) / 100;

  // Generate Safe Proxy Hedging Recommendations
  const hedgingRecommendations = generateProxyHedges({
    ticker,
    borrowFeeRate,
    price,
    squeezeRiskScore,
  });

  return {
    ticker,
    borrowFeeRate,
    shortInterestPct,
    utilizationRate,
    daysToCover,
    floatShares,
    squeezeRiskScore,
    isHardToBorrow,
    riskTier,
    dailyBorrowCostPer100k,
    monthlyBorrowCostPer100k,
    annualBorrowCostPer100k,
    marginCallInflectionPrice,
    currentPrice: price,
    hedgingRecommendations,
  };
}

function generateProxyHedges(params: {
  ticker: string;
  borrowFeeRate: number;
  price: number;
  squeezeRiskScore: number;
}): ProxyHedgeRecommendation[] {
  const { ticker, borrowFeeRate, price } = params;

  // Mapping ticker categories to realistic liquid proxy instruments
  let etfTicker = "IWM";
  let etfName = "iShares Russell 2000 ETF";
  let sectorBeta = 1.35;

  if (ticker.includes("BIO") || ticker === "NXTC") {
    etfTicker = "XBI";
    etfName = "SPDR S&P Biotech ETF";
    sectorBeta = 1.62;
  } else if (ticker.includes("MEM") || ticker === "MEMX") {
    etfTicker = "XRT";
    etfName = "SPDR S&P Retail ETF";
    sectorBeta = 1.45;
  } else if (ticker.includes("SOL") || ticker === "SOLR") {
    etfTicker = "TAN";
    etfName = "Invesco Solar ETF";
    sectorBeta = 1.55;
  }

  const putStrike = Math.floor(price * 0.95);
  const lowerStrike = Math.floor(price * 0.80);

  return [
    {
      type: "SECTOR_ETF",
      instrument: etfTicker,
      name: etfName,
      strategyName: `Short Correlated Sector Basket (${etfTicker})`,
      rationale: `Direct shorting of ${ticker} incurs ${borrowFeeRate}% annual borrow decay with extreme short-squeeze vulnerability. Shorting liquid sector ETF ${etfTicker} provides macro downside exposure with zero HTB locate fee (<0.3% CTB) and infinite liquidity.`,
      correlation: 0.84,
      hedgeRatio: Math.round(sectorBeta * 100) / 100,
      estimatedCarrySavingAnnualized: Math.max(0, borrowFeeRate - 0.3),
      maxRiskProfile: "Capped squeeze risk; highly liquid exit with no buy-in recall threats.",
      actionDetails: `Sell short $100k equivalent of ${etfTicker} at beta factor of ${sectorBeta.toFixed(2)}x.`,
    },
    {
      type: "OPTIONS_SYNTHETIC",
      instrument: `${ticker} Put Spreads`,
      name: "Defined-Risk Bear Put Spread",
      strategyName: `Buy ${putStrike}P / Sell ${lowerStrike}P Spread`,
      rationale: `Options eliminate the risk of broker-forced buy-ins, recall notices, and daily HTB carry decay. A bear put spread provides leveraged downside capture while capping max loss strictly to net premium paid.`,
      correlation: 0.92,
      hedgeRatio: 1.0,
      estimatedCarrySavingAnnualized: borrowFeeRate,
      maxRiskProfile: "Max loss 100% strictly capped to net debit; zero borrow fee.",
      actionDetails: `Buy 30-45 DTE $${putStrike} Put, Sell $${lowerStrike} Put. Immune to short squeezes.`,
    },
    {
      type: "PAIRS_TRADE",
      instrument: `Long Quality Peer / Short ${etfTicker}`,
      name: "Fundamental Dispersion Neutral Hedge",
      strategyName: "Market-Neutral Relative Value Hedge",
      rationale: `Isolates idiosyncratic weakness of ${ticker}'s fragile balance sheet while removing broad market market-maker short squeezes.`,
      correlation: 0.78,
      hedgeRatio: 0.85,
      estimatedCarrySavingAnnualized: Math.round(borrowFeeRate * 0.8),
      maxRiskProfile: "Market-neutral; eliminates systemic momentum surges.",
      actionDetails: `Long liquid large-cap sector benchmark / short high-beta ETF basket.`,
    },
  ];
}
