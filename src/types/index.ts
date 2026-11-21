export type RiskLevel = "CRITICAL" | "ELEVATED" | "MODERATE" | "LOW";

export interface TickerData {
  id: string;
  symbol: string;
  name: string;
  sector: string;
  price: number;
  change24h: number;
  marketCap: number;
  floatShares: number;
  avgVolume: number;
  currentVolume: number;
  volumeSurgeRatio: number;
  socialSpikePct: number;
  shortInterestPct: number;
  daysToCover: number;
  borrowFeeRate: number; // Cost to Borrow % (Annualized)
  utilizationRate: number; // % of lendable shares currently borrowed
  botProbabilityScore: number; // 0 to 100
  riskLevel: RiskLevel;
  flaggedReason: string;
  isLiveFeed?: boolean;
  dayHigh?: number;
  dayLow?: number;
}

export interface LiveQuote {
  symbol: string;
  name?: string;
  price: number;
  change24h: number;
  volume: number;
  high?: number;
  low?: number;
  previousClose?: number;
  source: "live" | "simulated";
  timestamp: number;
}

export type ClusterType = "ORGANIC" | "BOT_SYNDICATE" | "AMPLIFIER_HUB";

export interface GraphNode {
  id: string;
  handle: string;
  cluster: ClusterType;
  followers: number;
  following: number;
  entropyScore: number; // Low = repetitive/templated
  accountAgeDays: number;
  botScore: number; // 0 - 100
  isMaster?: boolean;
  sampleMessage?: string;
  timestampBucket: "T-48h" | "T-24h" | "T-6h" | "T-0";
  // d3 simulation properties
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
}

export interface GraphLink {
  source: string | GraphNode;
  target: string | GraphNode;
  weight: number;
  syncLatencyMs: number; // latency between retweets/copy-pasta
  cluster: ClusterType;
}

export interface NetworkGraphData {
  ticker: string;
  nodes: GraphNode[];
  links: GraphLink[];
  summary: {
    totalAccounts: number;
    sybilAccountsCount: number;
    organicAccountsCount: number;
    centralityIndex: number;
    coordinationEntropy: number;
    peakCadencePostsPerSec: number;
  };
}

export interface Form4Transaction {
  id: string;
  tickerSymbol: string;
  reportingOwner: string;
  officerTitle: string;
  isDirector: boolean;
  isTenPercentOwner: boolean;
  transactionDate: string;
  transactionCode: "S" | "P" | "M"; // S=Sale, P=Purchase, M=Option Exercise
  shares: number;
  pricePerShare: number;
  totalValue: number;
  sharesOwnedFollowing: number;
}

export interface VolumeAnomalyEntry {
  id: string;
  tickerSymbol: string;
  timestamp: string;
  volume: number;
  expectedVolume: number;
  deviationMultiple: number;
  priceDislocationPct: number;
}

export interface ProxyHedgeRecommendation {
  type: "SECTOR_ETF" | "OPTIONS_SYNTHETIC" | "PAIRS_TRADE";
  instrument: string;
  name: string;
  strategyName: string;
  rationale: string;
  correlation: number;
  hedgeRatio: number;
  estimatedCarrySavingAnnualized: number;
  maxRiskProfile: string;
  actionDetails: string;
}

export interface SqueezeRiskCalculation {
  ticker: string;
  borrowFeeRate: number;
  shortInterestPct: number;
  utilizationRate: number;
  daysToCover: number;
  floatShares: number;
  squeezeRiskScore: number; // 0 - 100
  isHardToBorrow: boolean;
  riskTier: "EXTREME_SQUEEZE" | "HIGH_RISK" | "MODERATE" | "LOW";
  dailyBorrowCostPer100k: number;
  monthlyBorrowCostPer100k: number;
  annualBorrowCostPer100k: number;
  marginCallInflectionPrice: number;
  currentPrice: number;
  hedgingRecommendations: ProxyHedgeRecommendation[];
}

export interface WhistleblowerDossierData {
  trackingId: string;
  submissionDate: string;
  ticker: string;
  targetEntity: string;
  subjectJurisdiction: string;
  allegedViolations: {
    statute: string;
    description: string;
    severity: "CRITICAL" | "HIGH";
  }[];
  executiveSummary: string;
  evidence: {
    botClusterCount: number;
    flaggedBotAccounts: number;
    coordinationConfidence: number;
    synchronizedHashes: string[];
    anomalousVolumeSpikes: VolumeAnomalyEntry[];
    form4InsiderSalesTotal: number;
    form4Filings: Form4Transaction[];
  };
  bountyEstimation: {
    estimatedSanctionsLow: number;
    estimatedSanctionsHigh: number;
    minAwardPct: number; // 10%
    maxAwardPct: number; // 30%
    estimatedBountyRange: {
      low: number;
      high: number;
    };
  };
}
