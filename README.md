# DSE Smart Stock Scanner & Portfolio Manager — User Guide

A lightweight, offline-first swing-trading scanner and portfolio journal for
the Dhaka Stock Exchange. No server, no cloud, no account. Everything you
enter is stored only in your own browser (localStorage) on your own device.

---

## 1. Folder contents

```
dse-scanner-pwa/
├── index.html          ← open this file to run the app
├── style.css            design
├── app.js                all app logic (scoring, storage, screens)
├── manifest.json         PWA metadata (name, icon, colors)
├── service-worker.js     enables offline loading once installed/hosted
├── icons/
│   ├── icon-192.png
│   └── icon-512.png
└── README.md             this guide
```

Keep all files together in this folder — they reference each other by
relative path.

---

## 2. Quickest way to use it (no install)

Just double-click **index.html**. It opens in your default browser and
works fully offline from that moment on. Your data is saved to that
browser's local storage on that device.

> Note: when opened directly as a file (`file://…`), the browser will not
> offer an "Install app" prompt and the service worker won't register —
> that's a browser security rule, not a bug. The app still works completely
> offline either way, since it depends on nothing external in the first
> place.

---

## 3. Getting the real "Install to Home Screen / Desktop" experience

Browsers only allow installable PWAs (with the service worker, offline
caching, and Add-to-Home-Screen prompt) when the app is served over
**HTTPS** or from **localhost** — never from a plain double-clicked file.
Two easy free options:

**Option A — Host it for free (recommended, 5 minutes)**
1. Create a free GitHub account if you don't have one.
2. Create a new repository, upload all files in this folder.
3. In the repo settings, enable **GitHub Pages** for the main branch.
4. Open the resulting `https://yourname.github.io/reponame/` link on your
   phone or laptop — you'll now see the install prompt.

**Option B — Run it locally on your own computer**
1. Install Python (already on most systems) or Node.js.
2. Open a terminal in this folder and run:
   - Python: `python3 -m http.server 8000`
   - Node: `npx serve .`
3. Open `http://localhost:8000` in Chrome or Edge.
4. Click the install icon in the address bar (desktop) or "Add to Home
   Screen" from the browser menu (mobile).

Once installed, it opens in its own window/icon like a native app, and
works offline afterward even without hosting.

---

## 4. Using the app

### Dashboard
- Search any DSE stock by code or company name (partial matches work).
- If the stock isn't found, tap **➕ Add Stock Manually** to add it
  permanently to your local catalog — it'll show up in future searches too.
- See portfolio totals, scanner summary, win-rate analytics, and dividend
  reminders (7 / 3 / 2 / 1 day / today).

### Scanner (12-point weighted score)
- **Fundamental Stock Quality** (worth up to 2.0 points): tick the 4
  sub-criteria (A Category, Positive EPS, Regular Dividend History,
  Acceptable Debt Level) — the score is calculated automatically
  (4 met = 2.0, 3 = 1.5, 2 = 1.0, 1 = 0.5, 0 = 0).
- **8 technical criteria**, each weighted 1.0–1.5, total 10 points.
- Combined max score = **12**.
- Rating: 10–12 Strong Buy · 8–9.5 Buy · 5–7.5 Hold/Watch · below 5 Avoid.
- Tap **Add to Selected Stocks** to save it.

### Selected → Short Listed / Invested
- Fill in Entry / Target / Stop Loss — each field saves instantly as you
  type (no separate "save" step, and no risk of one field overwriting
  another).
- Expected Return % shows automatically next to Target Price.
- Tap **Move Stock**. Choosing **Short Listed** moves it straight over.
  Choosing **Invested** opens a form asking for **Quantity**, **Entry
  Price**, and **Entry Date** — this is what actually creates (or adds to)
  your position.

### Short Listed
- Only two actions here: **Move to Invested** (which asks Quantity / Entry
  Price / Entry Date, same as above) and **Dividend Info** (plus editable
  Entry/Target/Stop). Liquidation only happens once a position is actually
  Invested.
- A Performance badge (Positive / Neutral / Negative) appears once you set
  a Current Price, comparing it to your Entry Price.

### Invested — quantity-based, with weighted average cost
- Every position stores **Quantity**, **Average Cost**, and **Entry Date**.
- Buying the same stock again (from Selected or Short Listed, or another
  lot) automatically merges into the existing position and recalculates
  the weighted average cost:
  `New Avg Cost = (Old Qty × Old Avg Cost + New Qty × New Price) / (Old Qty + New Qty)`
- Each card shows Quantity, Avg. Cost, Current Price (tap to edit),
  Invested Value, Current Value, and Unrealized P/L (amount + %) — all
  quantity-based (`Value = Quantity × Price`).
- **Liquidate** supports **partial selling**: enter how many shares to
  sell (up to your current holding — the app blocks anything higher),
  the sell price, date, and an **Exit Reason** (Target Hit, Stop Loss Hit,
  Manual Sell, Dividend Capture, Market Weakness).
  - Example: holding 150 shares, sell 50 → remaining holding becomes 100,
    and a Liquidated History entry is created for just the 50 sold.
  - If you sell your full remaining quantity, the position moves entirely
    to Liquidated.

### Liquidated
- Shows **Quantity Sold**, **Buy Value**, **Sell Value**, **P/L**, and
  **P/L %** for every trade, with Exit Reason, filterable by date range and
  outcome.
- Realized P/L and P/L% summary cards at the top (P/L% is weighted by buy
  value across all trades, not a simple average).
- Automatically switches to a card layout on phones and a table on
  tablets/desktop for easier reading.

### Settings → Backup & Restore
- **Export Portfolio Data** downloads a single JSON file with everything:
  selected, invested, short listed, and liquidated stocks, dividend info,
  exit reasons, and your custom-added stocks.
- **Import Portfolio Data** restores from that file — useful when moving to
  a new phone/computer or switching browsers.

---

## 5. Data & privacy

- All data lives in your browser's local storage only. Nothing is sent to
  any server (there isn't one).
- Clearing your browser's site data/history for this page will erase your
  portfolio — export a backup regularly (Settings → Export).
- Uninstalling the app (if installed as a PWA) may also clear its storage,
  depending on your browser — export first if in doubt.

---

## 6. Known limitations (by design)

- Prices, RSI/MACD/EMA values, turnover, etc. are entered manually — there
  is no live market data feed (keeping the app fully offline and free).
- The built-in stock catalog is a curated list of commonly-traded DSE
  tickers, not the full official registry. Use "Add Stock Manually" for
  anything missing, or ask for the catalog to be expanded from an official
  list.

---

Contact: **+8801829524212**
© Mohammad Abdul Mubin Gazi — DSE Smart Stock Scanner & Portfolio Manager. All Rights Reserved.
