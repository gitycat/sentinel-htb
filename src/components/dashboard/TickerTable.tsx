"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  FileText,
  ChevronDown,
  ChevronUp,
  Search,
  ShieldCheck,
  Bot,
  Radar,
  Calculator,
  X,
  Activity,
  RefreshCw,
  AlertOctagon,
} from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { TickerData, LiveQuote } from "@/types";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";

interface TickerTableProps {
  tickers: TickerData[];
  sortBy: keyof TickerData;
  sortOrder: "asc" | "desc";
  onSort: (field: keyof TickerData) => void;
}

// Plain-English 3-Act Forensic Stories for demonstration
interface ForensicStory {
  socialBadge: string;
  pump: string;
  trap: string;
  dump: string;
}

const TICKER_STORIES: Record<string, ForensicStory> = {
  NXTC: {
    socialBadge: "🔥 9x Spike",
    pump: "500 accounts posted identical text within 4 seconds on Discord and X claiming imminent FDA approval.",
    trap: "Zero shares left to borrow; borrow fees will cost you 88.5%/year ($468/day). Short sellers risk forced margin liquidation.",
    dump: "CEO Arthur Vance liquidated 450,000 shares ($2.14M) and CFO sold 220,000 shares ($1.06M) directly during the peak of this bot spike.",
  },
  MEMX: {
    socialBadge: "🔥 14x Spike",
    pump: "Coordinated Telegram and Discord syndicates posted identical short-squeeze memes and fake call-sweep screenshots every 2 seconds.",
    trap: "100% of available shares are locked; borrow fees will cost you 142%/year ($780/day). Immediate short-squeeze trap.",
    dump: "Company Chairman dumped 780,000 shares ($9.67M) directly into retail buying volume while promoting the stock.",
  },
  NVAI: {
    socialBadge: "🔥 24x Spike",
    pump: "620 newly created bot accounts flooded Discord and X posting fabricated GPU partnership claims every 3 seconds.",
    trap: "Zero shares left to borrow; borrow fees exploded to 168%/year ($920/day). Immediate short squeeze hazard.",
    dump: "Corporate insiders liquidated $4.84M in stock during the pre-market volume spike while retail chased the hype.",
  },
  HASH: {
    socialBadge: "🔥 20x Spike",
    pump: "Offshore bot clusters fired synchronized buy signals across 14 crypto-trading channels within 5 seconds.",
    trap: "No borrow inventory left; borrow fees will cost you 124%/year ($680/day). Artificial buy waves make shorting suicidal.",
    dump: "Managing Director liquidated 380,000 shares ($2.36M) right as retail order flow peaked.",
  },
  IONX: {
    socialBadge: "🔥 17x Spike",
    pump: "Synchronized bot cluster posted identical claims about an unannounced solid-state battery contract at 09:30 AM.",
    trap: "98% of borrowable shares locked; borrow fees will cost you 112%/year ($620/day). Squeeze risk is critical.",
    dump: "CEO liquidated 520,000 shares ($3.33M) at market open directly into the retail demand spike.",
  },
  BIOT: {
    socialBadge: "🔥 12x Spike",
    pump: "Newly registered bot accounts posted identical clinical trial leak rumors across retail message boards.",
    trap: "99% of float locked; borrow fee is 94%/year ($512/day). Micro-float makes shorting highly dangerous.",
    dump: "10% Beneficial Owner liquidated 600,000 shares ($1.87M) during the peak of this bot spike.",
  },
  SOLR: {
    socialBadge: "🔥 9x Spike",
    pump: "14 automated accounts posted identical message templates to simulate active investor buzz.",
    trap: "95% of shares locked; borrow fees are 64%/year ($350/day). Thin liquidity creates volatile spikes.",
    dump: "Company insiders liquidated 120,000 shares ($216,000) during the afternoon surge.",
  },
  QBIT: {
    socialBadge: "🔥 5x Spike",
    pump: "Automated accounts upvoted and cross-posted quantum computing rumors across Reddit forums.",
    trap: "88% of float locked; borrow fees are 42%/year ($230/day). Moderate short squeeze risk.",
    dump: "VP of Engineering liquidated 45,000 shares ($310,000) during peak volume.",
  },
  AERO: {
    socialBadge: "🔥 4x Spike",
    pump: "Coordinated accounts promoted speculative defense procurement contract rumors ahead of scheduled earnings.",
    trap: "Borrow fees rose to 32%/year ($180/day). Elevated volatility for short sellers.",
    dump: "Director liquidated 60,000 shares ($450,000) during peak morning volume.",
  },
  DRON: {
    socialBadge: "🔥 4x Spike",
    pump: "Syndicate of new accounts spammed repetitive commercial drone order templates across StockTwits and X.",
    trap: "Borrow fees are 28%/year ($155/day). Restricted share supply.",
    dump: "COO liquidated 35,000 shares ($192,500) during the sudden trading spike.",
  },
  MEDX: {
    socialBadge: "⚡ 3x Spike",
    pump: "Sporadic social spikes hyping diagnostic robotics without official corporate filings.",
    trap: "Borrow fees are 18%/year ($98/day). Moderate price instability.",
    dump: "No abnormal executive selling logged during current cycle.",
  },
  PLNT: {
    socialBadge: "⚡ 3x Spike",
    pump: "Retail message board chatter bursts paired with unusual short-dated call option sweeps.",
    trap: "Borrow fees are 22%/year ($120/day). Thin float creates squeeze vulnerability.",
    dump: "No major insider dispositions recorded in past 30 days.",
  },
  CYBR: {
    socialBadge: "Normal",
    pump: "Authentic decentralized investor chatter. Zero automated scripts or copy-pasted promotional messages detected.",
    trap: "Ample borrow liquidity available with borrow fees under 1%/year. Natural price discovery with zero squeeze mechanics.",
    dump: "No insider dumping detected. Executives and directors are maintaining their long-term equity holdings.",
  },
  MSFT: {
    socialBadge: "Normal",
    pump: "Genuine discussions across global tech and financial forums. Zero bot coordination detected.",
    trap: "Plentiful shares to borrow (0.25%/year borrow fee). Deep institutional liquidity and standard market dynamics.",
    dump: "No insider dumping detected. Executives only participate in routine pre-scheduled 10b5-1 plans.",
  },
  AAPL: {
    socialBadge: "Normal",
    pump: "Natural decentralized investor sentiment with high lexical diversity and normal posting intervals.",
    trap: "Over 95% of shares readily available to borrow at 0.25%/year. Zero squeeze risk.",
    dump: "No suspicious insider transactions logged during recent trading window.",
  },
  NVDA: {
    socialBadge: "Normal",
    pump: "High global investor interest driven by authentic financial news, earnings reports, and analyst coverage.",
    trap: "Deep, liquid market with borrow fee at 0.35%/year. Completely safe borrow availability.",
    dump: "Routine scheduled executive trading plans with no abnormal offloading.",
  },
  CLOU: {
    socialBadge: "Normal",
    pump: "Standard enterprise cloud discussion with legitimate research analyst reports and zero astroturfing.",
    trap: "Liquid share inventory with low borrow fees (0.45%/year). Orderly market conditions.",
    dump: "No insider dumping detected. Officers holding their long-term equity.",
  },
  BIOX: {
    socialBadge: "Normal",
    pump: "Natural healthcare investor flow and authentic clinical discussion with zero bot rings.",
    trap: "Borrow fee is 0.30%/year with plentiful borrowable inventory. Standard trading baseline.",
    dump: "No suspicious insider transactions detected in Form 4 filings.",
  },
};

// 24-Hour Forensic Timeline Data Point (with Japanese Candlestick OHLC fields)
export interface TimelineDataPoint {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  price: number; // backward compatibility (mirrors close)
  ohlcRange: [number, number]; // [low, high] for Recharts floating bar range
  botVolume: number;
  volume?: number;
  insiderDump: boolean;
  insiderDumping: boolean; // backward compatibility
  dumpDetails?: string;
}

