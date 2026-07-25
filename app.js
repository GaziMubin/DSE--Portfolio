/* ======================================================================
   DSE Smart Stock Scanner & Portfolio Manager — vanilla JS, offline-first
   All data is stored in the browser's localStorage. Nothing is sent
   anywhere. No build step, no external libraries, no CDN dependency.
   ====================================================================== */

/* ---------------------------------------------------------------------- */
/*  Curated DSE stock catalog (code, name, category)                       */
/*  Not a live feed — use "Add Stock Manually" for anything missing.       */
/* ---------------------------------------------------------------------- */
const DSE_STOCKS = [
  // Banks
  { code: "ABBANK", name: "AB Bank PLC", category: "B" },
  { code: "BANKASIA", name: "Bank Asia PLC", category: "A" },
  { code: "BRACBANK", name: "BRAC Bank PLC", category: "A" },
  { code: "CITYBANK", name: "City Bank PLC", category: "A" },
  { code: "DHAKABANK", name: "Dhaka Bank PLC", category: "B" },
  { code: "DUTCHBANGL", name: "Dutch-Bangla Bank PLC", category: "A" },
  { code: "EBL", name: "Eastern Bank PLC", category: "A" },
  { code: "EXIMBANK", name: "Export Import Bank of Bangladesh PLC", category: "A" },
  { code: "FIRSTSBANK", name: "First Security Islami Bank PLC", category: "B" },
  { code: "ICBIBANK", name: "ICB Islamic Bank PLC", category: "Z" },
  { code: "IFIC", name: "IFIC Bank PLC", category: "B" },
  { code: "ISLAMIBANK", name: "Islami Bank Bangladesh PLC", category: "A" },
  { code: "JAMUNABANK", name: "Jamuna Bank PLC", category: "A" },
  { code: "MERCANBANK", name: "Mercantile Bank PLC", category: "A" },
  { code: "MTB", name: "Mutual Trust Bank PLC", category: "A" },
  { code: "NCCBANK", name: "NCC Bank PLC", category: "B" },
  { code: "NRBBANK", name: "NRB Bank PLC", category: "B" },
  { code: "ONEBANKLTD", name: "One Bank PLC", category: "B" },
  { code: "PREMIERBAN", name: "Premier Bank PLC", category: "A" },
  { code: "PRIMEBANK", name: "Prime Bank PLC", category: "A" },
  { code: "PUBALIBANK", name: "Pubali Bank PLC", category: "A" },
  { code: "RUPALIBANK", name: "Rupali Bank PLC", category: "B" },
  { code: "SHAHJABANK", name: "Shahjalal Islami Bank PLC", category: "A" },
  { code: "SOUTHEASTB", name: "Southeast Bank PLC", category: "A" },
  { code: "STANDBANKL", name: "Standard Bank PLC", category: "B" },
  { code: "TRUSTBANK", name: "Trust Bank PLC", category: "A" },
  { code: "UCB", name: "United Commercial Bank PLC", category: "A" },
  { code: "UTTARABANK", name: "Uttara Bank PLC", category: "A" },
  // NBFI
  { code: "BAYLEASING", name: "Bay Leasing & Investment Ltd.", category: "B" },
  { code: "BDFINANCE", name: "Bangladesh Finance PLC", category: "Z" },
  { code: "DBH", name: "Delta Brac Housing Finance Corp.", category: "A" },
  { code: "FASFIN", name: "FAS Finance & Investment Ltd.", category: "Z" },
  { code: "IDLC", name: "IDLC Finance PLC", category: "A" },
  { code: "IPDC", name: "IPDC Finance PLC", category: "A" },
  { code: "LANKABAFIN", name: "Lanka Bangla Finance PLC", category: "A" },
  { code: "NHFIL", name: "National Housing Finance & Investments", category: "B" },
  { code: "PRIMEFIN", name: "Prime Finance & Investment Ltd.", category: "Z" },
  { code: "UNITEDFIN", name: "United Finance Ltd.", category: "Z" },
  { code: "UTTARAFIN", name: "Uttara Finance & Investments Ltd.", category: "B" },
  // Telecom & IT
  { code: "GP", name: "Grameenphone Ltd.", category: "A" },
  { code: "ROBI", name: "Robi Axiata PLC", category: "A" },
  { code: "BDCOM", name: "BDCOM Online Ltd.", category: "B" },
  { code: "INTECH", name: "Intech Limited", category: "B" },
  { code: "ISNLTD", name: "ISN Limited", category: "B" },
  { code: "AAMRANET", name: "Aamra Networks Ltd.", category: "B" },
  // Pharma & Chemicals
  { code: "SQURPHARMA", name: "Square Pharmaceuticals PLC", category: "A" },
  { code: "BEXIMCO", name: "Beximco PLC", category: "A" },
  { code: "RENATA", name: "Renata PLC", category: "A" },
  { code: "ACI", name: "ACI Limited", category: "A" },
  { code: "ACIFORMULA", name: "ACI Formulations Ltd.", category: "A" },
  { code: "BEACONPHAR", name: "Beacon Pharmaceuticals PLC", category: "B" },
  { code: "IBNSINA", name: "Ibn Sina Pharmaceutical Ind.", category: "A" },
  { code: "KOHINOOR", name: "Kohinoor Chemical Company", category: "A" },
  { code: "ORIONPHARM", name: "Orion Pharma Ltd.", category: "A" },
  { code: "RECKITTBEN", name: "Reckitt Benckiser (Bangladesh) PLC", category: "A" },
  { code: "GLAXOSMITH", name: "GlaxoSmithKline Bangladesh Ltd.", category: "A" },
  { code: "AMBEEPHA", name: "Ambee Pharmaceuticals Ltd.", category: "B" },
  { code: "ACTIVEFINE", name: "Active Fine Chemicals Ltd.", category: "B" },
  { code: "BXPHARMA", name: "Beximco Pharmaceuticals Ltd.", category: "A" },
  // Food & Allied
  { code: "OLYMPIC", name: "Olympic Industries Ltd.", category: "A" },
  { code: "MARICO", name: "Marico Bangladesh Ltd.", category: "A" },
  { code: "FINEFOODS", name: "Fine Foods Ltd.", category: "B" },
  { code: "BATBC", name: "British American Tobacco Bangladesh", category: "A" },
  { code: "BDLAMPS", name: "Bangladesh Lamps Ltd.", category: "B" },
  { code: "BATASHOE", name: "Bata Shoe Company (Bangladesh)", category: "A" },
  { code: "APEXFOODS", name: "Apex Foods Ltd.", category: "B" },
  { code: "FUWANGFOOD", name: "Fu-Wang Foods Ltd.", category: "B" },
  // Engineering
  { code: "AFTABAUTO", name: "Aftab Automobiles PLC", category: "B" },
  { code: "ATLASBANG", name: "Atlas Bangladesh Ltd.", category: "B" },
  { code: "BSRMSTEEL", name: "BSRM Steels Ltd.", category: "A" },
  { code: "BSRMLTD", name: "BSRM Limited", category: "A" },
  { code: "GPHISPAT", name: "GPH Ispat Ltd.", category: "A" },
  { code: "RSRMSTEEL", name: "RSRM Steel Ltd.", category: "B" },
  { code: "RANFOUNDRY", name: "Rangpur Foundry Ltd.", category: "B" },
  { code: "SINGERBD", name: "Singer Bangladesh Ltd.", category: "A" },
  { code: "NAVANACNG", name: "Navana CNG Ltd.", category: "B" },
  { code: "QUASEMIND", name: "Quasem Industries Ltd.", category: "B" },
  // Cement
  { code: "LHBL", name: "LafargeHolcim Bangladesh Ltd.", category: "A" },
  { code: "CONFIDCEM", name: "Confidence Cement PLC", category: "A" },
  { code: "MEGHNACEM", name: "Meghna Cement Mills Ltd.", category: "B" },
  { code: "PREMIERCEM", name: "Premier Cement Mills PLC", category: "A" },
  { code: "ARAMITCEM", name: "Aramit Cement Ltd.", category: "B" },
  { code: "HEIDELBCEM", name: "HeidelbergCement Bangladesh Ltd.", category: "A" },
  // Ceramics
  { code: "FUWANGCER", name: "Fu-Wang Ceramic Industries Ltd.", category: "B" },
  { code: "MONNOCERA", name: "Monno Ceramic Industries Ltd.", category: "B" },
  { code: "RAKCERAMIC", name: "RAK Ceramics (Bangladesh) PLC", category: "A" },
  { code: "SHINEPUKUR", name: "Shinepukur Ceramics Ltd.", category: "B" },
  // Fuel & Power
  { code: "TITASGAS", name: "Titas Gas Transmission & Distribution", category: "A" },
  { code: "POWERGRID", name: "Power Grid Company of Bangladesh", category: "A" },
  { code: "DESCO", name: "Dhaka Electric Supply Company", category: "A" },
  { code: "SUMITPOWER", name: "Summit Power Ltd.", category: "A" },
  { code: "UPGDCL", name: "United Power Generation & Distribution", category: "A" },
  { code: "KPCL", name: "Khulna Power Company Ltd.", category: "B" },
  { code: "PADMAOIL", name: "Padma Oil Company PLC", category: "A" },
  { code: "JAMUNAOIL", name: "Jamuna Oil Company PLC", category: "A" },
  { code: "MEGHNAPET", name: "Meghna Petroleum Ltd.", category: "A" },
  { code: "LINDEBD", name: "Linde Bangladesh Ltd.", category: "A" },
  // Textile
  { code: "SQUARETEXT", name: "Square Textiles PLC", category: "A" },
  { code: "APEXFOOT", name: "Apex Footwear Ltd.", category: "A" },
  { code: "ARGONDENIM", name: "Argon Denims Ltd.", category: "B" },
  { code: "ENVOYTEX", name: "Envoy Textiles Ltd.", category: "B" },
  { code: "MALEKSPIN", name: "Malek Spinning Mills Ltd.", category: "B" },
  { code: "SAIHAMTEX", name: "Saiham Textile Mills Ltd.", category: "B" },
  { code: "STYLECRAFT", name: "Stylecraft Ltd.", category: "B" },
  { code: "TAMIJTEX", name: "Tamijuddin Textile Mills PLC", category: "B" },
  // Insurance
  { code: "GREENDELT", name: "Green Delta Insurance Company", category: "A" },
  { code: "PRAGATIINS", name: "Pragati Insurance Ltd.", category: "A" },
  { code: "NITOLINS", name: "Nitol Insurance Company", category: "B" },
  { code: "AGRANINS", name: "Agrani Insurance Company", category: "B" },
  { code: "ASIAINS", name: "Asia Insurance Ltd.", category: "B" },
  { code: "CITYINS", name: "City General Insurance Co. Ltd.", category: "B" },
  { code: "DELTALIFE", name: "Delta Life Insurance Company", category: "Z" },
  { code: "EASTLAND", name: "Eastland Insurance Company Ltd.", category: "B" },
  { code: "FEDERALINS", name: "Federal Insurance Company Ltd.", category: "B" },
  { code: "GLOBALINS", name: "Global Insurance Ltd.", category: "B" },
  { code: "ISLAMICINS", name: "Islami Insurance Bangladesh Ltd.", category: "B" },
  { code: "KARNAPHULI", name: "Karnaphuli Insurance Co. Ltd.", category: "B" },
  { code: "MERCINS", name: "Mercantile Insurance Company Ltd.", category: "B" },
  { code: "NORTHERN", name: "Northern General Insurance Co. Ltd.", category: "B" },
  { code: "PIONEERINS", name: "Pioneer Insurance Company Ltd.", category: "A" },
  { code: "PRAGATILIF", name: "Pragati Life Insurance Ltd.", category: "B" },
  { code: "PROVATIINS", name: "Provati Insurance Co. Ltd.", category: "B" },
  { code: "REPUBLIC", name: "Republic Insurance Company Ltd.", category: "B" },
  { code: "SANDHANINS", name: "Sandhani Life Insurance Co. Ltd.", category: "B" },
  { code: "SONARBAINS", name: "Sonar Bangla Insurance Ltd.", category: "B" },
  { code: "STANDARINS", name: "Standard Insurance Ltd.", category: "B" },
  { code: "TAKAFULINS", name: "Takaful Islami Insurance Ltd.", category: "B" },
  { code: "UNIONINS", name: "Union Insurance Company Ltd.", category: "B" },
  // Misc / Services
  { code: "BERGERPBL", name: "Berger Paints Bangladesh Ltd.", category: "A" },
  { code: "GHAIL", name: "Golden Harvest Agro Industries Ltd.", category: "B" },
  { code: "MIDLANDBNK", name: "Midland Bank PLC", category: "B" },
  { code: "SEAPEARL", name: "Sea Pearl Beach Resort & Spa Ltd.", category: "B" },
  { code: "UNIQUEHRL", name: "Unique Hotel & Resorts PLC", category: "B" },
  { code: "YPL", name: "Yeakin Polymer Ltd.", category: "B" },
  // Jute & Paper
  { code: "SONALIPAPR", name: "Sonali Paper & Board Mills Ltd.", category: "B" },
];

