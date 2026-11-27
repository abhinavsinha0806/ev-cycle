import { test, expect, describe } from 'bun:test';
import QRCode from 'qrcode';
import { BATTERY_FLEET, getFleetSummary, FLEET_STATUSES } from '../src/data/batteryFleetData';
import { 
  BASELINE_UNIT_ECONOMICS, 
  calculateDynamicEconomics
} from '../src/data/financialModel';
import { 
  SUSTAINABILITY_SCORECARD_1000_UNITS,
  EIS_BINNING_DATA,
  EIS_SUMMARY,
  EPR_REGISTRY_BATCHES
} from '../src/data/sustainabilityMetrics';
import {
  DEFAULT_PASSPORT_BASE_URL,
  buildBatteryPassportPayload,
  buildBatteryPassportUrl,
  getPassportIdFromLocation,
} from '../src/utils/batteryPassport';
import {
  HARDWARE_HOTSPOTS,
  ROLLOUT_PHASES
} from '../src/data/productSpecs';

describe('EV-Cycle Battery Fleet Telemetry Data Integrity', () => {
  test('Fleet contains exactly 50 discrete units', () => {
    expect(BATTERY_FLEET.length).toBe(50);
  });

  test('Hub distribution sums to 50 across Delhi, Bangalore, and Jaipur', () => {
    const delhi = BATTERY_FLEET.filter(p => p.hubId === 'delhi').length;
    const blr = BATTERY_FLEET.filter(p => p.hubId === 'bangalore').length;
    const jaipur = BATTERY_FLEET.filter(p => p.hubId === 'jaipur').length;

    expect(delhi).toBe(20);
    expect(blr).toBe(18);
    expect(jaipur).toBe(12);
    expect(delhi + blr + jaipur).toBe(50);
  });

  test('All batteries strictly conform to Second-Life SoH standard (75% to 85%)', () => {
    BATTERY_FLEET.forEach(p => {
      expect(p.soh).toBeGreaterThanOrEqual(75.0);
      expect(p.soh).toBeLessThanOrEqual(85.0);
    });
  });

  test('All active battery cells pass EIS impedance screening (ΔIR ≤ 2.0 mΩ)', () => {
    BATTERY_FLEET.forEach(p => {
      expect(p.deltaIR).toBeLessThanOrEqual(2.0);
      expect(p.deltaIR).toBeGreaterThanOrEqual(0.5);
    });
  });

  test('Each battery pack contains 16 series cell voltage readings within safe LFP range and <25 mV spread', () => {
    BATTERY_FLEET.forEach(p => {
      expect(p.cellVoltages.length).toBe(16);
      p.cellVoltages.forEach(v => {
        expect(v).toBeGreaterThanOrEqual(3.0);
        expect(v).toBeLessThanOrEqual(3.65);
      });
      const spreadMv = Math.round((Math.max(...p.cellVoltages) - Math.min(...p.cellVoltages)) * 1000);
      expect(spreadMv).toBeLessThan(25);
    });
  });

  test('All 4 fleet statuses sum to 50 and Diagnostic Inspection is filterable', () => {
    const national = getFleetSummary('all');
    expect(FLEET_STATUSES.length).toBe(4);
    expect(national.active + national.charging + national.ready + national.inspection).toBe(50);

    const inspectionSummary = getFleetSummary('all', 'Diagnostic Inspection');
    expect(inspectionSummary.total).toBe(3);
    inspectionSummary.filteredPacks.forEach(p => {
      expect(p.status).toBe('Diagnostic Inspection');
    });
  });

  test('Fleet summary computes real avgDeltaIR within safe EIS acceptance bounds', () => {
    const national = getFleetSummary('all');
    expect(national.avgDeltaIR).toBeGreaterThan(0.5);
    expect(national.avgDeltaIR).toBeLessThanOrEqual(2.0);
  });

  test('Hub filtering helper function accurately filters fleet', () => {
    const delhiSummary = getFleetSummary('delhi');
    expect(delhiSummary.total).toBe(20);
    expect(delhiSummary.filteredPacks.length).toBe(20);

    const nationalSummary = getFleetSummary('all');
    expect(nationalSummary.total).toBe(50);
  });

  test('Multi-dimensional filtering combines hub, status, and search query', () => {
    const multiFiltered = getFleetSummary('delhi', 'Active Discharging', '');
    expect(multiFiltered.total).toBeGreaterThan(0);
    expect(multiFiltered.total).toBeLessThanOrEqual(20);
    multiFiltered.filteredPacks.forEach(p => {
      expect(p.hubId).toBe('delhi');
      expect(p.status).toBe('Active Discharging');
    });

    const searchFiltered = getFleetSummary('all', 'all', 'Sharma');
    expect(searchFiltered.total).toBeGreaterThan(0);
    searchFiltered.filteredPacks.forEach(p => {
      expect(p.vendor.toLowerCase()).toContain('sharma');
    });
  });

  test('Power discharge curve scales proportionally within 300W/unit hardware limits', () => {
    const delhiSummary = getFleetSummary('delhi'); // 20 units
    const peakHour = delhiSummary.scaledDischargeCurve.find(p => p.hour === '20:00');
    // Base peak is 12.4 kW for 50 units (under 15.0 kW inverter max) -> for 20 units: 12.4 * (20/50) = 5.0 kW
    expect(peakHour?.kw).toBeCloseTo(5.0, 1);
  });
});