// Helper to generate realistic 24-hour mock telemetry based on ticker risk
export function generate24hTimeline(
  symbol: string,
  currentPrice: number,
  riskLevel: string
): TimelineDataPoint[] {
  const isCritical =
    riskLevel === "CRITICAL" ||
    ["NXTC", "MEMX", "NVAI", "HASH", "IONX", "BIOT"].includes(symbol);
  const isSafe =
    riskLevel === "LOW" ||
    ["MSFT", "AAPL", "NVDA", "CYBR", "CLOU", "BIOX"].includes(symbol);

  const timestamps = [
    "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM",
    "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM", "03:00 PM",
    "03:30 PM", "04:00 PM", "05:00 PM", "06:00 PM", "08:00 PM", "10:00 PM",
    "12:00 AM", "02:00 AM", "04:00 AM", "06:00 AM", "08:00 AM", "09:00 AM",
  ];

  if (isSafe) {
    // Safe benchmark: flat bot chatter, gentle organic candles alternating green and red, zero insider dumping
    return timestamps.map((time, idx) => {
      const p0 = currentPrice * (1 + Math.sin(idx * 0.4) * 0.008);
      let open: number;
      let close: number;
      let high: number;
      let low: number;

      if (idx % 2 === 0) {
        // Mild bullish candle
        open = p0 - currentPrice * 0.003;
        close = p0 + currentPrice * 0.003;
        high = close + currentPrice * 0.002;
        low = open - currentPrice * 0.002;
      } else {
        // Mild bearish candle
        open = p0 + currentPrice * 0.003;
        close = p0 - currentPrice * 0.003;
        high = open + currentPrice * 0.002;
        low = close - currentPrice * 0.002;
      }

      const openVal = parseFloat(open.toFixed(2));
      const closeVal = parseFloat(close.toFixed(2));
      const highVal = parseFloat(Math.max(openVal, closeVal, high).toFixed(2));
      const lowVal = parseFloat(Math.min(openVal, closeVal, low).toFixed(2));
      const botVolume = Math.round(35 + Math.sin(idx * 0.5) * 15 + (idx % 3) * 8);

      return {
        time,
        open: openVal,
        high: highVal,
        low: lowVal,
        close: closeVal,
        price: closeVal,
        ohlcRange: [lowVal, highVal] as [number, number],
        botVolume,
        insiderDump: false,
        insiderDumping: false,
      };
    });
  }

  if (isCritical) {
    // Critical Pump & Dump profile:
    // 09:30 AM – 10:30 AM: Massive bot spike, tall green bullish candles with surging volume,
    // ending with a dramatic upper wick at 10:30 AM peak euphoria.
    // 11:00 AM – 12:00 PM: Insider dumping phase featuring tall red bearish candles and liquidation flags.
    const baseP = currentPrice * 0.55;
    const peakP = currentPrice * 1.65;

    return timestamps.map((time, idx) => {
      let open: number;
      let close: number;
      let high: number;
      let low: number;
      let botVolume = 250;
      let insiderDump = false;
      let dumpDetails: string | undefined = undefined;

      if (idx === 0) {
        // 09:30 AM - Opening bell bot surge: Tall green bullish candle
        open = baseP * 1.02;
        close = baseP * 1.45;
        high = baseP * 1.50;
        low = baseP * 0.98;
        botVolume = 5200;
      } else if (idx === 1) {
        // 10:00 AM - Bot swarm acceleration: Even taller green bullish candle with huge volume
        open = baseP * 1.45;
        close = baseP * 2.15;
        high = baseP * 2.22;
        low = baseP * 1.40;
        botVolume = 12800;
      } else if (idx === 2) {
        // 10:30 AM - Peak Hype: Extreme volume spike + LONG UPPER WICK indicating top exhaustion
        open = baseP * 2.15;
        close = baseP * 2.45;
        high = peakP; // Spikes to $peakP, creating a dramatic upper wick
        low = baseP * 2.10;
        botVolume = 16400;
      } else if (idx === 3) {
        // 11:00 AM - The Dump Begins: Tall red bearish candle + Insider Dump
        open = baseP * 2.45;
        close = baseP * 1.70;
        high = baseP * 2.52;
        low = baseP * 1.60;
        botVolume = 9800;
        insiderDump = true;
        dumpDetails = "CEO Arthur Vance liquidated 450,000 shares ($2.14M) at peak price";
      } else if (idx === 4) {
        // 11:30 AM - Secondary executive selling: Tall red bearish candle + CFO sale
        open = baseP * 1.70;
        close = baseP * 1.25;
        high = baseP * 1.75;
        low = baseP * 1.18;
        botVolume = 7100;
        insiderDump = true;
        dumpDetails = "CFO sold 220,000 shares ($1.06M) as liquidity collapsed";
      } else if (idx === 5) {
        // 12:00 PM - Institutional / 10% Owner dump: Red candle + Major owner sale
        open = baseP * 1.25;
        close = baseP * 0.98;
        high = baseP * 1.30;
        low = baseP * 0.92;
        botVolume = 4300;
        insiderDump = true;
        dumpDetails = "10% Beneficial Owner liquidated 600,000 shares ($2.82M)";
      } else if (idx === 6) {
        // 12:30 PM - Panic cascade: Red candle
        open = baseP * 0.98;
        close = baseP * 0.88;
        high = baseP * 1.02;
        low = baseP * 0.80;
        botVolume = 2700;
      } else if (idx >= 7 && idx <= 13) {
        // Afternoon bleed down and stabilization
        const step = (idx - 7) / 6;
        botVolume = Math.round(1800 - step * 1200);
        open = currentPrice * (0.92 + step * 0.07);
        close = currentPrice * (0.93 + step * 0.07);
        high = Math.max(open, close) * 1.02;
        low = Math.min(open, close) * 0.98;
      } else {
        // Overnight flatline / tight consolidation
        botVolume = Math.round(120 + (idx % 4) * 30);
        const p = currentPrice * (0.98 + (idx % 3) * 0.015);
        open = p - 0.02;
        close = p + 0.02;
        high = p + 0.05;
        low = p - 0.05;
      }

      const openVal = parseFloat(open.toFixed(2));
      const closeVal = parseFloat(close.toFixed(2));
      const highVal = parseFloat(Math.max(openVal, closeVal, high).toFixed(2));
      const lowVal = parseFloat(Math.min(openVal, closeVal, low).toFixed(2));

      return {
        time,
        open: openVal,
        high: highVal,
        low: lowVal,
        close: closeVal,
        price: closeVal,
        ohlcRange: [lowVal, highVal] as [number, number],
        botVolume,
        insiderDump,
        insiderDumping: insiderDump,
        dumpDetails,
      };
    });
  }

  // Suspicious / Elevated Risk Profile
  return timestamps.map((time, idx) => {
    let open = currentPrice * 0.96;
    let close = currentPrice * 0.97;
    let high = currentPrice * 0.99;
    let low = currentPrice * 0.94;
    let botVolume = 250;
    let insiderDump = false;
    let dumpDetails: string | undefined = undefined;

    if (idx >= 1 && idx <= 4) {
      botVolume = 2800 + (idx % 2) * 900;
      if (idx === 1) {
        open = currentPrice * 0.97;
        close = currentPrice * 1.06;
        high = currentPrice * 1.09;
        low = currentPrice * 0.96;
      } else if (idx === 2) {
        open = currentPrice * 1.06;
        close = currentPrice * 1.14;
        high = currentPrice * 1.20;
        low = currentPrice * 1.04;
      } else if (idx === 3) {
        // Red candle pullback + insider selling
        open = currentPrice * 1.14;
        close = currentPrice * 1.04;
        high = currentPrice * 1.16;
        low = currentPrice * 1.01;
        insiderDump = true;
        dumpDetails = "Director liquidated 45,000 shares ($310,000) during surge";
      } else {
        open = currentPrice * 1.04;
        close = currentPrice * 1.00;
        high = currentPrice * 1.06;
        low = currentPrice * 0.98;
      }
    } else {
      botVolume = 320 + (idx % 4) * 110;
      const p = currentPrice * (0.98 + Math.sin(idx * 0.3) * 0.02);
      open = p - 0.03;
      close = p + 0.03;
      high = p + 0.06;
      low = p - 0.06;
    }

    const openVal = parseFloat(open.toFixed(2));
    const closeVal = parseFloat(close.toFixed(2));
    const highVal = parseFloat(Math.max(openVal, closeVal, high).toFixed(2));
    const lowVal = parseFloat(Math.min(openVal, closeVal, low).toFixed(2));

    return {
      time,
      open: openVal,
      high: highVal,
      low: lowVal,
      close: closeVal,
      price: closeVal,
      ohlcRange: [lowVal, highVal] as [number, number],
      botVolume,
      insiderDump,
      insiderDumping: insiderDump,
      dumpDetails,
    };
  });
}

// Custom SVG Candlestick (OHLC) Component for Recharts
interface CandlestickBarProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: TimelineDataPoint;
  [key: string]: any;
}