// Common shorthand → actual DSE ticker (extend freely)
const ALIASES = {
  DBBL: "DUTCHBANGL",
  BRAC: "BRACBANK",
  SQUARE: "SQURPHARMA",
  BEXPHARMA: "BXPHARMA",
};

/* ---------------------------------------------------------------------- */
/*  Weighted 12-point scanner                                              */
/* ---------------------------------------------------------------------- */
const CRITERIA = [
  { id: "trend", label: "Trend", detail: "EMA20 > EMA50", weight: 1.5 },
  { id: "price", label: "Price", detail: "Price Above EMA20", weight: 1.5 },
  { id: "rsi", label: "RSI", detail: "RSI Between 55–70", weight: 1.5 },
  { id: "macd", label: "MACD", detail: "MACD Line > Signal + Green Histogram", weight: 1.5 },
  { id: "volume", label: "Volume", detail: "Volume Above Average", weight: 1.0 },
  { id: "candle", label: "Candle", detail: "Bullish Candle", weight: 1.0 },
  { id: "turnover", label: "Turnover", detail: "Daily Turnover ≥ BDT 50 Lakh", weight: 1.0 },
  { id: "marketTrend", label: "Market Trend", detail: "DSEX Positive Trend", weight: 1.0 },
];
const FUND_WEIGHT_MAX = 2.0;
const FUND_CRITERIA = [
  { id: "catA", label: "A Category Stock" },
  { id: "eps", label: "Positive EPS" },
  { id: "dividend", label: "Regular Dividend History" },
  { id: "debt", label: "Acceptable Debt Level" },
];
const FUND_SCORE_TABLE = { 4: 2.0, 3: 1.5, 2: 1.0, 1: 0.5, 0: 0 };
const MAX_SCORE = FUND_WEIGHT_MAX + CRITERIA.reduce((s, c) => s + c.weight, 0); // 12
const EXIT_REASONS = ["Target Hit", "Stop Loss Hit", "Manual Sell", "Dividend Capture", "Market Weakness"];

function fundamentalScore(fundChecks) {
  const count = FUND_CRITERIA.filter((c) => fundChecks[c.id]).length;
  return FUND_SCORE_TABLE[count];
}
function totalScore(criteriaChecks, fundChecks) {
  const critScore = CRITERIA.reduce((s, c) => s + (criteriaChecks[c.id] ? c.weight : 0), 0);
  return critScore + fundamentalScore(fundChecks);
}
function scoreToResult(score) {
  if (score >= 10) return { label: "Strong Buy", stars: 5, cls: "badge-strongbuy", bg: "#ecfdf5", border: "#a7f3d0" };
  if (score >= 8) return { label: "Buy", stars: 4, cls: "badge-buy", bg: "#f0fdf4", border: "#bbf7d0" };
  if (score >= 5) return { label: "Hold / Watch", stars: 3, cls: "badge-holdwatch", bg: "#fff7ed", border: "#fed7aa" };
  return { label: "Avoid", stars: 0, cls: "badge-avoid", bg: "#fef2f2", border: "#fecaca" };
}
function catBadgeClass(cat) { return "badge badge-cat-" + (["A", "B", "Z"].includes(cat) ? cat : "N"); }
function resultBadgeClass(result) {
  const map = { "Strong Buy": "badge-strongbuy", "Buy": "badge-buy", "Hold / Watch": "badge-holdwatch", "Avoid": "badge-avoid" };
  return "badge " + (map[result] || "badge-cat-N");
}
function perfStatus(entryPrice, currentPrice) {
  const ep = Number(entryPrice), cp = Number(currentPrice);
  if (!ep || currentPrice === "" || currentPrice === undefined || currentPrice === null) return null;
  if (cp > ep) return "Positive";
  if (cp < ep) return "Negative";
  return "Neutral";
}
function perfBadgeClass(status) {
  const map = { Positive: "badge-positive", Neutral: "badge-neutral", Negative: "badge-negative" };
  return "badge " + (map[status] || "badge-neutral");
}

