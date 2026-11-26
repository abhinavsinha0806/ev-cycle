import React, { useState } from 'react';
import { Cpu, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { HARDWARE_HOTSPOTS } from '../data/productSpecs';

export default function HardwareBlueprint() {
  const [selectedId, setSelectedId] = useState(HARDWARE_HOTSPOTS[0].id);
  const activeSpec = HARDWARE_HOTSPOTS.find(h => h.id === selectedId) || HARDWARE_HOTSPOTS[0];

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Hardware Architecture Cutaway
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
            EV-Cycle 1.2 kWh (48V, 25Ah) Portable IP65 Power Unit — ₹6,500 Turnkey Build
          </h3>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto whitespace-nowrap">
          12 kg • BIS IS 16893
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Interactive SVG Cutaway Diagram */}
        <div className="lg:col-span-7 bg-slate-50/90 rounded-2xl border border-slate-200/80 p-4">
          <svg
            viewBox="0 0 540 320"
            className="w-full max-h-[320px] select-none"
            role="img"
            aria-label="Interactive cutaway blueprint of the EV-Cycle 1.2 kWh IP65 portable battery storage unit"
          >
            {/* Subtle Technical Blueprint Grid */}
            <defs>
              <pattern id="bpGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.7" />
              </pattern>
            </defs>
            <rect width="540" height="320" fill="url(#bpGrid)" rx="14" />

            {/* Top Carry Handle */}
            <path
              d="M210,56 L210,36 C210,28 216,24 224,24 L316,24 C324,24 330,28 330,36 L330,56"
              fill="none"
              stroke="#334155"
              strokeWidth="10"
              strokeLinecap="round"
            />

            {/* Outer IP65 Aluminum Enclosure */}
            <rect x="64" y="56" width="412" height="226" rx="18" fill="#E2E8F0" stroke="#475569" strokeWidth="3" />
            <rect x="76" y="68" width="388" height="202" rx="12" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />

            {/* Phase-Change Flame-Retardant Liner Sleeve */}
            <rect x="92" y="108" width="256" height="148" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
            <text x="102" y="246" fontSize="9" fontWeight="700" fill="#B45309" fontFamily="JetBrains Mono, monospace">
              PHASE-CHANGE THERMAL LINER
            </text>

            {/* 16S LFP Prismatic Cell Array (8x2 blocks) */}
            {Array.from({ length: 8 }).map((_, col) => (
              <g key={col}>
                <rect
                  x={104 + col * 29}
                  y={122}
                  width="24"
                  height="52"
                  rx="4"
                  fill="#059669"
                  stroke="#064E3B"
                  strokeWidth="1.2"
                />
                <rect
                  x={104 + col * 29}
                  y={180}
                  width="24"
                  height="52"
                  rx="4"
                  fill="#10B981"
                  stroke="#064E3B"
                  strokeWidth="1.2"
                />
              </g>
            ))}
            <rect x="122" y="168" width="196" height="16" rx="4" fill="#064E3B" />
            <text x="220" y="179" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace">
              16S LFP CELLS • 48V 25Ah (1.2 kWh)
            </text>

            {/* Smart BMS + 4G IoT Board */}
            <line x1="176" y1="89" x2="198" y2="89" stroke="#10B981" strokeWidth="2" />
            <rect x="198" y="76" width="150" height="26" rx="6" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
            <text x="273" y="93" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#34D399" fontFamily="JetBrains Mono, monospace">
              SMART BMS + 4G IoT PAYG
            </text>

            {/* 300W Pure Sine-Wave Inverter & Front Outlet Panel */}
            <rect x="364" y="96" width="88" height="160" rx="10" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2" />
            <text x="408" y="114" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0369A1" fontFamily="JetBrains Mono, monospace">
              300W INVERTER
            </text>
            {/* 230V AC Outlet Icon */}
            <circle cx="408" cy="146" r="18" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
            <circle cx="402" cy="146" r="2.2" fill="#0F172A" />
            <circle cx="414" cy="146" r="2.2" fill="#0F172A" />
            <circle cx="408" cy="139" r="2.2" fill="#0F172A" />
            <text x="408" y="175" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#334155" fontFamily="JetBrains Mono, monospace">
              230V AC
            </text>
            {/* 12V DC + USB Outlets */}
            <rect x="380" y="190" width="56" height="18" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
            <text x="408" y="202" textAnchor="middle" fontSize="8" fontWeight="700" fill="#334155" fontFamily="JetBrains Mono, monospace">
              12V DC
            </text>
            <rect x="380" y="216" width="56" height="18" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
            <text x="408" y="228" textAnchor="middle" fontSize="8" fontWeight="700" fill="#334155" fontFamily="JetBrains Mono, monospace">
              5V USB ×2
            </text>

            {/* Interactive Hotspot Pins */}
            {HARDWARE_HOTSPOTS.map((spot) => {
              const isSelected = spot.id === selectedId;
              return (
                <g
                  key={spot.id}
                  onClick={() => setSelectedId(spot.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle cx={spot.svgX} cy={spot.svgY} r="20" fill="#059669" opacity="0.25" />
                  )}
                  <circle
                    cx={spot.svgX}
                    cy={spot.svgY}
                    r="13"
                    fill={isSelected ? '#0F172A' : '#FFFFFF'}
                    stroke="#059669"
                    strokeWidth="2.5"
                  />
                  <text
                    x={spot.svgX}
                    y={spot.svgY + 3.5}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="800"
                    fill={isSelected ? '#FFFFFF' : '#065F46'}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {spot.number}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Quick Hotspot Selector Pills */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {HARDWARE_HOTSPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedId(spot.id)}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                  spot.id === selectedId
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                {spot.number}. {spot.title.split(' ')[0]} {spot.title.split(' ')[1]}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Active Subsystem Specification Panel */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                SUBSYSTEM {activeSpec.number}
              </span>
              <h4 className="text-lg font-extrabold text-slate-900 tracking-tight mt-2">
                {activeSpec.title}
              </h4>
              <p className="text-xs font-semibold text-emerald-700">{activeSpec.subtitle}</p>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">{activeSpec.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-white border border-slate-200/70">
              <div className="text-[10px] font-bold uppercase text-slate-400">Table 2 BOM Cost</div>
              <div className="font-bold text-slate-900 mt-0.5">{activeSpec.bomCost}</div>
            </div>
            <div className="p-3 rounded-xl bg-white border border-slate-200/70">
              <div className="text-[10px] font-bold uppercase text-slate-400">Quality & Safety</div>
              <div className="font-bold text-emerald-700 mt-0.5">{activeSpec.standard}</div>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-200/70">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Verified Field Specifications
            </div>
            {activeSpec.specs.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>Certified compliant with BIS IS 16893 (Parts 1–3) &amp; IS 16046 stationary standards.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