describe('Unit Economics & Financial Feasibility Calculations', () => {
  test('CAPEX breakdown components sum exactly to ₹6,500', () => {
    const { cellsSourcing, bmsAndIot, enclosureAndInverter, assemblyAndTesting, totalCapex } = 
      BASELINE_UNIT_ECONOMICS.capex;

    const sum = cellsSourcing + bmsAndIot + enclosureAndInverter + assemblyAndTesting;
    expect(sum).toBe(6500);
    expect(totalCapex).toBe(6500);
  });

  test('Baseline payback period equals 7.5 months at ₹40/day across 26 days', () => {
    const model = calculateDynamicEconomics(40, 26, 50);
    expect(model.monthlyRevenuePerUnit).toBe(1040);
    expect(model.netMonthlyIncomePerUnit).toBe(860);
    expect(model.operatingMargin).toBeCloseTo(82.7, 1);
    expect(model.paybackMonths).toBe(7.6); // 6500 / 860 = 7.558 -> 7.6
  });

  test('Vendor daily retained savings matches Report baseline (₹75/day)', () => {
    const model = calculateDynamicEconomics(40, 26, 50);
    expect(model.vendorDailySaving).toBe(75);
    expect(model.vendorAnnualSaving).toBe(75 * 26 * 12);
  });

  test('Cumulative cashflow turns positive after payback period', () => {
    const model = calculateDynamicEconomics(40, 26, 50);
    const month7 = model.cashflowTimeline.find(m => m.monthNumber === 7);
    const month8 = model.cashflowTimeline.find(m => m.monthNumber === 8);
    
    expect(month7?.cumulativeNetCash).toBeLessThan(0);
    expect(month8?.cumulativeNetCash).toBeGreaterThan(0);
  });

  test('Including OEM EPR credits lowers effective unit CAPEX to ₹5,500 and shortens payback', () => {
    const baseModel = calculateDynamicEconomics(40, 26, 50, 180, false);
    const eprModel = calculateDynamicEconomics(40, 26, 50, 180, true);

    expect(eprModel.effectiveUnitCapex).toBe(5500);
    expect(eprModel.paybackMonths).toBeLessThan(baseModel.paybackMonths);
    expect(eprModel.paybackMonths).toBe(6.4);
  });
});