/* ---------------------------------------------------------------------- */
/*  Utilities                                                               */
/* ---------------------------------------------------------------------- */
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
const todayStr = () => new Date().toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
const fmtMoney = (n) => (n === "" || n === null || n === undefined || isNaN(n)) ? "—" : Number(n).toLocaleString("en-BD", { maximumFractionDigits: 2 });
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function expectedReturnPct(entryPrice, targetPrice) {
  const ep = Number(entryPrice), tp = Number(targetPrice);
  if (!ep || !tp) return null;
  return ((tp - ep) / ep) * 100;
}
function daysUntil(dateStr) { if (!dateStr) return null; return daysBetween(todayStr(), dateStr); }

/* ---------------------------------------------------------------------- */
/*  Storage (localStorage — persists after refresh AND browser restart)    */
/* ---------------------------------------------------------------------- */
const STORAGE_KEY = "dseScannerAppDataV1";
const DEFAULT_STATE = {
  selected: [], invested: [], shortlisted: [], liquidated: [], customStocks: [],
  settings: { notifyDividends: true },
};
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return Object.assign({}, DEFAULT_STATE, JSON.parse(raw));
  } catch (e) { console.error("load failed", e); }
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { console.error("save failed", e); }
}

let state = loadState();
let currentTab = "dashboard";
let scannerStock = null;
let scannerChecks = {};
let fundChecks = {};
let searchTerm = "";

/* ---------------------------------------------------------------------- */
/*  Stock catalog helpers                                                   */
/* ---------------------------------------------------------------------- */
function getAllStocks() { return DSE_STOCKS.concat(state.customStocks); }
function findStockByCode(code) {
  const c = (code || "").toUpperCase();
  return getAllStocks().find((s) => s.code.toUpperCase() === c);
}
function searchStocks(term) {
  const t = term.trim().toUpperCase();
  if (!t) return [];
  const scored = [];
  getAllStocks().forEach((s) => {
    const code = s.code.toUpperCase(), name = s.name.toUpperCase();
    let score = -1;
    if (code === t) score = Math.max(score, 100);
    if (code.startsWith(t)) score = Math.max(score, 90);
    if (code.includes(t)) score = Math.max(score, 70);
    if (name === t) score = Math.max(score, 60);
    if (name.startsWith(t)) score = Math.max(score, 55);
    if (name.includes(t)) score = Math.max(score, 40);
    Object.keys(ALIASES).forEach((key) => {
      if (ALIASES[key] === s.code && (key === t || key.startsWith(t))) score = Math.max(score, 85);
    });
    if (score > -1) scored.push({ s, score });
  });
  scored.sort((a, b) => b.score - a.score || a.s.code.localeCompare(b.s.code));
  return scored.slice(0, 8).map((x) => x.s);
}

/* ---------------------------------------------------------------------- */
/*  App shell / navigation                                                  */
/* ---------------------------------------------------------------------- */
const NAV = [
  { key: "dashboard", label: "Dashboard", icon: "🏠" },
  { key: "selected", label: "Selected", icon: "📋" },
  { key: "invested", label: "Invested", icon: "💼" },
  { key: "shortlisted", label: "Short List", icon: "👁" },
  { key: "liquidated", label: "Liquidated", icon: "🗄" },
  { key: "settings", label: "Settings", icon: "⚙" },
];

function navCount(key) {
  if (key === "selected") return state.selected.length;
  if (key === "invested") return state.invested.length;
  if (key === "shortlisted") return state.shortlisted.length;
  if (key === "liquidated") return state.liquidated.length;
  return 0;
}

function renderShell() {
  document.getElementById("sidebar-nav").innerHTML = NAV.map((n) => `
    <button class="nav-link ${currentTab === n.key ? "active" : ""}" onclick="setTab('${n.key}')">
      <span>${n.icon}</span><span>${n.label}</span>
      ${navCount(n.key) > 0 ? `<span class="nav-count">${navCount(n.key)}</span>` : ""}
    </button>`).join("");

  document.getElementById("bottom-nav").innerHTML = NAV.map((n) => `
    <button class="${currentTab === n.key ? "active" : ""}" onclick="setTab('${n.key}')">
      <span>${n.icon}</span><span>${n.label}</span>
      ${navCount(n.key) > 0 ? `<span class="badge-dot">${navCount(n.key)}</span>` : ""}
    </button>`).join("");
}

function setTab(tab) { currentTab = tab; render(); window.scrollTo(0, 0); }
window.setTab = setTab;

function render() {
  renderShell();
  const el = document.getElementById("tab-content");
  if (currentTab === "dashboard") el.innerHTML = renderDashboard();
  else if (currentTab === "scanner") el.innerHTML = renderScanner();
  else if (currentTab === "selected") el.innerHTML = renderSelected();
  else if (currentTab === "invested") el.innerHTML = renderInvested();
  else if (currentTab === "shortlisted") el.innerHTML = renderShortlisted();
  else if (currentTab === "liquidated") el.innerHTML = renderLiquidated();
  else if (currentTab === "settings") el.innerHTML = renderSettings();
  el.insertAdjacentHTML("beforeend", renderFooter());
  if (currentTab === "dashboard") attachSearchHandlers();
}

function renderFooter() {
  return `<div class="footer">
    © Mohammad Abdul Mubin Gazi<br>
    Contact: +8801829524212<br>
    DSE Smart Stock Scanner &amp; Portfolio Manager — All Rights Reserved.
  </div>`;
}

/* ---------------------------------------------------------------------- */
/*  Shared bits: stat card, badges                                          */
/* ---------------------------------------------------------------------- */
function statCard(icon, label, value, accentClass) {
  return `<div class="stat-card">
    <div class="stat-top"><span class="stat-label">${label}</span><div class="stat-icon ${accentClass}">${icon}</div></div>
    <div class="stat-value">${value}</div>
  </div>`;
}

/* ---------------------------------------------------------------------- */
/*  Dashboard                                                                */
/* ---------------------------------------------------------------------- */
function computePortfolioSummary() {
  let totalInvestment = 0, currentValue = 0, count = 0;
  state.invested.forEach((it) => {
    const qty = Number(it.quantity) || 0;
    const avg = Number(it.avgCost) || 0;
    const cp = Number(it.currentPrice) || avg;
    totalInvestment += avg * qty;
    currentValue += cp * qty;
    count += 1;
  });
  const pl = currentValue - totalInvestment;
  const plPct = totalInvestment ? (pl / totalInvestment) * 100 : 0;
  return { totalInvestment, currentValue, pl, plPct, count };
}
function computeScannerSummary() {
  const all = [].concat(state.selected, state.invested, state.shortlisted);
  const counts = { "Strong Buy": 0, "Buy": 0, "Hold / Watch": 0, "Avoid": 0 };
  all.forEach((s) => { if (counts[s.result] !== undefined) counts[s.result] += 1; });
  return counts;
}
function computeWinRate() {
  const total = state.liquidated.length;
  const winning = state.liquidated.filter((i) => i.pl > 0).length;
  const losing = state.liquidated.filter((i) => i.pl < 0).length;
  const rate = total ? (winning / total) * 100 : 0;
  return { total, winning, losing, rate };
}
function computeDividendNotifications() {
  const items = [].concat(state.invested, state.shortlisted);
  const out = [];
  items.forEach((it) => {
    if (!it.recordDate) return;
    const d = daysUntil(it.recordDate);
    if (d !== null && d >= 0 && d <= 7) out.push({ code: it.code, days: d, recordDate: it.recordDate });
  });
  return out.sort((a, b) => a.days - b.days);
}

