// Fleet Telemetry Dataset for Project EV-Cycle
// 50 Deployed 1.2 kWh Second-Life LFP Battery Storage Units

export const FLEET_STATUSES = [
  'Active Discharging',
  'Depot Charging',
  'Swapped / Ready',
  'Diagnostic Inspection',
];

export const STATUS_META = {
  'Active Discharging': {
    shortLabel: 'Discharging',
    pillClass: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    dotClass: 'bg-emerald-500',
  },
  'Depot Charging': {
    shortLabel: 'Charging',
    pillClass: 'bg-blue-50 text-blue-700 border border-blue-200',
    dotClass: 'bg-blue-500',
  },
  'Swapped / Ready': {
    shortLabel: 'Ready',
    pillClass: 'bg-teal-50 text-teal-700 border border-teal-200',
    dotClass: 'bg-teal-500',
  },
  'Diagnostic Inspection': {
    shortLabel: 'Inspection',
    pillClass: 'bg-amber-50 text-amber-700 border border-amber-200',
    dotClass: 'bg-amber-500',
  },
};

export const HUBS = [
  { id: 'all', name: 'All Hubs', city: 'National Network', activeCount: 50 },
  { id: 'delhi', name: 'Delhi Chandni Chowk', city: 'Delhi NCR', activeCount: 20 },
  { id: 'bangalore', name: 'Bangalore Commercial St', city: 'Karnataka', activeCount: 18 },
  { id: 'jaipur', name: 'Jaipur Johari Bazaar', city: 'Rajasthan', activeCount: 12 },
];

export const VENDOR_TYPES = [
  'Night Food Stall',
  'Tea & Snack Kiosk',
  'Textile & Garment Vendor',
  'Evening Florist',
  'Mobile Repair Kiosk',
  'Decentralized Healthcare PHC',
  'Fruit & Juice Cart',
];

const HUB_DISTRIBUTION = [
  { hubId: 'delhi', hubName: 'Delhi Chandni Chowk', count: 20 },
  { hubId: 'bangalore', hubName: 'Bangalore Commercial St', count: 18 },
  { hubId: 'jaipur', hubName: 'Jaipur Johari Bazaar', count: 12 },
];

const VENDOR_NAMES = [
  'Royal Kulfi & Falooda Cart',
  'Chawla Tandoor Corner',
  'Sharma Masala Chai Point',
  'Kavita Evening Florist',
  'Rehman Footwear & Leather Works',
  'Sri Lakshmi Handlooms',
  'Golden Juice & Fruit Center',
  'A1 Smartphone Repair Hub',
  'Gupta Chaat & Snacks',
  'Al-Madina Street Kebab',
  'Deepak Fast Print & Xerox',
  'Primary Health Centre (PHC Solar Vault)',
  'Kaveri Silk Sarees Stall',
  'Balaji Electric Repair Works',
  'Jaipur Blue Pottery Kiosk',
  'Verma Organic Spices Cart',
  'New Bharat Bakery Stand',
  'Anand Sweet House',
  'Sita Ram Chole Bhature Express',
  'Subhash Paan & Refreshment',
];

const ORIGIN_OEMS = [
  'Ather 450X Commercial',
  'Ola S1 Pro Fleet',
  'Mahindra Zor Grand 3W',
  'Yulu Miracle Decomm.',
];

function generate16CellVoltages(nominal) {
  return Array.from({ length: 16 }, (_, i) => {
    const delta = (Math.sin(i * 1.5) * 0.008) + ((i % 3) * 0.002);
    return Number((nominal + delta).toFixed(3));
  });
}

export const BATTERY_FLEET = [];

let unitCounter = 101;
HUB_DISTRIBUTION.forEach(({ hubId, hubName, count }) => {
  for (let i = 0; i < count; i++) {
    const id = `EVC-48V-${unitCounter++}`;
    const vendorIndex = (unitCounter + i) % VENDOR_NAMES.length;
    const vendor = VENDOR_NAMES[vendorIndex];
    const vendorType = VENDOR_TYPES[i % VENDOR_TYPES.length];
    
    // SoH strictly 75.0% - 84.8% per second-life standard
    const soh = Number((75.2 + ((unitCounter * 7) % 94) / 10).toFixed(1));
    
    // SoC realistic operational spread
    const soc = ((unitCounter * 13) % 85) + 12; // 12% to 97%
    
    // Status distribution: ~70% Active, ~20% Charging, ~6% Swapped, ~4% Inspection
    let status = 'Active Discharging';
    if (soc < 20) {
      status = 'Depot Charging';
    } else if (i % 8 === 0) {
      status = 'Swapped / Ready';
    } else if (i === 11) {
      status = 'Diagnostic Inspection';
    }

    // Delta IR: strictly <= 2.0 mOhm EIS standard
    const deltaIR = Number((0.9 + ((i * 3 + unitCounter) % 10) * 0.1).toFixed(2));
    
    // Operating Temperature: 28C - 42C (safe below 55C thermal cutoff)
    const temp = 29 + ((unitCounter * 3) % 14);
    
    // 48V nominal voltage (16 x 3.2V - 3.3V)
    const baseCellV = Number((3.15 + (soc / 100) * 0.22).toFixed(3));
    const cellVoltages = generate16CellVoltages(baseCellV);
    const packVoltage = Number((cellVoltages.reduce((a, b) => a + b, 0)).toFixed(1));
    const currentDraw = status === 'Active Discharging' ? Number((2.8 + (i % 5) * 0.7).toFixed(1)) : 0;
    const cycles = 80 + ((unitCounter * 17) % 460);
    const kwhDelivered = Number((cycles * 1.15).toFixed(1));

    BATTERY_FLEET.push({
      id,
      hubId,
      hubName,
      vendor,
      vendorType,
      soh,
      soc,
      status,
      deltaIR,
      temp,
      packVoltage,
      currentDraw,
      cycles,
      kwhDelivered,
      cellVoltages,
      bmsVersion: 'IS-16893 v2.4 (LFP Smart)',
      chemistry: 'LiFePO4 (LFP Prismatic)',
      thermalThreshold: '55°C Cutoff Active',
      paygToken: 'ACTIVE_TOKEN_UPI_' + (2900 + unitCounter),
      tokenDaysRemaining: 18 - (i % 14),
      dailyOperatingHours: 4.5,
      co2SavedKg: Number((kwhDelivered * 0.76).toFixed(1)),
      lastPingTime: `${(i % 50) + 1}s ago`,
      originOem: ORIGIN_OEMS[(unitCounter + i) % ORIGIN_OEMS.length],
      retirementSoh: Number(Math.min(84.9, soh + 2.4).toFixed(1)),
      eisCertId: `BIS-EIS-2026-${unitCounter}`,
      paygLocked: false
    });
  }
});

