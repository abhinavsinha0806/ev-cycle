import React, { useState } from 'react';
import { Sun, BatteryCharging, MapPin, ArrowUpRight } from 'lucide-react';
import { HUBS, STATUS_META } from '../data/batteryFleetData';

export default function SolarSwapCabinet({ packs = [], onSelectPack }) {
  const depotHubs = HUBS.filter(h => h.id !== 'all');
  const [cabinetHubId, setCabinetHubId] = useState(depotHubs[0].id);

  const hubMeta = depotHubs.find(h => h.id === cabinetHubId) || depotHubs[0];
  const cabinetBays = packs.filter(p => p.hubId === cabinetHubId).slice(0, 12);

  const readyInCabinet = cabinetBays.filter(p => p.status === 'Swapped / Ready').length;
  const solarChargingCount = cabinetBays.filter(p => p.status === 'Depot Charging').length;
  const deployedStallCount = cabinetBays.filter(p => p.status === 'Active Discharging').length;

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              12-Bay Rooftop Solar Swap Cabinet
            </span>
          </div>
          <h4 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
            {hubMeta.name} — Live Locker Bay Matrix
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            {readyInCabinet} Ready for 2-Min Swap • {solarChargingCount} Solar Charging • {deployedStallCount} Active at Vendor Stalls
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {depotHubs.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setCabinetHubId(h.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${
                cabinetHubId === h.id
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-emerald-50'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              {h.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* 12-Bay Locker Cabinet Grid */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-50 via-slate-50/80 to-emerald-50/40 border border-slate-200/90 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-6 gap-3">
        {cabinetBays.map((pack, idx) => {
          const meta = STATUS_META[pack.status] || STATUS_META['Active Discharging'];
          const bayLabel = `BAY ${String(idx + 1).padStart(2, '0')}`;
          const bayRole = pack.status === 'Swapped / Ready'
            ? 'Ready for 2-Min Swap'
            : pack.status === 'Depot Charging'
            ? 'Rooftop Solar Charging'
            : pack.status === 'Diagnostic Inspection'
            ? 'EIS Impedance Check'
            : 'Deployed at Vendor Stall';

          return (
            <div
              key={pack.id}
              onClick={() => onSelectPack?.(pack)}
              className="p-3.5 rounded-xl bg-white hover:bg-emerald-50/30 border border-slate-200/90 hover:border-emerald-400 shadow-2xs hover:shadow-sm cursor-pointer transition-all flex flex-col justify-between gap-2.5 group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded-md">{bayLabel}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${meta.pillClass}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
                  {meta.shortLabel}
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-900">
                  <span>{pack.id}</span>
                  <span className={pack.soc < 20 ? 'text-amber-600' : 'text-emerald-700'}>{pack.soc}%</span>
                </div>
                <div className="text-[11px] font-medium text-slate-600 truncate mt-0.5">{bayRole}</div>
                <div className="text-[10px] text-slate-500 truncate">{pack.vendor}</div>
              </div>

              <div className="space-y-1.5">
                <div className="w-full bg-slate-200/80 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${pack.soc < 20 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    style={{ width: `${pack.soc}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>{pack.temp}°C • {pack.deltaIR}mΩ</span>
                  <span className="text-emerald-700 font-semibold inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                    <BatteryCharging className="w-3 h-3" /> Inspect <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
