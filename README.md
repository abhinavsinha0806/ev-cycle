# EV-Cycle — Second-Life EV Battery Storage Platform

[![Deploy to GitHub Pages](https://github.com/abhinavsinha0806/ev-cycle/actions/workflows/deploy.yml/badge.svg)](https://github.com/abhinavsinha0806/ev-cycle/actions/workflows/deploy.yml)
![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)
![Built with React + Vite](https://img.shields.io/badge/Stack-React%2019%20%7C%20Vite%208%20%7C%20Bun-059669.svg)

> **Clean, silent ₹40/day portable power for India's night-market micro-enterprises — built from retired 75%–85% State-of-Health electric vehicle lithium-ion packs.**

🔗 **Live Interactive Prototype:** [https://abhinavsinha0806.github.io/ev-cycle/](https://abhinavsinha0806.github.io/ev-cycle/)  
📘 **Architecture & Data Guide:** [ARCHITECTURE.md](./ARCHITECTURE.md)  
⚖️ **License:** [MIT License](./LICENSE)

---

## 1. The Problem & The EV-Cycle Solution

### The Twin Crisis
1. **Premature EV Battery Retirement:** By 2030, India faces an estimated **128 GWh** of cumulative discarded lithium-ion battery capacity, **46% (~59 GWh)** of which comes from electric vehicles. Virgin cell production carries **61–106 kg CO₂e/kWh** of embodied carbon and consumes roughly **500,000 gallons of water per metric ton of lithium** extracted—yet EV traction packs are typically retired while retaining **75%–85% State of Health (SoH)**.
2. **Expensive, Toxic Micro-Enterprise Power:** Over **10 million Indian street vendors** and night-market stalls rely on **1 kVA portable diesel generators** or kerosene lamps costing **₹80–₹150/day** (with diesel operations benchmarked at **₹115/day**), exposing vendors to >78 dB engine noise, toxic soot/PM₂.₅ fumes, and truncated evening revenue hours.

### Our Circular Intervention
**EV-Cycle** intercepts decommissioned Lithium Iron Phosphate (LFP) packs from electric 2-wheelers and 3-wheelers, screens cells in minutes via **Electrochemical Impedance Spectroscopy (EIS)** (**ΔIR ≤ 2.0 mΩ**, rejecting <70% SoH packs), and re-packages balanced **16S** modules into **1.2 kWh (48 V, 25 Ah) IP65 portable power units** with a **300 W pure sine wave inverter** and **4G IoT / UPI-activated smart BMS**.

Vendors rent swaps on a **₹40/day Battery-as-a-Service (BaaS)** model — cutting daily energy expenditure by **65%** (**₹75/day** saved, or **₹23,400/year** across 312 operating days).

---

## 2. Prototype Modules

The web application (`src/pages/*`) is organized into five interactive modules accessible from the navigation sidebar:

1. **Overview & Circular Flow** (`ExecutiveOverviewPage.jsx`)
   - Live filtered KPI summary across **50 deployed pilot packs** in three hubs (**Delhi Chandni Chowk**: 20, **Bangalore Commercial St**: 18, **Jaipur Johari Bazaar**: 12).
   - 24-hour fleet load vs. daytime solar cabinet replenishment chart (evening market peak at **12.4 kW**).
   - Daily energy expense meters comparing Diesel Generators (**₹115/day**), Kerosene (**₹95/day**), Lead-Acid (**₹75/day**), and EV-Cycle (**₹40/day**).
   - 4-stage **Ellen MacArthur Foundation** cascading circular loop and measurable **UN SDG 7, 8, 11, 12, and 13** alignment.

2. **Hardware Architecture** (`ProductExperiencePage.jsx`, `HardwareBlueprint.jsx`, `SolarSwapCabinet.jsx`)
   - Interactive **1.2 kWh IP65** unit CAD cutaway supporting `Assembled Cutaway` and `Exploded View` states.
   - Three live operating simulation modes (`Evening Discharge`, `Solar Charge`, `55°C Safety Cutoff`) with animated power flow.
   - Five inspectable hardware hotspots (`01`–`05`): repurposed 16S LFP cell array, ceramic/intumescent thermal liner, smart 4G BMS, 300 W pure sine inverter, and IP65 powder-coated enclosure.
   - Solar depot swap cabinet status and the 3-phase scaling roadmap (**50 → 500 → 1,000 units**).

3. **Fleet & IoT Telemetry** (`FleetTelemetryPage.jsx`, `PackDossierDrawer.jsx`, `BatteryPassportQr.jsx`)
   - Filterable and searchable registry of all **50 discrete 1.2 kWh units** across four operational states (`Active Discharging`, `Depot Charging`, `Swapped / Ready`, `Diagnostic Inspection`).
   - Pack-level telemetry covering **SoH (75.2%–84.6%)**, **ΔIR ≤ 2.0 mΩ**, and **16S cell voltage spread (<25 mV)**.
   - Slide-over pack inspection drawer featuring an offline scannable **QR Digital Battery Passport** compliant with **BIS IS-16893**.

4. **Unit Economics & ROI** (`UnitEconomicsPage.jsx`)
   - Detailed CAPEX breakdown (**₹6,500/unit** reconditioned vs. **₹31,000** virgin lithium equivalent; **₹13,500** direct-sale price, **-56.5%** cost savings).
   - Monthly BaaS cashflow: **₹1,040/month** gross revenue (`₹40/day × 26 days`), **₹180/month** OPEX, **₹860/month** net margin (**82.7%**), and **7.5–7.6 month** unsubsidized payback (**6.4 months** with the **₹1,000/pack** OEM EPR offset).

5. **Reverse Logistics & EIS** (`ReverseLogisticsPage.jsx`, `EprCertificateModal.jsx`)
   - EIS diagnostic throughput tracker (**1,250 packs / 40,000 cells screened**, **91.2%** qualification yield).
   - Chemistry comparison matrix contrasting **LFP** (chosen for thermal safety and cycle longevity) against **NMC**.
   - Auditable **CPCB Extended Producer Responsibility (EPR)** batch certificates tied to India's **Battery Waste Management Rules, 2022**.

---

## 3. Unit Economics & Impact Summary

### Unit Economics (Per 1.2 kWh Reconditioned Unit)

| Metric | Value | Notes |
| --- | --- | --- |
| **Reconditioning CAPEX** | **₹6,500** | ₹2,100 cells + ₹1,500 BMS/4G IoT + ₹1,600 IP65 enclosure & 300W inverter + ₹1,300 EIS QA & assembly |
| **Direct Sale vs. Virgin** | **₹13,500** vs. ₹31,000 | **56.5% lower capital cost** than a new LFP unit |
| **Vendor BaaS Tariff** | **₹40 / day** | **₹1,040 / month** over 26 operating days |
| **Monthly OPEX** | **₹180 / month** | Solar depot maintenance, IoT SIM, and servicing |
| **Net Monthly Margin** | **₹860 / month (82.7%)** | Strong recurring unit contribution |
| **CAPEX Payback Period** | **7.5–7.6 months** | Drops to **6.4 months** with ₹1,000/pack OEM EPR credit |
| **Vendor Daily Savings** | **₹75 / day** | vs. ₹115/day diesel generator (**₹23,400/year** saved over 312 days) |

### Projected Impact at 1,000-Unit Commercial Scale

| Impact Dimension | Annual Target (1,000 Units) |
| --- | --- |
| **Hazardous E-Waste Diverted** | **15.6 Metric Tons / yr** (~520 repurposed EV packs) |
| **Greenhouse Gas Abatement** | **425 Metric Tons CO₂e / yr** (displacing ~155,000 L diesel fuel) |
| **Vendor Collective Cost Savings** | **₹1.82 Crore / yr** retained across micro-enterprises |
| **Clean Energy Delivered** | **547,500 kWh / yr** |
| **Extended Clean Vending Hours** | **1,095,000 hrs / yr** |

---

## 4. Tech Stack & Quick Start

- **Frontend:** React 19, Vite 8, Tailwind CSS, Recharts, Lucide React
- **QR Passport Generation:** `qrcode` (`1.5.4`) client-side matrix renderer
- **Testing & Tooling:** Bun test runner (`bun test` — 20 unit tests across `tests/dashboardLogic.test.js`)
- **Deployment:** Automated GitHub Actions workflow deploying static assets to GitHub Pages

### Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/abhinavsinha0806/ev-cycle.git
cd ev-cycle

# 2. Install dependencies
bun install

# 3. Start the local development server
bun run dev

# 4. Run the verification suite (20 tests)
bun test

# 5. Build production bundle
bun run build
```

---

## 5. Policy & Standards Alignment

- **MoEFCC Battery Waste Management Rules, 2022 (`G.S.R. 662(E)`):** Supports Extended Producer Responsibility (EPR) tracking and mandates closed-loop hydrometallurgical recovery once cells reach end of second life (<55% SoH).
- **BIS IS 16893: Part 3: 2018 / IEC 62660-3: 2016:** Safety benchmark referenced in the EIS screening threshold and offline Digital Battery Passport verification (`STD:BIS IS-16893 PASS`).
- **NITI Aayog (2022):** Aligns with national frameworks for Advanced Chemistry Cell repurposing in decentralized clean energy applications.

---

## 6. Generative AI Disclosure & Prototype Data Notice

### Declaration on the Use of Generative Artificial Intelligence (AI)
In accordance with academic integrity guidelines, the student authors disclose the structured use of generative artificial intelligence (**Antigravity AI / Large Language Models**) across assessment deliverables:
1. **Project Report:** Editorial structuring, paragraph transitions, and APA 7th reference verification.
2. **Pitch Presentation Deck (PPT):** Slide layout hierarchy and speaker transitions.
3. **Figma Concept Board:** Visual grid alignment for the Business Model Canvas.
4. **Digital Prototype (React Dashboard):** Component scaffolding for the battery telemetry dashboard.

**Statement of Authorship:** All business models, empirical calculations, stakeholder analyses, and policy evaluations were conceived, researched, and verified by the student authors, who retain full intellectual responsibility for this submission.

### Simulated Telemetry & Prototype Data Notice
This web application is an interactive academic and venture prototype. All live fleet statuses, 50-unit serial registries, 16S cell voltages, thermal simulation states, and CPCB EPR batch records in `src/data/` are **deterministic simulated datasets** calibrated to match the verified financial, EIS screening, and carbon-abatement parameters documented in the EV-Cycle project report rather than live MQTT hardware telemetry or a connected UPI payment backend.

---

## 7. References

- Alves Dias, P., Blagoeva, D., Pavel, C., & Arvanitidis, N. (2019). *Cobalt: Demand-supply balances in the transition to electric mobility* (EUR 29381 EN). Publications Office of the European Union. https://doi.org/10.2760/02108
- Bureau of Indian Standards. (2018). *Secondary lithium-ion cells for propulsion of electric vehicles - Part 3: Safety requirements* (IS 16893: Part 3: 2018 / IEC 62660-3: 2016).
- Council on Energy, Environment and Water. (2021). *Powering livelihoods: Clean energy for decentralized micro-enterprises in India*.
- Ellen MacArthur Foundation. (2019). *Circular economy in cities: Project guide and cascading asset framework*. https://www.ellenmacarthurfoundation.org
- Emilsson, E., & Dahllöf, L. (2019). *Lithium-ion vehicle battery production: Status 2019 on energy use, CO2 emissions, use of metals, products environmental footprint, and recycling* (Report No. C 444). IVL Swedish Environmental Research Institute.
- Ministry of Environment, Forest and Climate Change. (2022). *Battery Waste Management Rules, 2022* (Notification G.S.R. 662(E)). *The Gazette of India: Extraordinary*, Part II, Section 3, Sub-section (i).
- NITI Aayog. (2022). *Advanced chemistry cell battery reuse and recycling in India: Market assessment and policy framework*. Government of India.
