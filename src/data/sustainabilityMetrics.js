// Sustainability, SDG Mapping & Circular Economy Dataset
// Based on Sections 4, 5, and Table 3 of the CIA-II Academic Project Report

export const SUSTAINABILITY_SCORECARD_1000_UNITS = [
  {
    indicator: 'Hazardous E-Waste Diverted',
    output: '15.6 Metric Tons',
    valueNum: 15.6,
    unit: 'MT',
    method: '1,000 units (1.2 kWh) harvested from ~520 retired 2W/3W battery packs.',
    icon: 'Recycle',
    badge: 'Zero Landfill'
  },
  {
    indicator: 'Carbon Dioxide Equivalent Abated',
    output: '425 Metric Tons / yr',
    valueNum: 425,
    unit: 'MT CO2e/yr',
    method: 'Displaces 155,000 L of generator fuel (415 MT) + 96 MT avoided virgin cell mfg.',
    icon: 'Leaf',
    badge: 'Climate Action'
  },
  {
    indicator: 'Vendor OPEX Saved',
    output: '₹1.82 Crore / yr',
    valueNum: 1.82,
    unit: '₹ Crore/yr',
    method: '1,000 micro-vendors saving ~₹70 net daily across 260 operating days.',
    icon: 'Coins',
    badge: 'Economic Uplift'
  },
  {
    indicator: 'Clean Energy Delivered',
    output: '547,500 kWh / yr',
    valueNum: 547500,
    unit: 'kWh/yr',
    method: 'Daily discharge of 1.5 kWh/unit supporting stall lighting, fans & UPI POS devices.',
    icon: 'Zap',
    badge: 'Clean Energy'
  },
  {
    indicator: 'Extended Productive Hours',
    output: '1,095,000 Hours / yr',
    valueNum: 1095000,
    unit: 'Hours/yr',
    method: '3 hours of clean, bright evening illumination daily per vendor stall.',
    icon: 'Clock',
    badge: 'Livelihood Boost'
  }
];

export const SDG_GOALS = [
  {
    sdg: 7,
    title: 'Affordable & Clean Energy',
    target: 'Targets 7.1, 7.2',
    color: '#D97706',
    description: 'Provides clean electricity storage at capital costs 50% lower than virgin lithium systems, enabling small vendors to switch from fossil fuels.'
  },
  {
    sdg: 8,
    title: 'Decent Work & Economic Growth',
    target: 'Targets 8.3, 8.8',
    color: '#9F1239',
    description: 'Extends market stall operating hours by 3–4 hours each evening, boosting daily earnings by 20–35% while removing smoke and fire risks.'
  },
  {
    sdg: 11,
    title: 'Sustainable Cities & Communities',
    target: 'Target 11.6',
    color: '#EA580C',
    description: 'Eliminates localized exhaust fumes, hazardous soot, and loud 78+ dB engine noise in dense commercial night streets.'
  },
  {
    sdg: 12,
    title: 'Responsible Consumption & Production',
    target: 'Targets 12.4, 12.5',
    color: '#B45309',
    description: 'Diverts hazardous battery electronic waste from open landfills through structured industrial second-life cascading.'
  },
  {
    sdg: 13,
    title: 'Climate Action',
    target: 'Target 13.2',
    color: '#15803D',
    description: 'Directly abates greenhouse gases from diesel combustion while avoiding 61–106 kg CO2e/kWh embodied in virgin battery cell extraction.'
  }
];

// Circular Cascading 4-Stage Life Cycle
export const CIRCULAR_LIFECYCLE_STAGES = [
  {
    stage: 1,
    title: 'EV First Life Mobility',
    sohRange: '100% → 75% SoH',
    duration: '3 to 5 Years',
    description: 'High-power vehicular propulsion in electric 2-wheelers and delivery 3-wheelers.',
    icon: 'Car',
    status: 'Automotive Decommission'
  },
  {
    stage: 2,
    title: 'EIS Diagnostic Grading & Binning',
    sohRange: 'Screening Stage',
    duration: '4-Minute Rapid EIS',
    description: 'Automated impedance spectroscopy binning cells to ΔIR ≤ 2 mΩ; rejects <70% SoH.',
    icon: 'CheckCircle2',
    status: 'Precision QA'
  },
  {
    stage: 3,
    title: 'EV-Cycle Second-Life Storage',
    sohRange: '75% → 55% SoH',
    duration: '5 to 8 Additional Years',
    description: 'Modular stationary energy storage for micro-enterprises and solar health clinics.',
    icon: 'BatteryCharging',
    status: 'Peak Value Retention'
  },
  {
    stage: 4,
    title: 'Closed-Loop Hydrometallurgy',
    sohRange: '< 55% SoH',
    duration: 'End-of-Life',
    description: '95%+ chemical recovery of lithium, cobalt, nickel salts back to raw cell gigafactories.',
    icon: 'RefreshCw',
    status: 'Circular Loop Closes'
  }
];

