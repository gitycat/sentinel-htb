import { PrismaClient } from "@prisma/client";
import { MOCK_TICKERS, MOCK_FORM4_FILINGS, MOCK_DOSSIERS } from "../src/data/mockData";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding SentinelHTB database with realistic financial forensics scenarios...");

  // Clear existing
  await prisma.form4Filing.deleteMany();
  await prisma.socialNode.deleteMany();
  await prisma.volumeAnomaly.deleteMany();
  await prisma.ticker.deleteMany();
  await prisma.whistleblowerDossier.deleteMany();

  // Seed Tickers
  for (const t of MOCK_TICKERS) {
    await prisma.ticker.create({
      data: {
        symbol: t.symbol,
        name: t.name,
        sector: t.sector,
        price: t.price,
        change24h: t.change24h,
        marketCap: t.marketCap,
        floatShares: t.floatShares,
        avgVolume: t.avgVolume,
        currentVolume: t.currentVolume,
        volumeSurgeRatio: t.volumeSurgeRatio,
        socialSpikePct: t.socialSpikePct,
        shortInterestPct: t.shortInterestPct,
        daysToCover: t.daysToCover,
        borrowFeeRate: t.borrowFeeRate,
        utilizationRate: t.utilizationRate,
        botProbabilityScore: t.botProbabilityScore,
        riskLevel: t.riskLevel,
        flaggedReason: t.flaggedReason,
      },
    });
  }

  // Seed Form 4 Filings
  for (const f of MOCK_FORM4_FILINGS) {
    await prisma.form4Filing.create({
      data: {
        tickerSymbol: f.tickerSymbol,
        reportingOwner: f.reportingOwner,
        officerTitle: f.officerTitle,
        isDirector: f.isDirector,
        isTenPercentOwner: f.isTenPercentOwner,
        transactionDate: f.transactionDate,
        transactionCode: f.transactionCode,
        shares: f.shares,
        pricePerShare: f.pricePerShare,
        totalValue: f.totalValue,
        sharesOwnedFollowing: f.sharesOwnedFollowing,
      },
    });
  }

  // Seed Dossiers
  for (const [_, d] of Object.entries(MOCK_DOSSIERS)) {
    await prisma.whistleblowerDossier.create({
      data: {
        trackingNumber: d.trackingId,
        tickerSymbol: d.ticker,
        targetEntity: d.targetEntity,
        submissionDate: d.submissionDate,
        narrativeSummary: d.executiveSummary,
        allegedViolations: JSON.stringify(d.allegedViolations),
        estimatedSanctions: d.bountyEstimation.estimatedSanctionsHigh,
        estimatedBountyLow: d.bountyEstimation.estimatedBountyRange.low,
        estimatedBountyHigh: d.bountyEstimation.estimatedBountyRange.high,
      },
    });
  }

  console.log("Database seeded successfully with micro-caps, Sybil networks, and Form 4 filings.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
