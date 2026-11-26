import React, { useState } from 'react';
import { RefreshCw, QrCode, CheckCircle2, PlugZap, AlertTriangle, Lock, Unlock } from 'lucide-react';
import { STALL_APPLIANCES, calculateApplianceRuntime } from '../data/productSpecs';

const SAMPLE_STALLS = [
  {
    id: 'EVC-48V-103',
    vendor: 'Sharma Masala Chai Point',
    hub: 'Delhi Chandni Chowk',
    depletedSoc: 14,
    freshPackId: 'EVC-48V-120',
    freshSoc: 98,
    upiToken: 'ACTIVE_TOKEN_UPI_3003',
  },
  {
    id: 'EVC-48V-131',
    vendor: 'Kaveri Silk Sarees Stall',
    hub: 'Bangalore Commercial St',
    depletedSoc: 16,
    freshPackId: 'EVC-48V-138',
    freshSoc: 97,
    upiToken: 'ACTIVE_TOKEN_UPI_3031',
  },
  {
    id: 'EVC-48V-145',
    vendor: 'Jaipur Blue Pottery Kiosk',
    hub: 'Jaipur Johari Bazaar',
    depletedSoc: 12,
    freshPackId: 'EVC-48V-150',
    freshSoc: 99,
    upiToken: 'ACTIVE_TOKEN_UPI_3045',
  },
];

export default function VendorSwapWalkthrough() {
  const [stallIdx, setStallIdx] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const [upiPaid, setUpiPaid] = useState(false);
  const [selectedAppliances, setSelectedAppliances] = useState(
    STALL_APPLIANCES.filter(a => a.defaultOn).map(a => a.id)
  );

  const stall = SAMPLE_STALLS[stallIdx];
  const load = calculateApplianceRuntime(selectedAppliances);

  const handleSelectStall = (idx) => {
    setStallIdx(idx);
    setSwapped(false);
    setUpiPaid(false);
  };

  const toggleAppliance = (id) => {
    setSelectedAppliances(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              End-to-End Field Operation
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
            2-Minute Depot Swap, ₹40 UPI Unlock &amp; Real Stall Appliance Load
          </h3>
        </div>

        {/* Sample Vendor Switcher */}
        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_STALLS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectStall(idx)}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-colors ${
                stallIdx === idx
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-emerald-50'
              }`}
            >
              {s.hub.split(' ')[0]} Stall
            </button>
          ))}
        </div>
      </div>

      {/* 3-Step Workflow Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Step 1 + Step 2 (Left 5 Columns) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Step 1: 2-Min Swap */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Step 1 • Depot Battery Swap
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                &lt; 2 Minutes
              </span>
            </div>

            <div>
              <div className="text-sm font-bold text-slate-900">{stall.vendor}</div>
              <div className="text-[11px] text-slate-500">{stall.hub}</div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className={`p-2.5 rounded-xl border ${swapped ? 'bg-slate-100 border-slate-200 text-slate-500' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
                <div className="text-[10px] uppercase font-bold">Returning Pack</div>
                <div className="font-mono font-bold mt-0.5">{stall.id}</div>
                <div className="text-[11px] mt-0.5">
                  {swapped ? 'Docked in Solar Bay' : `${stall.depletedSoc}% SoC (Depleted)`}
                </div>
              </div>

              <div className={`p-2.5 rounded-xl border ${swapped ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-white border-slate-200 text-slate-600'}`}>
                <div className="text-[10px] uppercase font-bold">Fresh Pack Issued</div>
                <div className="font-mono font-bold mt-0.5">{stall.freshPackId}</div>
                <div className="text-[11px] mt-0.5">
                  {swapped ? `${stall.freshSoc}% SoC Ready` : 'Awaiting Depot Dock'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSwapped(true)}
              disabled={swapped}
              className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                swapped
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-default'
                  : 'bg-slate-900 hover:bg-emerald-700 text-white'
              }`}
            >
              {swapped ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Pack Swapped in Depot Cabinet
                </>
              ) : (
                <>
                  <RefreshCw className="w-3.5 h-3.5" /> Execute 2-Min Pack Swap
                </>
              )}
            </button>
          </div>

          {/* Step 2: ₹40 Daily UPI Unlock */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Step 2 • ₹40 Daily UPI Activation
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                upiPaid
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-rose-100 text-rose-700'
              }`}>
                {upiPaid ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                {upiPaid ? '230V AC Unlocked' : 'Relay Locked (0V)'}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between font-mono text-xs">
              <span className="text-slate-600">{upiPaid ? stall.upiToken : 'AWAITING_UPI_SCAN'}</span>
              <span className="font-bold text-emerald-700">₹40 / Day</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setSwapped(true);
                setUpiPaid(true);
              }}
              disabled={upiPaid}
              className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                upiPaid
                  ? 'bg-emerald-600 text-white cursor-default'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              {upiPaid ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> ₹40 UPI Confirmed • 4G BMS Active
                </>
              ) : (
                <>
                  <QrCode className="w-3.5 h-3.5" /> Confirm ₹40 UPI Payment &amp; Unlock
                </>
              )}
            </button>
          </div>
        </div>

        {/* Step 3: Real Stall Appliance Load Tester (Right 7 Columns) */}
        <div className="lg:col-span-7 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Step 3 • Real Vendor Appliance Load (1.2 kWh / 300W Max)
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Toggle the appliances plugged into the pack&apos;s 230V AC, 12V DC, and USB ports:
                </p>
              </div>
              <PlugZap className="w-5 h-5 text-emerald-600 shrink-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {STALL_APPLIANCES.map((app) => {
                const isOn = selectedAppliances.includes(app.id);
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => toggleAppliance(app.id)}
                    className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                      isOn
                        ? 'bg-white border-emerald-400 shadow-2xs'
                        : 'bg-slate-100/70 border-slate-200/70 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 leading-snug">{app.name}</div>
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5">{app.port}</div>
                    </div>
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-lg shrink-0 ${
                      isOn ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {app.watts}W
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Load & Runtime Output */}
          <div className="space-y-3 pt-3 border-t border-slate-200/80">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-1">
                <span className="text-slate-600">Inverter Load Utilization (300W Continuous Limit)</span>
                <span className={`font-mono font-bold ${load.isOverload ? 'text-rose-600' : 'text-slate-900'}`}>
                  {load.totalWatts}W / {load.maxWatts}W
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    load.isOverload ? 'bg-rose-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${load.loadPct}%` }}
                />
              </div>
            </div>

            {load.isOverload ? (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>
                  <strong>300W Inverter Overload Protection Triggered:</strong> Remove a high-draw appliance to stay within safe BIS operating limits.
                </span>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
                  <div className="text-[10px] font-bold uppercase text-slate-400">Continuous Runtime</div>
                  <div className="text-base font-black text-emerald-700 mt-0.5">
                    {load.runtimeHours} hrs
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
                  <div className="text-[10px] font-bold uppercase text-slate-400">48V Bus Draw</div>
                  <div className="text-base font-black text-slate-900 mt-0.5">
                    {load.currentAmps} A
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
                  <div className="text-[10px] font-bold uppercase text-slate-400">Evening Coverage</div>
                  <div className="text-base font-black text-slate-900 mt-0.5">
                    {load.runtimeHours >= 4.5 ? 'Full Shift' : 'Partial'}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
