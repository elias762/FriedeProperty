"use client";

import { useState } from "react";
import {
  MapPin,
  BedDouble,
  TrendingUp,
  DollarSign,
  Percent,
  ArrowUpRight,
  BarChart3,
  Filter,
} from "lucide-react";
import {
  portfolioVillas,
  formatCurrency,
  type Villa,
} from "@/data/mockData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
} from "recharts";

const statusConfig = {
  excellent: { label: "Top Performer", color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
  good: { label: "On Track", color: "bg-blue-50 text-blue-600 border-blue-100" },
  attention: { label: "Review", color: "bg-amber-50 text-amber-600 border-amber-100" },
};

function VillaCard({ villa, onSelect }: { villa: Villa; onSelect: (v: Villa) => void }) {
  const status = statusConfig[villa.status];
  return (
    <div onClick={() => onSelect(villa)} className="chart-card cursor-pointer hover:border-brand/30 group">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs text-brand font-medium tracking-wider uppercase">{villa.type}</span>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${status.color}`}>
          {status.label}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-stone-700 group-hover:text-brand transition-colors">
        {villa.name}
      </h3>
      <div className="flex items-center gap-3 mt-1.5">
        <span className="flex items-center gap-1 text-xs text-stone-400">
          <MapPin size={12} /> {villa.location}
        </span>
        <span className="flex items-center gap-1 text-xs text-stone-400">
          <BedDouble size={12} /> {villa.bedrooms} BR
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-stone-100">
        <div>
          <p className="text-[10px] text-stone-400 uppercase tracking-wider">Occupancy</p>
          <p className="text-lg font-semibold text-stone-700 mt-0.5">{villa.occupancy}%</p>
        </div>
        <div>
          <p className="text-[10px] text-stone-400 uppercase tracking-wider">ADR</p>
          <p className="text-lg font-semibold text-stone-700 mt-0.5">{formatCurrency(villa.avgRate)}</p>
        </div>
        <div>
          <p className="text-[10px] text-stone-400 uppercase tracking-wider">ROI</p>
          <p className={`text-lg font-semibold mt-0.5 ${villa.roi >= 12 ? "text-emerald-600" : villa.roi >= 9 ? "text-stone-700" : "text-amber-600"}`}>
            {villa.roi}%
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-stone-100">
        <div>
          <p className="text-[10px] text-stone-400">Monthly Revenue</p>
          <p className="text-xl font-bold text-stone-800">{formatCurrency(villa.monthlyRevenue)}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-stone-400">Annual</p>
          <p className="text-sm font-semibold text-brand">{formatCurrency(villa.annualRevenue)}</p>
        </div>
      </div>
    </div>
  );
}

function VillaDetail({ villa, onClose }: { villa: Villa; onClose: () => void }) {
  const status = statusConfig[villa.status];
  const profitMargin = ((villa.annualRevenue - villa.costs) / villa.annualRevenue) * 100;

  // Simulate seasonal monthly data for Bali (high: Jun-Aug, Dec; low: Feb-Mar, Oct-Nov)
  const seasonFactors = [0.95, 0.85, 0.82, 0.88, 0.78, 0.98, 1.18, 1.22, 0.88, 0.82, 0.78, 1.12];
  const monthlyData = seasonFactors.map((factor, i) => {
    const revenue = Math.round(villa.monthlyRevenue * factor);
    const costs = Math.round(villa.costs / 12);
    return {
      month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
      revenue,
      costs,
    };
  });

  const occupancyData = [{ name: "Occupancy", value: villa.occupancy, fill: "#a09078" }];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-[880px] max-h-[85vh] overflow-y-auto m-4" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-stone-100 px-8 py-5 flex items-center justify-between rounded-t-2xl z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-brand font-medium tracking-wider uppercase">{villa.type}</span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${status.color}`}>{status.label}</span>
            </div>
            <h2 className="text-xl font-semibold text-stone-800">{villa.name}</h2>
            <span className="flex items-center gap-1 text-xs text-stone-400 mt-1">
              <MapPin size={12} /> {villa.location}, Bali &middot; {villa.bedrooms} Bedrooms
            </span>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 text-2xl leading-none">&times;</button>
        </div>

        <div className="p-8">
          {/* KPIs */}
          <div className="grid grid-cols-5 gap-3 mb-8">
            {[
              { label: "Annual Revenue", value: formatCurrency(villa.annualRevenue), icon: DollarSign },
              { label: "Occupancy", value: `${villa.occupancy}%`, icon: Percent },
              { label: "ROI", value: `${villa.roi}%`, icon: TrendingUp },
              { label: "ADR", value: formatCurrency(villa.avgRate), icon: BarChart3 },
              { label: "Profit Margin", value: `${profitMargin.toFixed(0)}%`, icon: ArrowUpRight },
            ].map((kpi, i) => (
              <div key={i} className="text-center p-4 rounded-xl bg-stone-50/50 border border-stone-100">
                <kpi.icon size={16} className="text-brand mx-auto mb-2" />
                <p className="text-lg font-bold text-stone-700">{kpi.value}</p>
                <p className="text-[10px] text-stone-400 uppercase tracking-wider">{kpi.label}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            <div className="col-span-2 p-5 rounded-xl border border-stone-100">
              <h4 className="text-sm font-semibold text-stone-600 mb-4">Revenue vs. Costs</h4>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0ece8" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#a8a29e" }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#a8a29e" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ borderRadius: 12, border: "1px solid #e7e5e4", fontSize: 12 }} />
                  <Bar dataKey="revenue" fill="#a09078" radius={[4, 4, 0, 0]} barSize={14} name="Revenue" />
                  <Bar dataKey="costs" fill="#e0d8cc" radius={[4, 4, 0, 0]} barSize={14} name="Costs" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="p-5 rounded-xl border border-stone-100">
              <h4 className="text-sm font-semibold text-stone-600 mb-4">Occupancy</h4>
              <ResponsiveContainer width="100%" height={140}>
                <RadialBarChart innerRadius="70%" outerRadius="100%" data={occupancyData} startAngle={180} endAngle={0} cx="50%" cy="80%">
                  <RadialBar dataKey="value" cornerRadius={8} background={{ fill: "#f5f0eb" }} />
                </RadialBarChart>
              </ResponsiveContainer>
              <p className="text-center -mt-4 text-3xl font-bold text-stone-700">{villa.occupancy}%</p>
              <p className="text-center text-xs text-stone-400 mt-1">Current Occupancy</p>

              <div className="mt-6 space-y-2">
                {[
                  ["Annual Revenue", formatCurrency(villa.annualRevenue)],
                  ["Annual Costs", formatCurrency(villa.costs)],
                  ["Net Profit", formatCurrency(villa.annualRevenue - villa.costs)],
                ].map(([label, value], i) => (
                  <div key={i} className="flex justify-between text-xs">
                    <span className="text-stone-400">{label}</span>
                    <span className="font-semibold text-stone-600">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [selectedVilla, setSelectedVilla] = useState<Villa | null>(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("revenue");

  const statuses = ["All", "Top Performer", "On Track", "Review"];
  const statusMap: Record<string, string> = { "Top Performer": "excellent", "On Track": "good", Review: "attention" };

  const filteredVillas = portfolioVillas
    .filter((v) => filterStatus === "All" || v.status === statusMap[filterStatus])
    .sort((a, b) => {
      if (sortBy === "revenue") return b.monthlyRevenue - a.monthlyRevenue;
      if (sortBy === "occupancy") return b.occupancy - a.occupancy;
      if (sortBy === "roi") return b.roi - a.roi;
      return 0;
    });

  const totals = {
    annualRevenue: portfolioVillas.reduce((s, v) => s + v.annualRevenue, 0),
    avgOccupancy: Math.round(portfolioVillas.reduce((s, v) => s + v.occupancy, 0) / portfolioVillas.length),
    avgROI: (portfolioVillas.reduce((s, v) => s + v.roi, 0) / portfolioVillas.length).toFixed(1),
  };

  const revenueChart = portfolioVillas
    .sort((a, b) => b.annualRevenue - a.annualRevenue)
    .map((v) => ({
      name: v.name.replace("Villa ", ""),
      revenue: v.annualRevenue / 1000,
      costs: v.costs / 1000,
    }));

  return (
    <div className="p-8 lg:p-10 max-w-[1360px]">
      {/* Header */}
      <div className="mb-10">
        <p className="text-sm text-brand font-medium tracking-wide uppercase mb-1">Portfolio</p>
        <h1 className="text-3xl font-semibold text-stone-800 tracking-tight">Your Villas</h1>
        <p className="text-sm text-stone-400 mt-2">Performance overview of managed properties in Bali</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="chart-card text-center">
          <p className="text-xs text-stone-400 mb-1">Managed Villas</p>
          <p className="text-3xl font-bold text-stone-700">{portfolioVillas.length}</p>
        </div>
        <div className="chart-card text-center">
          <p className="text-xs text-stone-400 mb-1">Total Revenue p.a.</p>
          <p className="text-2xl font-bold text-brand">{formatCurrency(totals.annualRevenue)}</p>
        </div>
        <div className="chart-card text-center">
          <p className="text-xs text-stone-400 mb-1">Avg. Occupancy</p>
          <p className="text-3xl font-bold text-stone-700">{totals.avgOccupancy}%</p>
        </div>
        <div className="chart-card text-center">
          <p className="text-xs text-stone-400 mb-1">Avg. ROI</p>
          <p className="text-3xl font-bold text-emerald-600">{totals.avgROI}%</p>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="chart-card mb-8">
        <h3 className="text-base font-semibold text-stone-700 mb-1">Revenue vs. Costs by Villa</h3>
        <p className="text-xs text-stone-400 mb-4">in thousands USD (annual)</p>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={revenueChart}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0ece8" />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#78716c" }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 10, fill: "#a8a29e" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}k`} />
            <Tooltip formatter={(value) => `$${Number(value).toFixed(0)}k`} contentStyle={{ borderRadius: 12, border: "1px solid #e7e5e4", fontSize: 12 }} />
            <Bar dataKey="revenue" fill="#a09078" radius={[4, 4, 0, 0]} barSize={22} name="Revenue" />
            <Bar dataKey="costs" fill="#e0d8cc" radius={[4, 4, 0, 0]} barSize={22} name="Costs" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filter & Sort */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-brand" />
          <div className="flex gap-1">
            {statuses.map((s) => (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filterStatus === s ? "bg-brand text-white" : "bg-stone-50 text-stone-500 hover:bg-stone-100"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-stone-400">
          <span>Sort:</span>
          {[
            { key: "revenue", label: "Revenue" },
            { key: "occupancy", label: "Occupancy" },
            { key: "roi", label: "ROI" },
          ].map((opt) => (
            <button key={opt.key} onClick={() => setSortBy(opt.key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                sortBy === opt.key ? "bg-brand/10 text-brand" : "bg-stone-50 text-stone-500 hover:bg-stone-100"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Villa Grid */}
      <div className="grid grid-cols-2 gap-5">
        {filteredVillas.map((villa) => (
          <VillaCard key={villa.id} villa={villa} onSelect={setSelectedVilla} />
        ))}
      </div>

      {selectedVilla && <VillaDetail villa={selectedVilla} onClose={() => setSelectedVilla(null)} />}
    </div>
  );
}
