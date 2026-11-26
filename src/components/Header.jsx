import React from 'react';
import { Search, ChevronDown, X, RotateCcw, Filter, TrendingUp, Recycle, Cpu } from 'lucide-react';
import { HUBS, FLEET_STATUSES } from '../data/batteryFleetData';

const MODULE_HEADERS = {
  product: {
    title: 'EV-Cycle 1.2 kWh Product & Vendor Swap Experience',
    subtitle: 'IP65 Hardware Cutaway • 2-Min Depot Swap & UPI Unlock • Stall Load Specs',
    badge: 'BIS IS 16893 Hardware',
    icon: Cpu,
  },
  economics: {
    title: 'BaaS Unit Economics & Financial Feasibility',
    subtitle: '₹6,500 Turnkey CAPEX • 82.7% Operating Margin • Dual BaaS + EPR Revenue',
    badge: 'Table 2 Financial Model',
    icon: TrendingUp,
  },
  reverselogistics: {
    title: 'Reverse Logistics, EIS Grading & CPCB EPR',
    subtitle: 'ΔIR ≤ 2.0 mΩ Cell Binning • LFP Thermal Safety • Hydrometallurgy',
    badge: 'BWMR 2022 & BIS IS 16893',
    icon: Recycle,
  },
};

export default function Header({ 
  activeTab = 'overview',
  searchQuery, 
  setSearchQuery, 
  selectedHub, 
  setSelectedHub,
  selectedStatus,
  setSelectedStatus,
  filteredCount = 50,
  totalInHub = 50,
}) {
  const isFleetView = activeTab === 'overview' || activeTab === 'telemetry';

  if (!isFleetView) {
    const meta = MODULE_HEADERS[activeTab] || MODULE_HEADERS.economics;
    const Icon = meta.icon;

    return (
      <header className="w-full bg-white border-b border-slate-200/80 px-6 py-3.5 sticky top-0 z-30 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 shrink-0">
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-bold text-slate-900 tracking-tight truncate">{meta.title}</h1>
              <p className="text-[11px] text-slate-500 truncate">{meta.subtitle}</p>
            </div>
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 self-start sm:self-auto shrink-0">
            {meta.badge}
          </span>
        </div>
      </header>
    );
  }

  const hasActiveFilters = selectedHub !== 'all' || selectedStatus !== 'all' || searchQuery.trim() !== '';
  const activeHubName = HUBS.find(h => h.id === selectedHub)?.name || selectedHub;

  return (
    <header className="w-full bg-white border-b border-slate-200/80 px-6 py-3.5 sticky top-0 z-30 shadow-xs">
      {/* Main Input & Slicers Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        
        {/* Left: Search Bar */}
        <div className="relative flex-1 max-w-xl">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Unit ID, Hub, or Vendor..."
            className="w-full pl-10 pr-8 py-2 bg-slate-50 border border-slate-200/80 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium"
          />
          {searchQuery && (
            <button 
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 p-0.5 rounded-full hover:bg-slate-200 transition-colors"
              title="Clear Search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Center / Right Slicers */}
        <div className="flex items-center flex-wrap gap-2.5">
          {/* Hub Slicer */}
          <div className="relative">
            <select
              value={selectedHub}
              onChange={(e) => setSelectedHub(e.target.value)}
              className="appearance-none bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2 pr-8 text-xs font-semibold text-slate-700 hover:bg-slate-100/70 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer transition-all"
            >
              {HUBS.map(h => (
                <option key={h.id} value={h.id}>
                  {h.name} {h.id === 'all' ? '(50 Units)' : `(${h.activeCount} Units)`}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Status Slicer */}
          <div className="relative">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="appearance-none bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2 pr-8 text-xs font-semibold text-slate-700 hover:bg-slate-100/70 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer transition-all"
            >
              <option value="all">All Statuses</option>
              {FLEET_STATUSES.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Result Count Indicator */}
          <div className="text-xs font-medium text-slate-500 px-2.5 py-1.5 bg-slate-50 border border-slate-200/60 rounded-xl">
            <span className="font-bold text-slate-800">{filteredCount}</span> of {totalInHub} Units
          </div>
        </div>

      </div>

      {/* Active Filter Pills Bar (Shown when any filter or search is active) */}
      {hasActiveFilters && (
        <div className="flex items-center flex-wrap gap-2 pt-2.5 mt-2.5 border-t border-slate-100 text-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Filter className="w-3 h-3 text-slate-400" /> Active Slicers:
          </span>

          {selectedHub !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold text-[11px]">
              Hub: {activeHubName}
              <button 
                type="button"
                onClick={() => setSelectedHub('all')} 
                className="hover:bg-emerald-200/60 rounded-full p-0.5 transition-colors"
                title="Remove Hub Filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedStatus !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 font-semibold text-[11px]">
              Status: {selectedStatus}
              <button 
                type="button"
                onClick={() => setSelectedStatus('all')} 
                className="hover:bg-blue-200/60 rounded-full p-0.5 transition-colors"
                title="Remove Status Filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {searchQuery.trim() !== '' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-semibold text-[11px]">
              Search: "{searchQuery}"
              <button 
                type="button"
                onClick={() => setSearchQuery('')} 
                className="hover:bg-amber-200/60 rounded-full p-0.5 transition-colors"
                title="Remove Search Filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              setSelectedHub('all');
              setSelectedStatus('all');
              setSearchQuery('');
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-[11px] transition-colors ml-auto"
            title="Reset All Filters"
          >
            <RotateCcw className="w-3 h-3" /> Reset All Slicers
          </button>
        </div>
      )}
    </header>
  );
}