// EIS Impedance Binning Histogram Data (40,000 Cells across 1,250 Decommissioned Packs)
export const EIS_BINNING_DATA = [
  { bin: '< 1.0 mΩ', count: 5400, status: 'Grade A (Ultra-Low IR)', accepted: true },
  { bin: '1.0 - 1.4 mΩ', count: 14800, status: 'Grade A (Target Band)', accepted: true },
  { bin: '1.4 - 1.8 mΩ', count: 10880, status: 'Grade B (Balanced)', accepted: true },
  { bin: '1.8 - 2.0 mΩ', count: 5400, status: 'Grade B (Acceptance Cutoff)', accepted: true },
  { bin: '2.0 - 2.5 mΩ', count: 2120, status: 'Quarantine / Re-test', accepted: false },
  { bin: '> 2.5 mΩ', count: 1400, status: 'Rejected -> Direct Recycling', accepted: false },
];

const totalCells = EIS_BINNING_DATA.reduce((sum, item) => sum + item.count, 0);
const acceptedCells = EIS_BINNING_DATA.filter(item => item.accepted).reduce((sum, item) => sum + item.count, 0);
const rejectedCells = totalCells - acceptedCells;

export const EIS_SUMMARY = {
  totalCells,
  totalPacks: Math.round(totalCells / 32),
  acceptedCells,
  rejectedCells,
  yieldPct: Number(((acceptedCells / totalCells) * 100).toFixed(1)),
  rejectedPct: Number(((rejectedCells / totalCells) * 100).toFixed(1)),
};

// Chemistry Comparison: LFP vs NMC
export const CHEMISTRY_COMPARISON = [
  { parameter: 'Thermal Runaway Threshold', lfp: '270°C (High Stability)', nmc: '210°C (Volatile)', advantage: 'LFP Safer in 45°C Indian summers' },
  { parameter: 'Cycle Life in Stationary Use', lfp: '2,500 - 3,500 cycles', nmc: '1,000 - 1,500 cycles', advantage: 'LFP lasts 2.5x longer' },
  { parameter: 'Toxicity & Conflict Minerals', lfp: 'Zero Cobalt / Nickel', nmc: 'Contains Cobalt & Nickel', advantage: 'LFP eliminates ethical mining risks' },
  { parameter: 'Raw Material Cost', lfp: 'Lower ($70-80/kWh)', nmc: 'Higher ($95-110/kWh)', advantage: 'LFP provides better second-life margin' },
  { parameter: 'Voltage Platform', lfp: '3.2V / cell (Flat discharge)', nmc: '3.7V / cell (Sloping discharge)', advantage: 'LFP provides stable 230V inverter input' },
];

// Simulated OEM EPR Take-Back Batches (1,250 Packs / 40,000 Cells Reconciled)
export const EPR_REGISTRY_BATCHES = [
  {
    batchId: 'EPR-2026-ATH-082',
    certNumber: 'CPCB-BWMR-2026-88412',
    oem: 'Ather Energy Fleet Intake',
    packs: 120,
    cellsRetrieved: 3840,
    approvalDate: '12 Oct 2026',
    cpcbStatus: 'CPCB Certified',
    creditsIssued: 144,
    feeRatePerPack: 1000,
    recyclerPartner: 'Attero Hydrometallurgy (Roorkee)',
    facilityHub: 'Bangalore Commercial Hub',
  },
  {
    batchId: 'EPR-2026-OLA-041',
    certNumber: 'CPCB-BWMR-2026-88295',
    oem: 'Ola S1 Commercial Takeback',
    packs: 210,
    cellsRetrieved: 6720,
    approvalDate: '04 Oct 2026',
    cpcbStatus: 'CPCB Certified',
    creditsIssued: 252,
    feeRatePerPack: 1000,
    recyclerPartner: 'Lohum Cleantech (Greater Noida)',
    facilityHub: 'Delhi NCR Diagnostics Center',
  },
  {
    batchId: 'EPR-2026-MAH-019',
    certNumber: 'CPCB-BWMR-2026-87904',
    oem: 'Mahindra Zor Grand 3W Fleet',
    packs: 85,
    cellsRetrieved: 2720,
    approvalDate: '28 Sep 2026',
    cpcbStatus: 'CPCB Certified',
    creditsIssued: 102,
    feeRatePerPack: 1000,
    recyclerPartner: 'Lohum Cleantech (Greater Noida)',
    facilityHub: 'Jaipur Johari Hub',
  },
  {
    batchId: 'EPR-2026-YUL-093',
    certNumber: 'CPCB-BWMR-2026-87540',
    oem: 'Yulu Mobility Shared Decomm.',
    packs: 340,
    cellsRetrieved: 10880,
    approvalDate: '15 Sep 2026',
    cpcbStatus: 'CPCB Certified',
    creditsIssued: 408,
    feeRatePerPack: 1000,
    recyclerPartner: 'Attero Hydrometallurgy (Roorkee)',
    facilityHub: 'Bangalore Commercial Hub',
  },
  {
    batchId: 'EPR-2026-TVS-114',
    certNumber: 'CPCB-BWMR-2026-87118',
    oem: 'TVS iQube Commercial Fleet',
    packs: 495,
    cellsRetrieved: 15840,
    approvalDate: '03 Sep 2026',
    cpcbStatus: 'CPCB Certified',
    creditsIssued: 594,
    feeRatePerPack: 1000,
    recyclerPartner: 'Ace Green Recycling (Pune)',
    facilityHub: 'Delhi NCR Diagnostics Center',
  },
];
