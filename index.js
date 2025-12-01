import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

// ---------------------------
// 🔥 CONFIG
// ---------------------------
const API_URL =
  "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070";
const API_KEY =
  "579b464db66ec23bdd00000199d12b6e3d79455462b4872002587e31";

// ---------------------------
// 🔥 IN-MEMORY CACHE
// ---------------------------
let cache = {
  timestamp: 0,
  data: [],
};

const CACHE_DURATION = 1000 * 60 * 5; // 5 minutes

// ---------------------------
// 🔥 Helper: Normalize Agmarknet Data
// ---------------------------
// function normalizeRecord(item, index) {
//   const min = item.min_price ? Number(item.min_price) : null;
//   const max = item.max_price ? Number(item.max_price) : null;
//   const modal = item.modal_price ? Number(item.modal_price) : null;

//   let trend = "stable";
//   if (modal !== null && min !== null && max !== null) {
//     if (modal > min) trend = "up";
//     if (modal < max) trend = "down";
//   }

//   return {
//     id: index + 1,
//     state: item.state,
//     district: item.district,
//     market: item.market,
//     commodity: item.commodity,
//     variety: item.variety,

//     min,
//     max,
//     modal,
//     trend,
//   };
// }

function normalizeRecord(item, index) {
  function clean(n) {
    if (!n) return null;
    return Number(String(n).replace(/[^0-9.]/g, ""));
  }

  const min = clean(item.min_price);
  const max = clean(item.max_price);
  const modal = clean(item.modal_price);

  let trend = "stable";
  if (modal !== null && min !== null && max !== null) {
    if (modal > min) trend = "up";
    if (modal < max) trend = "down";
  }

  return {
    id: index + 1,
    state: item.state,
    district: item.district,
    market: item.market,
    commodity: item.commodity,
    variety: item.variety,
    min,
    max,
    modal,
    trend,
  };
}


// ---------------------------
// 🔥 Main API Route
// ---------------------------
app.get("/api/market", async (req, res) => {
  try {
    const now = Date.now();

    // ---------------------------
    // 1. Serve cached data if fresh
    // ---------------------------
    if (now - cache.timestamp < CACHE_DURATION && cache.data.length > 0) {
      return res.json({
        cached: true,
        count: cache.data.length,
        data: cache.data,
      });
    }

    // ---------------------------
    // 2. Fetch fresh data
    // ---------------------------
    const url = `${API_URL}?api-key=${API_KEY}&format=json&limit=50`;
    const response = await fetch(url);
    const raw = await response.json();

    if (!raw.records || raw.records.length === 0) {
      throw new Error("Empty response from API");
    }

    const mapped = raw.records.map(normalizeRecord);

    // ---------------------------
    // 3. Save to cache
    // ---------------------------
    cache = {
      timestamp: now,
      data: mapped,
    };

    return res.json({
      cached: false,
      count: mapped.length,
      data: mapped,
    });
  } catch (error) {
    console.error("❌ Backend Error:", error.message);

    // ---------------------------
    // 4. Auto–fallback: Serve last cached data
    // ---------------------------
    if (cache.data.length > 0) {
      return res.json({
        fallback: true,
        count: cache.data.length,
        data: cache.data,
      });
    }

    // ---------------------------
    // 5. Final error
    // ---------------------------
    res.status(500).json({
      error: "Failed to fetch fresh data and no cache available.",
    });
  }
});

// ---------------------------
// 🔥 Health Check (for debugging)
// ---------------------------
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    cache_age:
      cache.timestamp === 0
        ? "empty"
        : Math.floor((Date.now() - cache.timestamp) / 1000) + "s old",
    cached_records: cache.data.length,
  });
});

// ---------------------------
// 🔥 Start Server
// ---------------------------
app.listen(5000, () => console.log("🚀 Backend running on http://localhost:5000"));