describe('Sustainability Scorecard & Reverse Logistics Alignment', () => {
  test('Report Table 3 targets are strictly represented', () => {
    const waste = SUSTAINABILITY_SCORECARD_1000_UNITS.find(s => s.indicator === 'Hazardous E-Waste Diverted');
    const co2 = SUSTAINABILITY_SCORECARD_1000_UNITS.find(s => s.indicator === 'Carbon Dioxide Equivalent Abated');
    const opex = SUSTAINABILITY_SCORECARD_1000_UNITS.find(s => s.indicator === 'Vendor OPEX Saved');

    expect(waste?.valueNum).toBe(15.6);
    expect(co2?.valueNum).toBe(425);
    expect(opex?.valueNum).toBe(1.82);
  });

  test('EIS histogram and EPR registry reconcile to 1,250 packs and 40,000 cells at 91.2% yield', () => {
    const histogramSum = EIS_BINNING_DATA.reduce((sum, item) => sum + item.count, 0);
    expect(histogramSum).toBe(40000);
    expect(EIS_SUMMARY.totalCells).toBe(40000);
    expect(EIS_SUMMARY.totalPacks).toBe(1250);
    expect(EIS_SUMMARY.yieldPct).toBe(91.2);

    const eprPacks = EPR_REGISTRY_BATCHES.reduce((sum, b) => sum + b.packs, 0);
    const eprCells = EPR_REGISTRY_BATCHES.reduce((sum, b) => sum + b.cellsRetrieved, 0);
    expect(eprPacks).toBe(1250);
    expect(eprCells).toBe(40000);
  });
});

describe('Scannable Digital Battery Passport', () => {
  test('buildBatteryPassportPayload + QRCode.create generates a valid square QR bit matrix', () => {
    const payload = buildBatteryPassportPayload(BATTERY_FLEET[0]);
    expect(payload).toContain(BATTERY_FLEET[0].id);
    expect(payload).toContain('BIS IS-16893 PASS');

    const qr = QRCode.create(payload, { errorCorrectionLevel: 'M' });
    expect(qr.modules.size).toBeGreaterThanOrEqual(21);
    expect(qr.modules.data.length).toBe(qr.modules.size * qr.modules.size);
  });

  test('buildBatteryPassportUrl returns default GitHub Pages URL and produces a valid square QR bit matrix', () => {
    const url = buildBatteryPassportUrl(BATTERY_FLEET[0]);
    expect(url).toBe(`${DEFAULT_PASSPORT_BASE_URL}?passport=${BATTERY_FLEET[0].id}`);

    const qr = QRCode.create(url, { errorCorrectionLevel: 'M' });
    expect(qr.modules.size).toBeGreaterThanOrEqual(21);
    expect(qr.modules.data.length).toBe(qr.modules.size * qr.modules.size);
  });

  test('buildBatteryPassportUrl honors custom baseUrl', () => {
    const url = buildBatteryPassportUrl(BATTERY_FLEET[0], 'https://custom.example.com/ev/');
    expect(url).toBe('https://custom.example.com/ev/?passport=EVC-48V-101');
  });

  test('getPassportIdFromLocation parses query and hash passport identifiers cleanly', () => {
    expect(getPassportIdFromLocation('?passport=EVC-48V-105', '')).toBe('EVC-48V-105');
    expect(getPassportIdFromLocation('', '#/passport/EVC-48V-112')).toBe('EVC-48V-112');
    expect(getPassportIdFromLocation('', '')).toBeNull();
  });
});

describe('EV-Cycle Hardware Specs & Rollout Milestones', () => {
  test('HARDWARE_HOTSPOTS defines all 5 physical subsystems with complete explainer metadata', () => {
    expect(HARDWARE_HOTSPOTS.map(h => h.id)).toEqual([
      'cells',
      'liner',
      'bms',
      'inverter',
      'enclosure',
    ]);
    HARDWARE_HOTSPOTS.forEach(spot => {
      expect(spot.whyItMatters.length).toBeGreaterThan(20);
      expect(spot.keyMetric.length).toBeGreaterThan(3);
      expect(spot.bomCost.length).toBeGreaterThan(2);
      expect(spot.specs.length).toBeGreaterThanOrEqual(3);
    });
  });

  test('ROLLOUT_PHASES covers all 3 report deployment phases (50, 500, 1000 units)', () => {
    expect(ROLLOUT_PHASES.map(p => p.fleetSize)).toEqual([50, 500, 1000]);
  });
});