function renderDashboard() {
  const p = computePortfolioSummary();
  const sc = computeScannerSummary();
  const wr = computeWinRate();
  const notifs = computeDividendNotifications();

  return `
    <div class="search-wrap">
      <span class="search-icon">🔍</span>
      <input id="search-input" class="search-input" placeholder="Search DSE stock by code or company name…" value="${esc(searchTerm)}" autocomplete="off" />
      <div id="suggest-list"></div>
    </div>

    <div class="section-label">Portfolio Summary</div>
    <div class="grid grid-5" style="margin-bottom:24px;">
      ${statCard("৳", "Investment", "৳" + fmtMoney(p.totalInvestment), "icon-teal")}
      ${statCard("◔", "Current Value", "৳" + fmtMoney(p.currentValue), "icon-blue")}
      ${statCard(p.pl >= 0 ? "↑" : "↓", "Profit / Loss", "৳" + fmtMoney(p.pl), p.pl >= 0 ? "icon-green" : "icon-red")}
      ${statCard(p.plPct >= 0 ? "↑" : "↓", "P/L %", p.plPct.toFixed(2) + "%", p.plPct >= 0 ? "icon-green" : "icon-red")}
      ${statCard("💼", "Holdings", p.count, "icon-teal")}
    </div>

    <div class="grid grid-2" style="margin-bottom:24px;">
      <div class="card">
        <h3 style="font-size:14px;font-weight:700;margin:0 0 12px;">Scanner Summary</h3>
        <div class="grid grid-2">
          <div class="mini-stat" style="background:#ecfdf5;"><div class="mini-stat-label" style="color:#047857;">Strong Buy</div><div class="mini-stat-value" style="color:#047857;">${sc["Strong Buy"]}</div></div>
          <div class="mini-stat" style="background:#f0fdf4;"><div class="mini-stat-label" style="color:#15803d;">Buy</div><div class="mini-stat-value" style="color:#15803d;">${sc["Buy"]}</div></div>
          <div class="mini-stat" style="background:#fff7ed;"><div class="mini-stat-label" style="color:#c2410c;">Hold / Watch</div><div class="mini-stat-value" style="color:#c2410c;">${sc["Hold / Watch"]}</div></div>
          <div class="mini-stat" style="background:#fef2f2;"><div class="mini-stat-label" style="color:#b91c1c;">Avoid</div><div class="mini-stat-value" style="color:#b91c1c;">${sc["Avoid"]}</div></div>
        </div>
      </div>
      <div class="card">
        <h3 style="font-size:14px;font-weight:700;margin:0 0 12px;">Win Rate Analytics</h3>
        <div class="grid grid-2">
          <div class="mini-stat"><div class="mini-stat-label">Total Trades</div><div class="mini-stat-value">${wr.total}</div></div>
          <div class="mini-stat" style="background:#f0fdfa;"><div class="mini-stat-label" style="color:#0f766e;">Win Rate</div><div class="mini-stat-value" style="color:#0f766e;">${wr.rate.toFixed(1)}%</div></div>
          <div class="mini-stat" style="background:#f0fdf4;"><div class="mini-stat-label" style="color:#15803d;">Winning Trades</div><div class="mini-stat-value" style="color:#15803d;">${wr.winning}</div></div>
          <div class="mini-stat" style="background:#fef2f2;"><div class="mini-stat-label" style="color:#b91c1c;">Losing Trades</div><div class="mini-stat-value" style="color:#b91c1c;">${wr.losing}</div></div>
        </div>
      </div>
    </div>

    ${state.settings.notifyDividends ? `
    <div class="card">
      <h3 style="font-size:14px;font-weight:700;margin:0 0 12px;">🔔 Upcoming Dividend Events</h3>
      ${notifs.length === 0 ? `<p style="font-size:13px;color:var(--gray-400);">No record dates within the next 7 days.</p>` :
        `<div>${notifs.map((n) => `
          <div class="notif-chip">🔔 <b>${esc(n.code)}</b> Record Date ${n.days === 0 ? "Today" : n.days === 1 ? "Tomorrow" : "in " + n.days + " Days"} (${n.recordDate})</div>
        `).join("")}</div>`}
    </div>` : ""}
  `;
}

function attachSearchHandlers() {
  const input = document.getElementById("search-input");
  if (!input) return;
  input.addEventListener("input", (e) => { searchTerm = e.target.value; renderSuggestions(); });
  input.addEventListener("focus", renderSuggestions);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) { const s = document.getElementById("suggest-list"); if (s) s.innerHTML = ""; }
  });
  renderSuggestions();
}
function renderSuggestions() {
  const box = document.getElementById("suggest-list");
  if (!box) return;
  if (!searchTerm.trim()) { box.innerHTML = ""; return; }
  const results = searchStocks(searchTerm);
  if (results.length === 0) {
    box.innerHTML = `
      <div class="suggest-list">
        <div class="not-found-box">
          <div style="font-size:13px;color:var(--gray-500);margin-bottom:10px;">🔍 Stock Not Found</div>
          <button class="btn btn-primary btn-sm" onclick="openManualAddModal()">➕ Add Stock Manually</button>
        </div>
      </div>`;
    return;
  }
  box.innerHTML = `<div class="suggest-list">${results.map((s) => `
    <button class="suggest-item" onclick="openScanner('${esc(s.code)}')">
      <span><span class="suggest-code">${esc(s.code)}</span><span class="suggest-name">${esc(s.name)}</span></span>
      <span class="${catBadgeClass(s.category)}">${s.category}</span>
    </button>`).join("")}</div>`;
}

/* ---------------------------------------------------------------------- */
/*  Manual stock add                                                        */
/* ---------------------------------------------------------------------- */
function openManualAddModal() {
  const prefillCode = searchTerm.trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
  showModal("Add Stock Manually", `
    <div class="field"><span class="field-label">Stock Code</span><input id="manual-code" class="input" value="${esc(prefillCode)}" placeholder="e.g. NEWSTOCK" style="text-transform:uppercase;" /></div>
    <div class="field"><span class="field-label">Company Name</span><input id="manual-name" class="input" placeholder="Company name" /></div>
    <div class="field"><span class="field-label">Category</span>
      <select id="manual-cat" class="input">
        <option value="A">A</option><option value="B" selected>B</option><option value="Z">Z</option><option value="N">N — Not Categorized</option>
      </select>
    </div>
    <div id="manual-error" style="color:var(--red);font-size:12px;margin-bottom:8px;"></div>
    <button class="btn btn-primary btn-block" onclick="saveManualStock()">Save & Open Scanner</button>
  `);
}
window.openManualAddModal = openManualAddModal;

function saveManualStock() {
  const code = document.getElementById("manual-code").value.trim().toUpperCase();
  const name = document.getElementById("manual-name").value.trim();
  const category = document.getElementById("manual-cat").value;
  const err = document.getElementById("manual-error");
  if (!code || !name) { err.textContent = "Stock Code and Company Name are required."; return; }
  if (findStockByCode(code)) { err.textContent = "A stock with this code already exists."; return; }
  state.customStocks.push({ code, name, category, custom: true });
  saveState();
  closeModal();
  searchTerm = "";
  openScanner(code);
}
window.saveManualStock = saveManualStock;

/* ---------------------------------------------------------------------- */
/*  Scanner                                                                  */
/* ---------------------------------------------------------------------- */
function openScanner(code) {
  scannerStock = findStockByCode(code);
  scannerChecks = {};
  fundChecks = {};
  searchTerm = "";
  setTab("scanner");
}
window.openScanner = openScanner;

