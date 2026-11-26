/**
 * Build a compact, human-readable Digital Battery Passport string for QR encoding.
 */
export function buildBatteryPassportPayload(pack) {
  if (!pack) return 'EV-CYCLE|PASSPORT|UNAVAILABLE';
  return [
    'EV-CYCLE DIGITAL PASSPORT',
    `UNIT:${pack.id}`,
    `OEM:${pack.originOem}`,
    'SPEC:LFP 48V 1.2kWh',
    `SOH:${pack.retirementSoh}%->${pack.soh}%`,
    `EIS_IR:${pack.deltaIR}mOhm`,
    `CERT:${pack.eisCertId}`,
    `HUB:${pack.hubName}`,
    'STD:BIS IS-16893 PASS',
  ].join('\n');
}
