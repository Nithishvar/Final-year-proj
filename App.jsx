import React, { useState, useEffect, useMemo } from "react";
import {
  Tractor,
  ClipboardCheck,
  ShoppingCart,
  MapPin,
  BarChart3,
  Package,
  Truck,
  CheckCircle2,
  AlertCircle,
  Search,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  DollarSign,
  QrCode,
  Leaf,
  Navigation,
  Sparkles,
  Loader2,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  LineChart,
  ShieldCheck,
  Users2,
  Globe2,
  Activity,
  Info,
} from "lucide-react";

// ------------------------- MOCK / INITIAL DATA -------------------------

const INITIAL_MARKET_DATA = [
  { id: 101, state: "Maharashtra", district: "Nashik", market: "Lasalgaon", commodity: "Onion", variety: "Red Nashik", min: 1250, max: 2470, modal: 1680, trend: "up" },
  { id: 102, state: "Maharashtra", district: "Nashik", market: "Pimpalgaon", commodity: "Onion", variety: "Summer", min: 1100, max: 2200, modal: 1650, trend: "up" },
  { id: 103, state: "Maharashtra", district: "Pune", market: "Pune APMC", commodity: "Onion", variety: "Local", min: 1300, max: 2100, modal: 1700, trend: "stable" },

  { id: 201, state: "Karnataka", district: "Kolar", market: "Kolar APMC", commodity: "Tomato", variety: "Hybrid", min: 1000, max: 2000, modal: 1700, trend: "down" },
  { id: 202, state: "Karnataka", district: "Kolar", market: "Bangarpet", commodity: "Tomato", variety: "Desi", min: 800, max: 1500, modal: 1200, trend: "down" },
  { id: 203, state: "Karnataka", district: "Bangalore", market: "Ramanagara", commodity: "Tomato", variety: "Hybrid", min: 1500, max: 2500, modal: 2000, trend: "up" },

  { id: 301, state: "Punjab", district: "Ludhiana", market: "Khanna", commodity: "Wheat", variety: "Sharbati", min: 2400, max: 2650, modal: 2515, trend: "stable" },
  { id: 302, state: "Madhya Pradesh", district: "Sehore", market: "Sehore", commodity: "Wheat", variety: "Lokwan", min: 2300, max: 2800, modal: 2550, trend: "up" },
  { id: 303, state: "Uttar Pradesh", district: "Kanpur", market: "Kanpur", commodity: "Wheat", variety: "Dara", min: 2350, max: 2550, modal: 2450, trend: "stable" },

  { id: 401, state: "Madhya Pradesh", district: "Indore", market: "Indore APMC", commodity: "Soybean", variety: "Yellow", min: 3800, max: 4500, modal: 4240, trend: "up" },
  { id: 402, state: "Madhya Pradesh", district: "Ujjain", market: "Ujjain", commodity: "Soybean", variety: "Yellow", min: 3900, max: 4400, modal: 4150, trend: "down" },
  { id: 403, state: "Maharashtra", district: "Latur", market: "Latur", commodity: "Soybean", variety: "Local", min: 4000, max: 4600, modal: 4300, trend: "up" },

  { id: 501, state: "Gujarat", district: "Rajkot", market: "Rajkot APMC", commodity: "Cotton", variety: "Shankar-6", min: 6500, max: 7400, modal: 7075, trend: "up" },
  { id: 502, state: "Gujarat", district: "Amreli", market: "Amreli", commodity: "Cotton", variety: "Medium Staple", min: 6200, max: 7100, modal: 6800, trend: "stable" },

  { id: 601, state: "Kerala", district: "Idukki", market: "Kumily", commodity: "Cardamom", variety: "8mm", min: 180000, max: 210000, modal: 195000, trend: "up" },
  { id: 602, state: "Rajasthan", district: "Jodhpur", market: "Jodhpur", commodity: "Cumin", variety: "Jeera", min: 25000, max: 28000, modal: 26500, trend: "down" },
];

const INITIAL_HARVESTS = [
  {
    id: "BATCH-2025-001",
    farmer: "Ramesh Kumar",
    crop: "Onion",
    variety: "Red Nashik",
    quantity: "5000",
    unit: "kg",
    date: "2025-11-20",
    status: "Inspected",
    grade: "A",
    qualityScore: 92,
    location: "Nashik, Maharashtra",
    description:
      "Premium Red Nashik onions, well cured, uniform size, strong pungency and ideal for storage and export-focused buyers.",
    pricePerUnit: 26,
  },
  {
    id: "BATCH-2025-002",
    farmer: "Suresh Patil",
    crop: "Tomato",
    variety: "Hybrid",
    quantity: "2000",
    unit: "kg",
    date: "2025-11-22",
    status: "Pending",
    grade: null,
    qualityScore: null,
    location: "Pune, Maharashtra",
    description: "",
    pricePerUnit: 18,
  },
  {
    id: "BATCH-2025-003",
    farmer: "Kiran Singh",
    crop: "Wheat",
    variety: "Sharbati",
    quantity: "8000",
    unit: "kg",
    date: "2025-11-19",
    status: "Transit",
    grade: "A",
    qualityScore: 90,
    location: "Ludhiana, Punjab",
    description: "High-protein Sharbati wheat suitable for premium atta brands.",
    pricePerUnit: 27,
  },
];

// fake AI utility (replace with real API if you want)
const fakeAIResponse = (prompt) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        "Based on current mandi trends, onions in Nashik and soybeans in MP are showing bullish momentum, while tomatoes remain volatile. Farmers with good storage can hold onions for marginal upside, while perishable lots should be liquidated quickly to reduce risk."
      );
    }, 1200);
  });

