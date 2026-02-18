"use client";

import { useState, useMemo } from "react";
import {
  Calculator,
  DollarSign,
  Target,
  CheckCircle2,
  AlertCircle,
  BarChart3,
} from "lucide-react";
import {
  forecastData,
  monthlyMarketData,
  investmentDefaults,
  formatCurrency,
} from "@/data/mockData";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  Bar,
  ReferenceLine,
  ComposedChart,
} from "recharts";

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  unit,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
  unit?: string;
}) {
  const display = format ? format(value) : `${value}${unit || ""}`;
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm text-stone-500">{label}</span>
        <span className="text-sm font-semibold text-stone-700">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:bg-brand [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer
          [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white"
        style={{
          background: `linear-gradient(to right, #a09078 0%, #a09078 ${percent}%, #e7e5e4 ${percent}%, #e7e5e4 100%)`,
        }}
      />
    </div>
  );
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="bg-white rounded-xl shadow-lg border border-stone-200 px-4 py-3 text-sm">
      <p className="font-medium text-stone-600 mb-1">{label}</p>
      {payload.map((entry, i) => (
        entry.value !== null && (
          <p key={i} className="text-stone-500">
            <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
            {entry.name}: <span className="font-semibold text-stone-700">{formatCurrency(entry.value)}</span>
          </p>
        )
      ))}
    </div>
  );
}

