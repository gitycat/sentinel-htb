import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, decimals: number = 2): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatNumber(value: number): string {
  if (value >= 1_000_000_000) {
    return (value / 1_000_000_000).toFixed(2) + "B";
  }
  if (value >= 1_000_000) {
    return (value / 1_000_000).toFixed(2) + "M";
  }
  if (value >= 1_000) {
    return (value / 1_000).toFixed(1) + "K";
  }
  return value.toLocaleString();
}

export function formatPercent(value: number, includeSign: boolean = true): string {
  const prefix = includeSign && value > 0 ? "+" : "";
  return `${prefix}${value.toFixed(1)}%`;
}

export function getRiskBadgeClasses(risk: string): string {
  switch (risk.toUpperCase()) {
    case "CRITICAL":
    case "CRITICAL TRAP":
    case "EXTREME_SQUEEZE":
      return "bg-red-950 text-red-400 border border-red-900/50 px-3 py-1 rounded-full text-xs font-semibold";
    case "ELEVATED":
    case "HIGH_RISK":
    case "SUSPICIOUS":
      return "bg-amber-950 text-amber-400 border border-amber-900/50 px-3 py-1 rounded-full text-xs font-semibold";
    case "MODERATE":
    case "CAUTION":
      return "bg-amber-950 text-amber-400 border border-amber-900/50 px-3 py-1 rounded-full text-xs font-semibold";
    default:
      return "bg-emerald-950 text-emerald-400 border border-emerald-900/50 px-3 py-1 rounded-full text-xs font-semibold";
  }
}
