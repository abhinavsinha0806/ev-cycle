import React from 'react';
import { BatteryCharging, Zap, ShieldCheck, IndianRupee } from 'lucide-react';
import HardwareBlueprint from '../components/HardwareBlueprint';

const HEADLINE_SPECS = [
  {
    icon: BatteryCharging,
    label: 'Pack Capacity & Bus',
    value: '1.2 kWh (48V, 25Ah)',
    detail: '16S LFP Prismatic • 75%–85% SoH',
  },
  {
    icon: Zap,
    label: 'Continuous Output',
    value: '300W Pure Sine',
    detail: '230V AC • 12V DC • Dual 5V USB',
  },
  {
    icon: ShieldCheck,
    label: 'Enclosure & Safety',
    value: '12 kg • IP65 Rated',
    detail: '270°C LFP • Dual 55°C BIS Cutoff',
  },
  {
    icon: IndianRupee,
    label: 'Turnkey Unit Build',
    value: '₹6,500 CAPEX',
    detail: '79% lower cost vs ₹31,000 virgin pack',
  },
];

export default function ProductExperiencePage() {
  return (
    <div className="space-y-6 page-transition">
      {/* Headline Hardware Spec Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {HEADLINE_SPECS.map((spec) => {
          const Icon = spec.icon;
          return (
            <div
              key={spec.label}
              className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-soft flex items-center gap-3.5"
            >
              <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {spec.label}
                </div>
                <div className="text-base font-extrabold text-slate-900 tracking-tight">
                  {spec.value}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">{spec.detail}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Animated Interactive Hardware Architecture Cutaway */}
      <HardwareBlueprint />
    </div>
  );
}