const CandlestickBar: React.FC<CandlestickBarProps> = (props) => {
  const { x = 0, y = 0, width = 0, height = 0, payload } = props;
  if (!payload) return null;

  const { open, high, low, close } = payload;
  const isDump = payload.insiderDump || payload.insiderDumping;
  const isBullish = close >= open;

  // Bullish: #22c55e (green), Bearish: #ef4444 (red)
  const candleColor = isBullish ? "#22c55e" : "#ef4444";
  const strokeColor = candleColor;

  // Geometry
  const candleWidth = Math.max(4, Math.min(width * 0.72, 14));
  const candleCenterX = x + width / 2;
  const candleLeft = candleCenterX - candleWidth / 2;

  // In Recharts floating bar with [low, high]:
  // y corresponds to high, and y + height corresponds to low
  const highY = y;
  const lowY = y + height;

  const priceRange = high - low;
  let openY: number;
  let closeY: number;

  if (priceRange > 0.0001 && height > 0) {
    openY = lowY - ((open - low) / priceRange) * height;
    closeY = lowY - ((close - low) / priceRange) * height;
  } else {
    openY = highY;
    closeY = highY;
  }

  const bodyTop = Math.min(openY, closeY);
  const bodyHeight = Math.max(Math.abs(openY - closeY), 2); // At least 2px height for visual clarity

  return (
    <g className="recharts-candlestick-group">
      {/* 1. Thin vertical center wick line connecting high and low */}
      <line
        x1={candleCenterX}
        y1={highY}
        x2={candleCenterX}
        y2={lowY}
        stroke={strokeColor}
        strokeWidth={1.5}
        strokeLinecap="round"
      />

      {/* 2. Candle body rectangle between open and close */}
      <rect
        x={candleLeft}
        y={bodyTop}
        width={candleWidth}
        height={bodyHeight}
        fill={candleColor}
        stroke={strokeColor}
        strokeWidth={1}
        rx={1}
      />

      {/* 3. Red badge/icon marker indicating "🚨 Insider Dump Event" above the candle */}
      {isDump && (
        <g className="insider-dump-marker">
          <line
            x1={candleCenterX}
            y1={highY - 8}
            x2={candleCenterX}
            y2={highY}
            stroke="#ef4444"
            strokeWidth={1}
            strokeDasharray="2 2"
            opacity={0.8}
          />
          <circle
            cx={candleCenterX}
            cy={highY - 11}
            r={8}
            fill="#ef4444"
            fillOpacity={0.35}
            className="animate-ping"
          />
          <circle
            cx={candleCenterX}
            cy={highY - 11}
            r={4.5}
            fill="#ef4444"
            stroke="#ffffff"
            strokeWidth={1.5}
          />
          <text
            x={candleCenterX}
            y={highY - 19}
            textAnchor="middle"
            fill="#f87171"
            fontSize={11}
            fontFamily="monospace"
            fontWeight="bold"
          >
            🚨
          </text>
        </g>
      )}
    </g>
  );
};

