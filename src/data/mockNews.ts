import { MOCK_TICKERS } from "./mockData";

export interface MacroPulseMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  status: "CRITICAL" | "HIGH" | "ELEVATED" | "NEUTRAL" | "CLEAN";
  description: string;
}

export interface EducationalBrief {
  id: string;
  title: string;
  tag: string;
  category: string;
  summary: string;
  keyMechanics: {
    step: string;
    description: string;
  }[];
  regulatoryContext: string;
  takeaway: string;
}

export interface NewsArticle {
  id: string;
  ticker: string;
  title: string;
  source: string;
  timestamp: string;
  summary: string;
  category: "ASTROTURF_PR" | "SEC_FILING" | "ORGANIC_NEWS" | "BORROW_DESK_ALERT";
  badgeLabel: string;
  badgeType: "astroturf" | "filing" | "organic" | "borrow";
  forensicNote: string;
  sentiment: "BEARISH_FRAUD" | "ARTIFICIAL_HYPE" | "NEUTRAL_REGULATORY" | "ORGANIC";
}

export interface TickerNewsProfile {
  symbol: string;
  name: string;
  sector: string;
  price: number;
  change24h: number;
  riskLevel: string;
  aiSummary: string;
  prVelocity: string;
  authenticityScore: number;
  syndicateMatchPct: number;
  articles: NewsArticle[];
}

export const MACRO_PULSE_METRICS: MacroPulseMetric[] = [
  {
    id: "m1",
    label: "Meme Stock Volatility Index",
    value: "EXTREME (88.4 / 100)",
    change: "+340% 7-Day Variance",
    status: "CRITICAL",
    description:
      "Micro-cap volatility index measuring abnormal intraday price ranges and social media mention bursts across high-beta equities.",
  },
  {
    id: "m2",
    label: "SEC Astroturfing Focus",
    value: "ACTIVE SCRUTINY",
    change: "Title 17 CFR § 240.10b-5",
    status: "CRITICAL",
    description:
      "Division of Enforcement taskforces actively tracking generative AI copy-pasta swarms and undisclosed promotional sponsorships.",
  },
  {
    id: "m3",
    label: "Avg Micro-Cap Borrow Fee",
    value: "86.4% Annualized",
    change: "+42.5% vs 30D Avg",
    status: "HIGH",
    description:
      "Weighted average annualized cost to borrow across tracked Hard-to-Borrow surveillance targets with sub-5M free floats.",
  },
  {
    id: "m4",
    label: "Sybil Bot Proliferation",
    value: "74.8% Swarm Ratio",
    change: "Telegram / Discord / X",
    status: "CRITICAL",
    description:
      "Proportion of social trading mentions originating from accounts registered under 45 days old utilizing templated messaging.",
  },
  {
    id: "m5",
    label: "Dark Pool Share of Volume",
    value: "66.2% Off-Exchange",
    change: "Trade Reporting Facilities",
    status: "ELEVATED",
    description:
      "Percentage of total trading volume executed via ATS and dark pools prior to consolidated tape print, masking true institutional inventory.",
  },
];

