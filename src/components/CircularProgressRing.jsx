import React from 'react';

export default function CircularProgressRing({ 
  percentage = 81.4, 
  size = 165, 
  strokeWidth = 10, 
  label = "Avg State of Health", 
  sublabel = "Second-Life Certified",
  metric1 = { label: "Usable Capacity", value: "1.2 kWh" },
  metric2 = { label: "Degradation Rate", value: "2.1% / yr" },
  color = "#059669"
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedPercentage = Math.min(100, Math.max(0, percentage));
  const offset = circumference - (clampedPercentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-between h-full w-full">
      <div className="w-full flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</span>
        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap shrink-0">
          Certified Tier 1
        </span>
      </div>

      <div className="relative my-auto flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background subtle track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Animated Progress Arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </svg>

        {/* Center Percentage Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
          <span className="text-3xl font-black text-slate-900 tracking-tight leading-none mb-1">
            {clampedPercentage}%
          </span>
          <span className="text-[10px] text-slate-500 font-medium leading-tight max-w-[115px] break-words">
            {sublabel}
          </span>
        </div>
      </div>

      {/* Sub-Metrics Row at Bottom */}
      <div className="w-full grid grid-cols-2 gap-2 pt-3 mt-2 border-t border-slate-100 text-center">
        <div className="px-2 py-1.5 rounded-lg bg-slate-50">
          <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{metric1.label}</div>
          <div className="text-sm font-bold text-slate-800">{metric1.value}</div>
        </div>
        <div className="px-2 py-1.5 rounded-lg bg-slate-50">
          <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{metric2.label}</div>
          <div className="text-sm font-bold text-emerald-600">{metric2.value}</div>
        </div>
      </div>
    </div>
  );
}
