import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Cpu,
  BatteryCharging, 
  TrendingUp,
  Recycle, 
  Menu,
  X
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {
      id: 'overview',
      label: 'Overview & Circular Flow',
      icon: LayoutDashboard,
      description: 'Fleet KPIs, circular loop & SDGs'
    },
    {
      id: 'product',
      label: 'Hardware Architecture',
      icon: Cpu,
      description: 'Animated 1.2 kWh IP65 unit cutaway'
    },
    {
      id: 'telemetry',
      label: 'Fleet & IoT Telemetry',
      icon: BatteryCharging,
      description: 'Real-time BMS & 16S cells'
    },
    {
      id: 'economics',
      label: 'Unit Economics & ROI',
      icon: TrendingUp,
      description: 'CAPEX, payback & rollout phases'
    },
    {
      id: 'reverselogistics',
      label: 'Reverse Logistics & EIS',
      icon: Recycle,
      description: 'ΔIR ≤ 2mΩ sorting & LFP'
    },
  ];

  const handleSelectTab = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  const renderSidebarBody = () => (
    <div>
      {/* Top Brand Section */}
      <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white flex items-center justify-center shadow-md shadow-emerald-600/25 shrink-0">
            <BatteryCharging className="w-5 h-5 text-emerald-100" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-slate-900">EV-CYCLE</span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium leading-tight mt-0.5">
              Second-Life Battery Storage
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 shrink-0"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Items with Full-Width Unclipped Labels */}
      <div className="p-3.5 space-y-2">
        <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Platform Modules
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectTab(item.id)}
              className={`w-full flex items-start gap-3 p-3 rounded-2xl text-left transition-all group ${
                isActive 
                  ? 'bg-emerald-50 text-emerald-950 font-bold border border-emerald-200 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50/80 font-medium border border-transparent'
              }`}
            >
              <div className={`p-2 rounded-xl transition-colors shrink-0 ${
                isActive ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-400 group-hover:text-slate-600 bg-slate-100'
              }`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-bold tracking-tight text-slate-900 leading-snug">
                  {item.label}
                </div>
                <div className="text-[11px] text-slate-500 font-normal leading-snug mt-0.5">
                  {item.description}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Compact Header Bar */}
      <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-slate-200/80 px-4 py-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white flex items-center justify-center shadow-sm">
            <BatteryCharging className="w-5 h-5 text-emerald-100" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm tracking-tight text-slate-900">EV-CYCLE</span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium leading-none mt-0.5">
              {navItems.find(n => n.id === activeTab)?.label}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(prev => !prev)}
          className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-900/40 backdrop-blur-xs flex"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] bg-white h-full border-r border-slate-200/80 flex flex-col overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarBody()}
          </aside>
        </div>
      )}

      {/* Desktop Sticky Left Navigation Rail */}
      <aside className="hidden lg:flex w-72 bg-white border-r border-slate-200/80 flex-col shrink-0 sticky top-0 h-screen overflow-y-auto z-20 shadow-xs">
        {renderSidebarBody()}
      </aside>
    </>
  );
}
