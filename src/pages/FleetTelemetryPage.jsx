import React, { useState } from 'react';
import { 
  MapPin, ArrowUpRight, AlertCircle, RotateCcw, Lock, ArrowUpDown, Thermometer, BatteryLow, Wrench, LayoutGrid, Server
} from 'lucide-react';
import { FLEET_STATUSES, STATUS_META } from '../data/batteryFleetData';
import SolarSwapCabinet from '../components/SolarSwapCabinet';

export default function FleetTelemetryPage({ 
  packs, 
  onSelectPack, 
  searchQuery, 
  setSearchQuery,
  selectedHub,
  setSelectedHub,
  selectedStatus,
  setSelectedStatus
}) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'cabinet'
  const [sortBy, setSortBy] = useState('default');
  const [alertFilter, setAlertFilter] = useState(null); // 'low_soc' | 'warm' | null

  // First filter by hub and search to compute accurate alert counts
  const hubAndSearchPacks = packs.filter(p => {
    if (selectedHub !== 'all' && p.hubId !== selectedHub) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      const matchId = p.id.toLowerCase().includes(q);
      const matchVendor = p.vendor.toLowerCase().includes(q);
      const matchHub = p.hubName.toLowerCase().includes(q);
      const matchType = p.vendorType.toLowerCase().includes(q);
      if (!matchId && !matchVendor && !matchHub && !matchType) return false;
    }
    return true;
  });

  const lowSocCount = hubAndSearchPacks.filter(p => p.soc < 20).length;
  const warmCount = hubAndSearchPacks.filter(p => p.temp > 40).length;
  const inspectionCount = hubAndSearchPacks.filter(p => p.status === 'Diagnostic Inspection').length;

  let filteredPacks = hubAndSearchPacks.filter(p => {
    if (selectedStatus !== 'all' && p.status !== selectedStatus) return false;
    if (alertFilter === 'low_soc' && p.soc >= 20) return false;
    if (alertFilter === 'warm' && p.temp <= 40) return false;
    return true;
  });

  if (sortBy !== 'default') {
    filteredPacks = [...filteredPacks].sort((a, b) => {
      if (sortBy === 'soc_asc') return a.soc - b.soc;
      if (sortBy === 'temp_desc') return b.temp - a.temp;
      if (sortBy === 'soh_desc') return b.soh - a.soh;
      if (sortBy === 'ir_asc') return a.deltaIR - b.deltaIR;
      return 0;
    });
  }

  const statusTabs = [
    { id: 'all', label: 'All Units' },
    ...FLEET_STATUSES.map(status => ({
      id: status,
      label: STATUS_META[status].shortLabel,
    })),
  ];

  return (
    <div className="space-y-6 page-transition">
      
      {/* Top Banner & Telemetry Controls */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div>
            <div className="flex items-center flex-wrap gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 live-pulse" />
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                Real-Time Smart BMS Telemetry Network
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                IS 16893 / IS 16046
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Cell-level balancing, thermal cutoffs at 55°C, and daily PAYG activation tokens for {filteredPacks.length} visible battery units.
            </p>
          </div>

          {/* Status Filter Tabs & View Toggle */}
          <div className="flex items-center flex-wrap gap-2 self-start xl:self-auto">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/70">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" /> Unit Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cabinet')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  viewMode === 'cabinet'
                    ? 'bg-white text-emerald-800 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Server className="w-3.5 h-3.5" /> Depot Cabinet
              </button>
            </div>

            {viewMode === 'grid' && (
              <div className="flex items-center flex-wrap gap-1 p-1 bg-slate-100 rounded-xl">
                {statusTabs.map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedStatus(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                      selectedStatus === tab.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Alert Triage & Sort Bar */}
        {viewMode === 'grid' && (
          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center flex-wrap gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Quick Triage:
              </span>
              <button
                type="button"
                onClick={() => setAlertFilter(prev => (prev === 'low_soc' ? null : 'low_soc'))}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                  alertFilter === 'low_soc'
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-amber-50'
                }`}
              >
                <BatteryLow className="w-3.5 h-3.5 text-amber-600" />
                Low SoC (&lt;20%): <span className="font-bold">{lowSocCount}</span>
              </button>

              <button
                type="button"
                onClick={() => setAlertFilter(prev => (prev === 'warm' ? null : 'warm'))}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                  alertFilter === 'warm'
                    ? 'bg-orange-100 text-orange-900 border-orange-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-orange-50'
                }`}
              >
                <Thermometer className="w-3.5 h-3.5 text-orange-600" />
                Warm (&gt;40°C): <span className="font-bold">{warmCount}</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedStatus(prev => (prev === 'Diagnostic Inspection' ? 'all' : 'Diagnostic Inspection'))}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                  selectedStatus === 'Diagnostic Inspection'
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-amber-50'
                }`}
              >
                <Wrench className="w-3.5 h-3.5 text-amber-600" />
                Inspection: <span className="font-bold">{inspectionCount}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <label htmlFor="telemetry-sort" className="text-[11px] font-semibold text-slate-500">
                Sort:
              </label>
              <select
                id="telemetry-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-200/80 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer"
              >
                <option value="default">Default (Unit ID)</option>
                <option value="soc_asc">Lowest SoC First</option>
                <option value="temp_desc">Highest Temp First</option>
                <option value="soh_desc">Highest SoH First</option>
                <option value="ir_asc">Lowest ΔIR First</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Conditional View: 12-Bay Solar Swap Cabinet vs Unit Card Matrix */}
      {viewMode === 'cabinet' ? (
        <SolarSwapCabinet packs={packs} onSelectPack={onSelectPack} />
      ) : filteredPacks.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-soft">
          <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h4 className="text-base font-bold text-slate-800">No battery units match your active slicers</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-4">
            Try adjusting your search query, selecting another hub, or clearing your active filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedHub('all');
              setSelectedStatus('all');
              setSearchQuery('');
              setAlertFilter(null);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition-colors shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
          </button>
        </div>
      ) : (
        /* Grid of Battery Packs (Responsive Matrix) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
          {filteredPacks.map((pack) => {
            const isHighTemp = pack.temp > 40;
            const isLowSoc = pack.soc < 20;
            const statusMeta = STATUS_META[pack.status] || STATUS_META['Active Discharging'];

            return (
              <div
                key={pack.id}
                onClick={() => onSelectPack(pack)}
                className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-soft card-interactive cursor-pointer flex flex-col justify-between group hover:border-emerald-300"
              >
                {/* Card Header */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-emerald-800 transition-colors">
                      {pack.id}
                    </span>
                    
                    <div className="flex items-center gap-1.5">
                      {pack.paygLocked && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5" /> Locked
                        </span>
                      )}
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${statusMeta.pillClass}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`} />
                        {statusMeta.shortLabel}
                      </span>
                    </div>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-900 transition-colors line-clamp-1">
                    {pack.vendor}
                  </h4>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-300" />
                    <span className="truncate">{pack.hubName.split(' ')[0]}</span>
                    <span>•</span>
                    <span className="truncate">{pack.vendorType}</span>
                  </div>
                </div>

                {/* Middle Metrics */}
                <div className="my-4 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-400 font-medium">State of Charge (SoC)</span>
                    <span className="font-bold text-slate-900">{pack.soc}%</span>
                  </div>
                  
                  {/* SoC Progress Bar */}
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        isLowSoc ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${pack.soc}%` }}
                    />
                  </div>

                  {/* Sub-Metric Badges */}
                  <div className="grid grid-cols-3 gap-1.5 mt-3 pt-3 border-t border-slate-100 text-center">
                    <div className="p-1.5 rounded-lg bg-slate-50">
                      <div className="text-[9px] text-slate-400 font-semibold uppercase">SoH</div>
                      <div className="text-xs font-bold text-slate-800">{pack.soh}%</div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-slate-50">
                      <div className="text-[9px] text-slate-400 font-semibold uppercase">ΔIR</div>
                      <div className="text-xs font-bold text-emerald-600">{pack.deltaIR}mΩ</div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-slate-50">
                      <div className="text-[9px] text-slate-400 font-semibold uppercase">Temp</div>
                      <div className={`text-xs font-bold ${isHighTemp ? 'text-amber-600' : 'text-slate-800'}`}>
                        {pack.temp}°C
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-mono text-[10px]">{pack.lastPingTime}</span>
                  <span className="text-emerald-700 font-semibold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                    View 16S Cells <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
