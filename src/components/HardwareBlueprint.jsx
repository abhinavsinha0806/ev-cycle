import React, { useState } from 'react';
import {
  Cpu,
  Layers,
  Zap,
  Sun,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
} from 'lucide-react';
import { HARDWARE_HOTSPOTS } from '../data/productSpecs';

const POWER_MODES = [
  {
    id: 'discharge',
    label: 'Evening Discharge',
    shortDesc: '48V LFP → 300W Pure Sine 230V AC',
    icon: Zap,
    toneClass: 'bg-emerald-500 text-slate-950',
  },
  {
    id: 'charge',
    label: 'Solar Charge',
    shortDesc: 'Rooftop Solar → BMS Balance → 16S LFP',
    icon: Sun,
    toneClass: 'bg-amber-400 text-slate-950',
  },
  {
    id: 'cutoff',
    label: '55°C Safety Cutoff',
    shortDesc: 'Dual NTC Trip / 4G PAYG 0V Isolation',
    icon: ShieldAlert,
    toneClass: 'bg-rose-500 text-white',
  },
];

export default function HardwareBlueprint() {
  const [selectedId, setSelectedId] = useState(HARDWARE_HOTSPOTS[0].id);
  const [exploded, setExploded] = useState(false);
  const [powerMode, setPowerMode] = useState('discharge');

  const activeIdx = HARDWARE_HOTSPOTS.findIndex(h => h.id === selectedId);
  const safeIdx = activeIdx >= 0 ? activeIdx : 0;
  const activeSpec = HARDWARE_HOTSPOTS[safeIdx];
  const activePowerMeta = POWER_MODES.find(m => m.id === powerMode) || POWER_MODES[0];

  const handlePrev = () => {
    const prevIdx = (safeIdx - 1 + HARDWARE_HOTSPOTS.length) % HARDWARE_HOTSPOTS.length;
    setSelectedId(HARDWARE_HOTSPOTS[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (safeIdx + 1) % HARDWARE_HOTSPOTS.length;
    setSelectedId(HARDWARE_HOTSPOTS[nextIdx].id);
  };

  const isSelectedLayer = (id) => selectedId === id;

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft space-y-5">
        {/* Top Controls Header */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Interactive Animated Cutaway • BIS IS 16893
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight mt-0.5">
              EV-Cycle 1.2 kWh (48V, 25Ah) Portable IP65 Power Unit — ₹6,500 Turnkey Build
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Cutaway vs Exploded View Toggle */}
            <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/80">
              <button
                type="button"
                onClick={() => setExploded(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  !exploded ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Assembled Cutaway
              </button>
              <button
                type="button"
                onClick={() => setExploded(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  exploded ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5" /> Exploded View
              </button>
            </div>

            {/* Power Flow Mode Selector */}
            <div className="inline-flex flex-wrap items-center p-1 rounded-xl bg-slate-900 gap-1">
              {POWER_MODES.map((mode) => {
                const Icon = mode.icon;
                const isActive = powerMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setPowerMode(mode.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      isActive
                        ? mode.toneClass
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main 12-Col Stage: Dark Animated CAD Cutaway (Left) + Subsystem Explainer (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Dark CAD Studio Cutaway */}
          <div className="lg:col-span-7 xl:col-span-8 rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800 p-4 md:p-5 flex flex-col justify-between relative overflow-hidden">
            {/* Top Status Telemetry Ribbon inside CAD Stage */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 text-slate-200 font-mono text-[11px]">
                <span className={`w-2 h-2 rounded-full ${
                  powerMode === 'discharge'
                    ? 'bg-emerald-400 live-pulse'
                    : powerMode === 'charge'
                    ? 'bg-amber-400 live-pulse'
                    : 'bg-rose-500'
                }`} />
                <span>{activePowerMeta.shortDesc}</span>
              </div>

              <span className="text-[11px] font-mono text-slate-400">
                {exploded ? 'EXPLODED LAYER VIEW' : 'ASSEMBLED CUTAWAY'} • 360 × 240 × 190 mm
              </span>
            </div>

            {/* Interactive Animated Vector Cutaway */}
            <svg
              viewBox="0 0 640 380"
              className="w-full h-auto max-h-[480px] my-auto select-none"
              role="img"
              aria-label="Animated cutaway architecture of the EV-Cycle 1.2 kWh portable power unit"
            >
              <defs>
                <pattern id="darkCadGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1E293B" strokeWidth="0.7" />
                </pattern>
                <radialGradient id="coreGlow" cx="42%" cy="52%" r="50%">
                  <stop offset="0%" stopColor={powerMode === 'cutoff' ? '#F43F5E' : powerMode === 'charge' ? '#F59E0B' : '#10B981'} stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="scanBeam" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#34D399" stopOpacity="0" />
                  <stop offset="50%" stopColor="#34D399" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                </linearGradient>
                <clipPath id="oscClip">
                  <rect x="418" y="128" width="104" height="36" rx="5" />
                </clipPath>
                <clipPath id="cellScanClip">
                  <rect x="124" y="148" width="240" height="118" rx="6" />
                </clipPath>
              </defs>

              {/* Background CAD Grid + Ambient Glow */}
              <rect width="640" height="380" fill="url(#darkCadGrid)" rx="16" />
              <rect width="640" height="380" fill="url(#coreGlow)" rx="16" />

              {/* CAD Dimension Guides */}
              <g opacity="0.55">
                <line x1="70" y1="348" x2="560" y2="348" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="70" y1="342" x2="70" y2="354" stroke="#64748B" strokeWidth="1.2" />
                <line x1="560" y1="342" x2="560" y2="354" stroke="#64748B" strokeWidth="1.2" />
                <rect x="260" y="339" width="110" height="18" rx="4" fill="#0F172A" />
                <text x="315" y="351" textAnchor="middle" fontSize="9.5" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
                  360 mm • 12 kg
                </text>
              </g>

              {/* LAYER 5: IP65 Rugged Aluminum Enclosure + Top Handle */}
              <g
                className="transition-transform duration-700 ease-out"
                style={{
                  transform: exploded ? 'translate(0px, -10px)' : 'translate(0px, 0px)',
                  opacity: isSelectedLayer('enclosure') ? 1 : 0.85,
                }}
              >
                {/* Top Carry Handle */}
                <path
                  d="M235,62 L235,38 C235,28 243,24 253,24 L377,24 C387,24 395,28 395,38 L395,62"
                  fill="none"
                  stroke={isSelectedLayer('enclosure') ? '#34D399' : '#64748B'}
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                {/* Outer IP65 Chassis */}
                <rect
                  x="70"
                  y="62"
                  width="490"
                  height="256"
                  rx="22"
                  fill="#0F172A"
                  stroke={isSelectedLayer('enclosure') ? '#34D399' : '#475569'}
                  strokeWidth={isSelectedLayer('enclosure') ? '3' : '2'}
                />
                <rect x="82" y="74" width="466" height="232" rx="14" fill="#111827" stroke="#334155" strokeWidth="1.2" />
                <text x="74" y="332" fontSize="9.5" fontWeight="700" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
                  IP65 WEATHERPROOF ALUMINUM CHASSIS
                </text>
              </g>

              {/* LAYER 2: Phase-Change Flame-Retardant Thermal Liner */}
              <g
                className="transition-transform duration-700 ease-out"
                style={{
                  transform: exploded ? 'translate(-12px, 12px)' : 'translate(0px, 0px)',
                  opacity: isSelectedLayer('liner') ? 1 : 0.88,
                }}
              >
                <rect
                  x="102"
                  y="132"
                  width="282"
                  height="160"
                  rx="14"
                  fill="#451A03"
                  fillOpacity="0.35"
                  stroke={isSelectedLayer('liner') ? '#FBBF24' : '#D97706'}
                  strokeWidth={isSelectedLayer('liner') ? '2.5' : '1.8'}
                  strokeDasharray="6 4"
                  className="hw-thermal-pulse"
                />
                <text x="116" y="282" fontSize="9" fontWeight="700" fill="#FBBF24" fontFamily="JetBrains Mono, monospace">
                  PHASE-CHANGE FLAME-RETARDANT LINER (45°C RATED)
                </text>
              </g>

              {/* LAYER 1: 16S Prismatic LFP Cell Core (Center Anchor) */}
              <g style={{ opacity: isSelectedLayer('cells') ? 1 : 0.9 }}>
                {Array.from({ length: 8 }).map((_, col) => (
                  <g key={col}>
                    <rect
                      x={124 + col * 30}
                      y={148}
                      width="25"
                      height="52"
                      rx="4"
                      fill={powerMode === 'cutoff' ? '#881337' : '#059669'}
                      stroke={isSelectedLayer('cells') ? '#6EE7B7' : '#065F46'}
                      strokeWidth={isSelectedLayer('cells') ? '1.8' : '1.2'}
                    />
                    <rect
                      x={124 + col * 30}
                      y={212}
                      width="25"
                      height="52"
                      rx="4"
                      fill={powerMode === 'cutoff' ? '#9F1239' : '#10B981'}
                      stroke={isSelectedLayer('cells') ? '#6EE7B7' : '#065F46'}
                      strokeWidth={isSelectedLayer('cells') ? '1.8' : '1.2'}
                    />
                  </g>
                ))}

                {/* Animated Active Balancing Scan Beam across Cells */}
                {powerMode !== 'cutoff' && (
                  <g clipPath="url(#cellScanClip)">
                    <rect
                      x="124"
                      y="148"
                      width="28"
                      height="118"
                      fill="url(#scanBeam)"
                      className="hw-balance-scan"
                    />
                  </g>
                )}

                {/* Crisp Center Label Pill */}
                <rect x="148" y="196" width="192" height="18" rx="5" fill="#022C22" stroke="#10B981" strokeWidth="1" />
                <text x="244" y="208.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#A7F3D0" fontFamily="JetBrains Mono, monospace">
                  16S LFP CORE • 48V 25Ah (1.2 kWh)
                </text>
              </g>

              {/* LAYER 3: Smart Active-Balancing BMS + 4G IoT Antenna */}
              <g
                className="transition-transform duration-700 ease-out"
                style={{
                  transform: exploded ? 'translate(0px, -18px)' : 'translate(0px, 0px)',
                  opacity: isSelectedLayer('bms') ? 1 : 0.88,
                }}
              >
                {/* Trace connecting pin 03 to BMS */}
                <line x1="142" y1="100" x2="156" y2="100" stroke="#34D399" strokeWidth="2" />
                {/* 4G Antenna + Signal Waves */}
                <line x1="354" y1="82" x2="354" y2="54" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="354" cy="52" r="3.5" fill={powerMode === 'cutoff' ? '#F43F5E' : '#34D399'} />
                <circle
                  cx="354"
                  cy="52"
                  r="10"
                  fill="none"
                  stroke={powerMode === 'cutoff' ? '#F43F5E' : '#34D399'}
                  strokeWidth="1.5"
                  className="hw-signal-wave"
                />
                <circle
                  cx="354"
                  cy="52"
                  r="15"
                  fill="none"
                  stroke={powerMode === 'cutoff' ? '#F43F5E' : '#34D399'}
                  strokeWidth="1.2"
                  className="hw-signal-wave-delayed"
                />

                {/* BMS PCB Board */}
                <rect
                  x="156"
                  y="82"
                  width="216"
                  height="36"
                  rx="8"
                  fill="#020617"
                  stroke={powerMode === 'cutoff' ? '#F43F5E' : isSelectedLayer('bms') ? '#34D399' : '#059669'}
                  strokeWidth={isSelectedLayer('bms') ? '2.5' : '1.6'}
                />
                <text x="264" y="103" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={powerMode === 'cutoff' ? '#FDA4AF' : '#34D399'} fontFamily="JetBrains Mono, monospace">
                  {powerMode === 'cutoff' ? 'BMS RELAY TRIPPED • 0V ISOLATED' : 'SMART BMS + 4G IoT • ΔV < 25mV'}
                </text>

                {/* Dual Thermal Sensor Leads into Core */}
                <line x1="210" y1="118" x2="210" y2="148" stroke="#FBBF24" strokeWidth="1.4" strokeDasharray="3 2" />
                <line x1="316" y1="118" x2="316" y2="148" stroke="#FBBF24" strokeWidth="1.4" strokeDasharray="3 2" />
              </g>

              {/* LAYER 4: 300W Pure Sine-Wave Inverter & Output Ports */}
              <g
                className="transition-transform duration-700 ease-out"
                style={{
                  transform: exploded ? 'translate(18px, 0px)' : 'translate(0px, 0px)',
                  opacity: isSelectedLayer('inverter') ? 1 : 0.88,
                }}
              >
                <rect
                  x="402"
                  y="104"
                  width="136"
                  height="194"
                  rx="14"
                  fill="#0B162C"
                  stroke={isSelectedLayer('inverter') ? '#38BDF8' : '#0284C7'}
                  strokeWidth={isSelectedLayer('inverter') ? '2.5' : '1.8'}
                />
                <text x="470" y="121" textAnchor="middle" fontSize="9" fontWeight="800" fill="#7DD3FC" fontFamily="JetBrains Mono, monospace">
                  300W SINE INVERTER
                </text>

                {/* Live Pure Sine-Wave Oscilloscope Window */}
                <rect x="418" y="128" width="104" height="36" rx="5" fill="#020617" stroke="#1E3A8A" strokeWidth="1.2" />
                <line x1="420" y1="146" x2="520" y2="146" stroke="#1E293B" strokeWidth="1" />
                <g clipPath="url(#oscClip)">
                  {powerMode === 'discharge' ? (
                    <path
                      d="M 418,146 Q 427,130 436,146 T 454,146 T 472,146 T 490,146 T 508,146 T 526,146 T 544,146 T 562,146"
                      fill="none"
                      stroke="#34D399"
                      strokeWidth="2.2"
                      className="hw-sine-scroll"
                    />
                  ) : powerMode === 'charge' ? (
                    <path
                      d="M 418,140 L 522,140"
                      fill="none"
                      stroke="#FBBF24"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                    />
                  ) : (
                    <line x1="418" y1="146" x2="522" y2="146" stroke="#F43F5E" strokeWidth="2" />
                  )}
                </g>

                {/* 230V AC 3-Pin Outlet */}
                <circle
                  cx="470"
                  cy="196"
                  r="20"
                  fill="#0F172A"
                  stroke={powerMode === 'discharge' ? '#34D399' : powerMode === 'cutoff' ? '#F43F5E' : '#475569'}
                  strokeWidth="2"
                />
                <circle cx="463" cy="197" r="2.6" fill="#E2E8F0" />
                <circle cx="477" cy="197" r="2.6" fill="#E2E8F0" />
                <circle cx="470" cy="189" r="2.6" fill="#E2E8F0" />
                <text x="470" y="229" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace">
                  230V AC SOCKET
                </text>

                {/* 12V DC + 5V USB Ports */}
                <rect x="424" y="240" width="92" height="19" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="1" />
                <text x="470" y="253" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
                  12V DC OUTLET
                </text>
                <rect x="424" y="266" width="92" height="19" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="1" />
                <text x="470" y="279" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
                  5V USB ×2 PORTS
                </text>
              </g>

              {/* ANIMATED ENERGY FLOW BUSES */}
              {/* Daytime Solar Inflow Bus (Left -> BMS -> Cells) */}
              <g>
                <path
                  d="M 28,100 L 142,100"
                  fill="none"
                  stroke={powerMode === 'charge' ? '#FBBF24' : '#334155'}
                  strokeWidth="2.5"
                  className={powerMode === 'charge' ? 'hw-flow-forward' : ''}
                />
                <path
                  d="M 264,118 L 264,148"
                  fill="none"
                  stroke={powerMode === 'charge' ? '#FBBF24' : powerMode === 'discharge' ? '#10B981' : '#F43F5E'}
                  strokeWidth="2.5"
                  className={powerMode === 'charge' ? 'hw-flow-forward' : powerMode === 'discharge' ? 'hw-flow-reverse' : ''}
                />
                <rect x="14" y="78" width="54" height="16" rx="4" fill="#1E293B" />
                <text x="41" y="89" textAnchor="middle" fontSize="8" fontWeight="700" fill={powerMode === 'charge' ? '#FBBF24' : '#64748B'} fontFamily="JetBrains Mono, monospace">
                  SOLAR IN
                </text>
              </g>

              {/* 48V DC -> Inverter -> 230V Output Bus */}
              <g>
                <path
                  d="M 364,206 L 402,206"
                  fill="none"
                  stroke={powerMode === 'discharge' ? '#34D399' : powerMode === 'cutoff' ? '#F43F5E' : '#334155'}
                  strokeWidth="3"
                  className={powerMode === 'discharge' ? 'hw-flow-forward' : ''}
                />
                <path
                  d="M 538,206 L 614,206"
                  fill="none"
                  stroke={powerMode === 'discharge' ? '#34D399' : powerMode === 'cutoff' ? '#F43F5E' : '#334155'}
                  strokeWidth="3"
                  className={powerMode === 'discharge' ? 'hw-flow-forward' : ''}
                />
                <rect x="568" y="182" width="58" height="16" rx="4" fill="#1E293B" />
                <text x="597" y="193" textAnchor="middle" fontSize="8" fontWeight="700" fill={powerMode === 'discharge' ? '#34D399' : powerMode === 'cutoff' ? '#FDA4AF' : '#64748B'} fontFamily="JetBrains Mono, monospace">
                  {powerMode === 'cutoff' ? '0V LOCK' : '230V OUT'}
                </text>
              </g>

              {/* INTERACTIVE NUMBERED HOTSPOT PINS (01..05) */}
              {HARDWARE_HOTSPOTS.map((spot) => {
                const isSelected = spot.id === selectedId;
                return (
                  <g
                    key={spot.id}
                    onClick={() => setSelectedId(spot.id)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle cx={spot.svgX} cy={spot.svgY} r="20" fill="#10B981" opacity="0.28" className="hw-signal-wave" />
                    )}
                    <circle
                      cx={spot.svgX}
                      cy={spot.svgY}
                      r="13"
                      fill={isSelected ? '#10B981' : '#0F172A'}
                      stroke={isSelected ? '#ECFDF5' : '#34D399'}
                      strokeWidth="2.2"
                    />
                    <text
                      x={spot.svgX}
                      y={spot.svgY + 3.5}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="800"
                      fill={isSelected ? '#022C22' : '#ECFDF5'}
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {spot.number}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Bottom Legend Bar inside CAD Stage */}
            <div className="mt-3 pt-3 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>Click any numbered pin (01–05) or toggle Exploded View to inspect layers</span>
              <span className="font-mono text-emerald-400 font-semibold">
                {HARDWARE_HOTSPOTS.length} Modular Subsystems
              </span>
            </div>
          </div>

          {/* Right: Detailed Engineering & Plain-English Explainer Panel */}
          <div className="lg:col-span-5 xl:col-span-4 p-5 rounded-3xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              {/* Subsystem Header + Metric Pill */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-slate-900 text-emerald-300">
                      SUBSYSTEM {activeSpec.number}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 whitespace-nowrap">
                      {activeSpec.keyMetric}
                    </span>
                  </div>
                  <h4 className="text-lg font-extrabold text-slate-900 tracking-tight mt-2 leading-snug">
                    {activeSpec.title}
                  </h4>
                  <p className="text-xs font-semibold text-emerald-700 mt-0.5">{activeSpec.subtitle}</p>
                </div>
              </div>

              {/* Plain-English "Why It Matters" Callout */}
              <div className="p-3.5 rounded-2xl bg-white border border-emerald-200/80 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  <Info className="w-3.5 h-3.5" /> Why This Matters In Real Life
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{activeSpec.whyItMatters}</p>
              </div>

              {/* BOM Share + Standard Tiles */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-white border border-slate-200/70">
                  <div className="text-[10px] font-bold uppercase text-slate-400">Table 2 BOM Cost</div>
                  <div className="font-extrabold text-slate-900 mt-0.5">
                    {activeSpec.bomCost}{' '}
                    <span className="text-[11px] font-mono font-semibold text-slate-500">
                      ({activeSpec.bomShare})
                    </span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200/70">
                  <div className="text-[10px] font-bold uppercase text-slate-400">Safety Standard</div>
                  <div className="font-bold text-emerald-700 mt-0.5 leading-snug">{activeSpec.standard}</div>
                </div>
              </div>

              {/* Technical Bullet Specs */}
              <div className="space-y-2 pt-2 border-t border-slate-200/70">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Verified Engineering Specs
                </div>
                {activeSpec.specs.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Controls: Previous / Next Tour + Compliance */}
            <div className="space-y-3 pt-2 border-t border-slate-200/70">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Prev
                </button>
                <span className="text-xs font-mono font-bold text-slate-500">
                  {activeSpec.number} / 0{HARDWARE_HOTSPOTS.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-emerald-700 text-xs font-bold text-white transition-colors"
                >
                  Next <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Certified compliant with BIS IS 16893 (Parts 1–3) &amp; IS 16046.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 5-Subsystem Interactive Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
          {HARDWARE_HOTSPOTS.map((spot) => {
            const isSelected = spot.id === selectedId;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedId(spot.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-emerald-50 border-emerald-400 shadow-xs'
                    : 'bg-slate-50/80 border-slate-200/80 hover:bg-white hover:border-emerald-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${
                    isSelected ? 'bg-slate-900 text-emerald-300' : 'bg-white border border-slate-200 text-slate-600'
                  }`}>
                    {spot.number}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-emerald-700 whitespace-nowrap">
                    {spot.bomCost}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 leading-snug">{spot.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{spot.keyMetric}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
