# SentinelHTB: Institutional Market Manipulation Detection & Risk Engine

An institutional-grade market manipulation surveillance platform featuring the **Bot-Sync Timeline & Copy-Pasta Scanner**, Hard-to-Borrow (HTB) risk engine, and automated SEC Form TCR whistleblower dossier generator, powered by **Google Gemini LLM agentic capabilities**.

---

## Technical Stack & Architecture

- **Framework**: Next.js 14 (App Router) with TypeScript
- **Styling & UI**: Tailwind CSS, Lucide Icons, Dark-mode terminal/Bloomberg-style aesthetic (`#06090e`, emerald `#10b981`, amber `#f59e0b`, crimson `#ef4444`, monospace typography)
- **Visualizations**: Time-series dual-bar chart comparing organic vs. synchronized bot volume spikes
- **LLM Agentic Engine**: Google Gemini API integration ([`src/lib/gemini.ts`](./src/lib/gemini.ts)) for raw social post text analysis, exact copy-pasta phrase extraction with red highlighting, and SEC Form TCR forensic narrative synthesis
- **Database & Data Layer**: SQLite with Prisma ORM pre-seeded with realistic financial scenarios (micro-cap pump-and-dumps, coordinated bot networks, SEC Form 4 insider transactions)

---

## Core Features & Modules

### 1. Bot-Sync Timeline & Copy-Pasta Scanner (`/bot-radar`)
- **The Sync Timeline**:
  - Compares an **Organic Chatter Timeline** (dispersed, natural curve over trading hours) versus a **Coordinated Bot Timeline** (massive single-timestamp volume spikes).
  - Hover tooltips showing exact post breakdown at every time interval.
- **The Copy-Pasta Feed**:
  - Displays intercepted suspicious posts.
  - **Identical, copy-pasted phrases across different accounts are visually highlighted in red**, visually proving scripted manipulation to non-technical users.
  - Script template filtering and bot vs. organic investor tabs.
- **The Coordination Score HUD**:
  - Clear **Coordination Score (0–100%)** combining timestamp clustering and text overlap ratios.
  - Plain-English verdict banner with one-click referral to the SEC Whistleblower Dossier.

### 2. Live Detection Dashboard (`/dashboard`)
- **Key Metric HUD Banners**:
  - `Active Monitored Tickers`: 1,420 micro/small caps tracked tick-by-tick.
  - `Flagged Coordinated Campaigns`: 18 active syndicates.
  - `High-Risk Alerts`: Critical squeeze & dump alerts.
  - `Estimated Disruption Value`: $428.4M illicit volume / capital at risk.
- **Interactive Suspect Tickers Data Feed Table**:
  - Pre-seeded with **18 diverse securities** spanning High-Risk pump-and-dumps (AI, Crypto-mining, EV batteries), Moderate-Risk suspicious clustering, and Low-Risk organic benchmarks.
  - Built-in pagination with configurable rows-per-page (8, 12, 18), page jump controls, and auto-resetting navigation.
  - Expandable row accordion revealing deep metrics (Days to Cover, Share Utilization, Baseline Volume, Daily Carry Cost), Gemini AI forensic briefs, and one-click contextual action routing.

### 3. Hard-to-Borrow (HTB) Risk Engine Calculator (`/risk-engine`)
- **Interactive Squeeze & Borrow Calculations**:
  - Real-time **Short Squeeze Risk Score (0–100)** with tiered safety badges.
  - **Daily, Monthly, and Annualized Carry Decay Cost** on custom notional positions.
  - **Forced Liquidation Trigger Price**: Inflection price where broker margin calls trigger short buy-in cascades.
- **Safe Proxy Hedging Recommendation Engine**:
  - Recommends Sector ETF Shorts (e.g. `$XBI`, `$XRT`), defined-risk Bear Put Spreads, and market-neutral pair trades to replace unhedged direct shorting.

### 4. Automated SEC Whistleblower Dossier Generator (`/dossier`)
- **Court-Ready SEC Form TCR Document**:
  - Formal federal regulatory referral layout under the Dodd-Frank Whistleblower Program (15 U.S.C. § 78u-6).
  - Exhibits A through D (Botnet hashes, volume anomalies, Form 4 insider dumping table, and 10%–30% award bounty estimator).
  - "Synthesize with Gemini" action to dynamically generate the Section III Executive Summary from Form 4 insider dumping and volume anomalies.
- **Generate & Download PDF**:
  - Dedicated print stylesheet (`@media print`) rendering clean, black-and-white, watermark-stamped court-ready PDF documents via standard browser print dialog.

---

## How to Run the Project

1. Open a terminal in the project directory:
   ```bash
   cd C:\Users\Rishabh\.gemini\antigravity\scratch\sentinel-htb
   ```

2. (Optional) Configure Gemini API Key:
   ```bash
   cp .env.example .env.local
   # Set GEMINI_API_KEY in .env.local
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Launch the Next.js development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser and click on **Bot Radar** (`/bot-radar`).
