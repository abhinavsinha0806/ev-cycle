import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, ReferenceLine
} from 'recharts';
import { 
  TrendingUp, ShieldCheck, Layers, Milestone
} from 'lucide-react';
import CircularProgressRing from '../components/CircularProgressRing';
import { 
  BASELINE_UNIT_ECONOMICS, 
  calculateDynamicEconomics, 
  CAPEX_BREAKDOWN_CHART_DATA 
} from '../data/financialModel';
import { ROLLOUT_PHASES } from '../data/productSpecs';

function formatInrAxis(val) {
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (abs >= 10000000) return `${sign}₹${(abs / 10000000).toFixed(1)}Cr`;
  if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(1)}L`;
  return `${sign}₹${(abs / 1000).toFixed(0)}k`;
}

function formatLakhsOrCrores(val) {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
  return `₹${(val / 100000).toFixed(2)} L`;
}

export default function UnitEconomicsPage() {
  const [selectedPhaseId, setSelectedPhaseId] = useState(ROLLOUT_PHASES[0].id);
  const [includeEprCredits, setIncludeEprCredits] = useState(false);

  const activePhase = ROLLOUT_PHASES.find(p => p.id === selectedPhaseId) || ROLLOUT_PHASES[0];
  const dailyFee = BASELINE_UNIT_ECONOMICS.baas.defaultDailyRental; // Fixed ₹40/day report baseline
  const operatingDays = BASELINE_UNIT_ECONOMICS.baas.defaultOperatingDays; // Fixed 26 days/mo report baseline
  const fleetSize = activePhase.fleetSize;

  const model = calculateDynamicEconomics(dailyFee, operatingDays, fleetSize, 180, includeEprCredits);
  const { virginLithiumPrice, evCycleRefurbishedPrice, savingsPercentage } = BASELINE_UNIT_ECONOMICS.newVsRefurbished;

  return (
    <div className="space-y-6 page-transition">
      
      {/* =========================================================================
          TOP ROW: 2 Stacked KPI Cards (Left) + 1 Wide Cashflow Curve (Right)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left: 2 Stacked KPI Cards */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          {/* Card 1: Production CAPEX */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {includeEprCredits ? 'Net Unit CAPEX (After EPR)' : 'Unit Production CAPEX'}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap shrink-0">
                {includeEprCredits ? 'BaaS + EPR Credit' : 'Turnkey Hardware'}
              </span>
            </div>
            
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900 tracking-tight">
                  ₹{model.effectiveUnitCapex.toLocaleString()}
                </span>
                {includeEprCredits && (
                  <span className="text-xs font-mono text-slate-400 line-through">
                    ₹{model.grossUnitCapex.toLocaleString()}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {includeEprCredits
                  ? '₹6,500 hardware build offset by ₹1,000 average OEM CPCB EPR fee.'
                  : 'Refurbished 1.2 kWh LFP system with IP65 enclosure & Smart BMS.'}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-400">
              <span>Net Fleet CAPEX ({fleetSize.toLocaleString()} units):</span>
              <span className="font-mono font-bold text-slate-800 whitespace-nowrap">
                {formatLakhsOrCrores(model.totalCapex)}
              </span>
            </div>
          </div>

          {/* Card 2: Capital Payback */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Capital Payback Period
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 whitespace-nowrap shrink-0">
                Breakeven Target
              </span>
            </div>
            
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-emerald-600 tracking-tight">
                  {model.paybackMonths}
                </span>
                <span className="text-sm font-semibold text-slate-400">Months</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Fixed <span className="font-semibold text-slate-700">₹{dailyFee}/day</span> BaaS fee across <span className="font-semibold text-slate-700">{operatingDays} days/mo</span>.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Operating Margin:</span>
              <span className="font-mono font-bold text-emerald-600">{model.operatingMargin}%</span>
            </div>
          </div>

        </div>

        {/* Right: 24-Month Cumulative Cashflow Curve */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Financial Horizon • {activePhase.label}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
                24-Month Cumulative Fleet Net Cashflow ({fleetSize.toLocaleString()} Units)
              </h3>
            </div>

            <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 self-start sm:self-auto whitespace-nowrap">
              Breakeven at Month {model.paybackMonths}
            </div>
          </div>

          <div className="h-64 xl:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={model.cashflowTimeline} margin={{ top: 10, right: 15, left: 16, bottom: 0 }}>
                <defs>
                  <linearGradient id="cashflowGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#059669" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 11, fill: '#64748B' }} 
                  axisLine={{ stroke: '#E2E8F0' }}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 11, fill: '#64748B' }} 
                  tickFormatter={formatInrAxis}
                  axisLine={false}
                  tickLine={false}
                />
                <ReferenceLine y={0} stroke="#64748B" strokeDasharray="4 4" />
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      const isProfit = data.cumulativeNetCash >= 0;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs space-y-1">
                          <div className="font-bold text-slate-300">Month {data.monthNumber}</div>
                          <div className={isProfit ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                            Cumulative: ₹{data.cumulativeNetCash.toLocaleString()}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            Monthly Fleet Net: +₹{data.monthlyOperatingProfit.toLocaleString()}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="cumulativeNetCash" 
                  stroke="#059669" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#cashflowGrad)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-slate-500">
            <span>Net Fleet Outlay: <strong className="text-slate-700">₹{(model.totalCapex).toLocaleString()}</strong></span>
            <span>Annual Fleet Net Surplus: <strong className="text-emerald-600">₹{(model.annualFleetNetIncome).toLocaleString()}</strong></span>
          </div>
        </div>

      </div>

      {/* =========================================================================
          MIDDLE ROW:
          1. Operating Margin Circular Ring (Left)
          2. Report Section 7 Rollout Phase Selector & EPR Toggle (Middle)
          3. Micro-Enterprise Vendor Impact (Right)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Card 4: Operating Margin Circular Ring */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <CircularProgressRing 
            percentage={model.operatingMargin}
            label="Operating Net Margin"
            sublabel="BaaS Business Model"
            metric1={{ label: "Net / Unit / Mo", value: `₹${model.netMonthlyIncomePerUnit}` }}
            metric2={{ label: "Fleet Annual Net", value: formatLakhsOrCrores(model.annualFleetNetIncome) }}
            color="#059669"
            size={160}
          />
        </div>

        {/* Card 5: Verified 3-Phase Deployment Scale (Zero Arbitrary Sliders) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <Milestone className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Report Section 7 Rollout Plan
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                Verified Milestones
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">
              Select Deployment Scale &amp; Revenue Mode
            </h4>
          </div>

          <div className="space-y-2">
            {ROLLOUT_PHASES.map((phase) => {
              const isSelected = phase.id === activePhase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setSelectedPhaseId(phase.id)}
                  className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-300 shadow-2xs'
                      : 'bg-slate-50/70 border-slate-200/70 hover:bg-slate-100/70'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">{phase.label}</span>
                      <span className="text-[10px] font-mono font-semibold text-slate-500">
                        ({phase.timeline})
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{phase.scope}</div>
                  </div>
                  <span className={`text-xs font-mono font-black px-2.5 py-1 rounded-xl shrink-0 ${
                    isSelected
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-700'
                  }`}>
                    {phase.fleetSize.toLocaleString()}u
                  </span>
                </button>
              );
            })}
          </div>

          {/* Toggle: B2B EPR Credit Offset */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-800">Include B2B EPR Credit Offset</div>
              <div className="text-[10px] text-slate-500">₹1,000/pack OEM compliance credit (Section 3)</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={includeEprCredits}
              onClick={() => setIncludeEprCredits(prev => !prev)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors shrink-0 ${
                includeEprCredits
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
              }`}
            >
              {includeEprCredits ? 'Included (-₹1k)' : 'Excluded'}
            </button>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Table 2 Fixed Baseline: <strong>₹40/day • 26d/mo</strong></span>
            <span className="font-mono font-semibold text-slate-700">OPEX: ₹180/mo</span>
          </div>
        </div>

        {/* Card 6: Vendor Economic Livelihood Impact */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Vendor Micro-ROI
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 whitespace-nowrap shrink-0">
                SDG 8 Aligned
              </span>
            </div>
            
            <h4 className="text-sm font-bold text-slate-900 mb-2">
              Informal Vendor Savings
            </h4>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Diesel Gen Expense:</span>
                <span className="font-bold text-rose-600">₹115 / day</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">EV-Cycle BaaS Fee:</span>
                <span className="font-bold text-emerald-600">₹{dailyFee} / day</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between font-bold">
                <span className="text-slate-700">Daily Retained Net:</span>
                <span className="text-emerald-700">+₹{model.vendorDailySaving} / day</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-emerald-900 mt-4">
            <div className="text-xs font-medium">Annual Vendor Profit Boost</div>
            <div className="text-xl font-black text-emerald-700 mt-0.5">
              +₹{(model.vendorAnnualSaving).toLocaleString()}
            </div>
            <div className="text-[10px] text-emerald-800 mt-1">
              Across <strong>{operatingDays} days/mo × 12 mos</strong> ({operatingDays * 12} operating days/yr).
            </div>
          </div>
        </div>

      </div>

      {/* =========================================================================
          BOTTOM ROW: CAPEX Breakdown Chart + Virgin vs Refurbished Advantage
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* CAPEX Component Breakdown Chart */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Bill of Materials (Table 2)
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
                ₹6,500 Turnkey Unit Production CAPEX Breakdown
              </h3>
            </div>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 self-start sm:self-auto whitespace-nowrap">
              1.2 kWh / 48V LFP
            </span>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={CAPEX_BREAKDOWN_CHART_DATA}
                layout="vertical"
                margin={{ top: 5, right: 24, left: 10, bottom: 5 }}
              >
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  tickFormatter={(val) => `₹${val}`}
                  axisLine={{ stroke: '#E2E8F0' }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={175}
                  tick={{ fontSize: 11, fill: '#334155', fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const item = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs space-y-1">
                          <div className="font-bold text-slate-200">{item.name}</div>
                          <div className="text-emerald-400 font-bold">
                            ₹{item.cost.toLocaleString()} ({item.share}% of CAPEX)
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="cost" radius={[0, 6, 6, 0]} barSize={22}>
                  {CAPEX_BREAKDOWN_CHART_DATA.map((entry, idx) => (
                    <Cell key={`capex-${idx}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Virgin vs Refurbished Cost Advantage */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 min-w-0">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">
                  Direct Sale Pricing
                </span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 whitespace-nowrap shrink-0">
                -{savingsPercentage}% Retail Price
              </span>
            </div>

            <h3 className="text-base font-bold text-slate-900 tracking-tight mb-4">
              Virgin Lithium vs. EV-Cycle Refurbished System
            </h3>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-800">New Virgin 1.2 kWh Lithium System</div>
                  <div className="text-[11px] text-slate-500">Retail commercial benchmark</div>
                </div>
                <div className="text-lg font-black text-slate-500 line-through whitespace-nowrap">
                  ₹{virginLithiumPrice.toLocaleString()}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-emerald-950">EV-Cycle Direct Sale (PHCs &amp; Kiosks)</div>
                  <div className="text-[11px] text-emerald-700">Includes 2-year warranty + Smart BMS</div>
                </div>
                <div className="text-lg font-black text-emerald-700 whitespace-nowrap">
                  ₹{evCycleRefurbishedPrice.toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Internal BaaS Build Cost: <strong className="text-slate-800">₹6,500</strong></span>
            <span>EPR Fee Stream: <strong className="text-emerald-700">₹800–₹1,200/pack</strong></span>
          </div>
        </div>

      </div>

    </div>
  );
}