export default function Investment() {
  const [purchasePrice, setPurchasePrice] = useState(investmentDefaults.purchasePrice);
  const [buildCosts, setBuildCosts] = useState(investmentDefaults.buildCosts);
  const [nightlyRate, setNightlyRate] = useState(investmentDefaults.avgNightlyRate);
  const [occupancy, setOccupancy] = useState(investmentDefaults.expectedOccupancy * 100);
  const [operatingCosts, setOperatingCosts] = useState(investmentDefaults.monthlyOperatingCosts);
  const [managementFee, setManagementFee] = useState(investmentDefaults.managementFee * 100);
  const [appreciation, setAppreciation] = useState(investmentDefaults.annualAppreciation * 100);

  const analysis = useMemo(() => {
    const totalInvestment = purchasePrice + buildCosts;

    const annualGrossRevenue = nightlyRate * 365 * (occupancy / 100);
    const annualManagementFee = annualGrossRevenue * (managementFee / 100);
    const annualOperatingCosts = operatingCosts * 12;
    const annualNetIncome = annualGrossRevenue - annualManagementFee - annualOperatingCosts;
    const monthlyCashflow = annualNetIncome / 12;
    const annualROI = (annualNetIncome / totalInvestment) * 100;
    const grossYield = (annualGrossRevenue / totalInvestment) * 100;
    const netYield = (annualNetIncome / totalInvestment) * 100;

    // Break-even calculation
    let cumulativeCashflow = -totalInvestment;
    const cashflowTimeline = [];
    let breakEvenYear = -1;

    for (let year = 0; year <= 12; year++) {
      const yearRevenue = annualGrossRevenue * Math.pow(1 + appreciation / 100, year);
      const yearCosts = annualManagementFee + annualOperatingCosts;
      cumulativeCashflow += year === 0 ? 0 : yearRevenue - yearCosts;
      const propertyValue = totalInvestment * Math.pow(1 + appreciation / 100, year);

      if (cumulativeCashflow >= 0 && breakEvenYear === -1 && year > 0) {
        breakEvenYear = year;
      }

      cashflowTimeline.push({
        year: `Year ${year}`,
        cashflow: Math.round(year === 0 ? -totalInvestment : yearRevenue - yearCosts),
        cumulative: Math.round(cumulativeCashflow),
        propertyValue: Math.round(propertyValue),
      });
    }

    return {
      totalInvestment,
      annualGrossRevenue,
      annualNetIncome,
      monthlyCashflow,
      annualROI,
      grossYield,
      netYield,
      breakEvenYear,
      cashflowTimeline,
      revpar: nightlyRate * (occupancy / 100),
    };
  }, [purchasePrice, buildCosts, nightlyRate, occupancy, operatingCosts, managementFee, appreciation]);

  const historicalLast6 = monthlyMarketData.slice(-6).map((d) => ({
    month: d.month,
    actual: d.revenue,
    optimistic: null,
    base: null,
    pessimistic: null,
  }));
  const combinedForecast = [...historicalLast6, ...forecastData];

  return (
    <div className="p-8 lg:p-10 max-w-[1360px]">
      {/* Header */}
      <div className="mb-10">
        <p className="text-sm text-brand font-medium tracking-wide uppercase mb-1">Investment</p>
        <h1 className="text-3xl font-semibold text-stone-800 tracking-tight">Villa Investment Simulator</h1>
        <p className="text-sm text-stone-400 mt-2">Analyze returns for turnkey Bali villa investments</p>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Left: Parameters */}
        <div className="space-y-6">
          <div className="chart-card">
            <h3 className="text-sm font-semibold text-stone-600 mb-5 flex items-center gap-2">
              <DollarSign size={16} className="text-brand" />
              Investment
            </h3>
            <div className="space-y-5">
              <Slider label="Villa Purchase Price" value={purchasePrice} min={150000} max={1500000} step={25000} onChange={setPurchasePrice} format={formatCurrency} />
              <Slider label="Build / Renovation" value={buildCosts} min={0} max={500000} step={10000} onChange={setBuildCosts} format={formatCurrency} />
              <Slider label="Annual Appreciation" value={appreciation} min={0} max={15} step={0.5} onChange={setAppreciation} unit="%" />
            </div>
          </div>

          <div className="chart-card">
            <h3 className="text-sm font-semibold text-stone-600 mb-5 flex items-center gap-2">
              <BarChart3 size={16} className="text-brand" />
              Revenue Assumptions
            </h3>
            <div className="space-y-5">
              <Slider label="Avg. Nightly Rate" value={nightlyRate} min={100} max={1200} step={25} onChange={setNightlyRate} format={formatCurrency} />
              <Slider label="Expected Occupancy" value={occupancy} min={40} max={100} step={1} onChange={setOccupancy} unit="%" />
              <Slider label="Monthly Operating Costs" value={operatingCosts} min={500} max={8000} step={100} onChange={setOperatingCosts} format={formatCurrency} />
              <Slider label="Management Fee" value={managementFee} min={0} max={35} step={1} onChange={setManagementFee} unit="%" />
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="col-span-2 space-y-6">
          {/* Key Results */}
          <div className="grid grid-cols-4 gap-4">
            <div className="chart-card text-center">
              <p className="text-xs text-stone-400 mb-1">Annual ROI</p>
              <p className={`text-2xl font-bold ${analysis.annualROI > 0 ? "text-emerald-600" : "text-red-500"}`}>
                {analysis.annualROI.toFixed(1)}%
              </p>
            </div>
            <div className="chart-card text-center">
              <p className="text-xs text-stone-400 mb-1">Monthly Cashflow</p>
              <p className={`text-2xl font-bold ${analysis.monthlyCashflow > 0 ? "text-emerald-600" : "text-red-500"}`}>
                {formatCurrency(Math.round(analysis.monthlyCashflow))}
              </p>
            </div>
            <div className="chart-card text-center">
              <p className="text-xs text-stone-400 mb-1">Break-Even</p>
              <p className="text-2xl font-bold text-brand">
                {analysis.breakEvenYear > 0 ? `${analysis.breakEvenYear} Years` : "> 12 Y"}
              </p>
            </div>
            <div className="chart-card text-center">
              <p className="text-xs text-stone-400 mb-1">RevPAR</p>
              <p className="text-2xl font-bold text-stone-700">
                {formatCurrency(Math.round(analysis.revpar))}
              </p>
            </div>
          </div>

          {/* Financial Summary */}
          <div className="chart-card">
            <h3 className="text-sm font-semibold text-stone-600 mb-4 flex items-center gap-2">
              <Calculator size={16} className="text-brand" />
              Financial Summary
            </h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
              {[
                ["Total Investment", formatCurrency(analysis.totalInvestment), false],
                ["Annual Gross Revenue", formatCurrency(Math.round(analysis.annualGrossRevenue)), true],
                ["Annual Net Income", formatCurrency(Math.round(analysis.annualNetIncome)), analysis.annualNetIncome > 0],
                ["Gross Yield", `${analysis.grossYield.toFixed(1)}%`, false],
                ["Net Yield", `${analysis.netYield.toFixed(1)}%`, analysis.netYield > 0],
                ["Monthly Cashflow", formatCurrency(Math.round(analysis.monthlyCashflow)), analysis.monthlyCashflow > 0],
              ].map(([label, value, positive], i) => (
                <div key={i} className="flex justify-between py-2 border-b border-stone-50">
                  <span className="text-stone-500">{label as string}</span>
                  <span className={`font-semibold ${positive ? "text-emerald-600" : "text-stone-700"}`}>{value as string}</span>
                </div>
              ))}
            </div>

            {/* Assessment */}
            <div className={`mt-5 p-4 rounded-xl flex items-start gap-3 ${
              analysis.annualROI > 10
                ? "bg-emerald-50 border border-emerald-100"
                : analysis.annualROI > 5
                ? "bg-amber-50 border border-amber-100"
                : "bg-red-50 border border-red-100"
            }`}>
              {analysis.annualROI > 10 ? (
                <CheckCircle2 size={20} className="text-emerald-500 mt-0.5 shrink-0" />
              ) : (
                <AlertCircle size={20} className={analysis.annualROI > 5 ? "text-amber-500" : "text-red-500"} />
              )}
              <div>
                <p className={`text-sm font-semibold ${
                  analysis.annualROI > 10 ? "text-emerald-700" : analysis.annualROI > 5 ? "text-amber-700" : "text-red-700"
                }`}>
                  {analysis.annualROI > 10 ? "Strong Investment Opportunity" : analysis.annualROI > 5 ? "Moderate Return Potential" : "Below Target Returns"}
                </p>
                <p className={`text-xs mt-0.5 ${
                  analysis.annualROI > 10 ? "text-emerald-600" : analysis.annualROI > 5 ? "text-amber-600" : "text-red-600"
                }`}>
                  {analysis.annualROI > 10
                    ? `At ${occupancy}% occupancy and ${formatCurrency(nightlyRate)} ADR, this villa generates ${analysis.annualROI.toFixed(1)}% annual returns with break-even in ${analysis.breakEvenYear > 0 ? `${analysis.breakEvenYear} years` : "12+ years"}.`
                    : analysis.annualROI > 5
                    ? `${analysis.annualROI.toFixed(1)}% ROI is moderate. Consider optimizing occupancy or adjusting the nightly rate.`
                    : `Current parameters yield only ${analysis.annualROI.toFixed(1)}% ROI. Review pricing and cost structure.`}
                </p>
              </div>
            </div>
          </div>

          {/* Break-Even Chart */}
          <div className="chart-card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-stone-700 flex items-center gap-2">
                  <Target size={16} className="text-brand" />
                  Break-Even Analysis
                </h3>
                <p className="text-xs text-stone-400 mt-0.5">Cumulative cashflow over 12 years</p>
              </div>
              {analysis.breakEvenYear > 0 && (
                <span className="text-xs font-medium text-brand bg-brand/10 px-3 py-1 rounded-full">
                  Break-even: Year {analysis.breakEvenYear}
                </span>
              )}
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <ComposedChart data={analysis.cashflowTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0ece8" />
                <XAxis dataKey="year" tick={{ fontSize: 10, fill: "#a8a29e" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#a8a29e" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="line" iconSize={12} formatter={(value) => <span className="text-xs text-stone-500 ml-1">{value}</span>} />
                <ReferenceLine y={0} stroke="#d6d3d1" strokeDasharray="4 4" />
                <Bar dataKey="cashflow" fill="#c4b8a8" radius={[4, 4, 0, 0]} barSize={18} name="Annual Cashflow" />
                <Line type="monotone" dataKey="cumulative" stroke="#a09078" strokeWidth={2.5} dot={false} name="Cumulative" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Forecast */}
          <div className="chart-card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-stone-700">Revenue Forecast 2026</h3>
                <p className="text-xs text-stone-400 mt-0.5">Scenario analysis: optimistic / base / conservative</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={combinedForecast}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0ece8" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#a8a29e" }} tickLine={false} axisLine={false} angle={-25} textAnchor="end" height={50} />
                <YAxis tick={{ fontSize: 10, fill: "#a8a29e" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="line" iconSize={12} formatter={(value) => <span className="text-xs text-stone-500 ml-1">{value}</span>} />
                <Line type="monotone" dataKey="actual" stroke="#44403c" strokeWidth={2.5} dot={{ r: 3, fill: "#44403c" }} name="Actual" connectNulls={false} />
                <Line type="monotone" dataKey="optimistic" stroke="#10b981" strokeWidth={2} strokeDasharray="6 3" dot={false} name="Optimistic" />
                <Line type="monotone" dataKey="base" stroke="#a09078" strokeWidth={2.5} dot={false} name="Base" />
                <Line type="monotone" dataKey="pessimistic" stroke="#f87171" strokeWidth={2} strokeDasharray="6 3" dot={false} name="Conservative" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
