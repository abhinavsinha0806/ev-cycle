export const DEFAULT_PASSPORT_BASE_URL = 'https://abhinavsinha0806.github.io/ev-cycle/';

/**
 * Resolve the public base URL used inside scannable QR codes so smartphone cameras
 * always land on the live hosted Digital Battery Passport page even during local dev.
 */
function resolvePassportBaseUrl(baseUrl) {
  if (typeof baseUrl === 'string' && baseUrl.trim()) {
    return baseUrl.trim();
  }

  if (
    typeof window !== 'undefined' &&
    window.location &&
    /^https?:$/i.test(window.location.protocol)
  ) {
    const host = (window.location.hostname || '').toLowerCase();
    if (host && host !== 'localhost' && host !== '127.0.0.1' && host !== '0.0.0.0') {
      return `${window.location.origin}${window.location.pathname}`;
    }
  }

  return DEFAULT_PASSPORT_BASE_URL;
}

/**
 * Build a scannable verification URL pointing to the sample Digital Battery Passport page.
 */
export function buildBatteryPassportUrl(pack, baseUrl) {
  const packId = pack?.id || 'EVC-48V-101';
  const rawBase = resolvePassportBaseUrl(baseUrl);
  let cleanBase = rawBase.split('#')[0].split('?')[0];
  if (!cleanBase.endsWith('/') && !/\.html?$/i.test(cleanBase)) {
    cleanBase = `${cleanBase}/`;
  }
  return `${cleanBase}?passport=${encodeURIComponent(packId)}`;
}

/**
 * Build a relative href so desktop clicks open the sample passport on the current host.
 */
export function buildLocalPassportPreviewHref(pack) {
  const packId = pack?.id || 'EVC-48V-101';
  return `?passport=${encodeURIComponent(packId)}`;
}

/**
 * Extract a Digital Battery Passport unit ID from URL search or hash parameters.
 */
export function getPassportIdFromLocation(search = '', hash = '') {
  try {
    const params = new URLSearchParams(search || '');
    const fromQuery = params.get('passport');
    if (fromQuery && fromQuery.trim()) {
      return fromQuery.trim();
    }
  } catch {
    // Ignore malformed query strings and fall through to hash parsing
  }

  const rawHash = String(hash || '').trim();
  if (!rawHash) return null;

  const pathMatch = rawHash.match(/^#?\/?passport\/([^/?#]+)/i);
  if (pathMatch?.[1]) {
    try {
      return decodeURIComponent(pathMatch[1]).trim() || null;
    } catch {
      return pathMatch[1].trim() || null;
    }
  }

  const hashParamMatch = rawHash.match(/passport=([^&#]+)/i);
  if (hashParamMatch?.[1]) {
    try {
      return decodeURIComponent(hashParamMatch[1]).trim() || null;
    } catch {
      return hashParamMatch[1].trim() || null;
    }
  }

  return null;
}

/**
 * Build a compact, human-readable Digital Battery Passport string for inspection & copy.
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
