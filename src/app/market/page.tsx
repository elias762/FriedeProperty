"use client";

import { useState, useMemo } from "react";
import {
  Filter,
  Calendar,
  MapPin,
  Home,
  BedDouble,
  X,
} from "lucide-react";
import {
  monthlyMarketData,
  priceByVillaType,
  occupancyByBedrooms,
  locationData,
  formatCurrency,
} from "@/data/mockData";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Bar,
  LineChart,
  Line,
  Legend,
  ComposedChart,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

const timeRanges = ["6 Months", "12 Months", "24 Months"];
const locations = ["All", ...locationData.map((l) => l.location)];
const villaTypes = ["All", "Luxury Villa", "Premium Villa", "Classic Villa", "Apartment"];
const bedroomOptions = ["All", "1 BR", "2 BR", "3 BR", "4 BR", "5+ BR"];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="bg-white rounded-xl shadow-lg border border-stone-200 px-4 py-3 text-sm">
      <p className="font-medium text-stone-600 mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-stone-500">
          <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
          {entry.name}: <span className="font-semibold text-stone-700">
            {typeof entry.value === "number" && entry.value > 1000 ? formatCurrency(entry.value) : entry.name.toLowerCase().includes("rate") || entry.name.toLowerCase().includes("adr") ? formatCurrency(entry.value) : `${entry.value}%`}
          </span>
        </p>
      ))}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
  icon: Icon,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  icon: React.ElementType;
}) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1 block">{label}</label>
      <div className="relative">
        <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none bg-white border border-stone-200 rounded-xl pl-8 pr-8 py-2 text-sm text-stone-600 cursor-pointer hover:border-stone-300 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all w-full"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default function MarketAnalysis() {
  const [timeRange, setTimeRange] = useState("12 Months");
  const [location, setLocation] = useState("All");
  const [villaType, setVillaType] = useState("All");
  const [bedrooms, setBedrooms] = useState("All");

  const activeFilters = [
    { label: location, reset: () => setLocation("All"), isDefault: location === "All" },
    { label: villaType, reset: () => setVillaType("All"), isDefault: villaType === "All" },
    { label: bedrooms, reset: () => setBedrooms("All"), isDefault: bedrooms === "All" },
  ].filter((f) => !f.isDefault);

  const filteredMarketData = useMemo(() => {
    const months = timeRange === "6 Months" ? 6 : timeRange === "12 Months" ? 12 : 24;
    return monthlyMarketData.slice(-months);
  }, [timeRange]);

  return (
    <div className="p-8 lg:p-10 max-w-[1360px]">
      {/* Header */}
      <div className="mb-10">
        <p className="text-sm text-brand font-medium tracking-wide uppercase mb-1">Market</p>
        <h1 className="text-3xl font-semibold text-stone-800 tracking-tight">Bali Market Analysis</h1>
        <p className="text-sm text-stone-400 mt-2">Villa rental market data, trends & seasonal patterns</p>
      </div>

      {/* Filters */}
      <div className="chart-card mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={16} className="text-brand" />
          <h3 className="text-sm font-semibold text-stone-600">Filters</h3>
        </div>
        <div className="grid grid-cols-4 gap-4">
          <FilterSelect label="Time Range" value={timeRange} options={timeRanges} onChange={setTimeRange} icon={Calendar} />
          <FilterSelect label="Location" value={location} options={locations} onChange={setLocation} icon={MapPin} />
          <FilterSelect label="Villa Type" value={villaType} options={villaTypes} onChange={setVillaType} icon={Home} />
          <FilterSelect label="Bedrooms" value={bedrooms} options={bedroomOptions} onChange={setBedrooms} icon={BedDouble} />
        </div>
        {activeFilters.length > 0 && (
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-stone-100">
            <span className="text-xs text-stone-400">Active:</span>
            {activeFilters.map((f, i) => (
              <button key={i} onClick={f.reset} className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand/10 text-brand text-xs font-medium hover:bg-brand/20 transition-colors">
                {f.label} <X size={12} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Occupancy */}
        <div className="chart-card">
          <h3 className="text-base font-semibold text-stone-700">Occupancy Rate</h3>
          <p className="text-xs text-stone-400 mt-0.5 mb-6">Monthly / Seasonal trends</p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={filteredMarketData}>
              <defs>
                <linearGradient id="occGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a09078" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#a09078" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ece8" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#a8a29e" }} tickLine={false} axisLine={false} angle={-25} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 11, fill: "#a8a29e" }} tickLine={false} axisLine={false} domain={[50, 100]} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="occupancy" stroke="#a09078" strokeWidth={2.5} fill="url(#occGrad)" name="Occupancy" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* ADR by Villa Type */}
        <div className="chart-card">
          <h3 className="text-base font-semibold text-stone-700">ADR by Villa Category</h3>
          <p className="text-xs text-stone-400 mt-0.5 mb-6">Average daily rate trend (USD)</p>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={priceByVillaType}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ece8" />
              <XAxis dataKey="quarter" tick={{ fontSize: 10, fill: "#a8a29e" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#a8a29e" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="line" iconSize={12} formatter={(value) => <span className="text-xs text-stone-500 ml-1">{value}</span>} />
              <Line type="monotone" dataKey="luxury" stroke="#7d7060" strokeWidth={2} dot={false} name="Luxury Rate" />
              <Line type="monotone" dataKey="premium" stroke="#a09078" strokeWidth={2} dot={false} name="Premium Rate" />
              <Line type="monotone" dataKey="classic" stroke="#c4b8a8" strokeWidth={2} dot={false} name="Classic Rate" />
              <Line type="monotone" dataKey="apartment" stroke="#e0d8cc" strokeWidth={2} dot={false} name="Apartment Rate" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Demand vs Occupancy */}
        <div className="col-span-2 chart-card">
          <h3 className="text-base font-semibold text-stone-700">Demand vs. Occupancy</h3>
          <p className="text-xs text-stone-400 mt-0.5 mb-6">Identify market potential</p>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={filteredMarketData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ece8" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#a8a29e" }} tickLine={false} axisLine={false} angle={-25} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 11, fill: "#a8a29e" }} tickLine={false} axisLine={false} domain={[50, 100]} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="demand" fill="#a09078" radius={[4, 4, 0, 0]} barSize={14} name="Demand" opacity={0.35} />
              <Line type="monotone" dataKey="occupancy" stroke="#7d7060" strokeWidth={2.5} dot={false} name="Occupancy" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Radar by Bedrooms */}
        <div className="chart-card">
          <h3 className="text-base font-semibold text-stone-700 mb-1">By Bedrooms</h3>
          <p className="text-xs text-stone-400 mb-4">Occupancy & demand profile</p>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={occupancyByBedrooms}>
              <PolarGrid stroke="#e8e0d8" />
              <PolarAngleAxis dataKey="bedrooms" tick={{ fontSize: 10, fill: "#78716c" }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 9, fill: "#a8a29e" }} />
              <Radar name="Occupancy" dataKey="occupancy" stroke="#a09078" fill="#a09078" fillOpacity={0.2} strokeWidth={2} />
              <Radar name="Demand" dataKey="demand" stroke="#7d7060" fill="#7d7060" fillOpacity={0.1} strokeWidth={2} />
              <Legend iconType="circle" iconSize={6} formatter={(value) => <span className="text-xs text-stone-500 ml-1">{value}</span>} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bedroom Detail Cards */}
      <div className="chart-card">
        <h3 className="text-base font-semibold text-stone-700 mb-1">Performance by Bedroom Count</h3>
        <p className="text-xs text-stone-400 mb-6">Key metrics across villa sizes</p>
        <div className="grid grid-cols-5 gap-4">
          {occupancyByBedrooms.map((item, i) => (
            <div key={i} className="text-center p-5 rounded-xl bg-stone-50/50 border border-stone-100">
              <p className="text-xs font-medium text-stone-400 mb-2">{item.bedrooms}</p>
              <p className="text-2xl font-semibold text-stone-700">{item.occupancy}%</p>
              <p className="text-[10px] text-stone-400 mt-1">Occupancy</p>
              <div className="mt-3 pt-3 border-t border-stone-100">
                <p className="text-sm font-semibold text-brand">{formatCurrency(item.avgRate)}</p>
                <p className="text-[10px] text-stone-400">Avg. Nightly Rate</p>
              </div>
              <div className="mt-2">
                <p className="text-sm font-medium text-stone-600">{item.demand}%</p>
                <p className="text-[10px] text-stone-400">Demand Score</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