// --------------------------- SMALL REUSABLE UI ---------------------------

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm ${className}`}>{children}</div>
);

const Badge = ({ variant = "default", children }) => {
  const styles = {
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    danger: "bg-red-50 text-red-700 border-red-200",
    neutral: "bg-slate-50 text-slate-600 border-slate-200",
    info: "bg-indigo-50 text-indigo-700 border-indigo-200",
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[variant] || styles.neutral}`}>
      {children}
    </span>
  );
};

const StatPill = ({ label, value, icon: Icon, trend, trendValue }) => (
  <Card className="p-4 flex items-center gap-4 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-900 text-white border-none shadow-lg">
    <div className="p-2 rounded-xl bg-slate-800/80">
      <Icon className="w-5 h-5 text-emerald-400" />
    </div>
    <div className="flex-1">
      <p className="text-xs uppercase tracking-[0.12em] text-slate-400 font-semibold">{label}</p>
      <p className="text-xl md:text-2xl font-bold leading-tight">{value}</p>
    </div>
    {trend && (
      <div className="flex flex-col items-end gap-1">
        <span
          className={`inline-flex items-center text-xs font-semibold px-2 py-1 rounded-full ${
            trend === "up" ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
          }`}
        >
          {trend === "up" ? (
            <ArrowUpRight className="w-3 h-3 mr-1" />
          ) : (
            <ArrowDownRight className="w-3 h-3 mr-1" />
          )}
          {trendValue}
        </span>
        <span className="text-[10px] text-slate-400">vs last week</span>
      </div>
    )}
  </Card>
);

// --------------------------- TICKER ---------------------------

const AgriTicker = ({ prices, lastUpdated }) => (
  <div className="bg-slate-900 text-white overflow-hidden py-2 whitespace-nowrap relative z-20 border-b border-slate-800">
    <div className="inline-block animate-[marquee_80s_linear_infinite] pl-4">
      {prices.map((p) => (
        <span key={p.id} className="mx-6 text-xs sm:text-sm font-mono inline-flex items-center">
          <span className="text-emerald-400 font-bold mr-2">{p.commodity}</span>
          <span className="text-slate-400 text-[10px] mr-2 hidden sm:inline">
            [{p.market}, {p.state}]
          </span>
          <span className="text-white font-semibold">₹{p.modal}</span>
          {p.trend === "up" && <ArrowUpRight className="w-4 h-4 text-emerald-400 ml-1" />}
          {p.trend === "down" && <ArrowDownRight className="w-4 h-4 text-red-400 ml-1" />}
          {p.trend === "stable" && <span className="w-2 h-2 rounded-full bg-slate-400 ml-2" />}
        </span>
      ))}
    </div>
    <style>{`
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-100%); }
      }
    `}</style>
    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 hidden sm:flex items-center gap-2">
  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
  Live • Updated {lastUpdated ? lastUpdated.toLocaleTimeString() : "--"}


    </div>
  </div>
);

// --------------------------- SIDEBAR ---------------------------

