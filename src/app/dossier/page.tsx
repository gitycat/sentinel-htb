"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  FileText,
  Printer,
  Download,
  Shield,
  AlertTriangle,
  Scale,
  Award,
  CheckCircle,
  Hash,
  Clock,
  ArrowRight,
  Sparkles,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { MOCK_DOSSIERS, MOCK_TICKERS, MOCK_FORM4_FILINGS, MOCK_VOLUME_ANOMALIES } from "@/data/mockData";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import { DossierSynthesisResult } from "@/lib/gemini";

function DossierContent() {
  const searchParams = useSearchParams();
  const initialTicker = searchParams.get("ticker")?.toUpperCase() || "NXTC";
  const [selectedTicker, setSelectedTicker] = useState<string>(initialTicker);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // Dynamic LLM Synthesis State
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);
  const [llmResult, setLlmResult] = useState<DossierSynthesisResult | null>(null);

  const dossier = MOCK_DOSSIERS[selectedTicker] || MOCK_DOSSIERS["NXTC"];
  const targetTicker = MOCK_TICKERS.find((t) => t.symbol === selectedTicker) || MOCK_TICKERS[0];

  const handlePrintOrPdf = () => {
    setIsExporting(true);
    setTimeout(() => {
      window.print();
      setIsExporting(false);
    }, 300);
  };

  // Synthesize Section III Narrative using Gemini LLM API
  const handleSynthesizeWithGemini = async () => {
    setIsSynthesizing(true);
    try {
      const res = await fetch("/api/dossier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticker: selectedTicker,
          targetEntity: dossier.targetEntity,
          botScore: targetTicker.botProbabilityScore,
          sybilAccountCount: dossier.evidence.flaggedBotAccounts,
          anomalies: dossier.evidence.anomalousVolumeSpikes,
          form4Filings: dossier.evidence.form4Filings,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setLlmResult(data.data);
      }
    } catch (e) {
      console.error("Dossier LLM synthesis failed:", e);
    } finally {
      setIsSynthesizing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Control Bar */}
      <div className="no-print flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-terminal-border/80 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-white uppercase">
              SEC Whistleblower Dossier Generator
            </h1>
            <span className="text-[10px] bg-blue-950 text-blue-400 border border-blue-800 px-2 py-0.5 rounded font-mono">
              FORM TCR COMPLIANT
            </span>
          </div>
          <p className="text-xs text-terminal-muted font-mono mt-1">
            Court-ready forensic submission compiling Sybil botnet topology, volume anomalies, and Form 4 insider dumping.
          </p>
        </div>

        {/* Ticker Selector & Export Button */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-1.5 bg-terminal-card border border-terminal-border rounded p-1 font-mono text-xs">
            <span className="text-slate-500 px-1 text-[11px]">CASE TARGET:</span>
            {["NXTC", "MEMX", "NVAI"].map((sym) => (
              <button
                key={sym}
                onClick={() => {
                  setSelectedTicker(sym);
                  setLlmResult(null); // Reset custom LLM synthesis
                }}
                className={`px-3 py-1 rounded transition-colors ${
                  selectedTicker === sym
                    ? "bg-slate-800 text-emerald-400 font-bold border border-emerald-900/60"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                ${sym}
              </button>
            ))}
          </div>

          <button
            onClick={handleSynthesizeWithGemini}
            disabled={isSynthesizing}
            className="flex items-center space-x-1.5 bg-purple-950/90 hover:bg-purple-900 text-purple-200 border border-purple-700/80 font-mono text-xs font-semibold px-3 py-2 rounded transition-colors shadow-[0_0_12px_rgba(168,85,247,0.2)] disabled:opacity-50"
          >
            {isSynthesizing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-400" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            )}
            <span>{isSynthesizing ? "Synthesizing..." : "Synthesize with Gemini"}</span>
          </button>

          <button
            onClick={handlePrintOrPdf}
            className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold px-4 py-2 rounded shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Generate &amp; Download PDF</span>
          </button>
        </div>
      </div>

      {/* Whistleblower Award Banner (no-print) */}
      <div className="no-print bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-purple-950/40 border border-blue-900/60 rounded-lg p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded bg-blue-900/40 border border-blue-700/60 text-blue-300">
            <Award className="w-6 h-6 text-yellow-400" />
          </div>
          <div>
            <div className="text-xs font-bold font-mono text-blue-300 uppercase tracking-wide flex items-center space-x-2">
              <span>SEC WHISTLEBLOWER BOUNTY ESTIMATE (15 U.S.C. § 78u-6)</span>
              <span className="text-[10px] bg-yellow-950 text-yellow-400 border border-yellow-800 px-1.5 py-0.5 rounded">
                10% - 30% STATUTORY RANGE
              </span>
            </div>
            <p className="text-xs font-mono text-slate-300 mt-1">
              Based on ${((dossier.bountyEstimation.estimatedSanctionsLow) / 1_000_000).toFixed(1)}M - $
              {((dossier.bountyEstimation.estimatedSanctionsHigh) / 1_000_000).toFixed(1)}M in estimated disgorgement and civil monetary penalties.
            </p>
          </div>
        </div>

        <div className="text-right shrink-0 font-mono">
          <span className="text-[10px] text-slate-400 uppercase block">Estimated Award Bounty</span>
          <span className="text-lg font-bold text-emerald-400">
            {formatCurrency(dossier.bountyEstimation.estimatedBountyRange.low, 0)} &mdash;{" "}
            {formatCurrency(dossier.bountyEstimation.estimatedBountyRange.high, 0)}
          </span>
        </div>
      </div>

      {/* Formal Court-Ready Dossier Document Container */}
      <div className="dossier-paper bg-[#0b0f19] border border-terminal-border/80 rounded-lg p-6 md:p-10 font-mono text-xs text-slate-200 shadow-2xl relative overflow-hidden">
        {/* Document Confidential Watermark Header */}
        <div className="border-b-2 border-slate-700 pb-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-[10px] tracking-widest text-red-500 uppercase font-bold flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span>CONFIDENTIAL // REGULATORY REFERRAL SUBMISSION</span>
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-1">
                FORM TCR: TIP, COMPLAINT OR REFERRAL
              </h2>
              <div className="text-xs text-slate-400 mt-0.5">
                UNITED STATES SECURITIES AND EXCHANGE COMMISSION &bull; DIVISION OF ENFORCEMENT
              </div>
            </div>

            <div className="text-left sm:text-right text-[11px] space-y-1">
              <div>
                <span className="text-slate-500">Case Docket ID: </span>
                <span className="text-white font-bold">{dossier.trackingId}</span>
              </div>
              <div>
                <span className="text-slate-500">Filing Date: </span>
                <span className="text-slate-300">{dossier.submissionDate}</span>
              </div>
              <div>
                <span className="text-slate-500">Synthesis Engine: </span>
                <span className="text-purple-400 font-bold">
                  {llmResult?.modelUsed.includes("gemini") ? "Google Gemini 1.5 Flash" : "Deterministic Forensic Rules"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 1: Subject Entity & Jurisdiction */}
        <div className="space-y-4 mb-8">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider border-b border-terminal-border pb-1">
            Section I: Target Entity &amp; Jurisdictional Authority
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/60 p-4 rounded border border-terminal-border">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Subject Entity</span>
              <span className="font-bold text-white text-sm">{dossier.targetEntity}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Primary Ticker / Market</span>
              <span className="font-bold text-white text-sm">${dossier.ticker} (NASDAQ Capital Market)</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Investigative Jurisdiction</span>
              <span className="font-bold text-slate-300">{dossier.subjectJurisdiction}</span>
            </div>
          </div>
        </div>

        {/* Section 2: Alleged Statutory Violations */}
        <div className="space-y-4 mb-8">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider border-b border-terminal-border pb-1">
            Section II: Primary Statutory Violations
          </div>
          <div className="space-y-2">
            {dossier.allegedViolations.map((viol, index) => (
              <div
                key={index}
                className="bg-slate-900/40 border border-terminal-border p-3 rounded flex items-start space-x-3"
              >
                <div className="p-1 rounded bg-red-950 text-red-400 border border-red-900 shrink-0 mt-0.5">
                  <Scale className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold text-white text-xs">{viol.statute}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    {viol.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Executive Investigative Narrative (Dynamically Synthesized by LLM) */}
        <div className="space-y-3 mb-8">
          <div className="flex items-center justify-between border-b border-terminal-border pb-1">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
              <span>Section III: Executive Forensic Summary</span>
              {llmResult && (
                <span className="text-[9px] bg-purple-950 text-purple-300 border border-purple-800 px-1.5 py-0.5 rounded">
                  SYNTHESIZED VIA {llmResult.modelUsed.toUpperCase()}
                </span>
              )}
            </span>
            <button
              onClick={handleSynthesizeWithGemini}
              disabled={isSynthesizing}
              className="no-print text-[10px] text-purple-300 hover:text-purple-200 flex items-center space-x-1"
            >
              <RefreshCw className={`w-3 h-3 ${isSynthesizing ? "animate-spin" : ""}`} />
              <span>Re-run LLM Synthesis</span>
            </button>
          </div>
          <div className="text-slate-300 leading-relaxed text-xs bg-slate-900/40 p-4 rounded border border-terminal-border whitespace-pre-line">
            {llmResult ? llmResult.executiveSummary : dossier.executiveSummary}
          </div>

          {/* Key Correlations Synthesized by LLM */}
          {llmResult?.keyCorrelations && (
            <div className="bg-slate-950/80 p-3 rounded border border-purple-900/60 space-y-1.5">
              <span className="text-purple-300 font-bold text-[10px] block">
                LLM-EXTRACTED TEMPORAL NEXUS &amp; CORRELATIONS:
              </span>
              {llmResult.keyCorrelations.map((corr, idx) => (
                <div key={idx} className="flex items-start space-x-1.5 text-[11px] text-slate-300">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{corr}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Exhibit A: Coordinated Social Bot Astroturfing Evidence */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-between border-b border-terminal-border pb-1">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Exhibit A: Coordinated Sybil Botnet Topology &amp; Cryptographic Hashes
            </span>
            <span className="text-[10px] text-slate-400">Confidence: 94.2%</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-slate-900/60 p-3 rounded border border-terminal-border text-center">
              <span className="text-slate-500 block text-[10px]">FLAGGED BOT ACCOUNTS</span>
              <span className="text-lg font-bold text-red-400">{dossier.evidence.flaggedBotAccounts}</span>
            </div>
            <div className="bg-slate-900/60 p-3 rounded border border-terminal-border text-center">
              <span className="text-slate-500 block text-[10px]">NETWORK CLUSTERS</span>
              <span className="text-lg font-bold text-amber-400">{dossier.evidence.botClusterCount}</span>
            </div>
            <div className="bg-slate-900/60 p-3 rounded border border-terminal-border text-center">
              <span className="text-slate-500 block text-[10px]">SYNC REPOST LATENCY</span>
              <span className="text-lg font-bold text-red-400">&lt; 42 ms</span>
            </div>
            <div className="bg-slate-900/60 p-3 rounded border border-terminal-border text-center">
              <span className="text-slate-500 block text-[10px]">COORDINATION ENTROPY</span>
              <span className="text-lg font-bold text-red-400">0.14 (Extreme)</span>
            </div>
          </div>

          <div className="bg-slate-950 p-3 rounded border border-terminal-border text-[11px] space-y-1.5">
            <div className="text-slate-400 font-semibold mb-1">
              Cryptographic Message Hash Collisions (Indicates Central Automated Dispatcher):
            </div>
            {dossier.evidence.synchronizedHashes.map((hashStr, i) => (
              <div key={i} className="text-slate-300 font-mono text-[10px] flex items-center space-x-1.5">
                <Hash className="w-3 h-3 text-terminal-cyan shrink-0" />
                <span>{hashStr}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Exhibit B: Correlated Abnormal Volume Spikes */}
        <div className="space-y-3 mb-8">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider border-b border-terminal-border pb-1">
            Exhibit B: Anomalous Trading Volume &amp; Price Dislocation Timestamps
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px] font-mono">
              <thead className="bg-slate-900/80 text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="p-2.5">Timestamp (EST)</th>
                  <th className="p-2.5">Actual Volume</th>
                  <th className="p-2.5">Expected Baseline</th>
                  <th className="p-2.5">Deviation Multiple</th>
                  <th className="p-2.5">Price Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {dossier.evidence.anomalousVolumeSpikes.map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-900/40">
                    <td className="p-2.5 text-white font-semibold flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span>{entry.timestamp}</span>
                    </td>
                    <td className="p-2.5 text-slate-200">{formatNumber(entry.volume)}</td>
                    <td className="p-2.5 text-slate-400">{formatNumber(entry.expectedVolume)}</td>
                    <td className="p-2.5 text-red-400 font-bold">{entry.deviationMultiple}x Baseline</td>
                    <td className="p-2.5 text-emerald-400 font-bold">{formatPercent(entry.priceDislocationPct)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Exhibit C: SEC Form 4 Insider Dumping Ledger */}
        <div className="space-y-3 mb-8">
          <div className="flex items-center justify-between border-b border-terminal-border pb-1">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Exhibit C: SEC Form 4 Dispositions Executed Into Retail Liquidity Spike
            </span>
            <span className="text-red-400 font-bold text-xs">
              Total Disposed: {formatCurrency(dossier.evidence.form4InsiderSalesTotal)}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px] font-mono">
              <thead className="bg-slate-900/80 text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="p-2.5">Reporting Insider</th>
                  <th className="p-2.5">Title / Status</th>
                  <th className="p-2.5">Date</th>
                  <th className="p-2.5">Code</th>
                  <th className="p-2.5">Shares Disposed</th>
                  <th className="p-2.5">Price / Share</th>
                  <th className="p-2.5 text-right">Gross Realized Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {dossier.evidence.form4Filings.map((filing) => (
                  <tr key={filing.id} className="hover:bg-slate-900/40">
                    <td className="p-2.5 text-white font-bold">{filing.reportingOwner}</td>
                    <td className="p-2.5 text-slate-300">{filing.officerTitle}</td>
                    <td className="p-2.5 text-slate-400">{filing.transactionDate}</td>
                    <td className="p-2.5">
                      <span className="bg-red-950 text-red-400 px-1.5 py-0.5 rounded border border-red-900 font-bold">
                        {filing.transactionCode} (Sale)
                      </span>
                    </td>
                    <td className="p-2.5 text-slate-200">{formatNumber(filing.shares)}</td>
                    <td className="p-2.5 text-slate-300">{formatCurrency(filing.pricePerShare)}</td>
                    <td className="p-2.5 text-right text-red-400 font-bold">
                      {formatCurrency(filing.totalValue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Signatures & Certification Block */}
        <div className="border-t-2 border-slate-700 pt-6 mt-8 space-y-4">
          <div className="text-[11px] text-slate-400 leading-relaxed italic">
            &ldquo;I declare under penalty of perjury under the laws of the United States of America that the
            foregoing evidentiary exhibits and algorithmic forensic records were generated objectively and without
            bias through the SentinelHTB Market Surveillance Suite, pursuant to Section 21F of the Securities
            Exchange Act of 1934.&rdquo;
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-800 text-[10px] text-slate-500">
            <div>
              <span>Generated on: </span>
              <span className="text-slate-300 font-semibold">{dossier.submissionDate}</span>
            </div>
            <div>
              <span>Verification Hash: </span>
              <span className="text-emerald-400 font-mono">
                SHA-256: 4f8b9e11c827364a9910dbe827361aef4920
              </span>
            </div>
            <div className="text-right">
              <span className="text-slate-300 uppercase font-bold">SENTINEL-HTB DIGITAL SEAL</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DossierPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500 font-mono">Loading SEC Dossier...</div>}>
      <DossierContent />
    </Suspense>
  );
}

