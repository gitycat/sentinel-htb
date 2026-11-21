"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calculator,
  AlertTriangle,
  ShieldCheck,
  TrendingDown,
  DollarSign,
  Layers,
  ArrowRight,
  Info,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from "lucide-react";
import { MOCK_TICKERS } from "@/data/mockData";
import { calculateSqueezeRisk } from "@/lib/riskEngine";
import { formatCurrency, formatPercent, getRiskBadgeClasses } from "@/lib/utils";

function RiskEngineContent() {
  const searchParams = useSearchParams();
  const initialTicker = searchParams.get("ticker")?.toUpperCase() || "MEMX";

  // State for inputs
  const [tickerInput, setTickerInput] = useState<string>(initialTicker);
  const [price, setPrice] = useState<number>(12.4);
  const [borrowFeeRate, setBorrowFeeRate] = useState<number>(142.0); // Cost to borrow %
  const [shortInterestPct, setShortInterestPct] = useState<number>(58.2);
  const [utilizationRate, setUtilizationRate] = useState<number>(100.0);
  const [daysToCover, setDaysToCover] = useState<number>(8.9);
  const [floatShares, setFloatShares] = useState<number>(4180000);
  const [notionalSize, setNotionalSize] = useState<number>(100000);

  // Load a preset ticker from mock data
  const handleLoadPreset = (symbol: string) => {
    const t = MOCK_TICKERS.find((item) => item.symbol === symbol);
    if (!t) return;
    setTickerInput(t.symbol);
    setPrice(t.price);
    setBorrowFeeRate(t.borrowFeeRate);
    setShortInterestPct(t.shortInterestPct);
    setUtilizationRate(t.utilizationRate);
    setDaysToCover(t.daysToCover);
    setFloatShares(t.floatShares);
  };

  // Run pure algorithmic calculation
  const riskAnalysis = useMemo(() => {
    return calculateSqueezeRisk({
      ticker: tickerInput || "CUSTOM",
      price,
      borrowFeeRate,
      shortInterestPct,
      utilizationRate,
      daysToCover,
      floatShares,
    });
  }, [tickerInput, price, borrowFeeRate, shortInterestPct, utilizationRate, daysToCover, floatShares]);

  // Scaled Carry Cost for user notional
  const customAnnualCarry = Math.round(notionalSize * (borrowFeeRate / 100));
  const customMonthlyCarry = Math.round(customAnnualCarry / 12);
  const customDailyCarry = Math.round(customAnnualCarry / 360);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-terminal-border/80 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Calculator className="w-5 h-5 text-amber-400" />
            <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-white uppercase">
              HTB Risk Engine & Proxy Hedger
            </h1>
            <span className="text-[10px] bg-amber-950 text-amber-400 border border-amber-800 px-2 py-0.5 rounded font-mono">
              QUANTITATIVE SQUEEZE MODEL
            </span>
          </div>
          <p className="text-xs text-terminal-muted font-mono mt-1">
            Evaluate Hard-to-Borrow carry bleed, squeeze liquidation inflection prices, and algorithmic Safe Proxy Hedging alternatives.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center space-x-1.5 bg-terminal-card border border-terminal-border rounded p-1 font-mono text-xs">
          <span className="text-slate-500 px-1 text-[11px]">PRESETS:</span>
          {["NXTC", "MEMX", "NVAI", "HASH", "IONX", "SOLR", "CYBR"].map((sym) => {
            const t = MOCK_TICKERS.find((item) => item.symbol === sym);
            if (!t) return null;
            return (
              <button
                key={t.symbol}
                onClick={() => handleLoadPreset(t.symbol)}
                className={`px-2 py-0.5 rounded text-[11px] transition-colors ${
                  tickerInput === t.symbol
                    ? "bg-slate-800 text-amber-400 font-bold border border-amber-900/60"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                ${t.symbol}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Grid: Inputs & Risk Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Parameters (5 cols) */}
        <div className="lg:col-span-5 bg-terminal-card border border-terminal-border/80 rounded-lg p-5 font-mono text-xs space-y-4">
          <div className="flex items-center justify-between border-b border-terminal-border/80 pb-2">
            <span className="text-terminal-muted uppercase tracking-wider text-[11px] font-bold">
              Instrument Parameters
            </span>
            <span className="text-terminal-cyan">TICKER: ${tickerInput}</span>
          </div>

          {/* Ticker Symbol & Price Input */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Ticker Symbol</label>
              <input
                type="text"
                value={tickerInput}
                onChange={(e) => setTickerInput(e.target.value.toUpperCase())}
                className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-1.5 text-white font-bold font-mono focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Current Share Price ($)</label>
              <input
                type="number"
                step="0.05"
                value={price}
                onChange={(e) => setPrice(parseFloat(e.target.value) || 0.01)}
                className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-1.5 text-white font-bold font-mono focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Borrow Fee (Cost to Borrow %) Slider */}
          <div className="space-y-1.5 bg-terminal-bg p-3 rounded border border-terminal-border">
            <div className="flex justify-between items-center">
              <span className="text-slate-300 font-semibold">Annualized Borrow Fee (CTB)</span>
              <span className="text-amber-400 font-bold text-sm">{borrowFeeRate.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="250"
              step="0.5"
              value={borrowFeeRate}
              onChange={(e) => setBorrowFeeRate(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>0.5% (GC)</span>
              <span>50% (HTB)</span>
              <span>150%+ (Extreme)</span>
            </div>
          </div>

          {/* Short Interest % of Float Slider */}
          <div className="space-y-1.5 bg-terminal-bg p-3 rounded border border-terminal-border">
            <div className="flex justify-between items-center">
              <span className="text-slate-300 font-semibold">Short Interest (% of Float)</span>
              <span className="text-red-400 font-bold text-sm">{shortInterestPct.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="100"
              step="0.5"
              value={shortInterestPct}
              onChange={(e) => setShortInterestPct(parseFloat(e.target.value))}
              className="w-full accent-red-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>5% (Low)</span>
              <span>25% (High)</span>
              <span>50%+ (Squeeze Risk)</span>
            </div>
          </div>

          {/* Utilization Rate Slider */}
          <div className="space-y-1.5 bg-terminal-bg p-3 rounded border border-terminal-border">
            <div className="flex justify-between items-center">
              <span className="text-slate-300 font-semibold">Share Utilization Rate (%)</span>
              <span className="text-cyan-400 font-bold text-sm">{utilizationRate.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              step="1"
              value={utilizationRate}
              onChange={(e) => setUtilizationRate(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>30% (Liquid)</span>
              <span>85% (Constrained)</span>
              <span>100% (Zero Borrows)</span>
            </div>
          </div>

          {/* Days to Cover & Float Size */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Days to Cover (DTC)</label>
              <input
                type="number"
                step="0.2"
                value={daysToCover}
                onChange={(e) => setDaysToCover(parseFloat(e.target.value) || 0.1)}
                className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-1.5 text-white font-bold font-mono focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Float Size (Shares)</label>
              <input
                type="number"
                step="100000"
                value={floatShares}
                onChange={(e) => setFloatShares(parseFloat(e.target.value) || 100000)}
                className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-1.5 text-white font-bold font-mono focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {/* User Notional Capital */}
          <div className="pt-2 border-t border-terminal-border/80">
            <label className="text-[11px] text-slate-400 block mb-1">Hypothetical Short Notional ($)</label>
            <input
              type="number"
              step="10000"
              value={notionalSize}
              onChange={(e) => setNotionalSize(parseFloat(e.target.value) || 10000)}
              className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-1.5 text-emerald-400 font-bold font-mono focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Right Column: Squeeze Risk Score & Carry Cost Gauges (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Squeeze Score Gauge Card */}
          <div className="bg-terminal-card border border-terminal-border/80 rounded-lg p-5 font-mono text-xs space-y-4">
            <div className="flex items-center justify-between border-b border-terminal-border/80 pb-2">
              <span className="text-terminal-muted uppercase tracking-wider text-[11px] font-bold">
                Algorithmic Squeeze Probability Meter
              </span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded border uppercase font-bold ${getRiskBadgeClasses(
                  riskAnalysis.riskTier
                )}`}
              >
                {riskAnalysis.riskTier.replace("_", " ")}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              {/* Circular / Large Score Display */}
              <div className="bg-terminal-bg border border-terminal-border p-4 rounded-lg text-center space-y-2">
                <span className="text-slate-400 text-xs uppercase block">Squeeze Risk Score</span>
                <div
                  className={`text-5xl font-extrabold ${
                    riskAnalysis.squeezeRiskScore > 75
                      ? "text-red-400 animate-pulse"
                      : riskAnalysis.squeezeRiskScore > 50
                      ? "text-amber-400"
                      : "text-emerald-400"
                  }`}
                >
                  {riskAnalysis.squeezeRiskScore}
                  <span className="text-xl text-slate-500 font-normal">/100</span>
                </div>
                <div className="text-[11px] text-slate-400">
                  {riskAnalysis.squeezeRiskScore > 75
                    ? "Extreme gamma & borrow squeeze vulnerability"
                    : "Manageable borrow conditions"}
                </div>
              </div>

              {/* Inflection Price & Margin Call Threshold */}
              <div className="bg-terminal-bg border border-terminal-border p-4 rounded-lg space-y-2">
                <span className="text-slate-400 text-xs uppercase block">Forced Liquidation Trigger</span>
                <div className="text-2xl font-bold text-amber-400">
                  {formatCurrency(riskAnalysis.marginCallInflectionPrice)}
                </div>
                <div className="text-[11px] text-slate-400 leading-snug">
                  At this price (+{((riskAnalysis.marginCallInflectionPrice / price - 1) * 100).toFixed(1)}%),
                  prime brokers execute automated margin buy-ins against unhedged short positions.
                </div>
              </div>
            </div>

            {/* Carry Cost Breakdown for User Notional */}
            <div className="border border-terminal-border bg-slate-950/60 rounded-lg p-3 space-y-2">
              <div className="flex justify-between text-slate-300 font-bold border-b border-terminal-border/60 pb-1.5">
                <span>Borrow Carry Bleed ({formatCurrency(notionalSize)} Notional)</span>
                <span className="text-amber-400">{borrowFeeRate.toFixed(1)}% Annualized</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                <div className="bg-terminal-bg p-2 rounded border border-terminal-border">
                  <span className="text-slate-500 block text-[10px]">DAILY CARRY DECAY</span>
                  <span className="font-bold text-red-400 text-xs">{formatCurrency(customDailyCarry)}/day</span>
                </div>
                <div className="bg-terminal-bg p-2 rounded border border-terminal-border">
                  <span className="text-slate-500 block text-[10px]">MONTHLY CARRY DECAY</span>
                  <span className="font-bold text-red-400 text-xs">{formatCurrency(customMonthlyCarry)}/mo</span>
                </div>
                <div className="bg-terminal-bg p-2 rounded border border-terminal-border">
                  <span className="text-slate-500 block text-[10px]">ANNUAL CARRY DECAY</span>
                  <span className="font-bold text-red-400 text-xs">{formatCurrency(customAnnualCarry)}/yr</span>
                </div>
              </div>
            </div>

            {/* HTB Danger Warning Alert */}
            {riskAnalysis.isHardToBorrow && (
              <div className="bg-red-950/40 border border-red-900/80 rounded-lg p-3 flex items-start space-x-2.5">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5 animate-bounce" />
                <div className="text-[11px] text-red-200 leading-relaxed">
                  <span className="font-bold uppercase text-red-300">
                    Hard-To-Borrow Direct Short Alert:
                  </span>{" "}
                  Short borrow fee of {borrowFeeRate}% exceeds safe institutional thresholds. Prime brokers can
                  recall locates at any time. Direct shorting poses unbounded asymmetric upside risk.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Safe Proxy Hedging Recommendation Engine Section */}
      <div className="bg-terminal-card border border-terminal-border/80 rounded-lg p-5 font-mono text-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-terminal-border/80 pb-3">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                Safe Proxy Hedging Recommendation Engine
              </h2>
              <p className="text-[11px] text-slate-400">
                Institutional algorithmic alternatives replacing direct HTB short exposure with squeeze-immune hedges.
              </p>
            </div>
          </div>
          <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2.5 py-1 rounded font-bold">
            0% LOCATE FEES &bull; NO MARGIN RECALL
          </span>
        </div>

        {/* 3 Hedging Strategies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {riskAnalysis.hedgingRecommendations.map((rec, idx) => (
            <div
              key={idx}
              className="bg-terminal-bg border border-terminal-border hover:border-terminal-muted rounded-lg p-4 flex flex-col justify-between space-y-3 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-terminal-cyan font-bold border border-slate-700">
                    {rec.type.replace("_", " ")}
                  </span>
                  <span className="text-emerald-400 font-bold text-xs">
                    Corr: {(rec.correlation * 100).toFixed(0)}%
                  </span>
                </div>

                <div className="text-sm font-bold text-white mb-1">{rec.strategyName}</div>
                <div className="text-[11px] text-amber-300 font-semibold mb-2">
                  Target Instrument: {rec.instrument}
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{rec.rationale}</p>
              </div>

              <div className="border-t border-terminal-border/60 pt-3 space-y-2 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-500">Hedge Ratio:</span>
                  <span className="font-bold text-slate-200">{rec.hedgeRatio}x Beta</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Carry Cost Saved:</span>
                  <span className="font-bold text-emerald-400">
                    +{rec.estimatedCarrySavingAnnualized.toFixed(1)}%/yr
                  </span>
                </div>
                <div className="bg-slate-900 p-2 rounded text-[10px] text-slate-300 border border-slate-800">
                  <span className="font-bold text-emerald-400 block mb-0.5">ACTION:</span>
                  {rec.actionDetails}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Hedging Comparison Table */}
        <div className="border-t border-terminal-border/80 pt-4">
          <div className="text-slate-300 font-bold text-xs mb-2">
            Execution Strategy Risk Comparison
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px] font-mono">
              <thead className="text-terminal-muted border-b border-terminal-border/80 uppercase text-[10px]">
                <tr>
                  <th className="py-2">Strategy</th>
                  <th className="py-2">Annual Borrow Fee</th>
                  <th className="py-2">Short Squeeze Risk</th>
                  <th className="py-2">Broker Recall Vulnerability</th>
                  <th className="py-2">Max Loss Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-terminal-border/40">
                <tr className="bg-red-950/20 text-red-200">
                  <td className="py-2 font-bold">Direct Short ${tickerInput}</td>
                  <td className="py-2 text-red-400 font-bold">{borrowFeeRate.toFixed(1)}% / yr</td>
                  <td className="py-2 text-red-400 font-bold">CRITICAL (Score: {riskAnalysis.squeezeRiskScore})</td>
                  <td className="py-2 text-red-400">Immediate Buy-In Recall</td>
                  <td className="py-2 text-red-400 font-bold">UNBOUNDED ASYMMETRIC</td>
                </tr>
                <tr className="text-slate-300">
                  <td className="py-2 font-bold text-terminal-cyan">Correlated Sector ETF Short</td>
                  <td className="py-2 text-emerald-400 font-bold">&lt; 0.30% / yr</td>
                  <td className="py-2 text-emerald-400">Negligible (Deep Liquidity)</td>
                  <td className="py-2 text-emerald-400">Immune (General Collateral)</td>
                  <td className="py-2">Standard Linear Margin</td>
                </tr>
                <tr className="text-slate-300">
                  <td className="py-2 font-bold text-emerald-400">Defined-Risk Put Spread</td>
                  <td className="py-2 text-emerald-400 font-bold">0.0% (Zero Borrow Fee)</td>
                  <td className="py-2 text-emerald-400">Zero (Option Structure)</td>
                  <td className="py-2 text-emerald-400">Zero (No Locate Required)</td>
                  <td className="py-2 text-emerald-400 font-bold">Strictly Capped to Net Debit</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RiskEnginePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500 font-mono">Loading Risk Engine...</div>}>
      <RiskEngineContent />
    </Suspense>
  );
}

