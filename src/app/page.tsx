"use client";

import { KPICard } from "@/components/KPICard";
import {
  Building2,
  DollarSign,
  Percent,
  TrendingUp,
  Activity,
  Calendar,
} from "lucide-react";
import {
  kpiSummary,
  monthlyMarketData,
  villaCategoryDistribution,
  formatCurrency,
  locationData,
} from "@/data/mockData";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const revenueData = monthlyMarketData.slice(-12);

const CATEGORY_COLORS = ["#7d7060", "#a09078", "#c4b8a8", "#e0d8cc"];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="bg-white rounded-xl shadow-lg border border-stone-200 px-4 py-3 text-sm">
      <p className="font-medium text-stone-600 mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-stone-500">
          <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
          {entry.name}: <span className="font-semibold text-stone-700">
            {typeof entry.value === "number" && entry.name !== "Occupancy" ? formatCurrency(entry.value) : `${entry.value}%`}
          </span>
        </p>
      ))}
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="p-8 lg:p-10 max-w-[1360px]">
      {/* Header */}
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-sm text-brand font-medium tracking-wide uppercase mb-1">Overview</p>
          <h1 className="text-3xl font-semibold text-stone-800 tracking-tight">Portfolio Dashboard</h1>
          <p className="text-sm text-stone-400 mt-2">Bali luxury villa performance at a glance</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-stone-200 text-sm text-stone-500">
          <Calendar size={15} />
          <span>Last 12 Months</span>
        </div>
      </div>

      {/* KPI Cards - cleaner, fewer */}
      <div className="grid grid-cols-5 gap-4 mb-10">
        <KPICard
          title="Total Revenue"
          value={formatCurrency(kpiSummary.totalRevenue)}
          change={kpiSummary.revenueChange}
          changeLabel="vs. last year"
          icon={DollarSign}
          accent
        />
        <KPICard
          title="Avg. Occupancy"
          value={`${kpiSummary.avgOccupancy}%`}
          change={kpiSummary.occupancyChange}
          changeLabel="vs. last year"
          icon={Percent}
        />
        <KPICard
          title="Avg. Daily Rate"
          value={formatCurrency(kpiSummary.avgADR)}
          change={kpiSummary.adrChange}
          changeLabel="vs. last year"
          icon={TrendingUp}
        />
        <KPICard
          title="RevPAR"
          value={formatCurrency(kpiSummary.revPAR)}
          icon={Activity}
        />
        <KPICard
          title="Managed Villas"
          value={kpiSummary.totalVillas.toString()}
          change={kpiSummary.yoyGrowth}
          changeLabel="growth YoY"
          icon={Building2}
        />
      </div>

      {/* Main Chart Row */}
      <div className="grid grid-cols-5 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="col-span-3 chart-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-semibold text-stone-700">Revenue Trend</h3>
              <p className="text-xs text-stone-400 mt-0.5">Average monthly revenue per villa (USD)</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a09078" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#a09078" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ece8" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#a8a29e" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#a8a29e" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#a09078" strokeWidth={2.5} fill="url(#revenueGradient)" name="Revenue" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Villa Categories */}
        <div className="col-span-2 chart-card">
          <h3 className="text-base font-semibold text-stone-700 mb-1">Villa Categories</h3>
          <p className="text-xs text-stone-400 mb-4">Portfolio distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={villaCategoryDistribution}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={4}
                dataKey="count"
              >
                {villaCategoryDistribution.map((_, index) => (
                  <Cell key={index} fill={CATEGORY_COLORS[index]} stroke="none" />
                ))}
              </Pie>
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                iconSize={8}
                formatter={(value) => <span className="text-xs text-stone-500 ml-1">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Occupancy & ADR */}
      <div className="chart-card mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-semibold text-stone-700">Occupancy & Average Daily Rate</h3>
            <p className="text-xs text-stone-400 mt-0.5">Seasonal patterns across Bali portfolio</p>
          </div>
          <div className="flex gap-4 text-xs text-stone-400">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-brand rounded" /> Occupancy (%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-brand-light rounded" /> ADR ($)
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="occupancyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a09078" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#a09078" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#c4b8a8" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#c4b8a8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0ece8" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#a8a29e" }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#a8a29e" }} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="occupancy" stroke="#a09078" strokeWidth={2} fill="url(#occupancyGrad)" name="Occupancy" />
            <Area type="monotone" dataKey="avgPrice" stroke="#c4b8a8" strokeWidth={2} fill="url(#priceGrad)" name="ADR" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Location Performance Table */}
      <div className="chart-card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-semibold text-stone-700">Performance by Location</h3>
            <p className="text-xs text-stone-400 mt-0.5">Bali area comparison</p>
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-stone-100">
              <th className="text-left py-3 px-4 text-xs font-medium text-stone-400 uppercase tracking-wider">Location</th>
              <th className="text-right py-3 px-4 text-xs font-medium text-stone-400 uppercase tracking-wider">Villas</th>
              <th className="text-right py-3 px-4 text-xs font-medium text-stone-400 uppercase tracking-wider">Occupancy</th>
              <th className="text-right py-3 px-4 text-xs font-medium text-stone-400 uppercase tracking-wider">ADR</th>
              <th className="text-right py-3 px-4 text-xs font-medium text-stone-400 uppercase tracking-wider">Demand</th>
              <th className="text-right py-3 px-4 text-xs font-medium text-stone-400 uppercase tracking-wider">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {locationData.map((loc, i) => (
              <tr key={i} className="border-b border-stone-50 hover:bg-stone-50/50 transition-colors">
                <td className="py-3.5 px-4 font-medium text-stone-700">{loc.location}</td>
                <td className="py-3.5 px-4 text-right text-stone-500">{loc.villas}</td>
                <td className="py-3.5 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-16 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                      <div className="h-full bg-brand rounded-full" style={{ width: `${loc.occupancy}%` }} />
                    </div>
                    <span className="text-stone-600 font-medium w-10 text-right">{loc.occupancy}%</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-right text-stone-600 font-medium">{formatCurrency(loc.avgPrice)}</td>
                <td className="py-3.5 px-4 text-right">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                    loc.demand >= 90 ? "bg-emerald-50 text-emerald-600" :
                    loc.demand >= 80 ? "bg-amber-50 text-amber-600" :
                    "bg-stone-50 text-stone-500"
                  }`}>
                    {loc.demand}%
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right text-stone-600 font-semibold">{formatCurrency(loc.revenue)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
