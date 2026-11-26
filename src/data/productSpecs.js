// Verified physical specifications and rollout milestones
// Directly sourced from EV_Cycle_Project_Report.md (Sections 2, 3, 6, 7 & Tables 2, 3, 4)

export const HARDWARE_HOTSPOTS = [
  {
    id: 'cells',
    number: '01',
    title: '16S Prismatic LFP Cell Array',
    subtitle: '48V Nominal • 25Ah (1.2 kWh Usable)',
    bomCost: '₹2,100',
    bomShare: '32.3%',
    keyMetric: '270°C Thermal Safe',
    whyItMatters:
      'Retired EV cells still retain 75%–85% capacity. By standardizing on Lithium Iron Phosphate (LFP) with zero cobalt or nickel, the pack safely survives 45°C unshaded Indian summer streets for 5–8 more years.',
    standard: 'ΔIR ≤ 2.0 mΩ EIS Screened • 75%–85% SoH',
    summary:
      'Harvested from decommissioned commercial 2W/3W EV packs and matched via 4-minute automated EIS impedance binning.',
    specs: [
      'Chemistry: LiFePO4 (0% Cobalt / Nickel — zero conflict minerals)',
      'Thermal Runaway Threshold: >270°C (vs 210°C for legacy NMC)',
      'Stationary Lifespan: 2,500–3,500 cycles (5–8 additional years)',
    ],
    svgX: 244,
    svgY: 168,
  },
  {
    id: 'liner',
    number: '02',
    title: 'Phase-Change Flame-Retardant Liner',
    subtitle: 'Passive Thermal Buffering Sleeve',
    bomCost: 'Included',
    bomShare: 'In Assy',
    keyMetric: '45°C Ambient Rated',
    whyItMatters:
      'Absorbs localized heat spikes without noisy cooling fans that clog with street dust or draw parasitic battery power.',
    standard: 'Zero-Propagation Thermal Barrier',
    summary:
      'Wraps the 16S prismatic cell bank in a non-combustible phase-change composite sleeve engineered for outdoor markets.',
    specs: [
      'Absorbs latent heat spikes to prevent cell-to-cell thermal propagation',
      'Zero moving fan parts—immune to roadside dust, grease, and soot',
      'Maintains uniform pack temperature well below the 55°C cutoff ceiling',
    ],
    svgX: 112,
    svgY: 146,
  },
  {
    id: 'bms',
    number: '03',
    title: 'Smart Active-Balancing BMS + 4G IoT',
    subtitle: 'IS 16893 & IS 16046 Safety Controller',
    bomCost: '₹1,500',
    bomShare: '23.1%',
    keyMetric: '55°C Dual Cutoff',
    whyItMatters:
      'Acts as both safety watchdog and anti-theft lock: balances all 16 cells within 25 mV, cuts power at 55°C, and disables 230V output over 4G if daily UPI tokens expire.',
    standard: 'ΔV < 25 mV Balancing • BIS IS 16893',
    summary:
      'Monitors every series cell in real time, enforces dual NTC thermal cutoffs, tracks GPS geofencing, and binds the Digital Battery Passport.',
    specs: [
      'Remote 4G IoT PAYG relay cuts output to 0V on delinquent or stolen units',
      'Active cell balancing maintains ΔV < 25 mV across all 16 series cells',
      'Dual redundant 55°C thermal sensors trigger instant hardware MOSFET trip',
    ],
    svgX: 142,
    svgY: 100,
  },
  {
    id: 'inverter',
    number: '04',
    title: '300W Pure Sine-Wave Inverter & Ports',
    subtitle: '230V AC • 12V DC • 5V USB Output Panel',
    bomCost: '₹1,600',
    bomShare: '24.6%',
    keyMetric: '300W Pure Sine',
    whyItMatters:
      'Delivers clean household-grade 230V electricity with zero exhaust or 78 dB engine clatter—safe for sensitive digital UPI soundboxes, LEDs, fans, and rural PHC coolers.',
    standard: '300W Continuous • Overload Auto-Trip',
    summary:
      'Converts the 48V LFP DC bus into clean pure sine-wave 230V AC alongside regulated 12V DC and dual USB outlets.',
    specs: [
      '1× 230V AC universal 3-pin pure sine socket (flicker-free LED & fan drive)',
      '1× 12V DC regulated output + 2× 5V USB ports for UPI POS & phones',
      'Completely silent (0 dB) with instant auto-trip above 300W continuous load',
    ],
    svgX: 534,
    svgY: 184,
  },
  {
    id: 'enclosure',
    number: '05',
    title: 'IP65 Rugged Aluminum Enclosure',
    subtitle: '12 kg Portable Frame • Quick-Swap Latch',
    bomCost: '₹1,300',
    bomShare: '20.0%',
    keyMetric: '12 kg • IP65',
    whyItMatters:
      'Light enough for any vendor to carry by hand during 2-minute depot swaps, yet sealed against monsoon rain, street dust, and tampering.',
    standard: 'IP65 Dust & Monsoon Rain Sealed',
    summary:
      'Extruded aluminum frame integrating ergonomic top carry handle, tamper-evident fasteners, and EIS QA certification.',
    specs: [
      'Total deployable pack weight of 12 kg—half the weight of diesel gens + cans',
      'IP65 weather sealing protects electronics in open-air monsoon markets',
      'Quick-release terminal bay enables <2-minute depot charging swaps',
    ],
    svgX: 542,
    svgY: 78,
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