export const EDUCATIONAL_BRIEFS: EducationalBrief[] = [
  {
    id: "brief-1",
    title: "Why Micro-Cap Pump & Dumps Are Surging",
    tag: "Market Structure & Synthetic Liquidity",
    category: "Mechanics of Manipulation",
    summary:
      "Modern pump-and-dump operations have evolved from boiler rooms into algorithmic, AI-driven syndicates that weaponize sub-5M share floats and generative LLMs to create the illusion of genuine retail liquidity.",
    keyMechanics: [
      {
        step: "1. Supply Constriction",
        description:
          "Syndicates accumulate or borrow 60%–80% of an ultra-low float stock ($1M–$5M market cap) during illiquid pre-market hours, locking up sell liquidity.",
      },
      {
        step: "2. Generative Persona Swarms",
        description:
          "Disposable bot clusters deploy thousands of slightly paraphrased rumors across Discord, Telegram, and X claiming FDA fast-track approvals or secret AI supplier deals.",
      },
      {
        step: "3. Algorithm & Retail Chasing",
        description:
          "Momentum-chasing algorithmic scanners detect abnormal social volume and fire automated buy orders, driving the price up 50% to 150% within minutes.",
      },
      {
        step: "4. The Insider Exit Window",
        description:
          "Corporate insiders and syndicate coordinators liquidate their restricted Form 4 shares directly into the peak of retail buying volume, leaving late buyers trapped.",
      },
    ],
    regulatoryContext:
      "Manipulative schemes violate Section 10(b) of the Securities Exchange Act of 1934 and Rule 10b-5. Coordinated dissemination of false rumors with intent to liquidate constitutes market manipulation and fraud.",
    takeaway:
      "Never chase parabolic volume bursts on sub-5M float micro-caps without verifying official SEC Form 8-K filings on the EDGAR database.",
  },
  {
    id: "brief-2",
    title: "Regulatory Enforcement Updates & Form 4 Evasion",
    tag: "SEC & DOJ Surveillance Directives",
    category: "Enforcement Landscape",
    summary:
      "Federal regulators are accelerating automated forensic sweeps targeting digital syndicate organizers, undisclosed influencer promotions, and deliberate delays in SEC Form 4 insider reporting.",
    keyMechanics: [
      {
        step: "Statutory 2-Day Filing Violations",
        description:
          "Section 16(a) mandates insiders file Form 4 within two business days of a transaction. Bad actors intentionally delay filings until the pump has fully collapsed to hide liquidation.",
      },
      {
        step: "Digital Subpoenas for Chat Servers",
        description:
          "The SEC Division of Enforcement now routinely subpoenas Discord server channel histories, Telegram export dumps, and crypto wallet addresses linked to paid pump coordinators.",
      },
      {
        step: "Whistleblower Bounty Expansion",
        description:
          "Under the SEC Whistleblower Program (Form TCR), individuals who provide original forensic documentation that leads to successful enforcement can receive 10% to 30% of total monetary sanctions.",
      },
    ],
    regulatoryContext:
      "Recent DOJ litigation emphasizes that automated copy-pasta campaigns constitute criminal wire fraud (18 U.S.C. § 1343) in addition to civil securities violations.",
    takeaway:
      "Documenting identical timestamps between bot chatter bursts and Form 4 liquidation windows provides the strongest evidentiary basis for SEC TCR whistleblower submissions.",
  },
  {
    id: "brief-3",
    title: "Borrow Fee Surges Across Micro-Caps & The HTB Trap",
    tag: "Securities Lending & Short Squeeze Mechanics",
    category: "Short Seller Risk Engine",
    summary:
      "When micro-cap stocks enter Hard-to-Borrow (HTB) status, securities lending desks elevate borrow fees (Cost to Borrow / CTB) past 100% annually, creating catastrophic carry-cost drains and forced buy-in traps.",
    keyMechanics: [
      {
        step: "Carry Cost Bleed Formula",
        description:
          "Daily carry fee = (Position Value * CTB Rate) / 360. Holding a $100,000 short position at 142% CTB bleeds $394.44 every single calendar day, regardless of price movement.",
      },
      {
        step: "100% Utilization & Forced Buy-Ins",
        description:
          "When available borrow inventory hits 0 (100% utilization), lenders can issue recall notices. If the broker cannot locate new shares within 24 hours, the short seller is forcibly bought in at market price.",
      },
      {
        step: "Predatory Syndicate Weaponization",
        description:
          "Manipulation syndicates intentionally monitor borrow desks and push prices upward on high-CTB tickers, knowing short sellers will be forced by margin clerks to buy back shares at peak euphoria.",
      },
    ],
    regulatoryContext:
      "SEC Regulation SHO Rule 203(b)(1) requires broker-dealers to 'locate' borrowable shares prior to executing short sales, restricting naked shorting on HTB threshold securities.",
    takeaway:
      "Even if a micro-cap is an obvious fraudulent pump, shorting it while borrow fees exceed 80% with 100% utilization represents an extreme margin liquidation hazard.",
  },
];

