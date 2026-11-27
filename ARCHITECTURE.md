# EV-Cycle Architecture & Data Guide

This document describes the repository structure, deterministic simulation datasets, unit test invariants, offline Digital Battery Passport payload, and automated GitHub Pages deployment pipeline for **EV-Cycle**.

---

## 1. Repository Layout

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml                  # CI/CD: Bun install, bun test, Vite build & GitHub Pages deploy
├── index.html                          # SPA shell & typography setup
├── package.json                        # React 19, Vite 8, Tailwind CSS, Recharts, Lucide, qrcode
├── vite.config.js                      # Static asset base ('./') for subpath hosting
├── LICENSE                             # MIT License
├── README.md                           # Project overview, economics, AI & prototype disclosures
├── ARCHITECTURE.md                     # Technical architecture & test invariants
├── src/
│   ├── App.jsx                         # Global hub/status/search filters, URL passport & tab routing
│   ├── main.jsx                        # React 19 entry point
│   ├── index.css                       # Global utility styles & animation keyframes
│   ├── pages/
│   │   ├── ExecutiveOverviewPage.jsx   # Fleet KPIs, 24h load curve, expense bars, SDGs & cascading loop
│   │   ├── ProductExperiencePage.jsx   # Hardware architecture showcase & animated cutaway host
│   │   ├── FleetTelemetryPage.jsx      # Searchable 50-unit registry & SoH/ΔIR diagnostics
│   │   ├── UnitEconomicsPage.jsx       # CAPEX breakdown, ₹40/day BaaS cashflow & scale modeling
│   │   ├── ReverseLogisticsPage.jsx    # EIS screening throughput, LFP vs NMC matrix & EPR batches
│   │   └── PassportSamplePage.jsx      # Standalone Digital Battery Passport verification page
│   ├── components/
│   │   ├── Sidebar.jsx                 # Desktop/mobile navigation across 5 platform modules
│   │   ├── Header.jsx                  # Search bar, hub/status filters & active unit counters
│   │   ├── CircularProgressRing.jsx    # SVG radial progress ring for fleet SoH metrics
│   │   ├── HardwareBlueprint.jsx       # Light-mode animated 1.2 kWh IP65 SVG CAD cutaway (5 hotspots)
│   │   ├── SolarSwapCabinet.jsx        # 4-bay solar charging depot cabinet visualizer
│   │   ├── PackDossierDrawer.jsx       # Slide-over pack dossier with 16S voltage distribution
│   │   ├── BatteryPassportQr.jsx       # Client-side URL QR generator + sample passport launcher
│   │   └── EprCertificateModal.jsx     # CPCB EPR batch compliance certificate modal
│   ├── data/
│   │   ├── batteryFleetData.js         # 50 discrete 1.2 kWh LFP packs & BASE_HOURLY_CURVE
│   │   ├── productSpecs.js             # HARDWARE_HOTSPOTS (5 subsystems) & ROLLOUT_PHASES
│   │   ├── financialModel.js           # CAPEX, ₹40/day tariff, OPEX, margin & payback constants
│   │   └── sustainabilityMetrics.js    # 1,000-unit ESG targets, EIS yields, SDGs & EPR batch logs
│   └── utils/
│       └── batteryPassport.js          # Scannable passport URL builder, parser & text formatter
└── tests/
    └── dashboardLogic.test.js          # Automated checks validating domain math, QR URL & data integrity
