// Financial Feasibility & Unit Economics Engine for EV-Cycle
// Direct implementation of Table 2 from CIA-II Academic Project Report

export const BASELINE_UNIT_ECONOMICS = {
  capex: {
    cellsSourcing: 2100, // 1.4 kWh raw cells @ ₹1,500/kWh feedstock
    bmsAndIot: 1500,     // Multi-stage balancing Smart BMS + 4G cellular IoT
    enclosureAndInverter: 1600, // IP65 aluminum casing, 300W pure sine wave inverter, sockets
    assemblyAndTesting: 1300,   // Automated EIS diagnostics, pack assembly, QA certification
    totalCapex: 6500,    // Total Production Cost per active rental pack
  },
  baas: {
    defaultDailyRental: 40,      // ₹40/day subscription
    defaultOperatingDays: 26,    // 26 days/month
    monthlyRevenue: 1040,        // ₹40 * 26 days
    monthlyOpex: 180,            // Charging electricity, depot logistics, 3% maintenance allowance
    netOperatingIncome: 860,     // ₹1,040 - ₹180
    operatingMarginPct: 82.7,    // 82.7%
    paybackMonths: 7.5,          // ₹6,500 / ₹860 = 7.55 months
  },
  competitorComparison: {
    dieselGenDailyCost: 115,     // Fuel (petrol/diesel) + rental share
    keroseneLanternDailyCost: 95,
    evCycleDailyCost: 40,
    dailyNetSavings: 75,         // ₹115 - ₹40
    annualOperatingDays: 312,    // 26 operating days/mo * 12 months
    monthlyVendorSavings: 1950,  // ₹75 * 26 days
    annualVendorSavings: 23400,  // ₹75 * 26 * 12
  },
  newVsRefurbished: {
    virginLithiumPrice: 31000,
    evCycleRefurbishedPrice: 13500,
    savingsPercentage: 56.5,
  },
  eprCredits: {
    oemFeePerPackMin: 800,
    oemFeePerPackMax: 1200,
    averageOemFee: 1000,
  }
};

// Dynamic Payback & Scale Calculator
export function calculateDynamicEconomics(
  dailyFee = 40,
  operatingDays = 26,
  fleetSize = 50,
  opexPerUnit = 180,
  includeEprCredits = false
) {
  const monthlyRevenuePerUnit = dailyFee * operatingDays;
  const netMonthlyIncomePerUnit = Math.max(0, monthlyRevenuePerUnit - opexPerUnit);
  const grossUnitCapex = BASELINE_UNIT_ECONOMICS.capex.totalCapex;
  const eprCreditPerUnit = includeEprCredits ? BASELINE_UNIT_ECONOMICS.eprCredits.averageOemFee : 0;
  const effectiveUnitCapex = Math.max(0, grossUnitCapex - eprCreditPerUnit);

  const grossCapex = grossUnitCapex * fleetSize;
  const eprTotalOffset = eprCreditPerUnit * fleetSize;
  const totalCapex = effectiveUnitCapex * fleetSize;
  const monthlyFleetNetIncome = netMonthlyIncomePerUnit * fleetSize;
  const annualFleetNetIncome = monthlyFleetNetIncome * 12;

  const paybackMonths = netMonthlyIncomePerUnit > 0 
    ? Number((effectiveUnitCapex / netMonthlyIncomePerUnit).toFixed(1))
    : 999;

  const operatingMargin = monthlyRevenuePerUnit > 0
    ? Number(((netMonthlyIncomePerUnit / monthlyRevenuePerUnit) * 100).toFixed(1))
    : 0;

  // 24-Month Cumulative Cashflow Projection
  const cashflowTimeline = [];
  let cumulativeCash = -totalCapex;

  for (let month = 0; month <= 24; month++) {
    if (month > 0) {
      cumulativeCash += monthlyFleetNetIncome;
    }
    cashflowTimeline.push({
      month: `M${month}`,
      monthNumber: month,
      cumulativeNetCash: Math.round(cumulativeCash),
      capexInvestment: -totalCapex,
      isBreakEven: cumulativeCash >= 0,
      monthlyOperatingProfit: Math.round(monthlyFleetNetIncome)
    });
  }

  // Vendor Level Impact
  const vendorDailyDiesel = BASELINE_UNIT_ECONOMICS.competitorComparison.dieselGenDailyCost;
  const vendorDailySaving = Math.max(0, vendorDailyDiesel - dailyFee);
  const vendorAnnualSaving = vendorDailySaving * operatingDays * 12;

  return {
    dailyFee,
    operatingDays,
    fleetSize,
    includeEprCredits,
    grossUnitCapex,
    effectiveUnitCapex,
    grossCapex,
    eprTotalOffset,
    totalCapex,
    monthlyRevenuePerUnit,
    netMonthlyIncomePerUnit,
    monthlyFleetNetIncome,
    annualFleetNetIncome,
    paybackMonths,
    operatingMargin,
    cashflowTimeline,
    vendorDailySaving,
    vendorAnnualSaving,
  };
}

// CAPEX Waterfall data
export const CAPEX_BREAKDOWN_CHART_DATA = [
  { name: 'Second-Life Cells (1.4 kWh)', cost: 2100, share: 32.3, color: '#059669' },
  { name: 'Enclosure, Inverter & Ports', cost: 1600, share: 24.6, color: '#0284C7' },
  { name: 'Smart BMS & 4G IoT Tracker', cost: 1500, share: 23.1, color: '#6366F1' },
  { name: 'EIS Diagnostics & Assembly', cost: 1300, share: 20.0, color: '#D97706' },
];

// Fuel vs Storage Operating Cost Comparison
export const DAILY_ENERGY_COST_COMPARISON = [
  { source: 'Portable Diesel Generator (1 kVA)', dailyCost: 115, noise: 'Loud (>78 dB)', emissions: 'High PM2.5 / NOx', color: '#EF4444' },
  { source: 'Kerosene Pressure Lanterns', dailyCost: 95, noise: 'Quiet', emissions: 'Toxic Fumes / Open Fire', color: '#F97316' },
  { source: 'Lead-Acid Informal Battery', dailyCost: 75, noise: 'Silent', emissions: 'Acid Leakage Risk / Short Life', color: '#EAB308' },
  { source: 'EV-Cycle 1.2 kWh BaaS Unit', dailyCost: 40, noise: 'Completely Silent', emissions: 'Zero Local Emissions', color: '#10B981' },
];
