"use client";

import { TrendingUp, TrendingDown, Minus, type LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  accent?: boolean;
}

export function KPICard({ title, value, change, changeLabel, icon: Icon, accent = false }: KPICardProps) {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <div
      className={`rounded-2xl p-5 transition-all duration-200 hover:shadow-md ${
        accent
          ? "bg-brand text-white shadow-lg shadow-brand/20"
          : "bg-white border border-stone-200/80 hover:border-stone-300"
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            accent ? "bg-white/20" : "bg-brand/8"
          }`}
        >
          <Icon size={20} className={accent ? "text-white" : "text-brand"} strokeWidth={1.8} />
        </div>
        {change !== undefined && (
          <div
            className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
              accent
                ? "bg-white/20 text-white"
                : isPositive
                ? "bg-emerald-50 text-emerald-600"
                : isNegative
                ? "bg-red-50 text-red-500"
                : "bg-stone-50 text-stone-500"
            }`}
          >
            {isPositive ? (
              <TrendingUp size={12} />
            ) : isNegative ? (
              <TrendingDown size={12} />
            ) : (
              <Minus size={12} />
            )}
            <span>{Math.abs(change).toFixed(1)}%</span>
          </div>
        )}
      </div>
      <div>
        <p className={`text-2xl font-semibold tracking-tight ${accent ? "text-white" : "text-stone-800"}`}>
          {value}
        </p>
        <p className={`text-sm mt-1 ${accent ? "text-white/70" : "text-stone-400"}`}>
          {title}
        </p>
        {changeLabel && (
          <p className={`text-xs mt-1 ${accent ? "text-white/50" : "text-stone-300"}`}>
            {changeLabel}
          </p>
        )}
      </div>
    </div>
  );
}
