// Verified physical specifications, stall appliance loads, and rollout milestones
// Directly sourced from EV_Cycle_Project_Report.md (Sections 2, 3, 6, 7 & Tables 1–4)

export const HARDWARE_HOTSPOTS = [
  {
    id: 'cells',
    number: '01',
    title: '16S Prismatic LFP Cell Array',
    subtitle: '48V Nominal • 25Ah (1.2 kWh Usable)',
    bomCost: '₹2,100 (Feedstock: ₹1,500/kWh)',
    standard: 'ΔIR ≤ 2.0 mΩ EIS Screened • 75%–85% SoH',
    summary:
      'Harvested from decommissioned commercial 2W/3W EV packs and binned via 4-minute automated EIS diagnostics.',
    specs: [
      'Chemistry: Lithium Iron Phosphate (0% Cobalt / Nickel)',
      'Thermal Runaway Onset: >270°C (vs 210°C for NMC)',
      'Stationary Lifespan: 2,500–3,500 cycles (5–8 additional years)',
    ],
    svgX: 220,
    svgY: 138,
  },
  {
    id: 'liner',
    number: '02',
    title: 'Phase-Change Flame-Retardant Liner',
    subtitle: 'Passive Thermal Buffering Sleeve',
    bomCost: 'Included in Pack Assembly (₹1,300 QA/Assy)',
    standard: 'Engineered for 45°C Indian Summer Stalls',
    summary:
      'Absorbs localized cell heat spikes and acts as a non-combustible thermal barrier between prismatic cell banks.',
    specs: [
      'Prevents thermal propagation across adjacent cells',
      'Protects pack stability in unshaded outdoor night markets',
      'Zero active fan failure risk in dusty street corridors',
    ],
    svgX: 98,
    svgY: 118,
  },
  {
    id: 'bms',
    number: '03',
    title: 'Smart Active-Balancing BMS + 4G IoT',
    subtitle: 'IS 16893 & IS 16046 Safety Controller',
    bomCost: '₹1,500 (BMS + 4G Cellular Module)',
    standard: 'ΔV < 25 mV Active Balancing • 55°C Dual Cutoff',
    summary:
      'Monitors all 16 series cell voltages, enforces dual 55°C thermal cutoffs, tracks GPS geofencing, and executes PAYG UPI token relays.',
    specs: [
      'Remote 4G IoT power disablement on delinquent accounts',
      'Live Digital Battery Passport & CPCB chain-of-custody telemetry',
      'Dual redundant NTC thermal probes with hard MOSFET cutoff at 55°C',
    ],
    svgX: 176,
    svgY: 89,
  },
  {
    id: 'inverter',
    number: '04',
    title: '300W Pure Sine-Wave Inverter & Ports',
    subtitle: '230V AC • 12V DC • 5V USB Output Panel',
    bomCost: '₹1,600 (Inverter + IP65 Shell)',
    standard: '300W Continuous • Overload Auto-Trip',
    summary:
      'Delivers clean, flicker-free 230V AC for stall LEDs and fans alongside 12V DC / USB ports for UPI soundboxes and PHC vaccine coolers.',
    specs: [
      '1× 230V AC 3-pin universal socket (pure sine wave)',
      '1× 12V DC regulated barrel output + 2× 5V USB fast ports',
      'Zero exhaust smoke, zero open flame, completely silent (0 dB)',
    ],
    svgX: 448,
    svgY: 152,
  },
  {
    id: 'enclosure',
    number: '05',
    title: 'IP65 Rugged Aluminum Enclosure',
    subtitle: '12 kg Portable Frame • Quick-Swap Latch',
    bomCost: 'Included in ₹1,600 Housing & Inverter',
    standard: 'IP65 Dust & Monsoon Rain Sealed',
    summary:
      'Compact 12 kg carry chassis built for effortless 2-minute depot swaps by street vendors without technical training.',
    specs: [
      'Dust-tight & water-jet resistant for monsoon vending',
      'Ergonomic top carry bar for single-hand transport',
      'Tamper-evident fasteners linked to BMS chassis alarm',
    ],
    svgX: 462,
    svgY: 72,
  },
];

