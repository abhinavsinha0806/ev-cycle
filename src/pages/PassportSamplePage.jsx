import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  ShieldCheck,
  Zap,
  Activity,
  Thermometer,
  MapPin,
  Recycle,
  Copy,
  Check,
  Printer,
  AlertCircle,
  Leaf,
  Factory,
  QrCode,
} from 'lucide-react';
import { STATUS_META } from '../data/batteryFleetData';
import { buildBatteryPassportUrl } from '../utils/batteryPassport';

const SAMPLE_HUB_BUTTONS = [
  { id: 'EVC-48V-101', label: 'Delhi • EVC-48V-101' },
  { id: 'EVC-48V-121', label: 'Bangalore • EVC-48V-121' },
  { id: 'EVC-48V-139', label: 'Jaipur • EVC-48V-139' },
];

export default function PassportSamplePage({ packId, fleet = [], onSelectPackId, onExitPassport }) {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const normalizedQuery = String(packId || '').trim().toLowerCase();
  const matchedPack = fleet.find((p) => p.id.toLowerCase() === normalizedQuery);
  const isFallback = Boolean(normalizedQuery) && !matchedPack;
  const pack = matchedPack || fleet[0];

  const passportUrl = useMemo(() => buildBatteryPassportUrl(pack), [pack]);

  if (!pack) return null;

  const statusMeta = STATUS_META[pack.status] || STATUS_META['Active Discharging'];
  const minCellV = Math.min(...pack.cellVoltages);
  const maxCellV = Math.max(...pack.cellVoltages);
  const deltaVmv = Math.round((maxCellV - minCellV) * 1000);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard?.writeText(passportUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-slate-800 pb-12">
      {/* Top Verification Bar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 print:static">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <BatteryCharging className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center flex-wrap gap-2">
                <span className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight">
                  EV-Cycle Digital Battery Passport
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Sample Verification Page
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate">
                BIS IS 16893 Lifecycle Dossier • Second-Life 1.2 kWh LFP Unit
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onExitPassport}
            className="print:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-xs font-bold text-slate-700 transition-colors shrink-0 shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Dashboard
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-5 page-transition">
        {/* Fallback Alert if Requested ID Wasn't Found */}
        {isFallback && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Requested passport ID <span className="font-mono font-bold">{packId}</span> was not found in the 50-unit pilot registry. Displaying sample certified pack{' '}
              <span className="font-mono font-bold">{pack.id}</span> instead.
            </span>
          </div>
        )}

        {/* Verified Certificate Hero Card */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-soft space-y-5">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  BIS IS 16893 &amp; CPCB EPR VERIFIED
                </span>
                <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700">
                  {pack.eisCertId}
                </span>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${statusMeta.pillClass}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`} />
                  {pack.status}
                </span>
              </div>

              <div className="flex items-baseline flex-wrap gap-3">
                <h1 className="text-2xl sm:text-3xl font-black font-mono text-slate-900 tracking-tight">
                  {pack.id}
                </h1>
                <span className="text-sm font-bold text-emerald-700">{pack.vendor}</span>
              </div>

              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" /> {pack.hubName}
                </span>
                <span>•</span>
                <span className="font-medium text-slate-700">{pack.vendorType}</span>
                <span>•</span>
                <span className="font-mono text-slate-600">{pack.bmsVersion}</span>
              </div>
            </div>

            {/* Footer Action Pills mirrored conveniently for mobile/desktop */}
            <div className="print:hidden flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-xs"
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedUrl ? 'Link Copied!' : 'Copy Passport Link'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Certificate
              </button>
            </div>
          </div>

          {/* Quick Sample Unit Switcher */}
          <div className="print:hidden pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center flex-wrap gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                Quick Samples:
              </span>
              {SAMPLE_HUB_BUTTONS.map((sample) => {
                const isSelected = pack.id === sample.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => onSelectPackId?.(sample.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition-colors ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-white hover:border-emerald-200'
                    }`}
                  >
                    {sample.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="passport-unit-select" className="text-[11px] font-bold text-slate-500 whitespace-nowrap">
                Switch Pack:
              </label>
              <select
                id="passport-unit-select"
                value={pack.id}
                onChange={(e) => onSelectPackId?.(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
              >
                {fleet.map((unit) => (
                  <option key={unit.id} value={unit.id}>
                    {unit.id} — {unit.vendor} ({unit.soh}% SoH)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* 4-Tile Core Health & Safety Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <span>State of Health</span>
              <BatteryCharging className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-slate-900">{pack.soh}%</div>
            <div className="text-xs text-emerald-700 font-semibold">
              Retired from EV at {pack.retirementSoh}% • Tier A
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <span>EIS Impedance (ΔIR)</span>
              <Activity className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-emerald-700">{pack.deltaIR} mΩ</div>
            <div className="text-xs text-slate-500 font-medium">
              BIS IS 16893 ≤ 2.0 mΩ Pass
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <span>Pack Spec &amp; Bus</span>
              <Zap className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-black text-slate-900">1.2 kWh</div>
            <div className="text-xs text-slate-500 font-medium">
              {pack.chemistry} • {pack.packVoltage}V live (48V, 25Ah)
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <span>Thermal Safety</span>
              <Thermometer className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-slate-900">{pack.temp}°C</div>
            <div className="text-xs text-slate-500 font-medium">{pack.thermalThreshold}</div>
          </div>
        </section>

        {/* 4-Stage Circular Lineage & Provenance Timeline */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                <Recycle className="w-3.5 h-3.5" /> Circular Provenance Chain
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight mt-0.5">
                Four-Stage Second-Life Asset Lineage
              </h2>
            </div>
            <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
              Cascaded Value Loop
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="text-[10px] font-mono font-bold uppercase text-emerald-700">Stage 01 • Origin</div>
              <h3 className="text-sm font-bold text-slate-900">First-Life EV Origin</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Harvested from <span className="font-semibold text-slate-800">{pack.originOem}</span> after EV retirement at{' '}
                <span className="font-semibold text-slate-800">{pack.retirementSoh}% SoH</span>.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="text-[10px] font-mono font-bold uppercase text-emerald-700">Stage 02 • Screening</div>
              <h3 className="text-sm font-bold text-slate-900">Rapid 4-Minute EIS Screening</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Certified under <span className="font-mono font-semibold text-slate-800">{pack.eisCertId}</span> with{' '}
                <span className="font-semibold text-slate-800">ΔIR = {pack.deltaIR} mΩ</span> and 16S balance{' '}
                <span className="font-semibold text-emerald-700">ΔV = {deltaVmv} mV</span> (&lt;25 mV).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
              <div className="text-[10px] font-mono font-bold uppercase text-emerald-700">Stage 03 • Active Second Life</div>
              <h3 className="text-sm font-bold text-slate-900">Second-Life BaaS Deployment</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Operating at <span className="font-semibold text-slate-900">{pack.hubName}</span> ({pack.cycles} cycles,{' '}
                <span className="font-semibold text-slate-900">{pack.kwhDelivered} kWh</span> delivered) on ₹40/day UPI BaaS.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="text-[10px] font-mono font-bold uppercase text-slate-500">Stage 04 • Recycling Obligation</div>
              <h3 className="text-sm font-bold text-slate-900">Closed-Loop Recovery</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Locked for hydrometallurgical metal recovery below 55% SoH per MoEFCC Battery Waste Management Rules, 2022 (<span className="font-mono">G.S.R. 662(E)</span>).
              </p>
            </div>
          </div>
        </section>

        {/* Bottom 2-Column Details: 16-Cell Spectrum + Environmental Impact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 16-Cell Series Voltage Spectrum */}
          <section className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-soft space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                  16-Cell Series Voltage Spectrum (C1–C16)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Active BMS cell spread: <span className="font-bold text-emerald-700">ΔV = {deltaVmv} mV</span> (BIS threshold &lt; 25 mV)
                </p>
              </div>
              <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                SoC {pack.soc}%
              </span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-1">
              {pack.cellVoltages.map((v, idx) => (
                <div key={idx} className="flex flex-col items-center p-1.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="h-14 w-full bg-slate-200/70 rounded flex flex-col justify-end p-0.5">
                    <div
                      className="w-full bg-emerald-500 rounded-xs transition-all"
                      style={{ height: `${Math.min(100, Math.max(30, ((v - 3.0) / 0.4) * 100))}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-slate-500 mt-1">C{idx + 1}</span>
                  <span className="text-[10px] font-mono font-bold text-slate-800">{v}V</span>
                </div>
              ))}
            </div>
          </section>

          {/* Environmental & Vendor Impact Summary */}
          <section className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-soft flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                <Leaf className="w-4 h-4" /> Environmental &amp; Vendor Impact
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-900 font-medium">Clean Energy Delivered</span>
                  <span className="font-mono font-extrabold text-emerald-800">{pack.kwhDelivered} kWh</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-900 font-medium">Diesel Emissions Avoided</span>
                  <span className="font-mono font-extrabold text-emerald-800">{pack.co2SavedKg} kg CO₂e</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-900 font-medium">Cumulative Equivalent Cycles</span>
                  <span className="font-mono font-extrabold text-emerald-800">{pack.cycles} cycles</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <Factory className="w-3.5 h-3.5 text-emerald-600" /> Vendor Economic Relief
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Daily vendor savings of <span className="font-extrabold text-emerald-700">₹75/day</span> versus a 1 kVA portable diesel generator (<span className="font-semibold">₹40/day</span> BaaS tariff vs. <span className="font-semibold">₹115/day</span> diesel), cutting toxic fumes and &gt;78 dB noise.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1 font-mono truncate max-w-[260px]" title={passportUrl}>
                <QrCode className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> {passportUrl}
              </span>
              <span className="font-semibold text-emerald-700 shrink-0">BIS IS 16893</span>
            </div>
          </section>
        </div>

        {/* Prototype & Compliance Notice */}
        <footer className="p-4 rounded-2xl bg-white border border-slate-200/80 text-xs text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>
            <strong className="text-slate-700">Sample Passport Notice:</strong> This page is an interactive sample Digital Battery Passport using deterministic simulated unit telemetry aligned with BIS IS 16893 and MoEFCC Battery Waste Management Rules, 2022.
          </span>
          <span className="font-mono text-[11px] text-slate-400 shrink-0">
            Last telemetry ping: {pack.lastPingTime}
          </span>
        </footer>
      </main>
    </div>
  );
}
