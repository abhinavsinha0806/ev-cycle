import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, MapPin, Zap, CheckCircle2, KeyRound, Lock, Unlock, PlusCircle, ShieldCheck
} from 'lucide-react';
import { STATUS_META } from '../data/batteryFleetData';
import BatteryPassportQr from './BatteryPassportQr';

export default function PackDossierDrawer({ pack, onClose, onTogglePaygLock, onTopUpToken }) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!pack) return null;

  const statusMeta = STATUS_META[pack.status] || STATUS_META['Active Discharging'];
  const minCellV = Math.min(...pack.cellVoltages);
  const maxCellV = Math.max(...pack.cellVoltages);
  const deltaVmv = Math.round((maxCellV - minCellV) * 1000);

  return createPortal(
    <div
      className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-slate-900/40 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-lg bg-white h-full shadow-drawer flex flex-col justify-between overflow-y-auto drawer-enter border-l border-slate-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pack-dossier-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
          <div>
            <div className="flex items-center flex-wrap gap-2 mb-1.5">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300">
                {pack.id}
              </span>
              <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${statusMeta.pillClass}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`} />
                {pack.status}
              </span>
              {pack.paygLocked && (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Cutoff Active
                </span>
              )}
            </div>
            <h2 id="pack-dossier-title" className="text-xl font-bold text-slate-900 tracking-tight">{pack.vendor}</h2>
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {pack.hubName}</span>
              <span>•</span>
              <span className="text-slate-600 font-medium">{pack.vendorType}</span>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            title="Close Drawer"
            aria-label="Close pack dossier"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 flex-1">
          {/* Top Telemetry Gauges */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="flex items-center justify-between text-xs text-slate-400 font-medium mb-1">
                <span>STATE OF CHARGE</span>
                <Zap className="w-3.5 h-3.5 text-amber-500" />
              </div>
              <div className="text-2xl font-black text-slate-900">{pack.soc}%</div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${pack.soc}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="flex items-center justify-between text-xs text-slate-400 font-medium mb-1">
                <span>HEALTH (SOH)</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              </div>
              <div className="text-2xl font-black text-slate-900">{pack.soh}%</div>
              <div className="text-[11px] text-emerald-700 font-medium mt-1">
                Second-Life Tier A (Approved)
              </div>
            </div>
          </div>

          {/* Operational Metrics Grid */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Pack Volts</div>
              <div className="text-base font-bold text-slate-800 mt-0.5">{pack.packVoltage}V</div>
              <div className="text-[10px] text-slate-400">48V Nominal</div>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Impedance ΔIR</div>
              <div className="text-base font-bold text-emerald-600 mt-0.5">{pack.deltaIR} mΩ</div>
              <div className="text-[10px] text-slate-400">≤ 2.0 mΩ BIS Pass</div>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Temperature</div>
              <div className={`text-base font-bold mt-0.5 ${pack.temp > 40 ? 'text-amber-600' : 'text-slate-800'}`}>{pack.temp}°C</div>
              <div className="text-[10px] text-slate-400">Cutoff: 55°C</div>
            </div>
          </div>

          {/* 16-Cell Series Voltage Spectrum */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  16-Cell Series Voltage Balance
                </h4>
                <p className="text-[11px] text-slate-400">
                  BMS Active Balancing: <span className="font-semibold text-emerald-700">ΔV = {deltaVmv} mV</span> (&lt; 25 mV BIS Pass)
                </p>
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                16S LFP
              </span>
            </div>
            
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 pt-1">
              {pack.cellVoltages.map((v, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="h-14 w-full bg-slate-100 rounded flex flex-col justify-end p-0.5">
                    <div 
                      className="w-full bg-emerald-500 rounded-xs transition-all"
                      style={{ height: `${Math.min(100, Math.max(30, ((v - 3.0) / 0.4) * 100))}%` }}
                    />
                  </div>
                  <span className="text-[9px] font-mono font-medium text-slate-500 mt-1">C{idx+1}</span>
                  <span className="text-[9px] font-mono font-bold text-slate-700">{v}V</span>
                </div>
              ))}
            </div>
          </div>

          {/* PAYG Token Status & Interactive 4G Smart BMS Controls */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  PAYG Digital Token & 4G BMS
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  pack.paygLocked
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {pack.paygLocked ? 'PAYG Locked' : 'Active Unlocked'}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700">
                  {pack.tokenDaysRemaining} Days Left
                </span>
              </div>
            </div>
            
            <div className="p-2.5 rounded-lg bg-white border border-slate-200/80 font-mono text-xs text-slate-700 flex items-center justify-between">
              <span>{pack.paygToken}</span>
              <span className="text-[10px] text-emerald-600 font-bold uppercase">₹40/Day BaaS</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onTogglePaygLock?.(pack.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border ${
                  pack.paygLocked
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700'
                    : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200'
                }`}
              >
                {pack.paygLocked ? (
                  <>
                    <Unlock className="w-3.5 h-3.5" /> Reactivate Output
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" /> Remote Power Lock
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onTopUpToken?.(pack.id, 7)}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center gap-1.5 transition-colors"
              >
                <PlusCircle className="w-3.5 h-3.5" /> +7d UPI Top-Up
              </button>
            </div>
          </div>

          {/* Digital Battery Passport */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Digital Battery Passport
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                {pack.eisCertId}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/60">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Origin EV OEM</div>
                <div className="font-bold text-slate-800 mt-0.5">{pack.originOem}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/60">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Cascade SoH History</div>
                <div className="font-bold text-emerald-700 mt-0.5">
                  {pack.retirementSoh}% → {pack.soh}%
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
              <span>BMS Safety Standard:</span>
              <span className="font-semibold text-slate-700">{pack.bmsVersion} • IS 16893 / IS 16046</span>
            </div>

            <BatteryPassportQr pack={pack} compact />
          </div>

          {/* Environmental Lifetime Impact */}
          <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 text-xs text-emerald-900 space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-emerald-800">
              <Zap className="w-3.5 h-3.5" /> Lifetime Unit Contribution
            </div>
            <div>
              Cumulative clean energy delivered: <span className="font-bold">{pack.kwhDelivered} kWh</span> ({pack.cycles} equivalent cycles).
            </div>
            <div>
              Estimated carbon displacement: <span className="font-bold">{pack.co2SavedKg} kg CO2e</span> avoided vs portable diesel fuel.
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="text-xs text-slate-500 font-mono">
            Last ping: <span className="text-slate-700 font-semibold">{pack.lastPingTime}</span>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors shadow-xs"
          >
            Done Inspecting
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
