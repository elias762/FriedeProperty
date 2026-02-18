// ============================================================
// FRIEDE. Property Management - Bali Luxury Villa Market Data
// ============================================================

// --- Monthly Market Data (Bali villa rentals, last 24 months) ---
export const monthlyMarketData = [
  { month: "Jan 2024", occupancy: 82, avgPrice: 385, demand: 88, revenue: 48200 },
  { month: "Feb 2024", occupancy: 78, avgPrice: 365, demand: 84, revenue: 44500 },
  { month: "Mar 2024", occupancy: 75, avgPrice: 348, demand: 80, revenue: 41200 },
  { month: "Apr 2024", occupancy: 80, avgPrice: 372, demand: 85, revenue: 46800 },
  { month: "May 2024", occupancy: 72, avgPrice: 335, demand: 76, revenue: 38400 },
  { month: "Jun 2024", occupancy: 85, avgPrice: 398, demand: 90, revenue: 52600 },
  { month: "Jul 2024", occupancy: 92, avgPrice: 445, demand: 96, revenue: 62800 },
  { month: "Aug 2024", occupancy: 94, avgPrice: 462, demand: 97, revenue: 66200 },
  { month: "Sep 2024", occupancy: 78, avgPrice: 358, demand: 82, revenue: 43800 },
  { month: "Oct 2024", occupancy: 74, avgPrice: 342, demand: 78, revenue: 40200 },
  { month: "Nov 2024", occupancy: 70, avgPrice: 325, demand: 74, revenue: 36800 },
  { month: "Dec 2024", occupancy: 88, avgPrice: 425, demand: 92, revenue: 58400 },
  { month: "Jan 2025", occupancy: 85, avgPrice: 395, demand: 90, revenue: 52400 },
  { month: "Feb 2025", occupancy: 80, avgPrice: 375, demand: 86, revenue: 47200 },
  { month: "Mar 2025", occupancy: 77, avgPrice: 355, demand: 82, revenue: 43600 },
  { month: "Apr 2025", occupancy: 82, avgPrice: 382, demand: 88, revenue: 49200 },
  { month: "May 2025", occupancy: 75, avgPrice: 345, demand: 79, revenue: 41500 },
  { month: "Jun 2025", occupancy: 88, avgPrice: 412, demand: 92, revenue: 56200 },
  { month: "Jul 2025", occupancy: 95, avgPrice: 468, demand: 98, revenue: 68500 },
  { month: "Aug 2025", occupancy: 96, avgPrice: 478, demand: 98, revenue: 71200 },
  { month: "Sep 2025", occupancy: 82, avgPrice: 375, demand: 86, revenue: 48800 },
  { month: "Oct 2025", occupancy: 76, avgPrice: 352, demand: 80, revenue: 42500 },
  { month: "Nov 2025", occupancy: 72, avgPrice: 335, demand: 76, revenue: 38900 },
  { month: "Dec 2025", occupancy: 90, avgPrice: 442, demand: 94, revenue: 62800 },
];

// --- ADR Development by Villa Category ---
export const priceByVillaType = [
  { quarter: "Q1 2024", luxury: 520, premium: 385, classic: 245, apartment: 145 },
  { quarter: "Q2 2024", luxury: 548, premium: 402, classic: 258, apartment: 152 },
  { quarter: "Q3 2024", luxury: 612, premium: 455, classic: 298, apartment: 178 },
  { quarter: "Q4 2024", luxury: 535, premium: 395, classic: 252, apartment: 148 },
  { quarter: "Q1 2025", luxury: 545, premium: 405, classic: 262, apartment: 155 },
  { quarter: "Q2 2025", luxury: 568, premium: 418, classic: 272, apartment: 162 },
  { quarter: "Q3 2025", luxury: 638, premium: 475, classic: 312, apartment: 188 },
  { quarter: "Q4 2025", luxury: 558, premium: 412, classic: 268, apartment: 158 },
];