// Base 24h curve template for 50 units (national, 300W rated inverter per unit = 15.0 kW max ceiling)
export const BASE_HOURLY_CURVE = [
  { hour: '06:00', kw: 0.6, solarGen: 0.4, label: 'Early Morning' },
  { hour: '08:00', kw: 1.1, solarGen: 2.6, label: 'Morning Setup' },
  { hour: '10:00', kw: 1.8, solarGen: 7.8, label: 'Depot Solar Charging' },
  { hour: '12:00', kw: 2.2, solarGen: 11.5, label: 'Peak Solar Gen' },
  { hour: '14:00', kw: 2.6, solarGen: 9.4, label: 'Afternoon Fleet Swapping' },
  { hour: '16:00', kw: 4.8, solarGen: 4.2, label: 'Evening Market Setup' },
  { hour: '18:00', kw: 10.6, solarGen: 0.7, label: 'Peak Night Stalls' },
  { hour: '20:00', kw: 12.4, solarGen: 0.0, label: 'High Market Demand' },
  { hour: '22:00', kw: 10.2, solarGen: 0.0, label: 'Closing Stalls' },
  { hour: '00:00', kw: 3.1, solarGen: 0.0, label: 'Late Night Takedown' },
  { hour: '02:00', kw: 0.8, solarGen: 0.0, label: 'Overnight Depot Grid Charge' },
  { hour: '04:00', kw: 0.5, solarGen: 0.0, label: 'Standby' },
];

// Helper aggregation metrics supporting multi-dimensional slicing
export function getFleetSummary(selectedHubId = 'all', selectedStatus = 'all', searchQuery = '', packs = BATTERY_FLEET) {
  let filtered = packs;

  // 1. Hub Filter
  if (selectedHubId && selectedHubId !== 'all') {
    filtered = filtered.filter(p => p.hubId === selectedHubId);
  }

  // 2. Status Filter
  if (selectedStatus && selectedStatus !== 'all') {
    filtered = filtered.filter(p => p.status === selectedStatus);
  }

  // 3. Search Query Filter
  if (searchQuery && searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(p => 
      p.id.toLowerCase().includes(q) ||
      p.vendor.toLowerCase().includes(q) ||
      p.hubName.toLowerCase().includes(q) ||
      p.vendorType.toLowerCase().includes(q)
    );
  }

  const total = filtered.length;
  const active = filtered.filter(p => p.status === 'Active Discharging').length;
  const charging = filtered.filter(p => p.status === 'Depot Charging').length;
  const ready = filtered.filter(p => p.status === 'Swapped / Ready').length;
  const inspection = filtered.filter(p => p.status === 'Diagnostic Inspection').length;

  const avgSoH = total > 0 
    ? Number((filtered.reduce((sum, p) => sum + p.soh, 0) / total).toFixed(1))
    : 0;

  const avgSoC = total > 0
    ? Math.round(filtered.reduce((sum, p) => sum + p.soc, 0) / total)
    : 0;

  const avgDeltaIR = total > 0
    ? Number((filtered.reduce((sum, p) => sum + p.deltaIR, 0) / total).toFixed(2))
    : 0;

  const totalKwh = Math.round(filtered.reduce((sum, p) => sum + p.kwhDelivered, 0));
  const totalCo2Saved = Math.round(filtered.reduce((sum, p) => sum + p.co2SavedKg, 0));

  // Dynamically scale 24h curve proportional to filtered units
  const scaleRatio = total / 50;
  const scaledDischargeCurve = BASE_HOURLY_CURVE.map(point => ({
    ...point,
    kw: Number((point.kw * scaleRatio).toFixed(1)),
    solarGen: Number((point.solarGen * scaleRatio).toFixed(1)),
  }));

  return {
    total,
    active,
    charging,
    ready,
    inspection,
    avgSoH,
    avgSoC,
    avgDeltaIR,
    totalKwh,
    totalCo2Saved,
    scaledDischargeCurve,
    filteredPacks: filtered
  };
}
