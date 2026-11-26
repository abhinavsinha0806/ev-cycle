import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  Leaf, RefreshCw, AlertCircle, Globe 
} from 'lucide-react';
import CircularProgressRing from '../components/CircularProgressRing';
import { 
  SDG_GOALS, 
  CIRCULAR_LIFECYCLE_STAGES 
} from '../data/sustainabilityMetrics';
import { BASELINE_UNIT_ECONOMICS, DAILY_ENERGY_COST_COMPARISON } from '../data/financialModel';

export default function ExecutiveOverviewPage({ summary, onSelectPack, onNavigate }) {
  const [impactScale, setImpactScale] = useState('pilot');

  // Pilot View scales Report Table 3 (1,000-unit baseline) accurately by filtered / 1000.
  // Target Scale View displays the full 1,000-unit annual benchmark from Table 3.
  const scaleFactor = impactScale === 'target' ? 1 : (summary.total / 1000);
  const scaledCo2 = Number((425 * scaleFactor).toFixed(impactScale === 'target' ? 0 : 1));
  const scaledFuelDisplaced = Math.round(155000 * scaleFactor);
  const scaledWaste = Number((15.6 * scaleFactor).toFixed(impactScale === 'target' ? 1 : 2));

  const { dailyNetSavings, annualVendorSavings } = BASELINE_UNIT_ECONOMICS.competitorComparison;

  return (
    <div className="space-y-6 page-transition">
      
      {/* =========================================================================
          TOP ROW: 2 Stacked KPI Cards (Left) + 1 Wide Chart Card (Right)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left: 2 Stacked KPI Cards */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          {/* Card 1: Active Fleet Scale */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 live-pulse" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Active Filtered Fleet
                </span>
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                {summary.total} / 50 Units
              </span>
            </div>
            
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-slate-900 tracking-tight">
                  {summary.total}
                </span>
                <span className="text-sm font-semibold text-slate-400">Deployed Units</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {summary.active} Discharging • {summary.charging} Charging • {summary.ready} Ready • {summary.inspection} Inspection
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Cumulative Throughput</span>
              <span className="font-mono font-bold text-slate-700">{summary.totalKwh.toLocaleString()} kWh</span>
            </div>
          </div>

          {/* Card 2: Annual CO2e Abated (Pilot vs 1,000-Unit Target Scale Toggle) */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
              <div className="flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                  Carbon Impact
                </span>
              </div>
              <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200/80 shrink-0">
                <button
                  type="button"
                  onClick={() => setImpactScale('pilot')}
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-md whitespace-nowrap transition-colors ${
                    impactScale === 'pilot'
                      ? 'bg-white text-emerald-700 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Pilot ({summary.total})
                </button>
                <button
                  type="button"
                  onClick={() => setImpactScale('target')}
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-md whitespace-nowrap transition-colors ${
                    impactScale === 'target'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Scale (1,000)
                </button>
              </div>
            </div>
            
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-slate-900 tracking-tight">
                  {scaledCo2}
                </span>
                <span className="text-sm font-semibold text-slate-400">MT CO₂e / yr</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Displaces <span className="font-semibold text-slate-700">{scaledFuelDisplaced.toLocaleString()} L</span> of generator fuel ({impactScale === 'target' ? 'Table 3 Benchmark' : `${summary.total}-unit pilot projection`}).
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Landfill Waste Diverted</span>
              <span className="font-mono font-bold text-emerald-600">{scaledWaste} Metric Tons</span>
            </div>
          </div>

        </div>

        {/* Right: Wide Area Chart (Dynamically Scaled by Slicer) */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Fleet Power Dynamics (24-Hour Profile)
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap shrink-0">
                  {summary.total} Units Dynamic
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight mt-0.5">
                Night Market Discharge Peak vs Daytime Solar Charging
              </h3>
            </div>

            <div className="flex items-center flex-wrap gap-4 text-xs font-semibold">
              <div className="flex items-center gap-1.5 text-emerald-700">
                <span className="w-3 h-3 rounded-md bg-emerald-500" />
                <span>Vendor Load (kW)</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-600">
                <span className="w-3 h-3 rounded-md bg-amber-400" />
                <span>Solar Replenishment (kW)</span>
              </div>
            </div>
          </div>

          {/* Recharts Area Chart with Generous Margins to Prevent Overlap */}
          <div className="h-64 xl:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart 
                data={summary.scaledDischargeCurve} 
                margin={{ top: 10, right: 15, left: -10, bottom: 5 }}
              >
                <defs>
                  <linearGradient id="emeraldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="amberGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="hour" 
                  tick={{ fontSize: 11, fill: '#64748B' }} 
                  axisLine={{ stroke: '#E2E8F0' }} 
                  tickLine={false} 
                />
                <YAxis 
                  tick={{ fontSize: 11, fill: '#64748B' }} 
                  axisLine={false} 
                  tickLine={false} 
                  tickFormatter={(val) => `${val} kW`}
                />
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs space-y-1">
                          <div className="font-bold text-slate-300">{data.hour} — {data.label}</div>
                          <div className="text-emerald-400 font-semibold">Vendor Load: {data.kw} kW</div>
                          <div className="text-amber-400 font-semibold">Solar Inflow: {data.solarGen} kW</div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="kw" 
                  stroke="#059669" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#emeraldGrad)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="solarGen" 
                  stroke="#D97706" 
                  strokeWidth={2} 
                  strokeDasharray="4 4"
                  fillOpacity={1} 
                  fill="url(#amberGrad)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Peak Demand Window: <strong className="text-slate-800">18:00 - 22:00 IST</strong></span>
            <span>Zero Diesel Smoke Emitted during Evening Market Hours</span>
          </div>
        </div>

      </div>

      {/* =========================================================================
          BOTTOM ROW: 3 Cards matching wireframe:
          1. Circular Progress Gauge (Bottom Left)
          2. Recent Active Pack Table (Bottom Middle)
          3. Multi-Metric Horizontal Comparison Meters (Bottom Right)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Card 4 (Bottom Left): Circular Progress Gauge */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <CircularProgressRing 
            percentage={summary.avgSoH}
            label="Average Fleet Health (SoH)"
            sublabel="Second-Life Certified"
            metric1={{ label: "Active Units", value: `${summary.total} Units` }}
            metric2={{ label: "Avg Impedance", value: `${summary.avgDeltaIR} mΩ` }}
            color="#059669"
            size={165}
          />
        </div>

        {/* Card 5 (Bottom Middle): Interactive Table / Unit List */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Live Unit Inspector
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                  Filtered Priority Units ({summary.filteredPacks.length} in view)
                </h4>
              </div>
              <span className="text-[10px] text-slate-400 font-medium">Click to inspect</span>
            </div>

            {/* Empty State when filters produce zero matches */}
            {summary.filteredPacks.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-slate-50 border border-slate-200 text-slate-500 my-4">
                <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <div className="text-xs font-bold text-slate-700">No matching battery packs found</div>
                <div className="text-[11px] text-slate-400 mt-1">Try clearing some of your active slicers</div>
              </div>
            ) : (
              /* List Rows */
              <div className="space-y-2 mt-2">
                {summary.filteredPacks.slice(0, 5).map((pack) => (
                  <div
                    key={pack.id}
                    onClick={() => onSelectPack(pack)}
                    className="p-3 rounded-2xl bg-slate-50/70 hover:bg-emerald-50/50 border border-slate-200/60 hover:border-emerald-300 flex items-center justify-between cursor-pointer transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-bold text-xs text-slate-700 group-hover:border-emerald-400 group-hover:text-emerald-700 transition-colors shadow-2xs shrink-0">
                        {pack.id.slice(-2)}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-900 transition-colors truncate">
                          {pack.vendor}
                        </div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-1 truncate">
                          <span>{pack.hubName.split(' ')[0]}</span>
                          <span>•</span>
                          <span className="truncate">{pack.vendorType}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0 ml-2">
                      <div className="text-xs font-black text-slate-900">
                        {pack.soc}% <span className="text-[10px] text-slate-400 font-normal">SoC</span>
                      </div>
                      <div className="text-[10px] font-semibold text-emerald-600">
                        {pack.soh}% SoH
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span>Showing {Math.min(5, summary.filteredPacks.length)} of {summary.filteredPacks.length}</span>
            <button
              type="button"
              onClick={() => onNavigate?.('telemetry')}
              className="text-emerald-700 font-semibold cursor-pointer hover:underline"
            >
              Switch to Fleet View →
            </button>
          </div>
        </div>

        {/* Card 6 (Bottom Right): Horizontal Operating Cost Comparison Meters (Zero Text Overlap) */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft card-interactive flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">
                Cost Meters
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 whitespace-nowrap shrink-0">
                -65% Cost
              </span>
            </div>
            
            <h4 className="text-sm font-bold text-slate-900 mb-3">
              Daily Energy Expense (₹/Day)
            </h4>

            {/* Clean Horizontal Comparison Meters with Concise Unclipped Labels */}
            <div className="space-y-3">
              {DAILY_ENERGY_COST_COMPARISON.map((item, idx) => {
                const maxCost = 115;
                const pct = Math.round((item.dailyCost / maxCost) * 100);
                const isEvCycle = item.source.includes('EV-Cycle');
                const shortLabel = item.source.includes('Diesel')
                  ? 'Diesel Generator'
                  : item.source.includes('Kerosene')
                  ? 'Kerosene Lantern'
                  : item.source.includes('Lead-Acid')
                  ? 'Lead-Acid Battery'
                  : 'EV-Cycle BaaS';

                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-semibold ${
                        isEvCycle ? 'text-emerald-800 font-bold' : 'text-slate-700'
                      }`}>
                        {shortLabel}
                      </span>
                      <span className={`font-mono text-xs font-bold whitespace-nowrap shrink-0 ${
                        isEvCycle ? 'text-emerald-700' : 'text-slate-800'
                      }`}>
                        ₹{item.dailyCost}/day
                      </span>
                    </div>

                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ 
                          width: `${pct}%`,
                          backgroundColor: item.color 
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 mt-4">
            <div className="font-bold">Vendor Daily Retained Savings</div>
            <div className="text-xl font-black text-emerald-700 mt-1">
              ₹{dailyNetSavings} / Day
            </div>
            <div className="text-[11px] font-semibold text-emerald-800 mt-0.5">
              ₹{annualVendorSavings.toLocaleString()} / Year (312 operating days)
            </div>
          </div>
        </div>

      </div>

      {/* =========================================================================
          CASCADING CIRCULAR ECONOMY MODEL
          ========================================================================= */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Cascading Value Model (Ellen MacArthur Framework)
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
              From EV First-Life to Stationary Second-Life and Hydrometallurgical Recycling
            </h3>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 self-start sm:self-auto">
            4-Stage Closed Loop
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CIRCULAR_LIFECYCLE_STAGES.map((s) => (
            <div 
              key={s.stage}
              className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-1.5">
                  <span>STAGE 0{s.stage}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-emerald-700 shrink-0">
                    {s.sohRange}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900 tracking-tight">{s.title}</div>
                <div className="text-[11px] text-slate-500 font-medium mt-0.5">{s.duration}</div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed break-words">{s.description}</p>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-200/60 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                {s.status}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================================
          UN SUSTAINABLE DEVELOPMENT GOALS (SDGs 7, 8, 11, 12, 13)
          ========================================================================= */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                UN SDG Alignment & Social Impact
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
              Measurable Contribution Across Five UN Sustainable Development Goals
            </h3>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
            SDGs 7, 8, 11, 12, 13
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 gap-4">
          {SDG_GOALS.map((goal) => (
            <div
              key={goal.sdg}
              className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className="text-xs font-black px-2.5 py-0.5 rounded-lg text-white shadow-2xs whitespace-nowrap shrink-0"
                    style={{ backgroundColor: goal.color }}
                  >
                    SDG {goal.sdg}
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-slate-500 whitespace-nowrap shrink-0">
                    {goal.target}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900 leading-snug">{goal.title}</div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{goal.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