// --- Occupancy by Bedroom Count ---
export const occupancyByBedrooms = [
  { bedrooms: "1 BR", occupancy: 78, avgRate: 185, demand: 82 },
  { bedrooms: "2 BR", occupancy: 85, avgRate: 295, demand: 90 },
  { bedrooms: "3 BR", occupancy: 88, avgRate: 425, demand: 94 },
  { bedrooms: "4 BR", occupancy: 82, avgRate: 565, demand: 86 },
  { bedrooms: "5+ BR", occupancy: 75, avgRate: 780, demand: 78 },
];

// --- Location Performance Data (Bali areas) ---
export const locationData = [
  { location: "Seminyak", occupancy: 92, avgPrice: 445, demand: 96, villas: 12, revenue: 680000 },
  { location: "Canggu / Berawa", occupancy: 88, avgPrice: 395, demand: 92, villas: 15, revenue: 720000 },
  { location: "Ubud", occupancy: 82, avgPrice: 365, demand: 86, villas: 8, revenue: 385000 },
  { location: "Uluwatu", occupancy: 85, avgPrice: 485, demand: 88, villas: 6, revenue: 425000 },
  { location: "Pererenan", occupancy: 86, avgPrice: 412, demand: 90, villas: 10, revenue: 542000 },
  { location: "Umalas", occupancy: 80, avgPrice: 355, demand: 84, villas: 7, revenue: 328000 },
  { location: "Jimbaran", occupancy: 78, avgPrice: 378, demand: 82, villas: 5, revenue: 265000 },
  { location: "Nusa Dua", occupancy: 76, avgPrice: 425, demand: 80, villas: 4, revenue: 248000 },
];

// --- Portfolio Villas (real FRIEDE villa names) ---
export interface Villa {
  id: string;
  name: string;
  location: string;
  type: "Luxury Villa" | "Premium Villa" | "Classic Villa" | "Apartment";
  bedrooms: number;
  occupancy: number;
  avgRate: number;
  monthlyRevenue: number;
  annualRevenue: number;
  costs: number;
  roi: number;
  status: "excellent" | "good" | "attention";
}

export const portfolioVillas: Villa[] = [
  {
    id: "FP-001",
    name: "Villa Hidden Karna",
    location: "Umalas",
    type: "Luxury Villa",
    bedrooms: 4,
    occupancy: 88,
    avgRate: 520,
    monthlyRevenue: 13900,
    annualRevenue: 166800,
    costs: 46704,
    roi: 14.2,
    status: "excellent",
  },
  {
    id: "FP-002",
    name: "Villa Luxfield No.1",
    location: "Pererenan",
    type: "Premium Villa",
    bedrooms: 3,
    occupancy: 92,
    avgRate: 425,
    monthlyRevenue: 11900,
    annualRevenue: 142800,
    costs: 37128,
    roi: 12.8,
    status: "excellent",
  },
  {
    id: "FP-003",
    name: "Villa Ash",
    location: "Canggu / Berawa",
    type: "Premium Villa",
    bedrooms: 3,
    occupancy: 85,
    avgRate: 395,
    monthlyRevenue: 10200,
    annualRevenue: 122400,
    costs: 34272,
    roi: 11.5,
    status: "good",
  },
  {
    id: "FP-004",
    name: "Villa Europa",
    location: "Seminyak",
    type: "Luxury Villa",
    bedrooms: 5,
    occupancy: 82,
    avgRate: 680,
    monthlyRevenue: 16900,
    annualRevenue: 202800,
    costs: 60840,
    roi: 13.5,
    status: "excellent",
  },
  {
    id: "FP-005",
    name: "Villa Noir",
    location: "Uluwatu",
    type: "Luxury Villa",
    bedrooms: 4,
    occupancy: 80,
    avgRate: 585,
    monthlyRevenue: 14200,
    annualRevenue: 170400,
    costs: 51120,
    roi: 12.1,
    status: "good",
  },
  {
    id: "FP-006",
    name: "Villa Nuravi",
    location: "Pererenan",
    type: "Classic Villa",
    bedrooms: 2,
    occupancy: 90,
    avgRate: 285,
    monthlyRevenue: 7800,
    annualRevenue: 93600,
    costs: 24336,
    roi: 10.8,
    status: "good",
  },
  {
    id: "FP-007",
    name: "Waveside Apartment",
    location: "Canggu / Berawa",
    type: "Apartment",
    bedrooms: 1,
    occupancy: 86,
    avgRate: 165,
    monthlyRevenue: 4300,
    annualRevenue: 51600,
    costs: 15480,
    roi: 9.2,
    status: "good",
  },
  {
    id: "FP-008",
    name: "Villa Luxfield No.2",
    location: "Pererenan",
    type: "Premium Villa",
    bedrooms: 3,
    occupancy: 78,
    avgRate: 412,
    monthlyRevenue: 9800,
    annualRevenue: 117600,
    costs: 35280,
    roi: 10.2,
    status: "good",
  },
  {
    id: "FP-009",
    name: "Villa Avante",
    location: "Seminyak",
    type: "Premium Villa",
    bedrooms: 3,
    occupancy: 84,
    avgRate: 445,
    monthlyRevenue: 11400,
    annualRevenue: 136800,
    costs: 38304,
    roi: 11.8,
    status: "good",
  },
  {
    id: "FP-010",
    name: "Green Dream Villas",
    location: "Ubud",
    type: "Classic Villa",
    bedrooms: 2,
    occupancy: 76,
    avgRate: 265,
    monthlyRevenue: 6100,
    annualRevenue: 73200,
    costs: 23424,
    roi: 8.5,
    status: "attention",
  },
];