export const TICKER_NEWS_PROFILES: Record<string, TickerNewsProfile> = {
  NXTC: {
    symbol: "NXTC",
    name: "NextGen Therapeutics Corp",
    sector: "Biotechnology / Clinical Oncology",
    price: 4.85,
    change24h: 78.4,
    riskLevel: "CRITICAL",
    aiSummary:
      "Extreme astroturfing campaign: 14 unverified PR wires disseminated within 15 minutes across secondary wire services claiming unannounced FDA Breakthrough Therapy designation. Coincided with $3.2M in corporate executive Form 4 share liquidations during peak volume.",
    prVelocity: "14 PRs / 15 mins",
    authenticityScore: 8,
    syndicateMatchPct: 96,
    articles: [
      {
        id: "nxtc-1",
        ticker: "NXTC",
        title: "NextGen Therapeutics Rumored in Late-Stage FDA Fast-Track Acquisition Talks",
        source: "BioTech-Pulse Wire Syndication",
        timestamp: "28 mins ago",
        summary:
          "Unverified blog reports claim NextGen Therapeutics has entered expedited discussions with a major multinational pharmaceutical company following alleged Phase 2 oncology trial data leaks.",
        category: "ASTROTURF_PR",
        badgeLabel: "Suspected Astroturf / Fake PR",
        badgeType: "astroturf",
        forensicNote:
          "Text matches template #42 disseminated across 500+ bot accounts on X and Discord within 4 seconds of opening bell.",
        sentiment: "ARTIFICIAL_HYPE",
      },
      {
        id: "nxtc-2",
        ticker: "NXTC",
        title: "SEC Form 4 Notice: CEO Arthur Vance Liquidates 450,000 Common Shares at $4.75",
        source: "SEC EDGAR Form 4 Filing",
        timestamp: "1 hour ago",
        summary:
          "Chief Executive Officer Arthur Vance reported the disposition of 450,000 common shares for gross proceeds of $2,137,500. Form 4 filed during midday trading peak.",
        category: "SEC_FILING",
        badgeLabel: "SEC Form 4 Filing Notice",
        badgeType: "filing",
        forensicNote:
          "Transaction executed at exact session high ($4.75), reducing CEO direct ownership by 68% prior to clinical data release.",
        sentiment: "BEARISH_FRAUD",
      },
      {
        id: "nxtc-3",
        ticker: "NXTC",
        title: "Securities Lending Desk: NXTC Borrow Fee Escalates to 88.5% with Zero Inventory",
        source: "Prime Brokerage HTB Monitor",
        timestamp: "2 hours ago",
        summary:
          "Institutional borrow desks report NXTC utilization has reached 99.4%, with annualized cost to borrow jumping from 24% to 88.5%. Short squeeze gamma trap active.",
        category: "BORROW_DESK_ALERT",
        badgeLabel: "Borrow Desk Alert",
        badgeType: "borrow",
        forensicNote:
          "Carry cost on a $100k short position is currently $245.83/day. Forced margin buy-ins highly probable.",
        sentiment: "NEUTRAL_REGULATORY",
      },
      {
        id: "nxtc-4",
        ticker: "NXTC",
        title: "Clinical Trial Data Discrepancy Flagged by Independent Biotech Researchers",
        source: "BioPharma Investigative Watch",
        timestamp: "4 hours ago",
        summary:
          "Academic researchers in immuno-oncology observe that patient enrollment cohort sizes reported in promotional releases exceed figures approved in the original FDA IND filing.",
        category: "ORGANIC_NEWS",
        badgeLabel: "Organic News / Investigative",
        badgeType: "organic",
        forensicNote:
          "Authentic journalistic investigation with independent scientific attribution, contradicting promotional PR wires.",
        sentiment: "BEARISH_FRAUD",
      },
    ],
  },
  MEMX: {
    symbol: "MEMX",
    name: "Meme Exchange Inc",
    sector: "Digital Media / Web3",
    price: 12.4,
    change24h: 114.5,
    riskLevel: "CRITICAL",
    aiSummary:
      "Predatory short squeeze campaign: Coordinated Telegram and Discord syndicates flooded social channels posting fabricated crypto exchange partnership memes every 2 seconds. Company Chairman liquidated 780,000 shares ($9.67M) directly into retail volume.",
    prVelocity: "22 PRs / 30 mins",
    authenticityScore: 4,
    syndicateMatchPct: 98,
    articles: [
      {
        id: "memx-1",
        ticker: "MEMX",
        title: "Meme Exchange Announces Speculative Web3 Liquidity Bridge Ahead of Token Launch",
        source: "CryptoNewswire Global Feed",
        timestamp: "18 mins ago",
        summary:
          "Promotional press release touts decentralized liquidity bridge with major crypto exchange. Filing does not contain audited contract addresses or regulatory approvals.",
        category: "ASTROTURF_PR",
        badgeLabel: "Suspected Astroturf / Fake PR",
        badgeType: "astroturf",
        forensicNote:
          "Identical promotional meme graphics posted synchronously across 14 Telegram trading syndicates within 12 seconds.",
        sentiment: "ARTIFICIAL_HYPE",
      },
      {
        id: "memx-2",
        ticker: "MEMX",
        title: "SEC Form 4: Board Chairman Dumps 780,000 Shares for $9.67M Total Proceeds",
        source: "SEC EDGAR Form 4 Filing",
        timestamp: "45 mins ago",
        summary:
          "Board Chairman executed full liquidation of exercisable stock options and common holdings at an average realized price of $12.40 during volume surge.",
        category: "SEC_FILING",
        badgeLabel: "SEC Form 4 Filing Notice",
        badgeType: "filing",
        forensicNote:
          "Disclosed disposition matches 100% of Chairman's non-restricted float holdings.",
        sentiment: "BEARISH_FRAUD",
      },
      {
        id: "memx-3",
        ticker: "MEMX",
        title: "Lending Desk Notice: 100% Float Utilization Reached; Borrow Fee Hits 142%",
        source: "Equity Borrow Risk Alert",
        timestamp: "1 hour ago",
        summary:
          "Every borrowable share of MEMX is currently on loan. Annualized borrow fee escalated to 142%, creating severe margin recall risks for short sellers.",
        category: "BORROW_DESK_ALERT",
        badgeLabel: "Borrow Desk Alert",
        badgeType: "borrow",
        forensicNote:
          "Daily carry cost exceeds $394 per $100k short position. Squeeze hazard is extreme.",
        sentiment: "NEUTRAL_REGULATORY",
      },
      {
        id: "memx-4",
        ticker: "MEMX",
        title: "Fintech Regulatory Analysts Warn of Coordinated Wash Trading on MEMX",
        source: "Capital Markets Integrity Watch",
        timestamp: "3 hours ago",
        summary:
          "Order book depth analysis reveals algorithmic pinging with repetitive 100-share buy limit orders executed between affiliated off-exchange accounts to paint the tape.",
        category: "ORGANIC_NEWS",
        badgeLabel: "Organic News / Investigative",
        badgeType: "organic",
        forensicNote:
          "High-frequency order-book entropy matches textbook wash-trading patterns under Section 9(a)(1).",
        sentiment: "BEARISH_FRAUD",
      },
    ],
  },
  NVAI: {
    symbol: "NVAI",
    name: "NeuroVision AI Robotics",
    sector: "Artificial Intelligence / Robotics",
    price: 18.2,
    change24h: 92.4,
    riskLevel: "CRITICAL",
    aiSummary:
      "Fabricated enterprise supply agreement: 620 newly created bot accounts flooded Discord and X posting fabricated GPU partnership claims every 3 seconds without corresponding Form 8-K filings. Corporate insiders liquidated $4.84M in stock.",
    prVelocity: "18 PRs / 20 mins",
    authenticityScore: 6,
    syndicateMatchPct: 97,
    articles: [
      {
        id: "nvai-1",
        ticker: "NVAI",
        title: "NeuroVision AI Reportedly Finalizing 10,000 Next-Gen GPU Cloud Cluster Deployment",
        source: "TechSpike Automated Wire",
        timestamp: "15 mins ago",
        summary:
          "Unattributed reports claim company has signed multi-million dollar GPU infrastructure deployment contract. No official 8-K filed with the SEC.",
        category: "ASTROTURF_PR",
        badgeLabel: "Suspected Astroturf / Fake PR",
        badgeType: "astroturf",
        forensicNote:
          "Syndicate deployed 620 bot accounts posting identical tweet templates containing unverified contract graphics.",
        sentiment: "ARTIFICIAL_HYPE",
      },
      {
        id: "nvai-2",
        ticker: "NVAI",
        title: "SEC Form 4: Executive VP Disposes of $4.84M in Restricted Stock Grants",
        source: "SEC EDGAR Form 4 Filing",
        timestamp: "1 hour ago",
        summary:
          "Executive Vice President reported open-market sale of 266,000 shares at $18.20 directly during morning volume surge.",
        category: "SEC_FILING",
        badgeLabel: "SEC Form 4 Filing Notice",
        badgeType: "filing",
        forensicNote:
          "Selling volume accounted for 8.4% of all retail trading volume during the 10:30 AM pump window.",
        sentiment: "BEARISH_FRAUD",
      },
      {
        id: "nvai-3",
        ticker: "NVAI",
        title: "Semiconductor Analysts Refute Alleged Supercomputer Supplier Partnership",
        source: "Silicon Watch Investigative Journal",
        timestamp: "2 hours ago",
        summary:
          "Hardware supply chain analysts confirm tier-1 GPU manufacturers have no purchase orders or distribution agreements with NeuroVision AI.",
        category: "ORGANIC_NEWS",
        badgeLabel: "Organic News / Investigative",
        badgeType: "organic",
        forensicNote:
          "Direct fact-check contradicting social hype wave. Authentic investigative source.",
        sentiment: "BEARISH_FRAUD",
      },
      {
        id: "nvai-4",
        ticker: "NVAI",
        title: "HTB Alert: NeuroVision Borrow Rate Explodes to 168% Annualized",
        source: "Prime Lending Telemetry",
        timestamp: "3 hours ago",
        summary:
          "Zero borrow inventory remains across major prime brokerage desks. Borrow fees have jumped to 168%/year ($466.67/day per $100k).",
        category: "BORROW_DESK_ALERT",
        badgeLabel: "Borrow Desk Alert",
        badgeType: "borrow",
        forensicNote:
          "Extreme carry cost makes maintaining short positions cost-prohibitive for retail traders.",
        sentiment: "NEUTRAL_REGULATORY",
      },
    ],
  },
  HASH: {
    symbol: "HASH",
    name: "HashCloud Mining Corp",
    sector: "Cryptocurrency Mining / Compute",
    price: 6.2,
    change24h: 68.5,
    riskLevel: "CRITICAL",
    aiSummary:
      "Offshore bot clusters fired synchronized buy signals across 14 crypto-trading channels within 5 seconds claiming unannounced geothermal compute contract. Managing Director liquidated 380,000 shares ($2.36M).",
    prVelocity: "16 PRs / 25 mins",
    authenticityScore: 11,
    syndicateMatchPct: 94,
    articles: [
      {
        id: "hash-1",
        ticker: "HASH",
        title: "HashCloud Mining Signs Definitive Letter of Intent for 200MW Geothermal Compute Facility",
        source: "MiningTech PR Dispatch",
        timestamp: "32 mins ago",
        summary:
          "Company claims LOI for 200MW clean energy compute infrastructure. Facility location and power purchase agreement counterparties omitted.",
        category: "ASTROTURF_PR",
        badgeLabel: "Suspected Astroturf / Fake PR",
        badgeType: "astroturf",
        forensicNote:
          "Press release distributed across secondary wire networks without concurrent regulatory Form 8-K.",
        sentiment: "ARTIFICIAL_HYPE",
      },
      {
        id: "hash-2",
        ticker: "HASH",
        title: "SEC Form 4 Notice: Managing Director Sells 380,000 Shares for $2.36M",
        source: "SEC EDGAR Form 4 Filing",
        timestamp: "1 hour ago",
        summary:
          "Managing Director executed open market dispositions of 380,000 common shares at $6.20 during session peak.",
        category: "SEC_FILING",
        badgeLabel: "SEC Form 4 Filing Notice",
        badgeType: "filing",
        forensicNote:
          "Form 4 reflects 100% liquidation of non-escrowed shares held by director.",
        sentiment: "BEARISH_FRAUD",
      },
      {
        id: "hash-3",
        ticker: "HASH",
        title: "Regional Grid Operator Confirms Zero Interconnection Filings for Alleged Mining Facility",
        source: "Energy Grid Independent Review",
        timestamp: "2 hours ago",
        summary:
          "Regional utility confirms no commercial interconnection queue applications have been filed by HashCloud or subsidiaries.",
        category: "ORGANIC_NEWS",
        badgeLabel: "Organic News / Investigative",
        badgeType: "organic",
        forensicNote:
          "Authoritative municipal utility confirmation debunking promotional energy claims.",
        sentiment: "BEARISH_FRAUD",
      },
    ],
  },
  IONX: {
    symbol: "IONX",
    name: "Ionix Energy Storage",
    sector: "Clean Energy / Battery Storage",
    price: 6.4,
    change24h: 58.2,
    riskLevel: "CRITICAL",
    aiSummary:
      "Synchronized bot cluster posted identical claims about an unannounced solid-state battery contract at 09:30 AM. CEO Arthur Vance liquidated 520,000 shares ($3.33M) at market open.",
    prVelocity: "12 PRs / 20 mins",
    authenticityScore: 14,
    syndicateMatchPct: 93,
    articles: [
      {
        id: "ionx-1",
        ticker: "IONX",
        title: "Ionix Storage Files Provisional Patent for High-Density Solid-State Micro-Cell Architecture",
        source: "CleanTech Innovation Wire",
        timestamp: "40 mins ago",
        summary:
          "Promotional release claims breakthrough 800 Wh/kg energy density. Independent laboratory validation data not provided.",
        category: "ASTROTURF_PR",
        badgeLabel: "Suspected Astroturf / Fake PR",
        badgeType: "astroturf",
        forensicNote:
          "Spammed by 280 automated accounts using identical hashtag grouping (#SolidStateBreakthrough #IONX).",
        sentiment: "ARTIFICIAL_HYPE",
      },
      {
        id: "ionx-2",
        ticker: "IONX",
        title: "SEC Form 4 Disclosure: Chief Executive Officer Liquidates 520,000 Shares",
        source: "SEC EDGAR Form 4 Filing",
        timestamp: "1 hour ago",
        summary:
          "Chief Executive Officer executed sale of 520,000 common shares for gross proceeds of $3,328,000.",
        category: "SEC_FILING",
        badgeLabel: "SEC Form 4 Filing Notice",
        badgeType: "filing",
        forensicNote:
          "Sale executed directly into the 17x morning volume surge.",
        sentiment: "BEARISH_FRAUD",
      },
      {
        id: "ionx-3",
        ticker: "IONX",
        title: "Battery Technology Review Rates Ionix Energy Density Claims as Physically Implausible",
        source: "Advanced Energy Storage Journal",
        timestamp: "3 hours ago",
        summary:
          "Materials science peer review questions stability of alleged anode chemistry without pressurized thermal cooling.",
        category: "ORGANIC_NEWS",
        badgeLabel: "Organic News / Investigative",
        badgeType: "organic",
        forensicNote:
          "Legitimate scientific peer evaluation refuting claims in promotional PR.",
        sentiment: "BEARISH_FRAUD",
      },
    ],
  },
  MSFT: {
    symbol: "MSFT",
    name: "Microsoft Corporation",
    sector: "Technology / Enterprise Software",
    price: 428.5,
    change24h: 1.2,
    riskLevel: "LOW",
    aiSummary:
      "Clean institutional disclosure baseline: Verified SEC Form 8-K and 10-Q press releases with authentic Wall Street analyst consensus. Zero astroturfing or bot syndicate manipulation detected.",
    prVelocity: "1 PR / quarterly cycle",
    authenticityScore: 98,
    syndicateMatchPct: 2,
    articles: [
      {
        id: "msft-1",
        ticker: "MSFT",
        title: "Microsoft Cloud and AI Infrastructure Expansion Drives Q3 Enterprise Revenue Growth",
        source: "PR Newswire / Official Corporate Press Office",
        timestamp: "2 hours ago",
        summary:
          "Official corporate release detailing enterprise Azure revenue growth and global capital expenditure deployments for generative AI infrastructure.",
        category: "ORGANIC_NEWS",
        badgeLabel: "Organic News / Official 8-K",
        badgeType: "organic",
        forensicNote:
          "Verified SEC Form 8-K filing on EDGAR with audited corporate financial statements and executive signatures.",
        sentiment: "ORGANIC",
      },
      {
        id: "msft-2",
        ticker: "MSFT",
        title: "SEC Form 4 Notice: Pre-Scheduled 10b5-1 Routine Executive Share Plan Execution",
        source: "SEC EDGAR Form 4 Filing",
        timestamp: "5 hours ago",
        summary:
          "Executive Vice President reported planned disposition of 12,000 shares executed pursuant to a pre-established Rule 10b5-1 trading plan adopted in 2025.",
        category: "SEC_FILING",
        badgeLabel: "SEC Form 4 Filing Notice",
        badgeType: "filing",
        forensicNote:
          "Standard compliance disclosure with 10b5-1 verification and zero correlation to social media bursts.",
        sentiment: "NEUTRAL_REGULATORY",
      },
      {
        id: "msft-3",
        ticker: "MSFT",
        title: "Wall Street Research Consensus: Overweight Rating Maintained with Deep Institutional Liquidity",
        source: "Bloomberg Institutional Terminal",
        timestamp: "7 hours ago",
        summary:
          "Consensus research notes deep institutional order books and minimal volatility impact across large-cap tech equities.",
        category: "ORGANIC_NEWS",
        badgeLabel: "Wall Street Research",
        badgeType: "organic",
        forensicNote:
          "Distributed through accredited financial terminals with full analyst certification and regulatory disclosures.",
        sentiment: "ORGANIC",
      },
      {
        id: "msft-4",
        ticker: "MSFT",
        title: "Securities Lending Desk: MSFT Borrow Availability Plentiful (> 99%) at 0.25% CTB",
        source: "Global Custody Lending Feed",
        timestamp: "9 hours ago",
        summary:
          "Ample institutional share inventory with annualized borrow fees at 0.25%. Zero short squeeze mechanics observed.",
        category: "BORROW_DESK_ALERT",
        badgeLabel: "Borrow Desk Benchmark",
        badgeType: "borrow",
        forensicNote:
          "Liquid institutional baseline. Natural price discovery across all venues.",
        sentiment: "NEUTRAL_REGULATORY",
      },
    ],
  },
};