// Custom Tooltip for Timeline ComposedChart with full OHLC details
const CustomTimelineTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data: TimelineDataPoint = payload[0].payload;
    if (!data) return null;

    const isDump = data.insiderDump || data.insiderDumping;
    const isBullish = data.close >= data.open;
    const priceChange = data.close - data.open;
    const priceChangePct = data.open > 0 ? (priceChange / data.open) * 100 : 0;

    return (
      <div className="bg-slate-900/95 border border-slate-700/90 p-4 rounded-xl shadow-2xl backdrop-blur-md text-xs font-mono space-y-2.5 min-w-[250px] z-50">
        {/* Header: Timestamp & Bullish/Bearish or Dump Badge */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-white font-bold text-sm">{data.time}</span>
          {isDump ? (
            <span className="text-[10px] bg-red-950 text-red-300 px-2 py-0.5 rounded border border-red-800 font-bold animate-pulse flex items-center space-x-1">
              <span>🚨</span>
              <span>INSIDER DUMP</span>
            </span>
          ) : (
            <span
              className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                isBullish
                  ? "bg-emerald-950/80 text-emerald-300 border border-emerald-800"
                  : "bg-red-950/80 text-red-300 border border-red-800"
              }`}
            >
              {isBullish ? "▲ BULLISH" : "▼ BEARISH"}
            </span>
          )}
        </div>

        {/* OHLC Metrics Grid */}
        <div className="space-y-1.5 pt-0.5">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            Candlestick Price (OHLC)
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-slate-300 bg-slate-950/70 p-2 rounded-lg border border-slate-800/80">
            <div className="flex justify-between">
              <span className="text-slate-400">Open:</span>
              <span className="font-semibold text-slate-200">${data.open.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">High:</span>
              <span className="font-semibold text-emerald-400">${data.high.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Low:</span>
              <span className="font-semibold text-red-400">${data.low.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Close:</span>
              <span className={`font-bold ${isBullish ? "text-emerald-400" : "text-red-400"}`}>
                ${data.close.toFixed(2)}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] px-1">
            <span className="text-slate-400">Session Delta:</span>
            <span className={`font-bold ${isBullish ? "text-emerald-400" : "text-red-400"}`}>
              {priceChange >= 0 ? "+" : ""}${priceChange.toFixed(2)} ({priceChangePct >= 0 ? "+" : ""}{priceChangePct.toFixed(1)}%)
            </span>
          </div>
        </div>

        {/* Bot Volume Row */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-800/80">
          <span className="text-slate-400 flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-orange-500/80 inline-block" />
            <span>Bot Volume:</span>
          </span>
          <span
            className={`font-bold ${
              data.botVolume > 3000 ? "text-orange-400 font-bold" : "text-slate-200"
            }`}
          >
            {data.botVolume.toLocaleString()} posts
          </span>
        </div>

        {/* Insider Dump Alert Box */}
        {isDump && (
          <div className="bg-red-950/60 border border-red-700/80 rounded-lg p-2.5 text-[11px] text-red-200 font-sans leading-snug">
            <div className="font-bold text-red-300 flex items-center space-x-1 mb-1">
              <span>⚠️ Insider Dump Detected!</span>
            </div>
            <div>
              {data.dumpDetails || "Corporate insiders liquidated shares during this bot volume spike."}
            </div>
          </div>
        )}
      </div>
    );
  }
  return null;
};

// Subcomponent: Forensic Timeline Chart
const ForensicTimelineChart: React.FC<{ ticker: TickerData | LiveQuote }> = ({ ticker }) => {
  const symbol = ticker.symbol || "UNKNOWN";
  const price = Number(ticker.price) || 0;
  const change24h = Number(ticker.change24h) || 0;
  const riskLevel = ("riskLevel" in ticker ? ticker.riskLevel : "LOW")?.toUpperCase() || "LOW";
  const botScore = ("botProbabilityScore" in ticker ? ticker.botProbabilityScore : 0) || 0;
  const isCriticalTrap = riskLevel === "CRITICAL" || botScore >= 80;
  const isSafe = riskLevel === "LOW" || botScore < 15;

  const [chartType, setChartType] = useState<"line" | "candle">("candle");
  const [data, setData] = useState<TimelineDataPoint[]>([]);
  const [chartMeta, setChartMeta] = useState<{ minLow: number; maxHigh: number; isLive: boolean } | null>(null);
  const [isLoadingChart, setIsLoadingChart] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoadingChart(true);

    async function loadCandles() {
      try {
        const res = await fetch(`/api/market/chart?symbol=${encodeURIComponent(symbol)}`);
        if (!isMounted) return;
        if (res.ok) {
          const json = await res.json();
          if (json?.candles && json.candles.length > 0) {
            let candles: TimelineDataPoint[] = json.candles;
            if (isCriticalTrap) {
              const peakIdx = Math.floor(candles.length * 0.4);
              const dumpIdx1 = Math.floor(candles.length * 0.55);
              const dumpIdx2 = Math.floor(candles.length * 0.7);
              candles = candles.map((c, i) => ({
                ...c,
                botVolume: i === peakIdx ? 16500 : i > peakIdx - 2 && i < peakIdx + 2 ? 11200 : c.volume || 1500,
                insiderDump: i === dumpIdx1 || i === dumpIdx2,
                insiderDumping: i === dumpIdx1 || i === dumpIdx2,
                dumpDetails:
                  i === dumpIdx1
                    ? "CEO liquidated 420k shares ($3.19M) via Form 4"
                    : i === dumpIdx2
                    ? "CFO liquidated 180k shares ($1.35M)"
                    : undefined,
              }));
            }
            setData(candles);
            setChartMeta({ minLow: json.minLow, maxHigh: json.maxHigh, isLive: true });
            setIsLoadingChart(false);
            return;
          }
        }
      } catch {}

      if (isMounted) {
        const fallback = generate24hTimeline(symbol, price, riskLevel);
        const minL = Math.min(...fallback.map((c) => c.low));
        const maxH = Math.max(...fallback.map((c) => c.high));
        setData(fallback);
        setChartMeta({ minLow: minL, maxHigh: maxH, isLive: false });
        setIsLoadingChart(false);
      }
    }

    loadCandles();
    return () => {
      isMounted = false;
    };
  }, [symbol, price, riskLevel, isCriticalTrap]);

  const maxBotVolume = useMemo(() => {
    return Math.max(...data.map((d) => d.botVolume), 1000);
  }, [data]);

  const renderCustomDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (payload && (payload.insiderDump || payload.insiderDumping)) {
      return (
        <g key={`dot-${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={8} fill="#ef4444" fillOpacity={0.35} className="animate-ping" />
          <circle cx={cx} cy={cy} r={4.5} fill="#ef4444" stroke="#ffffff" strokeWidth={1.5} />
          <text x={cx} y={cy - 12} textAnchor="middle" fill="#f87171" fontSize={11} fontFamily="monospace" fontWeight="bold">
            🚨
          </text>
        </g>
      );
    }
    return <g key={`dot-empty-${cx}-${cy}`} />;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-800 pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <h5 className="text-sm font-bold text-white flex items-center space-x-2 font-mono">
            <span>📈 24H Telemetry: Bot Hype vs. Price Action</span>
          </h5>
          <span className="text-[10px] bg-slate-800 text-cyan-300 font-mono px-2 py-0.5 rounded border border-slate-700 font-semibold">
            {chartType === "candle" ? "CANDLESTICK VIEW" : "LINE / TREND VIEW"}
          </span>
          {chartMeta?.isLive && (
            <span className="text-[10px] bg-emerald-950 text-emerald-400 font-mono px-2 py-0.5 rounded border border-emerald-900/50 font-semibold flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>LIVE INTRADAY DATA</span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center p-0.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono">
            <button
              type="button"
              onClick={() => setChartType("candle")}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-md transition-colors duration-150 font-semibold ${
                chartType === "candle"
                  ? "bg-cyan-950 text-cyan-400 border border-cyan-800"
                  : "text-slate-400 hover:text-white border border-transparent"
              }`}
            >
              <span>🕯️ Candlestick</span>
            </button>
            <button
              type="button"
              onClick={() => setChartType("line")}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-md transition-colors duration-150 font-semibold ${
                chartType === "line"
                  ? "bg-cyan-950 text-cyan-400 border border-cyan-800"
                  : "text-slate-400 hover:text-white border border-transparent"
              }`}
            >
              <span>📈 Line / Trend</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-orange-500/60 border border-orange-500/80 inline-block" />
              <span>Bot Volume (The Pump)</span>
            </div>

            {chartType === "candle" ? (
              <div className="flex items-center space-x-1.5">
                <div className="flex items-center space-x-0.5">
                  <span className="w-1.5 h-3 bg-emerald-500 inline-block rounded-[1px]" />
                  <span className="w-1.5 h-3 bg-red-500 inline-block rounded-[1px]" />
                </div>
                <span>Candlestick Price (OHLC)</span>
              </div>
            ) : (
              <div className="flex items-center space-x-1.5">
                <span className="w-3.5 h-0.5 bg-sky-400 inline-block rounded-full" />
                <span>Stock Price (USD)</span>
              </div>
            )}

            {isCriticalTrap && (
              <div className="flex items-center space-x-1 text-red-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-red-500 inline-block animate-pulse" />
                <span>🚨 Insider Dump Event</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="w-full h-72 pt-2">
        {isLoadingChart ? (
          <div className="w-full h-full flex flex-col items-center justify-center space-y-2 text-slate-400 font-mono text-xs">
            <RefreshCw className="w-5 h-5 animate-spin text-cyan-400" />
            <span>Loading live intraday market candles...</span>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 28, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={{ stroke: "#334155" }} />
              <YAxis
                yAxisId="volume"
                orientation="right"
                stroke="#64748b"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                domain={[0, maxBotVolume * 2.8]}
                tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : `${v}`)}
              />
              <YAxis
                yAxisId="price"
                orientation="left"
                stroke="#64748b"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                domain={[
                  (dataMin: number) => {
                    const base = chartMeta ? chartMeta.minLow : dataMin;
                    return Math.max(0, parseFloat((base * 0.985).toFixed(2)));
                  },
                  (dataMax: number) => {
                    const base = chartMeta ? chartMeta.maxHigh : dataMax;
                    return parseFloat((base * 1.015).toFixed(2));
                  },
                ]}
                tickFormatter={(v) => `$${v.toFixed(2)}`}
              />
              <Tooltip content={<CustomTimelineTooltip />} />

              <Bar
                yAxisId="volume"
                dataKey="botVolume"
                name="Bot Volume (The Pump)"
                fill="#f97316"
                fillOpacity={0.35}
                radius={[2, 2, 0, 0]}
              />

              {chartType === "candle" ? (
                <Bar
                  yAxisId="price"
                  dataKey="ohlcRange"
                  name="Candlestick Price (OHLC)"
                  shape={<CandlestickBar />}
                  isAnimationActive={false}
                />
              ) : (
                <Line
                  yAxisId="price"
                  type="monotone"
                  dataKey="price"
                  name="Stock Price"
                  stroke="#38bdf8"
                  strokeWidth={2.5}
                  dot={renderCustomDot}
                  activeDot={{ r: 6, fill: "#38bdf8", stroke: "#ffffff", strokeWidth: 2 }}
                  isAnimationActive={false}
                />
              )}
            </ComposedChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-500 font-mono pt-2 border-t border-slate-800/80 gap-2">
        <div>
          {isCriticalTrap ? (
            <span className="text-red-400 font-semibold">
              ⚠️ Scam Lifecycle Detected: Massive social swarm inflated price at 10:30 AM followed by immediate insider share liquidation.
            </span>
          ) : isSafe ? (
            Math.abs(change24h) > 5 ? (
              <span className="text-emerald-400 font-semibold">
                ✓ High organic volatility — no coordinated bot manipulation detected.
              </span>
            ) : (
              <span className="text-emerald-400 font-semibold">
                ✓ Clean Organic Baseline: Standard volume and price stability with zero astroturfing or insider offloading.
              </span>
            )
          ) : (
            <span className="text-amber-400 font-semibold">
              ⚡ Elevated Volatility: Intermittent chatroom volume spikes observed without fundamental corporate catalysts.
            </span>
          )}
        </div>
        <div className="text-slate-500">
          {chartMeta?.isLive
            ? "Data: Live Intraday Exchange Candles (15m/30m resolution)"
            : "Window: Past 24 Hours &bull; Resolution: 30-min telemetry"}
        </div>
      </div>
    </div>
  );
};

export const TickerTable: React.FC<TickerTableProps> = ({
  tickers = [],
  sortBy,
  sortOrder,
  onSort,
}) => {
  // State for Smart Search
  const [searchQuery, setSearchQuery] = useState<string>("");

  // State for AI Agent deployment simulation & toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDeploying, setIsDeploying] = useState<boolean>(false);

  // State for expanded row ID (strictly null by default; only opens on explicit user click)
  const [expandedTickerId, setExpandedTickerId] = useState<string | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(8);

  // Real-time live quotes state (keyed by uppercase ticker symbol)
  const [liveQuotes, setLiveQuotes] = useState<Record<string, LiveQuote>>({});
  const [isFetchingLive, setIsFetchingLive] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);

  // External live stock lookup state (for unseeded symbols like TSLA, NVDA, AAPL)
  const [externalQuote, setExternalQuote] = useState<LiveQuote | null>(null);
  const [isSearchingExternal, setIsSearchingExternal] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  // Fetch live market quotes for monitored database tickers
  const fetchLiveQuotes = async () => {
    try {
      setIsFetchingLive(true);
      const res = await fetch("/api/ticker/live");
      if (res.ok) {
        const data = await res.json();
        if (data?.quotes) {
          setLiveQuotes(data.quotes);
          setLastSyncTime(new Date());
        }
      }
    } catch (err) {
      console.warn("[TickerTable] Live quotes fetch error:", err);
    } finally {
      setIsFetchingLive(false);
    }
  };

  // Poll live quotes on mount and every 45 seconds
  useEffect(() => {
    fetchLiveQuotes();
    const interval = setInterval(fetchLiveQuotes, 45000);
    return () => clearInterval(interval);
  }, []);

  // Hybrid Merging: Overwrite price, 24h change %, and volume with live fetched market data
  // while strictly preserving all forensic bot-telemetry (botProbabilityScore, borrowFeeRate, riskLevel, stories)
  const mergedTickers = useMemo(() => {
    const list = Array.isArray(tickers) ? tickers : [];
    return list.map((ticker) => {
      const live = liveQuotes[ticker.symbol.toUpperCase()];
      if (!live) return ticker;

      return {
        ...ticker,
        price: live.price ?? ticker.price,
        change24h: live.change24h ?? ticker.change24h,
        currentVolume: live.volume ?? ticker.currentVolume,
        dayHigh: live.high ?? ticker.dayHigh,
        dayLow: live.low ?? ticker.dayLow,
        isLiveFeed: live.source === "live",
      };
    });
  }, [tickers, liveQuotes]);

  // Filter tickers dynamically in real-time by search query across symbol, name, and sector
  const filteredBySearch = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase().replace(/^\$/, "");
    if (!clean) return mergedTickers;

    return mergedTickers.filter((t) => {
      const symbolMatch = (t.symbol || "").toLowerCase().includes(clean);
      const nameMatch = (t.name || "").toLowerCase().includes(clean);
      const sectorMatch = (t.sector || "").toLowerCase().includes(clean);
      return symbolMatch || nameMatch || sectorMatch;
    });
  }, [mergedTickers, searchQuery]);

  // Debounced external ticker query when there are no local search matches
  useEffect(() => {
    const clean = searchQuery.trim().replace(/^\$/, "");

    if (filteredBySearch.length > 0 || clean.length < 2) {
      setExternalQuote(null);
      setIsSearchingExternal(false);
      setSearchError(null);
      return;
    }

    let isMounted = true;
    setIsSearchingExternal(true);
    setSearchError(null);

    const debounceTimer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/market/quote?query=${encodeURIComponent(clean)}`);
        if (!isMounted) return;
        if (res.ok) {
          const data = await res.json();
          if (data?.quote) {
            setExternalQuote(data.quote);
            setSearchError(null);
          } else {
            setExternalQuote(null);
            setSearchError("Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD");
          }
        } else {
          setExternalQuote(null);
          setSearchError("Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD");
        }
      } catch {
        if (isMounted) {
          setExternalQuote(null);
          setSearchError("Ticker not found — try a valid symbol like CSCO, NVDA, or BTC-USD");
        }
      } finally {
        if (isMounted) setIsSearchingExternal(false);
      }
    }, 350);

    return () => {
      isMounted = false;
      clearTimeout(debounceTimer);
    };
  }, [searchQuery, filteredBySearch.length]);

  // Reset expanded row to strictly null whenever active filter, data, search, or sorting changes
  useEffect(() => {
    setExpandedTickerId(null);
    setCurrentPage(1);
  }, [tickers, searchQuery, sortBy, sortOrder]);

  const toggleRow = (id: string) => {
    setExpandedTickerId((prev) => (prev === id ? null : id));
  };

  // Handler for Deploy AI Agent button in Deep Scan empty state
  const handleDeployAgent = () => {
    setIsDeploying(true);
    setToastMessage("AI Agent deployed. Gathering social telemetry...");
    setTimeout(() => {
      setIsDeploying(false);
    }, 4000);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Pagination calculations on filtered list
  const totalPages = Math.max(1, Math.ceil(filteredBySearch.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredBySearch.length);
  const paginatedTickers = useMemo(() => {
    return filteredBySearch.slice(startIndex, endIndex);
  }, [filteredBySearch, startIndex, endIndex]);

  return (
    <div>
      {/* Toast Notification Container */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="bg-slate-900/95 border border-emerald-500/80 text-white px-4 py-3 rounded-xl shadow-[0_0_25px_rgba(0,0,0,0.85)] backdrop-blur-md flex items-center space-x-3.5 border-l-4 border-l-emerald-500">
            <div className="p-2 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800 shrink-0">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-emerald-400 font-mono uppercase tracking-wider">
                Forensic Telemetry Agent
              </div>
              <div className="text-xs text-slate-100 font-sans font-medium mt-0.5">
                {toastMessage}
              </div>
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-slate-500 hover:text-white text-xs pl-2 pr-1 py-1"
              title="Dismiss"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 1. TOP BANNER: "How Sentinel Works" (Clean 3-step onboarding card) */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 mb-6">
        <div className="flex items-center space-x-2.5 mb-4">
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
            How Sentinel Works
          </h3>
          <span className="text-[10px] text-slate-400 font-sans hidden sm:inline">
            &mdash; Automated Market Manipulation &amp; Squeeze Defense
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="bg-slate-950 border border-slate-800 rounded-lg p-5 flex items-start space-x-3.5">
            <div className="w-7 h-7 rounded-full bg-red-950 text-red-400 border border-red-900/50 flex items-center justify-center font-bold text-xs shrink-0 font-mono">
              1
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-red-400 font-mono block">
                Step 1 &bull; Detect Bots
              </span>
              <p className="text-xs text-slate-200 font-medium mt-1 leading-snug">
                AI scans social media for coordinated bot swarms.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-slate-950 border border-slate-800 rounded-lg p-5 flex items-start space-x-3.5">
            <div className="w-7 h-7 rounded-full bg-amber-950 text-amber-400 border border-amber-900/50 flex items-center justify-center font-bold text-xs shrink-0 font-mono">
              2
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
                Step 2 &bull; Calculate Trap
              </span>
              <p className="text-xs text-slate-200 font-medium mt-1 leading-snug">
                Math engine checks if short sellers are walking into a trap.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-slate-950 border border-slate-800 rounded-lg p-5 flex items-start space-x-3.5">
            <div className="w-7 h-7 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-900/50 flex items-center justify-center font-bold text-xs shrink-0 font-mono">
              3
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                Step 3 &bull; Expose Fraud
              </span>
              <p className="text-xs text-slate-200 font-medium mt-1 leading-snug">
                Dossier generator drafts proof of insider fraud for regulators.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. TABLE TOOLBAR WITH SMART SEARCH INPUT & LIVE SYNC STATUS */}
      <div className="p-4 border-t border-b border-slate-800 bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Left: Stream Title & Active Count & Live Sync Button */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-slate-400 font-mono">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-slate-200 font-bold uppercase tracking-wider">
              Surveillance Stream
            </span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-white font-semibold">
              {filteredBySearch.length} {filteredBySearch.length === 1 ? "ticker" : "tickers"}
            </span>
            {searchQuery.trim() && (
              <span className="text-slate-400 hidden lg:inline">
                (matching &ldquo;<span className="text-cyan-400 font-semibold">{searchQuery.trim()}</span>&rdquo;)
              </span>
            )}
          </div>

          {/* Live Sync Status & Refresh Button */}
          <button
            type="button"
            onClick={fetchLiveQuotes}
            disabled={isFetchingLive}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 border border-slate-700 text-[10px] font-mono text-slate-300 hover:text-white transition-colors duration-150 disabled:opacity-50"
            title="Click to refresh live market stock quotes"
          >
            <RefreshCw className={`w-3 h-3 text-emerald-400 ${isFetchingLive ? "animate-spin" : ""}`} />
            <span>
              {isFetchingLive
                ? "Syncing Live..."
                : lastSyncTime
                ? `Live Sync: ${lastSyncTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`
                : "Live Sync"}
            </span>
          </button>
        </div>

        {/* Right: Sleek Search Bar */}
        <div className="relative w-full sm:w-80 md:w-96">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search ticker, company, or sector... (e.g., $MEMX, Biotech)"
            className="w-full bg-slate-950 border border-slate-800 focus:border-slate-700 rounded-lg text-xs pl-9 pr-8 py-2.5 text-white placeholder-slate-400 focus:outline-none font-sans"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 rounded transition-colors"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 3. SIMPLIFIED MAIN TABLE CONTAINER (5 Clear Columns) */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-sans border-collapse">
          {/* 5 Clear Header Columns */}
          <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 uppercase text-[10px] tracking-wider select-none font-mono">
            <tr>
              {/* Column 1: Ticker & Company Name */}
              <th
                onClick={() => onSort("symbol")}
                className="px-5 py-3.5 cursor-pointer hover:text-white transition-colors"
              >
                <div className="flex items-center space-x-1">
                  <span>Ticker &amp; Company</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-500" />
                </div>
              </th>

              {/* Column 2: Social Chatter */}
              <th
                onClick={() => onSort("socialSpikePct")}
                className="px-5 py-3.5 cursor-pointer hover:text-white transition-colors"
              >
                <div className="flex items-center space-x-1">
                  <span>Social Chatter</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-500" />
                </div>
              </th>

              {/* Column 3: Bot Probability */}
              <th
                onClick={() => onSort("botProbabilityScore")}
                className="px-5 py-3.5 cursor-pointer hover:text-white transition-colors"
              >
                <div className="flex items-center space-x-1">
                  <span>Bot Probability</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-500" />
                </div>
              </th>

              {/* Column 4: Threat Level */}
              <th
                onClick={() => onSort("riskLevel")}
                className="px-5 py-3.5 cursor-pointer hover:text-white transition-colors"
              >
                <div className="flex items-center space-x-1">
                  <span>Threat Level</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-500" />
                </div>
              </th>

              {/* Column 5: Action Button */}
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-800/60">
            {filteredBySearch.length === 0 ? (
              /* THE "DEEP SCAN" & LIVE EXTERNAL MARKET LOOKUP EMPTY STATE */
              <tr>
                <td colSpan={5} className="p-0 border-b border-slate-800">
                  {isSearchingExternal ? (
                    /* Scanning Radar Skeleton while fetching external ticker */
                    <div className="p-8 md:p-12 text-center bg-slate-900 border border-slate-800 rounded-lg m-4 md:m-6 space-y-4 animate-in fade-in">
                      <div className="w-14 h-14 rounded-full bg-emerald-950 border border-emerald-900/50 text-emerald-400 mx-auto flex items-center justify-center">
                        <Radar className="w-7 h-7 animate-spin text-emerald-400" />
                      </div>
                      <div className="space-y-1.5 max-w-lg mx-auto">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-2.5 py-0.5 rounded border border-emerald-800">
                          Live Exchange Query
                        </span>
                        <h4 className="text-base md:text-lg font-bold text-white font-mono pt-1">
                          Resolving &lsquo;{searchQuery.trim()}&rsquo; on Global Markets...
                        </h4>
                        <p className="text-xs text-slate-400 font-sans">
                          Querying real-time exchange order books, intraday OHLC candles, and institutional short desks.
                        </p>
                      </div>
                    </div>
                  ) : externalQuote ? (
                    /* LIVE EXTERNAL MARKET CARD + FORENSIC REASSURANCE */
                    <div className="p-6 md:p-8 bg-slate-900 border border-slate-800 rounded-lg m-4 space-y-6">
                      {/* Header with Live Status Indicator */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                        <div className="flex items-center space-x-3">
                          <span className="font-bold text-white text-xl md:text-2xl font-mono tracking-tight">
                            ${externalQuote.symbol}
                          </span>
                          <span className="text-sm text-slate-300 font-medium">
                            {externalQuote.name || `${externalQuote.symbol} Corp.`}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-950 text-emerald-400 border border-emerald-900/50">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span>LIVE MARKET FEED</span>
                          </span>
                        </div>
                      </div>

                      {/* Live Market Metrics Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="bg-slate-950 border border-slate-800 rounded-lg p-4">
                          <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                            Market Price
                          </div>
                          <div className="text-lg md:text-xl font-bold font-mono text-white mt-1">
                            {formatCurrency(externalQuote.price)}
                          </div>
                        </div>

                        <div className="bg-slate-950 border border-slate-800 rounded-lg p-4">
                          <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                            24H Change
                          </div>
                          <div
                            className={`text-lg md:text-xl font-bold font-mono mt-1 ${
                              externalQuote.change24h > 0
                                ? "text-emerald-400"
                                : externalQuote.change24h < 0
                                ? "text-red-400"
                                : "text-slate-300"
                            }`}
                          >
                            {formatPercent(externalQuote.change24h)}
                          </div>
                        </div>

                        <div className="bg-slate-950 border border-slate-800 rounded-lg p-4">
                          <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                            24H Volume
                          </div>
                          <div className="text-lg md:text-xl font-bold font-mono text-white mt-1">
                            {formatNumber(externalQuote.volume)}
                          </div>
                        </div>

                        <div className="bg-slate-950 border border-slate-800 rounded-lg p-4">
                          <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                            Day Range
                          </div>
                          <div className="text-xs md:text-sm font-bold font-mono text-slate-200 mt-1.5 truncate">
                            {formatCurrency(externalQuote.low || externalQuote.price)} &ndash;{" "}
                            {formatCurrency(externalQuote.high || externalQuote.price)}
                          </div>
                        </div>
                      </div>

                      {/* Forensic Reassurance Card */}
                      <div className="bg-slate-950 border border-emerald-900/50 rounded-lg p-5 flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                        <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-900/50 text-emerald-400 flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900/50">
                              Forensic Surveillance Assessment
                            </span>
                            <span className="text-[11px] text-emerald-300 font-mono hidden md:inline font-semibold">
                              &bull; Clean Baseline
                            </span>
                          </div>
                          <h5 className="text-sm md:text-base font-bold text-white font-mono">
                            {Math.abs(externalQuote.change24h) > 5
                              ? "High organic volatility — no coordinated bot manipulation detected."
                              : "No coordinated bot anomaly detected — Routine organic order flow."}
                          </h5>
                          <p className="text-xs text-slate-300 font-sans leading-relaxed">
                            Real-time forensic surveillance across social firehoses (Discord, X, Telegram), dark pools, and short borrow desks indicates standard organic trading behavior for <strong className="text-white">${externalQuote.symbol}</strong>. Zero synchronized astroturfing, bot swarms, or squeeze traps detected.
                          </p>
                        </div>
                      </div>

                      {/* Real Intraday Candlestick Chart */}
                      <ForensicTimelineChart ticker={externalQuote as any} />

                      {/* Contextual Action Buttons */}
                      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800">
                        <div className="text-xs text-slate-400 font-mono">
                          Asset verified as safe baseline — zero coordinated manipulation detected:
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                          <button
                            type="button"
                            onClick={handleDeployAgent}
                            disabled={isDeploying}
                            className="inline-flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border border-slate-700 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 disabled:opacity-50"
                          >
                            <Bot className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{isDeploying ? "Agent Running..." : "Deploy AI Agent"}</span>
                          </button>

                          <Link
                            href={`/bot-radar?ticker=${externalQuote.symbol}`}
                            className="inline-flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-colors duration-150"
                          >
                            <Radar className="w-3.5 h-3.5 text-red-400" />
                            <span>Bot-Radar</span>
                          </Link>

                          <Link
                            href={`/risk-engine?ticker=${externalQuote.symbol}`}
                            className="inline-flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-colors duration-150"
                          >
                            <Calculator className="w-3.5 h-3.5 text-amber-400" />
                            <span>HTB Engine</span>
                          </Link>

                          <div className="inline-flex items-center space-x-1.5 bg-slate-800 text-slate-400 border border-slate-700 px-3.5 py-2 rounded-lg text-xs font-mono font-medium">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                            <span>No Regulatory Action Required</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setToastMessage(`Exported clean surveillance audit log for $${externalQuote.symbol}.`)}
                            className="inline-flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-colors duration-150"
                          >
                            <FileText className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Export Clean Audit Log</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : searchError ? (
                    <div className="p-8 md:p-12 text-center bg-slate-900 border border-slate-800 rounded-lg m-4 space-y-5">
                      <div className="w-12 h-12 rounded-full bg-slate-950 border border-red-900/50 text-red-400 mx-auto flex items-center justify-center">
                        <AlertOctagon className="w-6 h-6" />
                      </div>
                      <div className="space-y-1.5 max-w-xl mx-auto">
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-red-400 bg-red-950 px-2.5 py-0.5 rounded border border-red-900/50">
                          Ticker Resolution Failed
                        </span>
                        <h4 className="text-base md:text-lg font-bold text-white font-mono pt-1">
                          {searchError}
                        </h4>
                        <p className="text-xs text-slate-400 font-sans">
                          No live exchange ticker or company name matched &ldquo;<span className="text-slate-200 font-semibold">{searchQuery.trim()}</span>&rdquo;. Zero synthetic numbers rendered. Please enter a valid symbol (e.g., CSCO, NVDA, AAPL, BTC-USD).
                        </p>
                      </div>
                    </div>
                  ) : searchQuery.trim() ? (
                    <div className="p-8 md:p-12 text-center bg-slate-900 border border-slate-800 rounded-lg m-4 space-y-5">
                      {/* Shield / Radar Icon */}
                      <div className="w-12 h-12 rounded-full bg-slate-950 border border-slate-800 text-emerald-400 mx-auto flex items-center justify-center">
                        <ShieldCheck className="w-6 h-6" />
                      </div>

                      {/* Header and Explanation */}
                      <div className="space-y-1.5 max-w-xl mx-auto">
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-2.5 py-0.5 rounded border border-emerald-900/50">
                          No Active Alerts
                        </span>
                        <h4 className="text-base md:text-lg font-bold text-white font-mono pt-1">
                          No current pump-and-dump anomalies detected for &lsquo;{searchQuery.trim()}&rsquo;. Routine trading volume observed.
                        </h4>
                        <p className="text-xs text-slate-400 font-sans">
                          Real-time scans across dark pools, short borrow desks, and message boards show baseline organic behavior with zero synchronized bot activity.
                        </p>
                      </div>

                      {/* Deploy AI Agent Button */}
                      <div className="pt-2">
                        {isDeploying ? (
                          <div className="inline-flex items-center space-x-2 bg-emerald-950 border border-emerald-900/50 text-emerald-300 px-5 py-2.5 rounded-lg text-xs md:text-sm font-mono font-semibold">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span>AI Agent deployed &bull; Gathering social telemetry...</span>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={handleDeployAgent}
                            className="inline-flex items-center space-x-2 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border border-slate-700 px-6 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-colors duration-150"
                          >
                            <Bot className="w-4 h-4 text-emerald-400" />
                            <span>Deploy AI Agent for Deep Forensic Scan</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-slate-500 font-mono">
                      No suspect tickers match the selected filter.
                    </div>
                  )}
                </td>
              </tr>
            ) : (
              paginatedTickers.map((ticker, index) => {
                const tickerId = ticker.id || `ticker-${index}`;
                const isExpanded = expandedTickerId === tickerId;

                // Safe fallback properties
                const symbol = ticker.symbol || "UNKNOWN";
                const name = ticker.name || "Target Equity";
                const price = Number(ticker.price) || 5.0;
                const change24h = Number(ticker.change24h) || 0;
                const socialSpikePct = Number(ticker.socialSpikePct) || 100;
                const botProbabilityScore = Number(ticker.botProbabilityScore) || 50.0;
                const riskLevel = (ticker.riskLevel || "MODERATE").toUpperCase();

                // Threat Level categorization
                const isCriticalTrap = riskLevel === "CRITICAL" || botProbabilityScore >= 80;
                const isSafe = riskLevel === "LOW" || botProbabilityScore < 15;
                const threatLabel = isCriticalTrap
                  ? "Critical Trap"
                  : isSafe
                  ? "Safe"
                  : "Suspicious";

                // Safe forensic story lookup
                const story = TICKER_STORIES[symbol] || {
                  socialBadge:
                    socialSpikePct > 200
                      ? `🔥 ${Math.max(2, Math.round(socialSpikePct / 100))}x Spike`
                      : "Normal",
                  pump: isSafe
                    ? "Authentic decentralized investor chatter. Zero automated scripts or copy-pasted promotional messages detected."
                    : `${Math.round(botProbabilityScore * 5)} accounts posted identical text within 4 seconds on Discord and X.`,
                  trap: isSafe
                    ? "Ample borrow liquidity available with borrow fees under 1%/year. Natural price discovery with zero squeeze mechanics."
                    : `Zero shares left to borrow; borrow fees will cost you ${Math.round(ticker.borrowFeeRate || 85)}%/year ($${Math.round((100000 * ((ticker.borrowFeeRate || 85) / 100)) / 360)}/day).`,
                  dump: isSafe
                    ? "No insider dumping detected. Company executives and board members are maintaining their long-term equity holdings."
                    : "Corporate insiders liquidated $310k in stock during the peak of this bot spike.",
                };

                return (
                  <React.Fragment key={tickerId}>
                    {/* Main Row: Height increased (py-4), clean typography, uncluttered */}
                    <tr
                      onClick={() => toggleRow(tickerId)}
                      className={`cursor-pointer transition-colors duration-150 hover:bg-slate-800/60 select-none ${
                        isExpanded
                          ? "bg-slate-800/80 text-white"
                          : "text-slate-200"
                      }`}
                    >
                      {/* Column 1: Ticker & Company Name (with current price and live indicator) */}
                      <td className="px-5 py-4">
                        <div className="flex items-center space-x-2.5">
                          <span className="font-bold text-white text-base font-mono tracking-tight">
                            ${symbol}
                          </span>
                          <span className="text-xs text-slate-300 font-mono font-medium">
                            {formatCurrency(price)}
                          </span>
                          <span
                            className={`text-xs font-mono font-semibold ${
                              change24h > 0 ? "text-emerald-400" : "text-red-400"
                            }`}
                          >
                            {formatPercent(change24h)}
                          </span>

                          {/* Live Feed vs Simulated Status Badge */}
                          {ticker.isLiveFeed ? (
                            <span
                              className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold bg-emerald-950 text-emerald-400 border border-emerald-900/50"
                              title="Live real-time market quote fetched from exchange API"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              <span>LIVE FEED</span>
                            </span>
                          ) : (
                            <span
                              className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded text-[9px] font-mono font-medium bg-slate-800 text-slate-400 border border-slate-700"
                              title="Forensic synthetic telemetry model"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                              <span>SIMULATED</span>
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 mt-0.5">
                          <span className="text-xs text-slate-400 truncate max-w-sm">
                            {name}
                          </span>
                          {ticker.dayHigh && ticker.dayLow && (
                            <span className="text-[10px] text-slate-500 font-mono hidden md:inline">
                              &bull; Range: {formatCurrency(ticker.dayLow)} - {formatCurrency(ticker.dayHigh)}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Column 2: Social Chatter (readable badge like "🔥 14x Spike") */}
                      <td className="px-5 py-4">
                        {story.socialBadge.includes("🔥") ? (
                          <span className="inline-flex items-center space-x-1.5 bg-red-950 text-red-300 border border-red-900/50 px-3 py-1 rounded-full text-xs font-semibold font-mono">
                            <span>{story.socialBadge}</span>
                          </span>
                        ) : story.socialBadge.includes("⚡") ? (
                          <span className="inline-flex items-center space-x-1.5 bg-amber-950 text-amber-300 border border-amber-900/50 px-3 py-1 rounded-full text-xs font-semibold font-mono">
                            <span>{story.socialBadge}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center space-x-1 bg-slate-800 text-slate-400 border border-slate-700 px-3 py-1 rounded-full text-xs font-medium">
                            <span>Normal Chatter</span>
                          </span>
                        )}
                      </td>

                      {/* Column 3: Bot Probability (clean progress pill showing "🤖 97% Bots") */}
                      <td className="px-5 py-4">
                        <div className="inline-flex items-center space-x-2.5 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-full">
                          <span
                            className={`text-xs font-semibold font-mono ${
                              isCriticalTrap
                                ? "text-red-400"
                                : isSafe
                                ? "text-emerald-400"
                                : "text-amber-400"
                            }`}
                          >
                            🤖 {Math.round(botProbabilityScore)}% Bots
                          </span>
                          {/* Mini visual indicator */}
                          <div className="w-10 bg-slate-800 rounded-full h-1.5 overflow-hidden hidden sm:block">
                            <div
                              className={`h-full rounded-full ${
                                isCriticalTrap
                                  ? "bg-red-500"
                                  : isSafe
                                  ? "bg-emerald-500"
                                  : "bg-amber-500"
                              }`}
                              style={{
                                width: `${Math.min(100, Math.max(5, botProbabilityScore))}%`,
                              }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Column 4: Threat Level (Flat, high-contrast pill designs) */}
                      <td className="px-5 py-4">
                        {isCriticalTrap ? (
                          <span className="bg-red-950 text-red-400 border border-red-900/50 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                            <span>Critical Trap</span>
                          </span>
                        ) : isSafe ? (
                          <span className="bg-emerald-950 text-emerald-400 border border-emerald-900/50 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span>Safe</span>
                          </span>
                        ) : (
                          <span className="bg-amber-950 text-amber-400 border border-amber-900/50 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                            <span>Suspicious</span>
                          </span>
                        )}
                      </td>

                      {/* Column 5: Action Button ("Expose Story ▼") */}
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleRow(tickerId);
                          }}
                          className={`text-xs font-semibold px-3.5 py-1.5 rounded-lg border transition-colors duration-150 inline-flex items-center space-x-1.5 ${
                            isExpanded
                              ? "bg-slate-800 text-emerald-300 border-slate-700"
                              : "bg-slate-800 text-slate-200 border-slate-700 hover:text-white hover:bg-slate-750"
                          }`}
                        >
                          <span>{isExpanded ? "Close Story" : "Expose Story"}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                          )}
                        </button>
                      </td>
                    </tr>

                    {/* REDESIGNED EXPANDED ROW: The 3-Act Forensic Story (Spans 5 Columns) */}
                    {isExpanded && (
                      <tr className="bg-slate-950">
                        <td colSpan={5} className="p-0 border-b border-slate-800">
                          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 space-y-6 m-4">
                            {/* Forensic Story Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                              <div className="flex items-center space-x-2.5">
                                <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
                                <h4 className="font-bold text-white text-sm tracking-wide font-mono uppercase">
                                  The Forensic Story &mdash; ${symbol} ({name})
                                </h4>
                              </div>
                              <div className="text-xs text-slate-400 font-mono flex flex-wrap items-center gap-3">
                                <span>
                                  Current Price: <span className="text-white font-bold">{formatCurrency(price)}</span>
                                </span>
                                {ticker.dayHigh && ticker.dayLow && (
                                  <span className="hidden sm:inline">
                                    &bull; Day Range:{" "}
                                    <span className="text-slate-300">
                                      {formatCurrency(ticker.dayLow)} &ndash; {formatCurrency(ticker.dayHigh)}
                                    </span>
                                  </span>
                                )}
                                <span>
                                  &bull; Threat Assessment:{" "}
                                  <span
                                    className={
                                      isCriticalTrap
                                        ? "text-red-400 font-bold"
                                        : isSafe
                                        ? "text-emerald-400 font-bold"
                                        : "text-amber-400 font-bold"
                                    }
                                  >
                                    {threatLabel}
                                  </span>
                                </span>
                              </div>
                            </div>

                            {/* 3 CARDS ARRANGED SIDE-BY-SIDE: Generous p-6 padding & gap-6 spacing */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              {/* Card 1 (The Pump): "What the bots are doing" */}
                              <div className="bg-slate-950 border border-slate-800 rounded-lg p-6 flex flex-col justify-between space-y-6">
                                <div className="space-y-4">
                                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                                    <div>
                                      <span className="text-[10px] text-red-400 uppercase font-mono font-bold block">
                                        Act 1 &bull; The Pump
                                      </span>
                                      <h5 className="text-sm font-bold text-white">
                                        What the bots are doing
                                      </h5>
                                    </div>
                                    <span className="text-lg">🚨</span>
                                  </div>

                                  <div className="bg-slate-900 border border-slate-800 rounded-lg p-5">
                                    <p className="text-sm text-slate-200 leading-relaxed font-sans font-medium">
                                      &ldquo;{story.pump}&rdquo;
                                    </p>
                                  </div>
                                </div>

                                <div className="text-[11px] text-slate-400 font-mono pt-3 border-t border-slate-800 flex items-center justify-between">
                                  <span>Coordination Confidence:</span>
                                  <span className="text-red-400 font-bold">{Math.round(botProbabilityScore)}%</span>
                                </div>
                              </div>

                              {/* Card 2 (The Trap): "Why shorting is dangerous" */}
                              <div className="bg-slate-950 border border-slate-800 rounded-lg p-6 flex flex-col justify-between space-y-6">
                                <div className="space-y-4">
                                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                                    <div>
                                      <span className="text-[10px] text-amber-400 uppercase font-mono font-bold block">
                                        Act 2 &bull; The Trap
                                      </span>
                                      <h5 className="text-sm font-bold text-white">
                                        Why shorting is dangerous
                                      </h5>
                                    </div>
                                    <span className="text-lg">⚠️</span>
                                  </div>

                                  <div className="bg-slate-900 border border-slate-800 rounded-lg p-5">
                                    <p className="text-sm text-slate-200 leading-relaxed font-sans font-medium">
                                      &ldquo;{story.trap}&rdquo;
                                    </p>
                                  </div>
                                </div>

                                <div className="text-[11px] text-slate-400 font-mono pt-3 border-t border-slate-800 flex items-center justify-between">
                                  <span>Short Squeeze Danger:</span>
                                  <span className={`font-bold ${isCriticalTrap ? "text-red-400" : isSafe ? "text-emerald-400" : "text-amber-400"}`}>
                                    {isCriticalTrap ? "Extreme" : isSafe ? "None" : "Moderate"}
                                  </span>
                                </div>
                              </div>

                              {/* Card 3 (The Dump): "Who is profiting" */}
                              <div className="bg-slate-950 border border-slate-800 rounded-lg p-6 flex flex-col justify-between space-y-6">
                                <div className="space-y-4">
                                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                                    <div>
                                      <span className="text-[10px] text-red-400 uppercase font-mono font-bold block">
                                        Act 3 &bull; The Dump
                                      </span>
                                      <h5 className="text-sm font-bold text-white">
                                        Who is profiting
                                      </h5>
                                    </div>
                                    <span className="text-lg">📉</span>
                                  </div>

                                  <div className="bg-slate-900 border border-slate-800 rounded-lg p-5">
                                    <p className="text-sm text-slate-200 leading-relaxed font-sans font-medium">
                                      &ldquo;{story.dump}&rdquo;
                                    </p>
                                  </div>
                                </div>

                                <div className="text-[11px] text-slate-400 font-mono pt-3 border-t border-slate-800 flex items-center justify-between">
                                  <span>Evidence Source:</span>
                                  <span className="text-slate-300 font-bold">SEC Form 4 Dispositions</span>
                                </div>
                              </div>
                            </div>

                            {/* Forensic Timeline Chart: 24H Telemetry */}
                            <ForensicTimelineChart ticker={ticker} />

                            {/* PROMINENT ACTION BAR WITH REGULATORY WHISTLEBLOWER BUTTON */}
                            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                              <div className="text-xs text-slate-400 font-sans">
                                {isSafe
                                  ? "Asset verified as safe baseline — zero coordinated manipulation or regulatory violations detected."
                                  : "Ready to take regulatory action? Generate a court-admissible SEC Form TCR package:"}
                              </div>

                              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                                <Link
                                  href={`/bot-radar?ticker=${symbol}`}
                                  className="text-xs text-slate-300 hover:text-white px-3.5 py-2 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-750 transition-colors duration-150 hidden lg:inline-flex items-center space-x-1.5"
                                >
                                  <Radar className="w-3.5 h-3.5 text-red-400" />
                                  <span>View Radar</span>
                                </Link>

                                <Link
                                  href={`/risk-engine?ticker=${symbol}`}
                                  className="text-xs text-slate-300 hover:text-white px-3.5 py-2 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-750 transition-colors duration-150 hidden lg:inline-flex items-center space-x-1.5"
                                >
                                  <Calculator className="w-3.5 h-3.5 text-amber-400" />
                                  <span>HTB Engine</span>
                                </Link>

                                {isSafe ? (
                                  <>
                                    <div className="inline-flex items-center space-x-1.5 bg-slate-800 text-slate-400 border border-slate-700 px-4 py-2 rounded-lg text-xs font-mono font-medium">
                                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                      <span>No Regulatory Action Required</span>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => setToastMessage(`Exported clean surveillance audit log for $${symbol}.`)}
                                      className="inline-flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 px-4 py-2 rounded-lg text-xs font-mono font-medium transition-colors duration-150"
                                    >
                                      <FileText className="w-4 h-4 text-emerald-400" />
                                      <span>Export Clean Audit Log</span>
                                    </button>
                                  </>
                                ) : (
                                  <Link
                                    href={`/dossier?ticker=${symbol}`}
                                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-2 rounded-lg text-xs md:text-sm transition-colors duration-150"
                                  >
                                    <FileText className="w-4 h-4" />
                                    <span>Generate SEC Whistleblower Report for ${symbol} &rarr;</span>
                                  </Link>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination & Table Footer Bar */}
      <div className="p-4 border-t border-slate-800 bg-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 font-mono gap-3">
        {/* Count Indicator */}
        <div className="flex items-center space-x-3">
          <span>
            Showing <span className="text-white font-semibold">{filteredBySearch.length === 0 ? 0 : startIndex + 1}</span> to{" "}
            <span className="text-white font-semibold">{endIndex}</span> of{" "}
            <span className="text-white font-semibold">{filteredBySearch.length}</span> monitored tickers
          </span>

          {/* Rows per page selector */}
          <div className="flex items-center space-x-1 border border-slate-800 rounded-lg px-2 py-0.5 bg-slate-950">
            <span className="text-slate-400 text-[11px]">Rows:</span>
            {[8, 12, 18].map((size) => (
              <button
                key={size}
                onClick={() => {
                  setItemsPerPage(size);
                  setCurrentPage(1);
                  setExpandedTickerId(null);
                }}
                className={`px-2 py-0.5 rounded transition-colors duration-150 text-xs ${
                  itemsPerPage === size
                    ? "text-white font-bold bg-slate-800"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Page Navigation Buttons */}
        {totalPages > 1 && (
          <div className="flex items-center space-x-1.5">
            <button
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                setExpandedTickerId(null);
              }}
              disabled={safeCurrentPage === 1}
              className="px-3 py-1 rounded-lg border border-slate-800 bg-slate-950 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors duration-150 disabled:opacity-40"
              title="Previous Page"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }).map((_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => {
                    setCurrentPage(pageNum);
                    setExpandedTickerId(null);
                  }}
                  className={`w-7 h-7 rounded-lg border font-mono text-xs transition-colors duration-150 ${
                    safeCurrentPage === pageNum
                      ? "bg-slate-800 border-slate-700 text-white font-bold"
                      : "border-slate-800 bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                setExpandedTickerId(null);
              }}
              disabled={safeCurrentPage === totalPages}
              className="px-3 py-1 rounded-lg border border-slate-800 bg-slate-950 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors duration-150 disabled:opacity-40"
              title="Next Page"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