const Sidebar = ({ activeTab, setActiveTab, activeRole, setActiveRole, mobileOpen, setMobileOpen }) => {
  const navItems = [
    { key: "overview", label: "Executive Overview", icon: BarChart3 },
    { key: "market", label: "Live Markets", icon: TrendingUp },
    { key: "farmer", label: "Farmer Console", icon: Tractor },
    { key: "inspector", label: "Inspector Console", icon: ClipboardCheck },
    { key: "buyer", label: "Buyer & Logistics", icon: ShoppingCart },
    { key: "trace", label: "Traceability & Batches", icon: QrCode },
  ];

  const sidebarBody = (
    <>
      <div className="p-5 border-b border-slate-800 flex items-center gap-3">
        <div className="bg-emerald-500 p-2 rounded-xl shadow-lg shadow-emerald-700/40">
          <Leaf className="w-6 h-6 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-bold text-white tracking-tight leading-tight">
            AgriTrace<span className="text-emerald-400">.ai</span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
            Farm-to-Market Intelligence
          </span>
        </div>
      </div>

      <div className="p-4 space-y-6 overflow-y-auto flex-1">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500 font-semibold mb-2 px-2">
            Persona
          </p>
          <div className="grid grid-cols-3 gap-1 bg-slate-900/60 p-1.5 rounded-xl border border-slate-700">
            {[
              { key: "farmer", label: "Farmer", icon: Tractor },
              { key: "inspector", label: "Inspector", icon: ClipboardCheck },
              { key: "buyer", label: "Buyer", icon: ShoppingCart },
            ].map((r) => (
              <button
                key={r.key}
                onClick={() => setActiveRole(r.key)}
                className={`flex flex-col items-center py-1 rounded-lg text-[10px] font-medium transition-all ${
                  activeRole === r.key
                    ? "bg-emerald-500 text-white shadow-md shadow-emerald-700/40"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <r.icon className="w-4 h-4 mb-0.5" />
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500 font-semibold mb-2 px-2">
            Navigation
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setActiveTab(item.key);
                    setMobileOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all ${
                    active
                      ? "bg-slate-800 text-white border border-emerald-500/80 shadow-lg shadow-emerald-600/20"
                      : "text-slate-300 hover:bg-slate-800/80"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-emerald-400" : "text-slate-400"}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-950/80">
        <div className="bg-slate-900 rounded-xl p-3 border border-slate-700 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">Logged in as</p>
            <p className="text-sm font-semibold text-white capitalize flex items-center gap-2">
              {activeRole}
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </p>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            v1.0 • Sandbox
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 bg-slate-950 text-slate-100 flex-col shadow-2xl shadow-slate-900/80 z-30">
        {sidebarBody}
      </aside>

      {/* Mobile */}
      <aside
        className={`md:hidden fixed inset-y-0 left-0 w-72 bg-slate-950 text-slate-100 flex-col shadow-2xl shadow-slate-900/80 z-40 transform transition-transform ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-end p-3">
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 transition"
          >
            <X className="w-4 h-4 text-slate-200" />
          </button>
        </div>
        {sidebarBody}
      </aside>
    </>
  );
};

// --------------------------- TOPBAR ---------------------------

const Topbar = ({ activeTab, setMobileOpen, onOpenAI }) => {
  const titleMap = {
    overview: "Executive Overview",
    market: "Live Market Terminal",
    farmer: "Farmer Console",
    inspector: "Inspector Workbench",
    buyer: "Buyer & Logistics Hub",
    trace: "Traceability & Batch Ledger",
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-20 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          className="md:hidden p-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-base sm:text-lg font-semibold text-slate-800 flex items-center gap-2 capitalize">
          <BarChart3 className="w-4 h-4 text-emerald-600" />
          {titleMap[activeTab] || "AgriTrace"}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onOpenAI}
          className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-all"
        >
          <Sparkles className="w-3 h-3" />
          AI Advisor
        </button>
        <div className="flex items-center gap-2 text-[10px] sm:text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Market Status: OPEN
        </div>
      </div>
    </header>
  );
};

// --------------------------- AI ASSISTANT PANEL ---------------------------

const AIAssistantPanel = ({ open, onClose, marketData, harvests }) => {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const prompt = `
      Context:
      Market data: ${JSON.stringify(marketData.slice(0, 6))}
      Harvests: ${JSON.stringify(harvests.slice(0, 3))}
      Question: ${input}

      Answer as a crisp agri-market consultant for Indian farmers & institutional buyers.
      Max 4 sentences, practical, no jargon.
    `;
    const res = await fakeAIResponse(prompt);
    setResponse(res);
    setLoading(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-slate-950 text-slate-50 shadow-2xl z-40 flex flex-col border-l border-slate-800">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <div>
            <p className="text-sm font-semibold">AgriTrace Advisor</p>
            <p className="text-[11px] text-slate-400">Ask about pricing, crops, or planning</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 p-4 space-y-3 overflow-y-auto text-sm">
        <div className="bg-slate-900/80 border border-slate-700 rounded-xl p-3 flex items-start gap-2">
          <Info className="w-4 h-4 text-emerald-400 mt-0.5" />
          <p className="text-[12px] text-slate-300">
            Example: <span className="font-mono text-emerald-300">“Should onion farmers in Nashik sell this week?”</span>
          </p>
        </div>

        {response && (
          <div className="bg-slate-900/60 border border-slate-700 rounded-xl p-3 space-y-1">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">AI Insight</p>
            <p className="text-[13px] leading-relaxed">{response}</p>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-950">
        <div className="flex items-center gap-2">
          <input
            className="flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Ask about crop, market, logistics..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAsk()}
          />
          <button
            onClick={handleAsk}
            disabled={loading}
            className="px-3 py-2 text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 rounded-lg text-white flex items-center gap-1 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
            Ask
          </button>
        </div>
      </div>
    </div>
  );
};

// --------------------------- MARKET VIEW ---------------------------

const MarketView = ({ marketPrices, setMarketPrices, lastUpdated, onAnalyze, analysis, analyzing,topGainer,mostVolatile }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterState, setFilterState] = useState("All");
  const [filterCommodity, setFilterCommodity] = useState("All");

  const states = ["All", ...new Set(marketPrices.map((m) => m.state))];
  const commodities = ["All", ...new Set(marketPrices.map((m) => m.commodity))];

  const filtered = useMemo(
    () =>
      marketPrices.filter((item) => {
        const matchesSearch =
          item.market.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.commodity.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesState = filterState === "All" || item.state === filterState;
        const matchesCommodity = filterCommodity === "All" || item.commodity === filterCommodity;
        return matchesSearch && matchesState && matchesCommodity;
      }),
    [marketPrices, searchTerm, filterState, filterCommodity]
  );

  return (
    <div className="space-y-6">
      {/* Top stats row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatPill
          label="Active Mandis Tracked"
          value={marketPrices.length.toString().padStart(2, "0")}
          icon={Globe2}
          trend="up"
          trendValue="+4.2%"
        />
       <StatPill
  label="Top Gaining Commodity"
  value={
    topGainer
      ? `${topGainer.commodity} • ${topGainer.market}`
      : "Loading..."
  }
  icon={TrendingUp}
  trend="up"
  trendValue={
    topGainer
      ? `+${topGainer.gain.toFixed(1)}%`
      : "--"
  }
/>

<StatPill
  label="Most Volatile"
  value={
    mostVolatile
      ? `${mostVolatile.commodity} • ${mostVolatile.market}`
      : "Loading..."
  }
  icon={Activity}
  trend="down"
  trendValue={
    mostVolatile
      ? `${mostVolatile.vol.toLocaleString()} diff`
      : "--"
  }
/>

        <Card className="p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase tracking-[0.18em] text-indigo-600 font-semibold">
              AI Market Pulse
            </span>
            <Sparkles className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-xs text-slate-600 mb-2 line-clamp-2">
            {analysis || "Click “Run AI Market Insight” to get a smart summary for farmers and buyers."}
          </p>
          <button
            onClick={onAnalyze}
            disabled={analyzing}
            className="flex items-center justify-center gap-1 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-900 text-white hover:bg-emerald-600 transition disabled:opacity-60"
          >
            {analyzing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
            {analyzing ? "Analyzing…" : "Run AI Market Insight"}
          </button>
        </Card>
      </div>

      {/* Filter bar */}
      <Card className="p-4 flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex items-center gap-2 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Search by market or commodity…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <div className="flex items-center gap-1 bg-slate-50 px-2.5 py-1.5 rounded-full border border-slate-200 text-[11px] text-slate-600">
            <Filter className="w-3 h-3" />
            Filters
          </div>
          <select
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white outline-none focus:ring-2 focus:ring-emerald-500"
            value={filterState}
            onChange={(e) => setFilterState(e.target.value)}
          >
            {states.map((s) => (
              <option key={s}>{s === "All" ? "All States" : s}</option>
            ))}
          </select>
          <select
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white outline-none focus:ring-2 focus:ring-emerald-500"
            value={filterCommodity}
            onChange={(e) => setFilterCommodity(e.target.value)}
          >
            {commodities.map((c) => (
              <option key={c}>{c === "All" ? "All Crops" : c}</option>
            ))}
          </select>
        </div>
      </Card>

      {/* Market table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] sm:text-[11px] border-b border-slate-200">
              <tr>
                <th className="px-4 sm:px-6 py-3 text-left">Commodity</th>
                <th className="px-4 sm:px-6 py-3 text-left">Mandi</th>
                <th className="px-4 sm:px-6 py-3 text-right">Min</th>
                <th className="px-4 sm:px-6 py-3 text-right">Max</th>
                <th className="px-4 sm:px-6 py-3 text-right">Modal</th>
                <th className="px-4 sm:px-6 py-3 text-center">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length ? (
                filtered.map((i) => (
                  <tr key={i.id} className="hover:bg-slate-50/80">
                    <td className="px-4 sm:px-6 py-3">
                      <div className="font-semibold text-slate-800 text-xs sm:text-sm">{i.commodity}</div>
                      <div className="text-[10px] text-slate-500">{i.variety}</div>
                    </td>
                    <td className="px-4 sm:px-6 py-3">
                      <div className="text-xs sm:text-sm text-slate-800">{i.market}</div>
                      <div className="text-[10px] text-slate-500">
                        {i.district}, {i.state}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-3 text-right font-mono text-slate-600">{i.min ? `₹${Number(i.min).toLocaleString()}` : "N/A" }</td>
                    <td className="px-4 sm:px-6 py-3 text-right font-mono text-slate-600">{i.max ? `₹${Number(i.max).toLocaleString()}` : "N/A"}</td>
                    <td className="px-4 sm:px-6 py-3 text-right">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-md font-mono text-xs font-semibold ${
                          i.trend === "up"
                            ? "bg-emerald-50 text-emerald-700"
                            : i.trend === "down"
                            ? "bg-red-50 text-red-700"
                            : "bg-slate-50 text-slate-700"
                        }`}
                      >
                        {i.modal ? `₹${Number(i.modal).toLocaleString()}` : "N/A"}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-3 text-center">
                      {i.trend === "up" && <ArrowUpRight className="w-4 h-4 text-emerald-500 mx-auto" />}
                      {i.trend === "down" && <ArrowDownRight className="w-4 h-4 text-red-500 mx-auto" />}
                      {i.trend === "stable" && <div className="w-2 h-2 rounded-full bg-slate-400 mx-auto" />}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-10 text-center text-slate-400 text-sm">
                    No data found for the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="bg-slate-50 px-4 sm:px-6 py-2 border-t border-slate-200 text-[10px] sm:text-xs text-slate-500 flex justify-between items-center">
          <span>Data simulated from Agmarknet (demo snapshot).</span>
          <span className="hidden sm:inline-flex items-center gap-1">
            <RefreshCw className="w-3 h-3 animate-spin-slow" />
           Last updated {lastUpdated ? lastUpdated.toLocaleTimeString() : "--"}

          </span>
        </div>
      </Card>
    </div>
  );
};

// --------------------------- FARMER CONSOLE ---------------------------

const FarmerConsole = ({ harvests, addHarvest }) => {
  const [form, setForm] = useState({
    crop: "Onion",
    variety: "",
    quantity: "",
    unit: "kg",
    location: "",
    description: "",
    pricePerUnit: "",
  });
  const [aiWriting, setAiWriting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = `BATCH-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    addHarvest({
      id,
      farmer: "Current Demo Farmer",
      date: new Date().toISOString().split("T")[0],
      status: "Pending",
      grade: null,
      qualityScore: null,
      ...form,
    });
    setForm({
      crop: "Onion",
      variety: "",
      quantity: "",
      unit: "kg",
      location: "",
      description: "",
      pricePerUnit: "",
    });
  };

  const handleAutoDescribe = async () => {
    if (!form.crop || !form.variety) return;
    setAiWriting(true);
    const desc = `Fresh ${form.crop.toLowerCase()} (${form.variety}) harvested from ${form.location ||
      "certified fields"}, sorted and cleaned, ideal for bulk buyers looking for consistent quality and shelf life.`;
    await new Promise((r) => setTimeout(r, 800));
    setForm((f) => ({ ...f, description: desc }));
    setAiWriting(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 bg-emerald-50/60 border-emerald-100 lg:col-span-1">
          <h2 className="text-sm font-semibold text-emerald-900 flex items-center gap-2 mb-4">
            <Leaf className="w-4 h-4" />
            Log New Harvest Batch
          </h2>
          <form onSubmit={handleSubmit} className="space-y-3 text-xs sm:text-sm">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Crop</label>
              <select
                className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                value={form.crop}
                onChange={(e) => setForm({ ...form, crop: e.target.value })}
              >
                <option>Onion</option>
                <option>Tomato</option>
                <option>Wheat</option>
                <option>Soybean</option>
                <option>Cotton</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Variety</label>
              <input
                className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g. Red Nashik"
                value={form.variety}
                onChange={(e) => setForm({ ...form, variety: e.target.value })}
                required
              />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="block text-xs font-medium text-slate-700 mb-1">Quantity</label>
                <input
                  type="number"
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="5000"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  required
                />
              </div>
              <div className="w-24">
                <label className="block text-xs font-medium text-slate-700 mb-1">Unit</label>
                <select
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                >
                  <option>kg</option>
                  <option>quintal</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
              <input
                className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="District, State"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Expected Price / {form.unit}</label>
              <div className="relative">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[11px] text-slate-400">₹</span>
                <input
                  type="number"
                  className="w-full rounded-lg border border-slate-300 pl-5 pr-2 py-2 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="e.g. 25"
                  value={form.pricePerUnit}
                  onChange={(e) => setForm({ ...form, pricePerUnit: e.target.value })}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-slate-700">Description</label>
                <button
                  type="button"
                  onClick={handleAutoDescribe}
                  disabled={aiWriting}
                  className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 disabled:opacity-60"
                >
                  <Sparkles className="w-3 h-3" />
                  {aiWriting ? "Writing…" : "Auto-write"}
                </button>
              </div>
              <textarea
                className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs outline-none focus:ring-2 focus:ring-emerald-500 min-h-[60px]"
                placeholder="Quality, shelf life, any certification…"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
            <button
              type="submit"
              className="w-full mt-2 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white flex items-center justify-center gap-1"
            >
              <QrCode className="w-3 h-3" />
              Generate Digital Batch ID
            </button>
          </form>
        </Card>

        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">Recent Harvest Batches</h2>
            <Badge variant="info">Synced to Cloud Ledger</Badge>
          </div>

          {harvests.map((h) => (
            <Card key={h.id} className="p-4 flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[10px] text-slate-500 bg-slate-50 px-2 py-1 rounded">
                    {h.id}
                  </span>
                  <Badge
                    variant={
                      h.status === "Pending"
                        ? "pending"
                        : h.status === "Inspected"
                        ? "success"
                        : h.status === "Transit"
                        ? "info"
                        : "neutral"
                    }
                  >
                    {h.status}
                  </Badge>
                </div>
                <h3 className="text-sm font-semibold text-slate-800">
                  {h.quantity}
                  {h.unit} • {h.crop}{" "}
                  <span className="text-slate-400 font-normal">({h.variety || "Standard"})</span>
                </h3>
                <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3" />
                  {h.location} • {h.date}
                </p>
                {h.description && (
                  <p className="mt-2 text-[11px] text-slate-600 italic line-clamp-2">
                    “{h.description}”
                  </p>
                )}
              </div>
              <div className="flex flex-col justify-between items-end gap-2 min-w-[140px]">
                {h.grade && (
                  <div className="text-right">
                    <p className="text-[10px] uppercase text-slate-400 font-semibold">Quality Grade</p>
                    <p className="text-lg font-bold text-emerald-600">
                      {h.grade}{" "}
                      <span className="text-[11px] font-semibold text-slate-600">({h.qualityScore}/100)</span>
                    </p>
                  </div>
                )}
                <div className="text-right text-[11px] text-slate-500">
                  <span>Est. value: </span>
                  <span className="font-semibold text-slate-800">
                    ₹
                    {h.pricePerUnit && h.quantity
                      ? (parseInt(h.pricePerUnit, 10) * parseInt(h.quantity, 10)).toLocaleString()
                      : "—"}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

// --------------------------- INSPECTOR CONSOLE ---------------------------

const InspectorConsole = ({ harvests, updateQuality }) => {
  const pending = harvests.filter((h) => h.status === "Pending");
  const inspected = harvests.filter((h) => h.status === "Inspected");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold">
              Pending Inspections
            </p>
            <p className="text-xl font-bold text-slate-800">{pending.length}</p>
          </div>
          <ClipboardCheck className="w-8 h-8 text-slate-300" />
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold">
              Today Graded
            </p>
            <p className="text-xl font-bold text-slate-800">{inspected.length}</p>
          </div>
          <CheckCircle2 className="w-8 h-8 text-emerald-400" />
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold">
              Median Score
            </p>
            <p className="text-xl font-bold text-slate-800">
              {inspected.length
                ? Math.round(
                    inspected.reduce((acc, h) => acc + (h.qualityScore || 0), 0) / inspected.length
                  )
                : "--"}
            </p>
          </div>
          <ShieldCheck className="w-8 h-8 text-indigo-400" />
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-800">Batches Awaiting Inspection</h2>

        {pending.length === 0 && (
          <Card className="p-8 text-center text-slate-400 text-sm border-dashed border-2 border-slate-200">
            <ClipboardCheck className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            No batches currently pending inspection.
          </Card>
        )}

        {pending.map((h) => (
          <Card key={h.id} className="p-4 flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <p className="text-[11px] text-slate-500 mb-1">
                Batch <span className="font-mono">{h.id}</span>
              </p>
              <h3 className="text-sm font-semibold text-slate-800">
                {h.quantity}
                {h.unit} • {h.crop}{" "}
                <span className="text-slate-400 font-normal">({h.variety || "Standard"})</span>
              </h3>
              <p className="text-[11px] text-slate-500 mt-1">
                Farmer: <span className="font-medium text-slate-700">{h.farmer}</span> • {h.location}
              </p>
              <div className="flex flex-wrap gap-2 mt-2 text-[11px]">
                <button className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700">
                  <QrCode className="w-3 h-3" />
                  Scan QR
                </button>
                <button className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700">
                  <MapPin className="w-3 h-3" />
                  Verify Origin
                </button>
              </div>
            </div>
            <div className="md:w-72 bg-slate-50 rounded-xl border border-slate-200 p-3 text-[11px]">
              <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold mb-2">
                Assign Quality Grade
              </p>
              <div className="flex gap-2 mb-2">
                {["A", "B", "C"].map((grade) => (
                  <button
                    key={grade}
                    onClick={() =>
                      updateQuality(
                        h.id,
                        grade,
                        grade === "A" ? 95 : grade === "B" ? 84 : 72
                      )
                    }
                    className="flex-1 py-2 rounded-lg border border-slate-300 text-slate-600 font-semibold hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700 transition"
                  >
                    Grade {grade}
                  </button>
                ))}
              </div>
              <p className="text-slate-500">
                Use consistent visual and sampling checks before grade confirmation.
              </p>
            </div>
          </Card>
        ))}
      </div>

      {inspected.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-800">Today’s Completed Inspections</h3>
          <Card className="p-3 text-[11px]">
            {inspected.map((h) => (
              <div
                key={h.id}
                className="flex items-center justify-between py-1.5 border-b last:border-b-0 border-slate-100"
              >
                <span className="font-mono text-slate-500">{h.id}</span>
                <span className="flex items-center gap-3">
                  <span className="text-slate-600">
                    {h.crop} • <span className="text-slate-400">{h.location}</span>
                  </span>
                  <span className="font-semibold text-emerald-600">
                    Grade {h.grade} ({h.qualityScore})
                  </span>
                </span>
              </div>
            ))}
          </Card>
        </div>
      )}
    </div>
  );
};

// --------------------------- BUYER / LOGISTICS ---------------------------

const BuyerConsole = ({ harvests, moveToTransit }) => {
  const inspected = harvests.filter((h) => h.status === "Inspected");

  return (
    <div className="space-y-6">
      {/* Hero Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-slate-900 text-slate-50 rounded-2xl p-5 relative overflow-hidden border border-slate-800">
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="flex items-center gap-2 mb-2">
            <Truck className="w-4 h-4 text-emerald-400" />
            <p className="text-[11px] uppercase tracking-[0.18em] text-emerald-200">
              Logistics Control Tower
            </p>
          </div>
          <h2 className="text-lg font-semibold mb-1">Certified Farm Produce for Institutional Buyers</h2>
          <p className="text-xs text-slate-300 max-w-xl">
            Compare batches by grade, origin, and estimated landed cost. Initiate transport and get
            a live visual of your supply lanes from farm-gate to destination mandi.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-[11px]">
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-slate-800 border border-slate-700">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              Quality-verified lots
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-slate-800 border border-slate-700">
              <Navigation className="w-3 h-3 text-emerald-400" />
              Live transit visibility
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-slate-800 border border-slate-700">
              <DollarSign className="w-3 h-3 text-emerald-400" />
              Landed price estimation
            </div>
          </div>
        </div>
        <Card className="p-4 flex flex-col justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold mb-1">
              Lots Ready to Book
            </p>
            <p className="text-2xl font-bold text-slate-900">{inspected.length}</p>
            <p className="text-[11px] text-slate-500 mt-1">
              Filter by commodity, grade and region, then trigger shipment.
            </p>
          </div>
        </Card>
      </div>

      {/* Active shipments */}
      <Card className="p-4 bg-slate-900 text-slate-50 border-slate-800">
        <h3 className="text-sm font-semibold flex items-center gap-2 mb-4">
          <Truck className="w-4 h-4 text-emerald-400" />
          Active Shipments in Transit
        </h3>

        {harvests.filter((h) => h.status === "Transit").length === 0 ? (
          <p className="text-xs text-slate-400">No active shipments right now.</p>
        ) : (
          harvests
            .filter((h) => h.status === "Transit")
            .map((h) => (
              <div key={h.id} className="mb-4 last:mb-0">
                <div className="flex justify-between text-[11px] text-slate-400 mb-1 font-mono">
                  <span>FROM: {h.location}</span>
                  <span>TO: Mumbai Central Market</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-emerald-500 rounded-full relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] animate-pulse"></div>
                  </div>
                </div>
                <div className="flex justify-between text-[11px] text-slate-300 mt-1.5">
                  <span className="inline-flex items-center gap-1 text-emerald-300">
                    <CheckCircle2 className="w-3 h-3" />
                    Grade {h.grade} ({h.qualityScore}/100)
                  </span>
                  <span>ETA: ~4 hours</span>
                </div>
              </div>
            ))
        )}
      </Card>

      {/* Marketplace */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-800">Certified Marketplace</h3>
          <Badge variant="info">{inspected.length} lots available</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {inspected.map((h) => (
            <Card key={h.id} className="flex flex-col overflow-hidden">
              <div className="h-24 bg-slate-100 flex items-center justify-center border-b border-slate-100 relative">
                <Package className="w-10 h-10 text-slate-300" />
                <div className="absolute top-3 right-3 bg-white px-2 py-0.5 rounded-full text-[10px] font-semibold border border-slate-200">
                  Grade {h.grade}
                </div>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-semibold text-slate-800">
                    {h.crop} <span className="text-slate-400 font-normal">({h.variety})</span>
                  </h4>
                  <span className="text-[10px] font-mono text-slate-500">{h.id}</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-2">
                  {h.quantity}
                  {h.unit} • {h.location}
                </p>
                {h.description && (
                  <p className="text-[11px] text-slate-600 italic line-clamp-2 mb-3">
                    “{h.description}”
                  </p>
                )}
                <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <div>
                    <p className="text-slate-400">Indicative Price / {h.unit}</p>
                    <p className="text-sm font-semibold text-emerald-700">
                      ₹{h.pricePerUnit ? Number(h.pricePerUnit).toLocaleString() : "--"}
                    </p>
                  </div>
                  <button
                    onClick={() => moveToTransit(h.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-emerald-600 text-white text-[11px] font-semibold transition"
                  >
                    <Truck className="w-3 h-3" />
                    Initiate Shipment
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

// --------------------------- TRACEABILITY VIEW ---------------------------

const TraceabilityView = ({ harvests }) => {
  return (
    <div className="space-y-6">
      <Card className="p-4 flex items-start gap-3 bg-slate-50 border-dashed border-emerald-200">
        <QrCode className="w-6 h-6 text-emerald-600" />
        <div className="text-xs">
          <p className="font-semibold text-slate-800 mb-1">End-to-end Batch Ledger</p>
          <p className="text-slate-600">
            Every harvest moves through a verifiable journey: <strong>Farmer → Inspector → Logistics → Buyer.</strong>{" "}
            This view simulates an immutable trace log that can be exposed to buyers and regulators.
          </p>
        </div>
      </Card>

      <Card className="p-3 text-xs">
        {harvests.map((h) => (
          <div key={h.id} className="py-3 border-b last:border-b-0 border-slate-100">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-[11px] text-slate-500">{h.id}</span>
              <Badge
                variant={
                  h.status === "Pending"
                    ? "pending"
                    : h.status === "Inspected"
                    ? "success"
                    : h.status === "Transit"
                    ? "info"
                    : "neutral"
                }
              >
                {h.status}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] text-slate-600">
              <span>
                <strong>Crop:</strong> {h.crop} ({h.variety})
              </span>
              <span>
                <strong>Farmer:</strong> {h.farmer}
              </span>
              <span>
                <strong>Location:</strong> {h.location}
              </span>
              <span>
                <strong>Date:</strong> {h.date}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Leaf className="w-3 h-3" /> Harvest created in farmer console
              </span>
              <span className="inline-flex items-center gap-1">
                <ClipboardCheck className="w-3 h-3" /> Inspection event recorded (when graded)
              </span>
              <span className="inline-flex items-center gap-1">
                <Truck className="w-3 h-3" /> Logistics event added (when transit started)
              </span>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
};

// --------------------------- OVERVIEW / ANALYTICS ---------------------------

const OverviewView = ({ marketPrices, harvests }) => {
  const totalFarmers = 128; // just dummy stats
  const totalBuyers = 42;

  const commodities = [...new Set(marketPrices.map((m) => m.commodity))];

  // simple fake sparkline
  const sparklineValues = [40, 55, 62, 58, 70, 68, 80];

  return (
    <div className="space-y-6">
      {/* Hero band */}
      <Card className="p-5 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-900 border-none text-slate-50 relative overflow-hidden">
        <div className="absolute -right-20 top-0 w-64 h-64 bg-emerald-500/20 blur-3xl" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-emerald-300 font-semibold mb-1">
              Farm-to-Mandi Control Plane
            </p>
            <h2 className="text-xl md:text-2xl font-semibold mb-1">
              Unified visibility from harvest to market, with AI on top.
            </h2>
            <p className="text-xs text-slate-300 max-w-xl">
              AgriTrace.ai combines live mandi price signals, digital batch creation, inspection logs and logistics
              tracking so farmers, buyers and inspectors work off the{" "}
              <span className="font-semibold text-emerald-200">same source of truth.</span>
            </p>
          </div>
          <div className="flex flex-col items-end gap-2 text-xs">
            <div className="flex items-center gap-2">
              <Users2 className="w-4 h-4 text-emerald-300" />
              <span className="text-slate-200">
                {totalFarmers} farmers • {totalBuyers} buyers
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span className="text-slate-300">Digital traceability • Role-based access • Audit-ready trail</span>
            </div>
          </div>
        </div>
      </Card>

      {/* KPI row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatPill
          label="Live Commodities"
          value={commodities.length.toString().padStart(2, "0")}
          icon={BarChart3}
          trend="up"
          trendValue="+1 new"
        />
        <StatPill
          label="Total Batches"
          value={harvests.length.toString().padStart(2, "0")}
          icon={Package}
          trend="up"
          trendValue="+12%"
        />
        <StatPill
          label="On-time Shipments"
          value="96%"
          icon={Truck}
          trend="up"
          trendValue="+3%"
        />
        <StatPill
          label="Dispute Rate"
          value="1.4%"
          icon={AlertCircle}
          trend="down"
          trendValue="-0.6%"
        />
      </div>

      {/* Sparkline + text */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold">
                Platform Activity
              </p>
              <p className="text-sm font-semibold text-slate-800">Last 7 days</p>
            </div>
          </div>
          <div className="mt-3 h-16 flex items-end gap-1">
            {sparklineValues.map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-full bg-emerald-100"
                style={{ height: `${v}%` }}
              >
                <div className="w-full h-full rounded-t-full bg-emerald-500/80" />
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-slate-500">
            Healthy, increasing engagement across farmer uploads, inspections and buyer logins indicates that the system
            is being actively adopted on-ground.
          </p>
        </Card>

        <Card className="p-4 text-xs space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <LineChart className="w-4 h-4 text-emerald-600" />
            <span className="text-[11px] uppercase tracking-[0.18em] text-slate-500 font-semibold">
              Boardroom Narrative
            </span>
          </div>
          <p className="text-slate-700">
            AgriTrace.ai is positioned as a{" "}
            <span className="font-semibold">post-harvest operating system</span> rather than a simple price app.
            Every batch has a digital ID, attached quality proof and live transit status, which materially reduces
            information asymmetry for farmers and buyers.
          </p>
          <p className="text-slate-700">
            Over time, these data exhausts can power more sophisticated interventions like working-capital scoring,
            storage recommendations and contract farming orchestration.
          </p>
        </Card>
      </div>
    </div>
  );
};

// --------------------------- MAIN ROOT APP ---------------------------

export default function FarmToMarketApp() {
  const [activeTab, setActiveTab] = useState("overview");
  const [activeRole, setActiveRole] = useState("farmer");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [marketPrices, setMarketPrices] = useState([]);
  const [loadingPrices, setLoadingPrices] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());


  // 🔥 FIX ADDED HERE — You forgot this state
  const [harvests, setHarvests] = useState(INITIAL_HARVESTS);

  useEffect(() => {
    const fetchMarket = async () => {
      try {
        setLoadingPrices(true);
        const res = await fetch("http://localhost:5000/api/market");
        const data = await res.json();
        setMarketPrices(Array.isArray(data.data) ? data.data : []);
        setLastUpdated(new Date());
        setLoadingPrices(false);
      } catch (err) {
        console.log("Error fetching market data:", err);
        setLoadingPrices(false);
      }
    };

    fetchMarket(); // load immediately
    const timer = setInterval(fetchMarket, 30000); // refresh every 30 sec
    return () => clearInterval(timer);
  }, []);

  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [marketAnalysis, setMarketAnalysis] = useState("");
  const [analyzing, setAnalyzing] = useState(false);

  const handleAddHarvest = (newHarvest) => {
    setHarvests((prev) => [newHarvest, ...prev]);
  };

  const handleUpdateQuality = (id, grade, score) => {
    setHarvests((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, status: "Inspected", grade, qualityScore: score } : h
      )
    );
  };

  const handleMoveToTransit = (id) => {
    setHarvests((prev) =>
      prev.map((h) => (h.id === id ? { ...h, status: "Transit" } : h))
    );
  };

  const runMarketAnalysis = async () => {
    setAnalyzing(true);
    const summary = await fakeAIResponse("market-analysis");
    setMarketAnalysis(summary);
    setAnalyzing(false);
  };

  // 🔥 Top Gaining Commodity (real-time)
const topGainer = useMemo(() => {
  if (!marketPrices.length) return null;

  const gains = marketPrices.map(item => {
    const min = Number(item.min);
    const modal = Number(item.modal);

    if (!min || !modal) return { ...item, gain: -Infinity };

    const gainPercent = ((modal - min) / min) * 100;

    return { ...item, gain: gainPercent };
  });

  gains.sort((a, b) => b.gain - a.gain);
  return gains[0];
}, [marketPrices]);


// 🔥 Most Volatile Commodity (real-time)
const mostVolatile = useMemo(() => {
  if (!marketPrices.length) return null;

  const vols = marketPrices.map(item => {
    const min = Number(item.min);
    const max = Number(item.max);

    if (!min || !max) return { ...item, vol: -Infinity };

    const volatility = max - min; // bigger diff → more volatile

    return { ...item, vol: volatility };
  });

  vols.sort((a, b) => b.vol - a.vol);
  return vols[0];
}, [marketPrices]);


  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeRole={activeRole}
        setActiveRole={setActiveRole}
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
      />

      <div className="md:ml-64 flex flex-col min-h-screen">
        <AgriTicker prices={marketPrices} lastUpdated={lastUpdated} />
        <Topbar
          activeTab={activeTab}
          setMobileOpen={setMobileSidebarOpen}
          onOpenAI={() => setAiPanelOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto w-full">
          {activeTab === "overview" && (
            <OverviewView marketPrices={marketPrices} harvests={harvests} />
          )}
          {activeTab === "market" && (
            <MarketView
              marketPrices={marketPrices}
              setMarketPrices={setMarketPrices}
              lastUpdated={lastUpdated}
              onAnalyze={runMarketAnalysis}
              analysis={marketAnalysis}
              analyzing={analyzing}
              topGainer={topGainer}            
              mostVolatile={mostVolatile} 
            />
          )}
          {activeTab === "farmer" && (
            <FarmerConsole harvests={harvests} addHarvest={handleAddHarvest} />
          )}
          {activeTab === "inspector" && (
            <InspectorConsole
              harvests={harvests}
              updateQuality={handleUpdateQuality}
            />
          )}
          {activeTab === "buyer" && (
            <BuyerConsole harvests={harvests} moveToTransit={handleMoveToTransit} />
          )}
          {activeTab === "trace" && <TraceabilityView harvests={harvests} />}
        </main>
      </div>

      <AIAssistantPanel
        open={aiPanelOpen}
        onClose={() => setAiPanelOpen(false)}
        marketData={marketPrices}
        harvests={harvests}
      />
    </div>
  );
}