function renderScanner() {
  if (!scannerStock) {
    return `<div class="empty-state">🔍<p style="margin-top:8px;">Search for a stock on the Dashboard to begin scanning.</p>
      <button class="btn btn-outline btn-sm" onclick="setTab('dashboard')" style="margin-top:10px;">Go to Dashboard</button></div>`;
  }
  const score = totalScore(scannerChecks, fundChecks);
  const result = scoreToResult(score);
  const fundCount = FUND_CRITERIA.filter((c) => fundChecks[c.id]).length;
  const fScore = fundamentalScore(fundChecks);

  return `
    <button class="btn-outline btn btn-sm" style="margin-bottom:14px;" onclick="setTab('dashboard')">← Back</button>
    <div class="card" style="margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div><h2 style="margin:0;font-size:17px;font-weight:700;">${esc(scannerStock.code)}</h2><p style="margin:2px 0 0;font-size:13px;color:var(--gray-500);">${esc(scannerStock.name)}</p></div>
        <span class="${catBadgeClass(scannerStock.category)}">${scannerStock.category}</span>
      </div>
    </div>

    <div class="card" style="padding:0;margin-bottom:16px;overflow:hidden;">
      <div style="padding:12px 16px;border-bottom:1px solid var(--gray-100);background:var(--gray-50);">
        <h3 style="margin:0;font-size:13px;font-weight:700;">Fundamental Stock Quality <span style="color:var(--teal-dark);">(weight 2.0)</span></h3>
      </div>
      <div class="fund-box" style="margin:12px 16px;">
        ${FUND_CRITERIA.map((c) => `
          <label style="display:flex;align-items:center;gap:8px;padding:6px 0;font-size:13px;cursor:pointer;">
            <input type="checkbox" ${fundChecks[c.id] ? "checked" : ""} onchange="toggleFundCheck('${c.id}', this.checked)" />
            ${esc(c.label)}
          </label>`).join("")}
        <div style="margin-top:8px;font-size:12px;color:var(--gray-500);">${fundCount}/4 criteria met → Fundamental Score: <b style="color:var(--teal-dark);">${fScore.toFixed(1)}</b></div>
      </div>
    </div>

    <div class="card" style="padding:0;margin-bottom:16px;overflow:hidden;">
      <div style="padding:12px 16px;border-bottom:1px solid var(--gray-100);background:var(--gray-50);">
        <h3 style="margin:0;font-size:13px;font-weight:700;">Technical Criteria</h3>
      </div>
      <div>
        ${CRITERIA.map((c, idx) => `
          <label class="criteria-row" style="cursor:pointer;">
            <input type="checkbox" ${scannerChecks[c.id] ? "checked" : ""} onchange="toggleCriteriaCheck('${c.id}', this.checked)" />
            <span class="criteria-idx">${idx + 1}.</span>
            <div style="flex:1;"><div class="criteria-label">${esc(c.label)}</div><div class="criteria-detail">${esc(c.detail)}</div></div>
            <span class="criteria-weight">${c.weight.toFixed(1)}</span>
          </label>`).join("")}
      </div>
    </div>

    <div class="result-panel" style="background:${result.bg};border-color:${result.border};">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span style="font-size:13px;color:var(--gray-500);font-weight:600;">Total Score</span>
        <span style="font-size:22px;font-weight:700;">${score.toFixed(1)}/${MAX_SCORE.toFixed(0)}</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div class="stars">${[0,1,2,3,4].map((i) => `<span style="color:${i < result.stars ? "#facc15" : "#d1d5db"};">★</span>`).join("")}</div>
        <span class="badge ${result.cls}">${result.label}</span>
      </div>
    </div>

    <button class="btn btn-primary btn-block" onclick="addToSelected()">Add to Selected Stocks</button>
  `;
}
function toggleFundCheck(id, checked) { fundChecks[id] = checked; render(); }
window.toggleFundCheck = toggleFundCheck;
function toggleCriteriaCheck(id, checked) { scannerChecks[id] = checked; render(); }
window.toggleCriteriaCheck = toggleCriteriaCheck;

function addToSelected() {
  if (!scannerStock) return;
  const score = totalScore(scannerChecks, fundChecks);
  const result = scoreToResult(score);
  state.selected.unshift({
    id: uid(), dateAdded: todayStr(), code: scannerStock.code, name: scannerStock.name, category: scannerStock.category,
    score, result: result.label, entryPrice: "", targetPrice: "", stopLoss: "",
  });
  saveState();
  setTab("selected");
}
window.addToSelected = addToSelected;

/* ---------------------------------------------------------------------- */
/*  Filters (shared)                                                        */
/* ---------------------------------------------------------------------- */
let filterState = {}; // per-tab filter memory: { selected: {result,cat,sort}, ... }
function getFilter(listKey) {
  if (!filterState[listKey]) filterState[listKey] = { result: "All", cat: "All", sort: "date", perf: "All" };
  return filterState[listKey];
}
function applyFilters(items, listKey) {
  const f = getFilter(listKey);
  let out = items.slice();
  if (f.result !== "All") out = out.filter((i) => i.result === f.result);
  if (f.cat !== "All") out = out.filter((i) => i.category === f.cat);
  if (f.perf !== "All") out = out.filter((i) => perfStatus(i.entryPrice, i.currentPrice) === f.perf);
  if (f.sort === "date") out.sort((a, b) => new Date(b.dateAdded || b.entryDate || 0) - new Date(a.dateAdded || a.entryDate || 0));
  if (f.sort === "score") out.sort((a, b) => (b.score || 0) - (a.score || 0));
  if (f.sort === "name") out.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  return out;
}
function filterBarHtml(listKey, withPerf) {
  const f = getFilter(listKey);
  return `<div class="filter-bar">
    <span>⚲</span>
    <select class="filter-select" onchange="setFilter('${listKey}','result',this.value)">
      ${["All", "Strong Buy", "Buy", "Hold / Watch", "Avoid"].map((o) => `<option value="${o}" ${f.result === o ? "selected" : ""}>${o === "All" ? "All Results" : o}</option>`).join("")}
    </select>
    <select class="filter-select" onchange="setFilter('${listKey}','cat',this.value)">
      ${["All", "A", "B", "Z"].map((o) => `<option value="${o}" ${f.cat === o ? "selected" : ""}>${o === "All" ? "All Categories" : "Category " + o}</option>`).join("")}
    </select>
    <select class="filter-select" onchange="setFilter('${listKey}','sort',this.value)">
      <option value="date" ${f.sort === "date" ? "selected" : ""}>Sort: Date Added</option>
      <option value="score" ${f.sort === "score" ? "selected" : ""}>Sort: Score</option>
      <option value="name" ${f.sort === "name" ? "selected" : ""}>Sort: Name</option>
    </select>
    ${withPerf ? `
    <select class="filter-select" onchange="setFilter('${listKey}','perf',this.value)">
      ${["All", "Positive", "Neutral", "Negative"].map((o) => `<option value="${o}" ${f.perf === o ? "selected" : ""}>${o === "All" ? "Performance: All" : o}</option>`).join("")}
    </select>` : ""}
  </div>`;
}
function setFilter(listKey, field, value) { getFilter(listKey)[field] = value; render(); }
window.setFilter = setFilter;

/* ---------------------------------------------------------------------- */
/*  Field input (silent persist, no full re-render → keeps cursor focus)   */
/* ---------------------------------------------------------------------- */
function handleFieldInput(el, listKey, id, field) {
  const item = state[listKey].find((x) => x.id === id);
  if (!item) return;
  item[field] = el.value;
  saveState();
  if (field === "entryPrice" || field === "targetPrice") {
    const span = document.getElementById("exp-return-" + id);
    if (span) {
      const r = expectedReturnPct(item.entryPrice, item.targetPrice);
      span.textContent = r === null ? "" : ` (${r >= 0 ? "+" : ""}${r.toFixed(2)}%)`;
    }
  }
  updateNavBadges();
}
window.handleFieldInput = handleFieldInput;
function updateNavBadges() { renderShell(); }

/* ---------------------------------------------------------------------- */
/*  Selected Stocks                                                         */
/* ---------------------------------------------------------------------- */
function renderSelected() {
  const items = applyFilters(state.selected, "selected");
  return `
    <h2 class="page-title">Selected Stocks</h2>
    <p class="page-sub">Stocks scanned and shortlisted for trade planning.</p>
    ${filterBarHtml("selected", false)}
    ${items.length === 0 ? `<div class="empty-state">No selected stocks yet. Search and scan a stock from the Dashboard.</div>` :
      items.map((item) => selectedItemCard(item)).join("")}
  `;
}
function selectedItemCard(item) {
  const exp = expectedReturnPct(item.entryPrice, item.targetPrice);
  return `<div class="item-card">
    <div class="item-top">
      <div>
        <div class="item-code-row">
          <span class="item-code">${esc(item.code)}</span>
          <span class="${catBadgeClass(item.category)}">${item.category}</span>
          <span class="${resultBadgeClass(item.result)}">${esc(item.result)}</span>
        </div>
        <div class="item-meta">${esc(item.name)} · Added ${item.dateAdded} · Score ${item.score.toFixed(1)}/${MAX_SCORE.toFixed(0)}</div>
      </div>
      <button class="icon-btn" onclick="removeItem('selected','${item.id}')">🗑</button>
    </div>
    <div class="grid grid-3">
      <div class="field"><span class="field-label">Entry Price</span><input type="number" class="input" value="${item.entryPrice}" oninput="handleFieldInput(this,'selected','${item.id}','entryPrice')" placeholder="৳" /></div>
      <div class="field"><span class="field-label">Target Price<span id="exp-return-${item.id}">${exp !== null ? ` (${exp >= 0 ? "+" : ""}${exp.toFixed(2)}%)` : ""}</span></span><input type="number" class="input" value="${item.targetPrice}" oninput="handleFieldInput(this,'selected','${item.id}','targetPrice')" placeholder="৳" /></div>
      <div class="field"><span class="field-label">Stop Loss</span><input type="number" class="input" value="${item.stopLoss}" oninput="handleFieldInput(this,'selected','${item.id}','stopLoss')" placeholder="৳" /></div>
    </div>
    <button class="btn btn-primary btn-block" onclick="openMoveModal('${item.id}')">⇄ Move Stock</button>
  </div>`;
}
function removeItem(listKey, id) { state[listKey] = state[listKey].filter((x) => x.id !== id); saveState(); render(); }
window.removeItem = removeItem;

function openMoveModal(id) {
  const item = state.selected.find((x) => x.id === id);
  if (!item) return;
  showModal("Move Stock", `
    <p style="font-size:14px;color:var(--gray-600);margin-bottom:16px;">Where do you want to move <b>${esc(item.code)}</b>?</p>
    <div class="move-options">
      <button class="move-opt" onclick="openInvestModal('${id}','selected')"><span style="font-size:22px;">💼</span><span style="font-weight:700;font-size:14px;color:var(--teal-dark);">Invested</span></button>
      <button class="move-opt" onclick="moveSelectedToShortlist('${id}')"><span style="font-size:22px;">👁</span><span style="font-weight:700;font-size:14px;color:var(--blue);">Short Listed</span></button>
    </div>
  `);
}
window.openMoveModal = openMoveModal;

function moveSelectedToShortlist(id) {
  const item = state.selected.find((x) => x.id === id);
  if (!item) return;
  state.shortlisted.unshift({
    id: uid(), code: item.code, name: item.name, category: item.category, score: item.score, result: item.result,
    entryPrice: item.entryPrice || "", targetPrice: item.targetPrice || "", stopLoss: item.stopLoss || "",
    currentPrice: "", recordDate: "", dividendType: "Cash Dividend", agmDate: "", dateAdded: todayStr(),
  });
  state.selected = state.selected.filter((x) => x.id !== id);
  saveState();
  closeModal();
  setTab("shortlisted");
}
window.moveSelectedToShortlist = moveSelectedToShortlist;

/* ---- Move to Invested: asks Quantity, Entry Price, Entry Date ---------- */
function openInvestModal(id, sourceListKey) {
  const item = state[sourceListKey].find((x) => x.id === id);
  if (!item) return;
  const existing = state.invested.find((x) => x.code === item.code);
  showModal(`Move to Invested — ${esc(item.code)}`, `
    ${existing ? `<p style="font-size:12px;color:var(--teal-dark);background:var(--teal-light);border-radius:8px;padding:8px 10px;margin-bottom:12px;">
      You already hold ${existing.quantity} ${esc(item.code)} at avg. cost ৳${fmtMoney(existing.avgCost)}. This purchase will be merged into that position and the average cost recalculated.</p>` : ""}
    <div class="field"><span class="field-label">Quantity</span><input id="inv-qty" type="number" min="1" class="input" placeholder="e.g. 100" /></div>
    <div class="field"><span class="field-label">Entry Price (per stock)</span><input id="inv-price" type="number" class="input" value="${item.entryPrice || ""}" placeholder="৳" /></div>
    <div class="field"><span class="field-label">Entry Date</span><input id="inv-date" type="date" class="input" value="${todayStr()}" /></div>
    <div id="inv-error" style="color:var(--red);font-size:13px;margin-bottom:8px;"></div>
    <button class="btn btn-primary btn-block" onclick="confirmMoveToInvested('${id}','${sourceListKey}')">Confirm &amp; Move to Invested</button>
  `);
}
window.openInvestModal = openInvestModal;

function confirmMoveToInvested(id, sourceListKey) {
  const qty = Number(document.getElementById("inv-qty").value);
  const price = Number(document.getElementById("inv-price").value);
  const date = document.getElementById("inv-date").value;
  const err = document.getElementById("inv-error");
  if (!qty || qty <= 0) { err.textContent = "Enter a valid quantity."; return; }
  if (!price || price <= 0) { err.textContent = "Enter a valid entry price."; return; }
  if (!date) { err.textContent = "Select an entry date."; return; }
  const item = state[sourceListKey].find((x) => x.id === id);
  if (!item) return;
  addOrMergeInvestedPosition(
    { code: item.code, name: item.name, category: item.category, score: item.score, result: item.result, targetPrice: item.targetPrice || "", stopLoss: item.stopLoss || "" },
    qty, price, date
  );
  state[sourceListKey] = state[sourceListKey].filter((x) => x.id !== id);
  saveState();
  closeModal();
  setTab("invested");
}
window.confirmMoveToInvested = confirmMoveToInvested;

// Merges a new buy into an existing position (same code) using weighted-average cost,
// or creates a new position if none exists yet.
function addOrMergeInvestedPosition(base, qty, price, date) {
  const existing = state.invested.find((x) => x.code === base.code);
  if (existing) {
    const totalQty = (Number(existing.quantity) || 0) + qty;
    const newAvgCost = (((Number(existing.avgCost) || 0) * (Number(existing.quantity) || 0)) + (price * qty)) / totalQty;
    existing.quantity = totalQty;
    existing.avgCost = newAvgCost;
    existing.buys = existing.buys || [];
    existing.buys.push({ date, qty, price });
    // keep the earliest entry date for holding-period purposes
    if (new Date(date) < new Date(existing.entryDate)) existing.entryDate = date;
  } else {
    state.invested.unshift(Object.assign({}, base, {
      id: uid(), entryDate: date, entryPrice: price, avgCost: price, quantity: qty,
      buys: [{ date, qty, price }], currentPrice: "", recordDate: "", dividendType: "Cash Dividend", agmDate: "",
    }));
  }
}

/* ---------------------------------------------------------------------- */
/*  Invested Stocks                                                         */
/* ---------------------------------------------------------------------- */
function renderInvested() {
  const items = applyFilters(state.invested, "invested");
  return `
    <h2 class="page-title">Invested Stocks</h2>
    <p class="page-sub">Live holdings with holding period and unrealized P/L.</p>
    ${filterBarHtml("invested", false)}
    ${items.length === 0 ? `<div class="empty-state">No invested stocks yet.</div>` :
      items.map((item) => investedItemCard(item)).join("")}
  `;
}
function investedItemCard(item) {
  const qty = Number(item.quantity) || 0;
  const avg = Number(item.avgCost) || 0;
  const cp = Number(item.currentPrice) || avg;
  const investmentValue = avg * qty;
  const currentValue = cp * qty;
  const pl = currentValue - investmentValue;
  const plPct = investmentValue ? (pl / investmentValue) * 100 : 0;
  const holdingDays = daysBetween(item.entryDate, todayStr());
  const dNotif = item.recordDate ? daysUntil(item.recordDate) : null;
  return `<div class="item-card">
    <div class="item-top">
      <div>
        <div class="item-code-row">
          <span class="item-code">${esc(item.code)}</span>
          <span class="${catBadgeClass(item.category)}">${item.category}</span>
          <span class="${resultBadgeClass(item.result)}">${esc(item.result)}</span>
        </div>
        <div class="item-meta">${esc(item.name)} · Entry ${item.entryDate} · Holding ${holdingDays}d</div>
      </div>
      <button class="icon-btn" onclick="removeItem('invested','${item.id}')">🗑</button>
    </div>
    <div class="grid grid-4" style="margin-bottom:10px;">
      <div class="mini-stat"><div class="mini-stat-label">Quantity</div><div class="mini-stat-value">${qty}</div></div>
      <div class="mini-stat"><div class="mini-stat-label">Avg. Cost</div><div class="mini-stat-value">৳${fmtMoney(avg)}</div></div>
      <button class="mini-stat" style="text-align:left;border:none;cursor:pointer;" onclick="openPriceModal('invested','${item.id}')">
        <div class="mini-stat-label">Current (tap to edit)</div><div class="mini-stat-value">৳${fmtMoney(item.currentPrice || avg)}</div>
      </button>
      <div class="mini-stat"><div class="mini-stat-label">Invested Value</div><div class="mini-stat-value">৳${fmtMoney(investmentValue)}</div></div>
      <div class="mini-stat"><div class="mini-stat-label">Current Value</div><div class="mini-stat-value">৳${fmtMoney(currentValue)}</div></div>
      <div class="mini-stat" style="background:${pl >= 0 ? "#f0fdf4" : "#fef2f2"};"><div class="mini-stat-label">Unrealized P/L</div><div class="mini-stat-value" style="color:${pl >= 0 ? "#15803d" : "#b91c1c"};">৳${fmtMoney(pl)} (${plPct.toFixed(2)}%)</div></div>
    </div>
    ${dNotif !== null && dNotif >= 0 && dNotif <= 7 ? `<div class="notif-chip">🔔 Record Date ${dNotif === 0 ? "Today" : dNotif === 1 ? "Tomorrow" : "in " + dNotif + " Days"}</div>` : ""}
    <div class="btn-row">
      <button class="btn btn-outline" style="flex:1;" onclick="openDividendModal('invested','${item.id}')">📅 Dividend Info</button>
      <button class="btn btn-danger" style="flex:1;" onclick="openLiquidateModal('${item.id}')">Liquidate</button>
    </div>
  </div>`;
}

function openPriceModal(listKey, id) {
  const item = state[listKey].find((x) => x.id === id);
  if (!item) return;
  showModal(`Update Current Price — ${esc(item.code)}`, `
    <div class="field"><span class="field-label">Current Price</span><input id="price-input" type="number" class="input" value="${item.currentPrice || item.entryPrice || ""}" placeholder="৳" /></div>
    <button class="btn btn-primary btn-block" onclick="savePrice('${listKey}','${id}')">Update</button>
  `);
}
window.openPriceModal = openPriceModal;
function savePrice(listKey, id) {
  const val = document.getElementById("price-input").value;
  const item = state[listKey].find((x) => x.id === id);
  if (item) { item.currentPrice = val; saveState(); }
  closeModal();
  render();
}
window.savePrice = savePrice;

function openDividendModal(listKey, id) {
  const item = state[listKey].find((x) => x.id === id);
  if (!item) return;
  showModal(`Dividend Info — ${esc(item.code)}`, `
    <div class="field"><span class="field-label">Record Date</span><input id="div-record" type="date" class="input" value="${item.recordDate || ""}" /></div>
    <div class="field"><span class="field-label">Dividend Type</span>
      <select id="div-type" class="input">
        ${["Cash Dividend", "Stock Dividend", "Both"].map((o) => `<option ${item.dividendType === o ? "selected" : ""}>${o}</option>`).join("")}
      </select>
    </div>
    <div class="field"><span class="field-label">AGM Date (Optional)</span><input id="div-agm" type="date" class="input" value="${item.agmDate || ""}" /></div>
    <button class="btn btn-primary btn-block" onclick="saveDividend('${listKey}','${id}')">Save</button>
  `);
}
window.openDividendModal = openDividendModal;
function saveDividend(listKey, id) {
  const item = state[listKey].find((x) => x.id === id);
  if (item) {
    item.recordDate = document.getElementById("div-record").value;
    item.dividendType = document.getElementById("div-type").value;
    item.agmDate = document.getElementById("div-agm").value;
    saveState();
  }
  closeModal();
  render();
}
window.saveDividend = saveDividend;

function openLiquidateModal(id) {
  const item = state.invested.find((x) => x.id === id);
  if (!item) return;
  const heldQty = Number(item.quantity) || 0;
  showModal(`Liquidate — ${esc(item.code)}`, `
    <p style="font-size:12px;color:var(--gray-500);margin-bottom:12px;">Holding: <b>${heldQty}</b> @ avg. cost ৳${fmtMoney(item.avgCost)}</p>
    <div class="field"><span class="field-label">Quantity to Sell (max ${heldQty})</span><input id="liq-qty" type="number" min="1" max="${heldQty}" class="input" value="${heldQty}" /></div>
    <div class="field"><span class="field-label">Sell Price (per stock)</span><input id="liq-price" type="number" class="input" placeholder="৳" /></div>
    <div class="field"><span class="field-label">Sell Date</span><input id="liq-date" type="date" class="input" value="${todayStr()}" /></div>
    <div class="field"><span class="field-label">Exit Reason</span>
      <select id="liq-reason" class="input">
        <option value="">Select a reason…</option>
        ${EXIT_REASONS.map((r) => `<option value="${r}">${r}</option>`).join("")}
      </select>
    </div>
    <div id="liq-error" style="color:var(--red);font-size:13px;margin-bottom:8px;"></div>
    <button class="btn btn-danger btn-block" onclick="confirmLiquidate('${id}')">Confirm Liquidation</button>
  `);
}
window.openLiquidateModal = openLiquidateModal;

function confirmLiquidate(id) {
  const item = state.invested.find((x) => x.id === id);
  if (!item) return;
  const heldQty = Number(item.quantity) || 0;
  const sellQty = Number(document.getElementById("liq-qty").value);
  const sellPrice = Number(document.getElementById("liq-price").value);
  const sellDate = document.getElementById("liq-date").value;
  const exitReason = document.getElementById("liq-reason").value;
  const err = document.getElementById("liq-error");

  if (!sellPrice || sellPrice <= 0 || !exitReason) { err.textContent = "Sell price and exit reason are required."; return; }
  if (!sellQty || sellQty <= 0) { err.textContent = "Enter a valid quantity to sell."; return; }
  if (sellQty > heldQty) { err.textContent = `Cannot sell more than holding quantity (${heldQty}).`; return; }

  const avgCost = Number(item.avgCost) || 0;
  const buyValue = avgCost * sellQty;
  const sellValue = sellPrice * sellQty;
  const pl = sellValue - buyValue;
  const plPercent = buyValue ? (pl / buyValue) * 100 : 0;
  const holdingPeriod = daysBetween(item.entryDate || todayStr(), sellDate);

  state.liquidated.unshift({
    id: uid(), code: item.code, name: item.name, category: item.category, entryDate: item.entryDate || todayStr(),
    sellDate, avgCost, sellPrice, quantity: sellQty, buyValue, sellValue, holdingPeriod, pl, plPercent, exitReason,
  });

  if (sellQty >= heldQty) {
    state.invested = state.invested.filter((x) => x.id !== id);
  } else {
    item.quantity = heldQty - sellQty; // average cost is unaffected by a partial sell
  }
  saveState();
  closeModal();
  setTab("liquidated");
}
window.confirmLiquidate = confirmLiquidate;

/* ---------------------------------------------------------------------- */
/*  Short Listed                                                            */
/* ---------------------------------------------------------------------- */
function renderShortlisted() {
  const items = applyFilters(state.shortlisted, "shortlisted");
  return `
    <h2 class="page-title">Short Listed Stocks</h2>
    <p class="page-sub">Watchlist with planned entry, target and stop loss.</p>
    ${filterBarHtml("shortlisted", true)}
    ${items.length === 0 ? `<div class="empty-state">No short listed stocks yet.</div>` :
      items.map((item) => shortlistItemCard(item)).join("")}
  `;
}
function shortlistItemCard(item) {
  const exp = expectedReturnPct(item.entryPrice, item.targetPrice);
  const status = perfStatus(item.entryPrice, item.currentPrice);
  const dNotif = item.recordDate ? daysUntil(item.recordDate) : null;
  return `<div class="item-card">
    <div class="item-top">
      <div>
        <div class="item-code-row">
          <span class="item-code">${esc(item.code)}</span>
          <span class="${catBadgeClass(item.category)}">${item.category}</span>
          <span class="${resultBadgeClass(item.result)}">${esc(item.result)}</span>
          ${status ? `<span class="${perfBadgeClass(status)}">${status}</span>` : ""}
        </div>
        <div class="item-meta">${esc(item.name)} · Added ${item.dateAdded}</div>
      </div>
      <button class="icon-btn" onclick="removeItem('shortlisted','${item.id}')">🗑</button>
    </div>
    <div class="grid grid-3">
      <div class="field"><span class="field-label">Entry Price</span><input type="number" class="input" value="${item.entryPrice}" oninput="handleFieldInput(this,'shortlisted','${item.id}','entryPrice')" placeholder="৳" /></div>
      <div class="field"><span class="field-label">Target Price<span id="exp-return-${item.id}">${exp !== null ? ` (${exp >= 0 ? "+" : ""}${exp.toFixed(2)}%)` : ""}</span></span><input type="number" class="input" value="${item.targetPrice}" oninput="handleFieldInput(this,'shortlisted','${item.id}','targetPrice')" placeholder="৳" /></div>
      <div class="field"><span class="field-label">Stop Loss</span><input type="number" class="input" value="${item.stopLoss}" oninput="handleFieldInput(this,'shortlisted','${item.id}','stopLoss')" placeholder="৳" /></div>
    </div>
    <button class="mini-stat" style="width:100%;text-align:left;border:none;cursor:pointer;margin-bottom:10px;" onclick="openPriceModal('shortlisted','${item.id}')">
      <div class="mini-stat-label">Current Price (tap to edit)</div><div class="mini-stat-value">৳${fmtMoney(item.currentPrice)}</div>
    </button>
    ${dNotif !== null && dNotif >= 0 && dNotif <= 7 ? `<div class="notif-chip">🔔 Record Date ${dNotif === 0 ? "Today" : dNotif === 1 ? "Tomorrow" : "in " + dNotif + " Days"}</div>` : ""}
    <div class="btn-row">
      <button class="btn btn-outline" onclick="openDividendModal('shortlisted','${item.id}')">📅</button>
      <button class="btn btn-primary" style="flex:1;" onclick="openInvestModal('${item.id}','shortlisted')">Move to Invested</button>
    </div>
  </div>`;
}

/* ---------------------------------------------------------------------- */
/*  Liquidated                                                              */
/* ---------------------------------------------------------------------- */
let liquidatedFilters = { dateRange: "All", pl: "All" };
function renderLiquidated() {
  let items = state.liquidated.slice();
  if (liquidatedFilters.pl === "Positive") items = items.filter((i) => i.pl >= 0);
  if (liquidatedFilters.pl === "Negative") items = items.filter((i) => i.pl < 0);
  if (liquidatedFilters.dateRange !== "All") {
    const days = liquidatedFilters.dateRange === "7" ? 7 : 30;
    items = items.filter((i) => daysBetween(i.sellDate, todayStr()) <= days);
  }
  items.sort((a, b) => new Date(b.sellDate) - new Date(a.sellDate));

  const totalPL = state.liquidated.reduce((s, i) => s + i.pl, 0);
  const totalBuyValue = state.liquidated.reduce((s, i) => s + (Number(i.buyValue) || (Number(i.entryPrice) || 0) * (Number(i.quantity) || 1)), 0);
  const totalPLPercent = totalBuyValue ? (totalPL / totalBuyValue) * 100 : 0;

  return `
    <h2 class="page-title">Liquidated Stocks</h2>
    <p class="page-sub">Complete realized trading history.</p>
    <div class="grid grid-2" style="margin-bottom:20px;">
      ${statCard(totalPL >= 0 ? "↑" : "↓", "Realized P/L", "৳" + fmtMoney(totalPL), totalPL >= 0 ? "icon-green" : "icon-red")}
      ${statCard("%", "P/L %", totalPLPercent.toFixed(2) + "%", totalPLPercent >= 0 ? "icon-green" : "icon-red")}
    </div>
    <div class="filter-bar">
      <select class="filter-select" onchange="setLiqFilter('dateRange',this.value)">
        <option value="All" ${liquidatedFilters.dateRange === "All" ? "selected" : ""}>All Dates</option>
        <option value="7" ${liquidatedFilters.dateRange === "7" ? "selected" : ""}>Last 7 Days</option>
        <option value="30" ${liquidatedFilters.dateRange === "30" ? "selected" : ""}>Last 30 Days</option>
      </select>
      <select class="filter-select" onchange="setLiqFilter('pl',this.value)">
        <option value="All" ${liquidatedFilters.pl === "All" ? "selected" : ""}>All P/L</option>
        <option value="Positive" ${liquidatedFilters.pl === "Positive" ? "selected" : ""}>Positive</option>
        <option value="Negative" ${liquidatedFilters.pl === "Negative" ? "selected" : ""}>Negative</option>
      </select>
    </div>
    ${items.length === 0 ? `<div class="empty-state">No liquidated positions yet.</div>` : `
    <div class="mobile-only">${items.map((i) => liquidatedCard(i)).join("")}</div>
    <div class="desktop-only table-wrap"><table>
      <thead><tr><th>Code</th><th>Qty</th><th>Entry</th><th>Sell</th><th>Buy Value</th><th>Sell Value</th><th>Days</th><th>Exit Reason</th><th>P/L</th><th>P/L %</th></tr></thead>
      <tbody>${items.map((i) => {
        const buyValue = Number(i.buyValue) || (Number(i.entryPrice) || 0) * (Number(i.quantity) || 1);
        const sellValue = Number(i.sellValue) || (Number(i.sellPrice) || 0) * (Number(i.quantity) || 1);
        return `
        <tr>
          <td style="font-weight:700;">${esc(i.code)}</td>
          <td>${i.quantity || 1}</td>
          <td style="color:var(--gray-500);">${i.entryDate}</td>
          <td style="color:var(--gray-500);">${i.sellDate}</td>
          <td>৳${fmtMoney(buyValue)}</td>
          <td>৳${fmtMoney(sellValue)}</td>
          <td>${i.holdingPeriod}</td>
          <td style="color:var(--gray-500);">${esc(i.exitReason || "—")}</td>
          <td style="font-weight:700;color:${i.pl >= 0 ? "#16a34a" : "#dc2626"};">৳${fmtMoney(i.pl)}</td>
          <td style="font-weight:700;color:${i.pl >= 0 ? "#16a34a" : "#dc2626"};">${i.plPercent.toFixed(2)}%</td>
        </tr>`; }).join("")}</tbody>
    </table></div>`}
  `;
}
function liquidatedCard(i) {
  const buyValue = Number(i.buyValue) || (Number(i.entryPrice) || 0) * (Number(i.quantity) || 1);
  const sellValue = Number(i.sellValue) || (Number(i.sellPrice) || 0) * (Number(i.quantity) || 1);
  const plColor = i.pl >= 0 ? "#16a34a" : "#dc2626";
  return `<div class="item-card">
    <div class="item-top">
      <div>
        <div class="item-code-row"><span class="item-code">${esc(i.code)}</span><span style="font-size:13px;color:var(--gray-500);">× ${i.quantity || 1}</span></div>
        <div class="item-meta">${esc(i.name || "")} · ${i.entryDate} → ${i.sellDate} · ${i.holdingPeriod}d</div>
      </div>
      <span style="font-weight:700;font-size:18px;color:${plColor};">৳${fmtMoney(i.pl)}</span>
    </div>
    <div class="grid grid-4" style="margin-bottom:8px;">
      <div class="mini-stat"><div class="mini-stat-label">Buy Value</div><div class="mini-stat-value">৳${fmtMoney(buyValue)}</div></div>
      <div class="mini-stat"><div class="mini-stat-label">Sell Value</div><div class="mini-stat-value">৳${fmtMoney(sellValue)}</div></div>
      <div class="mini-stat" style="background:${i.pl >= 0 ? "#f0fdf4" : "#fef2f2"};"><div class="mini-stat-label">P/L %</div><div class="mini-stat-value" style="color:${plColor};">${i.plPercent.toFixed(2)}%</div></div>
      <div class="mini-stat"><div class="mini-stat-label">Exit Reason</div><div class="mini-stat-value" style="font-size:12px;">${esc(i.exitReason || "—")}</div></div>
    </div>
  </div>`;
}
function setLiqFilter(field, value) { liquidatedFilters[field] = value; render(); }
window.setLiqFilter = setLiqFilter;

/* ---------------------------------------------------------------------- */
/*  Settings + Export/Import                                                */
/* ---------------------------------------------------------------------- */
function renderSettings() {
  return `
    <h2 class="page-title">Settings</h2>
    <div class="card" style="max-width:420px;margin-bottom:16px;">
      <label class="settings-row"><input type="checkbox" ${state.settings.notifyDividends ? "checked" : ""} onchange="toggleNotify(this.checked)" /> Enable dividend record-date notifications</label>
    </div>
    <div class="card" style="max-width:420px;">
      <h3 style="font-size:13px;font-weight:700;margin:0 0 10px;">Backup &amp; Restore</h3>
      <p style="font-size:12px;color:var(--gray-500);margin:0 0 12px;">Export everything — selected, invested, short listed, and liquidated stocks, dividend info, trade history and exit reasons — to a JSON file you can restore later or move to another device.</p>
      <button class="btn btn-outline btn-block" style="margin-bottom:8px;" onclick="exportData()">⬇ Export Portfolio Data (JSON)</button>
      <input id="import-file" type="file" accept="application/json" style="display:none;" onchange="importData(this.files[0])" />
      <button class="btn btn-outline btn-block" onclick="document.getElementById('import-file').click()">⬆ Import Portfolio Data</button>
    </div>
  `;
}
function toggleNotify(checked) { state.settings.notifyDividends = checked; saveState(); }
window.toggleNotify = toggleNotify;

function exportData() {
  const payload = JSON.stringify(state, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "dse-scanner-backup-" + todayStr() + ".json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Backup exported.");
}
window.exportData = exportData;

function importData(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
      saveState();
      render();
      showToast("Backup restored successfully.");
    } catch (err) {
      showToast("Import failed — invalid file.");
    }
  };
  reader.readAsText(file);
}
window.importData = importData;

function showToast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

/* ---------------------------------------------------------------------- */
/*  Modal helpers                                                           */
/* ---------------------------------------------------------------------- */
function showModal(title, bodyHtml, wide) {
  document.getElementById("modal-root").innerHTML = `
    <div class="modal-backdrop" onclick="if(event.target===this) closeModal()">
      <div class="modal-box ${wide ? "wide" : ""}">
        <div class="modal-header"><h3>${esc(title)}</h3><button class="modal-close" onclick="closeModal()">✕</button></div>
        <div class="modal-body">${bodyHtml}</div>
      </div>
    </div>`;
}
function closeModal() { document.getElementById("modal-root").innerHTML = ""; }
window.closeModal = closeModal;

/* ---------------------------------------------------------------------- */
/*  Init                                                                     */
/* ---------------------------------------------------------------------- */
function init() {
  render();
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  }
}
document.addEventListener("DOMContentLoaded", init);