/**
 * Fallback generator for tickers not explicitly mapped above
 */
export function getTickerNewsProfile(symbol: string): TickerNewsProfile {
  const cleanSymbol = symbol.toUpperCase().replace(/^\$/, "");
  if (TICKER_NEWS_PROFILES[cleanSymbol]) {
    return TICKER_NEWS_PROFILES[cleanSymbol];
  }

  // Find ticker data in MOCK_TICKERS
  const ticker = MOCK_TICKERS.find((t) => t.symbol === cleanSymbol);
  const name = ticker ? ticker.name : `${cleanSymbol} Technologies Inc.`;
  const sector = ticker ? ticker.sector : "Micro-Cap Speculative Equity";
  const price = ticker ? ticker.price : 5.25;
  const change24h = ticker ? ticker.change24h : 18.5;
  const isSafe = ticker ? ticker.riskLevel === "LOW" : false;
  const isCritical = ticker ? ticker.riskLevel === "CRITICAL" : true;

  if (isSafe) {
    return {
      symbol: cleanSymbol,
      name,
      sector,
      price,
      change24h,
      riskLevel: "LOW",
      aiSummary: `Standard institutional communication pattern for $${cleanSymbol}. Official press releases match SEC EDGAR Form 8-K filings with legitimate Wall Street research coverage. Zero astroturfing detected.`,
      prVelocity: "1 PR / monthly cycle",
      authenticityScore: 95,
      syndicateMatchPct: 3,
      articles: [
        {
          id: `${cleanSymbol.toLowerCase()}-1`,
          ticker: cleanSymbol,
          title: `${name} Reports Quarterly Financial Operating Results`,
          source: "Official BusinessWire Press Office",
          timestamp: "2 hours ago",
          summary: `Company issued formal quarterly earnings update and management discussion compliant with SEC Regulation FD guidelines.`,
          category: "ORGANIC_NEWS",
          badgeLabel: "Organic News / Official 8-K",
          badgeType: "organic",
          forensicNote: "Verified EDGAR filing with authenticated corporate officers.",
          sentiment: "ORGANIC",
        },
        {
          id: `${cleanSymbol.toLowerCase()}-2`,
          ticker: cleanSymbol,
          title: `SEC Form 4 Filing: Pre-Arranged Rule 10b5-1 Executive Option Exercise`,
          source: "SEC EDGAR Form 4 Filing",
          timestamp: "6 hours ago",
          summary: `Corporate officer executed routine pre-scheduled options exercise with zero abnormal market timing.`,
          category: "SEC_FILING",
          badgeLabel: "SEC Form 4 Filing Notice",
          badgeType: "filing",
          forensicNote: "Pre-scheduled trading plan filed 6+ months in advance.",
          sentiment: "NEUTRAL_REGULATORY",
        },
        {
          id: `${cleanSymbol.toLowerCase()}-3`,
          ticker: cleanSymbol,
          title: `Securities Lending Desk: Stable Borrow Supply (> 95%) at 0.35% Annualized`,
          source: "Custody Lending Report",
          timestamp: "8 hours ago",
          summary: `Ample borrow inventory available across major prime brokerages with zero squeeze hazard.`,
          category: "BORROW_DESK_ALERT",
          badgeLabel: "Borrow Desk Benchmark",
          badgeType: "borrow",
          forensicNote: "Deep institutional liquidity baseline.",
          sentiment: "NEUTRAL_REGULATORY",
        },
      ],
    };
  }

  // Critical or Elevated risk fallback
  return {
    symbol: cleanSymbol,
    name,
    sector,
    price,
    change24h,
    riskLevel: isCritical ? "CRITICAL" : "ELEVATED",
    aiSummary: `Suspicious news distribution detected for $${cleanSymbol}: Multiple unverified PR wires published within rapid succession across secondary news aggregators. Coordinated bot accounts observed promoting identical promotional templates.`,
    prVelocity: "8 PRs / 25 mins",
    authenticityScore: isCritical ? 9 : 35,
    syndicateMatchPct: isCritical ? 94 : 68,
    articles: [
      {
        id: `${cleanSymbol.toLowerCase()}-1`,
        ticker: cleanSymbol,
        title: `${name} Announces Speculative Commercial Partnership Ahead of Scheduled Earnings`,
        source: "MicroCap Wire Syndication",
        timestamp: "22 mins ago",
        summary: `Unverified promotional release claims strategic corporate partnership. Crucial contractual terms, counterparties, and financial guarantees omitted.`,
        category: "ASTROTURF_PR",
        badgeLabel: "Suspected Astroturf / Fake PR",
        badgeType: "astroturf",
        forensicNote:
          "Synchronously distributed across automated trading channels with template entropy below 0.16.",
        sentiment: "ARTIFICIAL_HYPE",
      },
      {
        id: `${cleanSymbol.toLowerCase()}-2`,
        ticker: cleanSymbol,
        title: `SEC Form 4: Corporate Officer Liquidates Significant Equity Holdings`,
        source: "SEC EDGAR Form 4 Filing",
        timestamp: "1 hour ago",
        summary: `Corporate insider disclosed open-market disposition of common shares during the current morning trading volume burst.`,
        category: "SEC_FILING",
        badgeLabel: "SEC Form 4 Filing Notice",
        badgeType: "filing",
        forensicNote: "Disclosed sale coincides directly with peak social chatter volume.",
        sentiment: "BEARISH_FRAUD",
      },
      {
        id: `${cleanSymbol.toLowerCase()}-3`,
        ticker: cleanSymbol,
        title: `Securities Lending Alert: ${cleanSymbol} Borrow Rate Surges Past 65% Annualized`,
        source: "Equity Borrow Desk Telemetry",
        timestamp: "3 hours ago",
        summary: `Short borrow inventory constricted to critical levels. Daily carry fee escalating significantly for short position holders.`,
        category: "BORROW_DESK_ALERT",
        badgeLabel: "Borrow Desk Alert",
        badgeType: "borrow",
        forensicNote: `Extreme carry cost and restricted float create immediate squeeze trap dynamics.`,
        sentiment: "NEUTRAL_REGULATORY",
      },
    ],
  };
}
