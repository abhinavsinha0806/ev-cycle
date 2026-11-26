import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { 
  ShieldCheck, FileCheck, Building2, Flame
} from 'lucide-react';
import CircularProgressRing from '../components/CircularProgressRing';
import EprCertificateModal from '../components/EprCertificateModal';
import { 
  EIS_BINNING_DATA, 
  EIS_SUMMARY,
  CHEMISTRY_COMPARISON, 
  EPR_REGISTRY_BATCHES 
} from '../data/sustainabilityMetrics';

export default function ReverseLogisticsPage() {
  const [selectedBatch, setSelectedBatch] = useState(EPR_REGISTRY_BATCHES[0]);
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  return (
    <div className="space-y-6 page-transition">
      
      {/* =========================================================================
          TOP ROW: 2 Stacked KPI Cards (Left) + 1 Wide EIS Binning Chart (Right)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left: 2 Stacked KPI Cards */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          {/* Card 1: Feedstock Diagnosed */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Automotive Feedstock Intake
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                BWMR 2022
              </span>
            </div>
            
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900 tracking-tight">
                  {EIS_SUMMARY.totalPacks.toLocaleString()}
                </span>
                <span className="text-sm font-semibold text-slate-400">Packs Processed</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Decommissioned at <span className="font-semibold text-slate-700">70%–80% SoH</span> from 2W & 3W commercial fleets.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Total Cells Sorted:</span>
              <span className="font-mono font-bold text-slate-700">{EIS_SUMMARY.totalCells.toLocaleString()} Cells</span>
            </div>
          </div>

          {/* Card 2: EIS Binning Yield */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                EIS Diagnostic Yield Rate
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                ΔIR ≤ 2.0 mΩ
              </span>
            </div>
            
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-emerald-600 tracking-tight">
                  {EIS_SUMMARY.yieldPct}%
                </span>
                <span className="text-sm font-semibold text-slate-400">Approved ({EIS_SUMMARY.acceptedCells.toLocaleString()} Cells)</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Strict impedance grouping prevents localized heating in stationary use.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Quarantined to Recycling:</span>
              <span className="font-mono font-bold text-amber-600">
                {EIS_SUMMARY.rejectedPct}% ({EIS_SUMMARY.rejectedCells.toLocaleString()} Cells)
              </span>
            </div>
          </div>

        </div>

        {/* Right: Wide EIS Impedance Histogram */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Diagnostic Cell Sorting
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
                Electrochemical Impedance Spectroscopy (EIS) Acceptance Distribution
              </h3>
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-emerald-700">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>Accepted (≤2.0 mΩ)</span>
              </span>
              <span className="flex items-center gap-1.5 text-rose-600">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span>Rejection Cutoff (&gt;2.0 mΩ)</span>
              </span>
            </div>
          </div>

          <div className="h-64 xl:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={EIS_BINNING_DATA} margin={{ top: 10, right: 15, left: -10, bottom: 15 }}>
                <XAxis 
                  dataKey="bin" 
                  tick={{ fontSize: 11, fill: '#64748B' }} 
                  axisLine={{ stroke: '#E2E8F0' }}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 11, fill: '#64748B' }} 
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(val) => (val >= 1000 ? `${(val / 1000).toFixed(0)}k` : `${val}`)}
                />
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const item = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs space-y-1">
                          <div className="font-bold text-slate-200">{item.bin} Impedance</div>
                          <div className={item.accepted ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                            Count: {item.count.toLocaleString()} Cells ({item.status})
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {EIS_BINNING_DATA.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.accepted ? '#059669' : '#EF4444'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Automated 4-minute diagnostic cycle per cell module</span>
            <span>Conforms to <strong>IS 16893: Part 3 (BIS)</strong></span>
          </div>
        </div>

      </div>

      {/* =========================================================================
          MIDDLE ROW:
          1. Circular Metal Recovery Progress Ring (Left)
          2. CPCB EPR Compliance Registry Ledger + Certificate Inspector (Middle)
          3. LFP Thermal Stability Summary (Right)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Card 4: Hydrometallurgical Closed-Loop Circular Ring */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <CircularProgressRing 
            percentage={95.4}
            label="Metal Recovery"
            sublabel="Closed-Loop Recovery"
            metric1={{ label: "Li / Co / Ni", value: "95%+" }}
            metric2={{ label: "Residue", value: "< 1.5%" }}
            color="#059669"
            size={155}
          />
        </div>

        {/* Card 5: CPCB EPR Compliance Ledger Table + Selected Certificate Inspector */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Statutory Regulatory Compliance
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                  CPCB Extended Producer Responsibility (EPR) Registry
                </h4>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap shrink-0">
                MoEFCC Portal
              </span>
            </div>

            <div className="space-y-2 mt-3">
              {EPR_REGISTRY_BATCHES.map((b) => (
                <div 
                  key={b.batchId}
                  onClick={() => setSelectedBatch(b)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    selectedBatch.batchId === b.batchId
                      ? 'bg-emerald-50/70 border-emerald-300 shadow-xs'
                      : 'bg-slate-50/60 border-slate-200/60 hover:bg-slate-100/70'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-bold text-xs text-slate-700 shrink-0">
                      <Building2 className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 leading-snug">{b.oem}</div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5">{b.batchId} • {b.approvalDate}</div>
                    </div>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <div className="text-xs font-bold text-emerald-700 whitespace-nowrap">+{b.creditsIssued} EPR Credits</div>
                    <div className="text-[10px] text-slate-500 whitespace-nowrap">{b.packs} Packs ({b.cellsRetrieved.toLocaleString()} Cells)</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Selected Batch CPCB Certificate Inspector */}
            <div className="mt-3 p-3.5 rounded-2xl bg-slate-50 border border-emerald-200/80 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-bold text-emerald-900">
                  <FileCheck className="w-4 h-4 text-emerald-600" />
                  <span>Certificate Inspector: {selectedBatch.batchId}</span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white border border-emerald-200 text-emerald-700">
                  {selectedBatch.cpcbStatus}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div>
                  <span className="text-slate-400">CPCB Cert No: </span>
                  <span className="font-mono font-semibold text-slate-700">{selectedBatch.certNumber}</span>
                </div>
                <div>
                  <span className="text-slate-400">B2B Fee Revenue: </span>
                  <span className="font-bold text-emerald-700">
                    ₹{(selectedBatch.packs * selectedBatch.feeRatePerPack).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Intake Hub: </span>
                  <span className="font-semibold text-slate-700">{selectedBatch.facilityHub}</span>
                </div>
                <div>
                  <span className="text-slate-400">Recycler: </span>
                  <span className="font-semibold text-slate-700">{selectedBatch.recyclerPartner}</span>
                </div>
              </div>
              <div className="pt-2 border-t border-emerald-200/60 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowCertificateModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors"
                >
                  <FileCheck className="w-3.5 h-3.5" /> View Official CPCB Certificate
                </button>
              </div>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span>Automated certificate transfer to OEM compliance accounts</span>
            <span className="font-semibold text-emerald-700">₹800–₹1,200/pack fee</span>
          </div>
        </div>

        {/* Card 6: LFP vs NMC Thermal Benchmark */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Chemistry Benchmark
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                LFP Advantage
              </span>
            </div>
            
            <h4 className="text-sm font-bold text-slate-900 mb-2">
              Thermal Stability Profile
            </h4>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-slate-400 text-[10px] uppercase font-bold">Thermal Runaway Onset</div>
                <div className="flex justify-between items-center mt-1">
                  <span className="font-bold text-emerald-700">LFP: 270°C</span>
                  <span className="text-slate-400">vs</span>
                  <span className="font-bold text-rose-600">NMC: 210°C</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-slate-400 text-[10px] uppercase font-bold">Stationary Cycle Lifespan</div>
                <div className="flex justify-between items-center mt-1">
                  <span className="font-bold text-emerald-700">LFP: 3,000 Cycles</span>
                  <span className="text-slate-400">vs</span>
                  <span className="font-bold text-slate-700">NMC: 1,200</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-slate-400 text-[10px] uppercase font-bold">Toxicity & Conflict Minerals</div>
                <div className="text-slate-800 font-semibold mt-1">
                  LFP contains 0% Cobalt or Nickel salts.
                </div>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900 font-medium mt-3">
            Ideal for unshaded outdoor street vendor stalls in 45°C Indian summers.
          </div>
        </div>

      </div>

      {/* =========================================================================
          BOTTOM ROW: Full 5-Parameter LFP vs NMC Engineering Matrix
          ========================================================================= */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Thermal Chemistry Standardization
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
              LFP vs. NMC Engineering & Safety Matrix for Outdoor Micro-Enterprises
            </h3>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
            Standardized on LiFePO4 (LFP)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-2.5 pr-4 font-bold">Engineering Parameter</th>
                <th className="py-2.5 px-4 font-bold text-emerald-700">LFP (EV-Cycle Standard)</th>
                <th className="py-2.5 px-4 font-bold text-slate-500">NMC (Legacy Automotive)</th>
                <th className="py-2.5 pl-4 font-bold text-slate-700">Second-Life Advantage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CHEMISTRY_COMPARISON.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 pr-4 font-bold text-slate-800">{row.parameter}</td>
                  <td className="py-3 px-4 font-semibold text-emerald-700">{row.lfp}</td>
                  <td className="py-3 px-4 text-slate-500">{row.nmc}</td>
                  <td className="py-3 pl-4 text-slate-700 font-medium">{row.advantage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <EprCertificateModal
        batch={showCertificateModal ? selectedBatch : null}
        onClose={() => setShowCertificateModal(false)}
      />

    </div>
  );
}