// --- KPI Summary ---
export const kpiSummary = {
  totalVillas: 67,
  totalRevenue: 3593000,
  avgOccupancy: 84.1,
  avgADR: 418,
  avgROI: 11.4,
  revPAR: 352,
  yoyGrowth: 18.6,
  occupancyChange: 4.2,
  adrChange: 8.5,
  revenueChange: 22.8,
};

// --- Forecasting Data ---
export const forecastData = [
  { month: "Jan 2026", actual: null, optimistic: 58000, base: 54000, pessimistic: 48000 },
  { month: "Feb 2026", actual: null, optimistic: 52000, base: 48500, pessimistic: 42000 },
  { month: "Mar 2026", actual: null, optimistic: 48000, base: 45000, pessimistic: 39000 },
  { month: "Apr 2026", actual: null, optimistic: 54000, base: 50500, pessimistic: 44000 },
  { month: "May 2026", actual: null, optimistic: 46000, base: 43000, pessimistic: 37000 },
  { month: "Jun 2026", actual: null, optimistic: 62000, base: 58000, pessimistic: 52000 },
  { month: "Jul 2026", actual: null, optimistic: 75000, base: 70000, pessimistic: 62000 },
  { month: "Aug 2026", actual: null, optimistic: 78000, base: 73000, pessimistic: 65000 },
  { month: "Sep 2026", actual: null, optimistic: 54000, base: 50000, pessimistic: 44000 },
  { month: "Oct 2026", actual: null, optimistic: 48000, base: 44000, pessimistic: 38000 },
  { month: "Nov 2026", actual: null, optimistic: 44000, base: 40000, pessimistic: 35000 },
  { month: "Dec 2026", actual: null, optimistic: 68000, base: 64000, pessimistic: 56000 },
];

// --- Investment Simulation Defaults (turnkey villa package) ---
export const investmentDefaults = {
  purchasePrice: 350000,
  buildCosts: 0,
  annualAppreciation: 0.08,
  avgNightlyRate: 385,
  expectedOccupancy: 0.82,
  monthlyOperatingCosts: 1800,
  managementFee: 0.20,
};

// --- Villa Category Distribution ---
export const villaCategoryDistribution = [
  { name: "Luxury Villa", value: 28, count: 19 },
  { name: "Premium Villa", value: 38, count: 25 },
  { name: "Classic Villa", value: 22, count: 15 },
  { name: "Apartment", value: 12, count: 8 },
];

// --- Helper: Format Currency (USD) ---
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}
