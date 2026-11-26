import React from 'react';
import { Flame, CheckCircle2, XCircle } from 'lucide-react';
import { STALL_COMPARISON_ROWS } from '../data/productSpecs';

export default function StallComparisonCard() {
  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Field Deployment Contrast (Report Tables 1 &amp; 2)
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
            Portable 1 kVA Diesel Generator vs. EV-Cycle 1.2 kWh Second-Life Pack
          </h3>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
          Verified Field Specs
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-400">
              <th className="py-2.5 pr-4 font-bold">Operational Dimension</th>
              <th className="py-2.5 px-4 font-bold text-rose-600">
                <span className="inline-flex items-center gap-1.5">
                  <XCircle className="w-3.5 h-3.5" /> 1 kVA Portable Diesel Generator
                </span>
              </th>
              <th className="py-2.5 pl-4 font-bold text-emerald-700">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> EV-Cycle 1.2 kWh Power Pack
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {STALL_COMPARISON_ROWS.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                <td className="py-3 pr-4 font-bold text-slate-800">{row.dimension}</td>
                <td className="py-3 px-4 text-rose-700 bg-rose-50/30 font-medium">{row.diesel}</td>
                <td className="py-3 pl-4 text-emerald-800 bg-emerald-50/30 font-bold">{row.evCycle}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