```

---

## 2. Domain Data Modules & Invariants

All views consume structured modules in `src/data/` so charts, tables, and drawers stay mathematically synchronized with the project report:

### `src/data/batteryFleetData.js`
- Generates and exports the **50-unit pilot fleet** (`1.2 kWh`, `48 V`, `25 Ah` second-life LFP units) distributed across three regional hubs:
  - **Delhi Chandni Chowk:** 20 units
  - **Bangalore Commercial St:** 18 units
  - **Jaipur Johari Bazaar:** 12 units
- Tracks four discrete unit states (`Active Discharging`, `Depot Charging`, `Swapped / Ready`, `Diagnostic Inspection`), **SoH values between 75.2% and 84.6%**, internal resistance delta (**ΔIR ≤ 2.0 mΩ**), and per-cell **16S voltage arrays** constrained to a **<25 mV** spread.
- Exports `BASE_HOURLY_CURVE` modeling daytime solar cabinet charging against evening vendor discharge peaking at **12.4 kW**.

### `src/data/productSpecs.js`
- `HARDWARE_HOTSPOTS`: Defines the five interactive subsystem inspection points (`cells`, `liner`, `bms`, `inverter`, `enclosure`) consumed by `HardwareBlueprint.jsx` (`01`–`05`).
- `ROLLOUT_PHASES`: Captures the phased scale trajectory across **50 → 500 → 1,000 units**.

### `src/data/financialModel.js`
- Encodes the **₹6,500** reconditioning CAPEX breakdown (`₹2,100` second-life cells + `₹1,500` BMS/4G IoT + `₹1,600` IP65 enclosure & 300 W inverter + `₹1,300` EIS QA/assembly).
- Encodes **₹40/day** BaaS pricing across **26 operating days/month** (`₹1,040/mo` gross revenue, `₹180/mo` OPEX, `₹860/mo` net margin = **82.7%**), yielding a **7.5–7.6 month** unsubsidized payback (**6.4 months** with a **₹1,000/pack** OEM EPR credit).
- Encodes vendor savings of **₹75/day** (**₹23,400/year** over 312 operating days) versus **₹115/day** portable diesel generators, plus direct-sale capital cost comparisons (**₹13,500** vs. **₹31,000** virgin lithium = **-56.5%**).

### `src/data/sustainabilityMetrics.js`
- Stores **1,000-unit annual impact projections** (**15.6 MT** e-waste diverted from ~520 EV packs, **425 MT CO₂e/yr** abated displacing **155,000 L** fuel, **₹1.82 Cr/yr** vendor savings, **547,500 kWh/yr**, and **1,095,000 vending hours/yr**).
- Stores the 4-stage cascading loop, **UN SDGs 7, 8, 11, 12, 13**, EIS screening metrics (**1,250 packs / 40,000 cells**, **91.2% yield**), the 5-row **LFP vs. NMC** safety matrix, and **5 CPCB EPR compliance batches**.

---

## 3. Scannable Digital Battery Passport (`src/utils/batteryPassport.js` & `src/pages/PassportSamplePage.jsx`)

`buildBatteryPassportUrl(pack, baseUrl)` builds a live verification URL (`?passport=<UNIT_ID>`) targeting the hosted EV-Cycle site (`DEFAULT_PASSPORT_BASE_URL` fallback during local dev/tests) and encodes it client-side into a scannable QR SVG via `BatteryPassportQr.jsx` (using `qrcode` v1.5.4). Scanning the QR code or clicking **Open Sample Page** routes through `getPassportIdFromLocation` in `src/App.jsx` to render `PassportSamplePage.jsx` with the unit's BIS IS 16893 badge, SoH/ΔIR telemetry, 4-stage provenance timeline, 16S voltage distribution, and quick unit switcher without requiring a separate server route.

`buildBatteryPassportPayload(pack)` continues to provide the structured newline-delimited dossier string for clipboard/payload inspection ending with:

```text
STD:BIS IS-16893 PASS
```

---

## 4. Verification Suite (`tests/dashboardLogic.test.js`)

Run `bun test` to execute **23 unit tests** verifying:
1. Fleet size (50 units), hub distribution (20 / 18 / 12), SoH bounds, ΔIR screening limits, 16S voltage balance (<25 mV), and the 12.4 kW evening discharge peak.
2. CAPEX summation, monthly BaaS revenue/margin percentages, unsubsidized and EPR-offset payback math, and diesel comparison savings.
3. Sustainability targets, EIS screening yields, and CPCB EPR batch reconciliation.
4. QR Digital Battery Passport payload formatting, live `?passport=<UNIT_ID>` URL generation, location parsing (`query` + `hash`), and square QR matrix invariants.
5. Hardware subsystem hotspots and 3-phase rollout roadmap alignment.

---

## 5. CI/CD & GitHub Pages Deployment

`.github/workflows/deploy.yml` runs automatically on every push to `main`:
1. Installs Bun via `oven-sh/setup-bun@v2` and dependencies with `bun install --frozen-lockfile`.
2. Runs `bun test` — any test failure blocks deployment.
3. Builds the production bundle with `bun run build` (`vite.config.js` configures `base: './'` so static assets resolve under `/ev-cycle/`).
4. Configures, uploads, and publishes `dist/` to GitHub Pages via `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, and `actions/deploy-pages@v4`.