export const STALL_APPLIANCES = [
  { id: 'leds', name: '2× 15W LED Stall Bulbs', watts: 30, port: '230V AC', defaultOn: true },
  { id: 'fan', name: 'Pedestal Stall Fan', watts: 55, port: '230V AC', defaultOn: true },
  { id: 'pos', name: 'UPI Soundbox + Phone Charger', watts: 15, port: '5V USB', defaultOn: true },
  { id: 'strip', name: 'Display Canopy Strip Light', watts: 20, port: '12V DC', defaultOn: false },
  { id: 'fridge', name: 'PHC Vaccine Cooler (12V)', watts: 65, port: '12V DC', defaultOn: false },
  { id: 'mixer', name: 'Mini Spice / Juice Blender', watts: 150, port: '230V AC', defaultOn: false },
];

export function calculateApplianceRuntime(
  selectedIds = [],
  usableWh = 1200,
  inverterEfficiency = 0.9,
  maxWatts = 300
) {
  const activeAppliances = STALL_APPLIANCES.filter(a => selectedIds.includes(a.id));
  const totalWatts = activeAppliances.reduce((sum, a) => sum + a.watts, 0);
  const isOverload = totalWatts > maxWatts;
  const currentAmps = Number((totalWatts / 48).toFixed(2));
  const effectiveWh = usableWh * inverterEfficiency;
  const runtimeHours = totalWatts > 0 ? Number((effectiveWh / totalWatts).toFixed(1)) : 0;

  return {
    activeCount: activeAppliances.length,
    totalWatts,
    maxWatts,
    isOverload,
    currentAmps,
    runtimeHours,
    loadPct: Math.min(100, Math.round((totalWatts / maxWatts) * 100)),
  };
}

export const STALL_COMPARISON_ROWS = [
  {
    dimension: 'Daily Operating Cost',
    diesel: '₹115 / day (fuel + rental)',
    evCycle: '₹40 / day fixed UPI BaaS (-65%)',
  },
  {
    dimension: 'Acoustic Noise Level',
    diesel: 'Loud (>78 dB engine clatter)',
    evCycle: '0 dB (completely silent)',
  },
  {
    dimension: 'Local Exhaust & Fumes',
    diesel: 'High PM2.5, NOx & toxic soot',
    evCycle: 'Zero local tailpipe emissions',
  },
  {
    dimension: 'Weight & Portability',
    diesel: '22+ kg engine + fuel jerrycans',
    evCycle: '12 kg IP65 plug-and-play pack',
  },
  {
    dimension: 'Power Stability & Ports',
    diesel: 'Fluctuating AC; risky for POS',
    evCycle: '300W pure sine 230V AC + 12V DC + USB',
  },
  {
    dimension: 'Evening Vending Impact',
    diesel: 'Cut short by fuel rationing',
    evCycle: '+3–4 hrs nightly (+18.5–26% profit)',
  },
];

export const ROLLOUT_PHASES = [
  {
    id: 'phase1',
    label: 'Phase 1 Pilot',
    timeline: 'Months 1–6',
    fleetSize: 50,
    scope: 'Urban night markets • 2-min depot swaps & UPI BaaS',
  },
  {
    id: 'phase2',
    label: 'Phase 2 Hub Scale',
    timeline: 'Months 7–18',
    fleetSize: 500,
    scope: 'Automated EIS diagnostic line & solar panel pairing',
  },
  {
    id: 'target',
    label: 'Target Scale (Table 3)',
    timeline: 'Months 19–36',
    fleetSize: 1000,
    scope: '15.6 MT e-waste • 425 MT CO₂e/yr • ₹1.82 Cr vendor savings',
  },
];
