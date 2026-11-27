import React, { useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { QrCode, ShieldCheck, Copy, Check, Eye, EyeOff, ExternalLink } from 'lucide-react';
import {
  buildBatteryPassportPayload,
  buildBatteryPassportUrl,
  buildLocalPassportPreviewHref,
} from '../utils/batteryPassport';

export default function BatteryPassportQr({ pack, compact = false }) {
  const [showPayload, setShowPayload] = useState(false);
  const [copied, setCopied] = useState(false);

  const payload = useMemo(() => buildBatteryPassportPayload(pack), [pack]);
  const passportUrl = useMemo(() => buildBatteryPassportUrl(pack), [pack]);
  const previewHref = useMemo(() => buildLocalPassportPreviewHref(pack), [pack]);

  const qrSvg = useMemo(() => {
    const qr = QRCode.create(passportUrl, { errorCorrectionLevel: 'M' });
    const size = qr.modules.size;
    const data = qr.modules.data;
    const margin = 2;
    const total = size + margin * 2;
    const commands = [];

    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        if (data[row * size + col]) {
          commands.push(`M${col + margin},${row + margin}h1v1h-1z`);
        }
      }
    }

    return {
      viewBox: `0 0 ${total} ${total}`,
      path: commands.join(''),
    };
  }, [passportUrl]);

  if (!pack) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(passportUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (compact) {
    return (
      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
        <a
          href={previewHref}
          target="_blank"
          rel="noopener noreferrer"
          title="Open Sample Digital Battery Passport Page"
          className="p-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs shrink-0 hover:border-emerald-400 hover:shadow-sm transition-all"
        >
          <svg
            viewBox={qrSvg.viewBox}
            className="w-20 h-20 block"
            shapeRendering="crispEdges"
            role="img"
            aria-label={`Scannable QR Digital Battery Passport for ${pack.id}`}
          >
            <rect width="100%" height="100%" fill="#FFFFFF" />
            <path d={qrSvg.path} fill="#0F172A" />
          </svg>
        </a>

        <div className="min-w-0 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-800">
            <QrCode className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">Scannable QR Passport</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-snug">
            Scan with any phone camera to open this unit&apos;s sample Digital Battery Passport verification page.
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
              <ShieldCheck className="w-3 h-3" /> {pack.eisCertId}
            </div>
            <a
              href={previewHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-white border border-emerald-200 hover:bg-emerald-50 px-2 py-0.5 rounded-md transition-colors"
            >
              <ExternalLink className="w-3 h-3" /> Open Sample Page
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
        <a
          href={previewHref}
          target="_blank"
          rel="noopener noreferrer"
          title="Open Sample Digital Battery Passport Page"
          className="p-2.5 rounded-2xl bg-white border border-slate-200 shadow-sm shrink-0 hover:border-emerald-400 hover:shadow-md transition-all"
        >
          <svg
            viewBox={qrSvg.viewBox}
            className="w-36 h-36 block"
            shapeRendering="crispEdges"
            role="img"
            aria-label={`Scannable QR Digital Battery Passport for ${pack.id}`}
          >
            <rect width="100%" height="100%" fill="#FFFFFF" />
            <path d={qrSvg.path} fill="#0F172A" />
          </svg>
        </a>

        <div className="flex-1 min-w-0 space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
            <ShieldCheck className="w-3 h-3" /> BIS IS 16893 Verified Passport
          </div>
          <div>
            <div className="font-mono text-sm font-black text-slate-900">{pack.id}</div>
            <div className="text-xs font-semibold text-slate-600 truncate">{pack.vendor}</div>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Scan with any phone camera to open the live sample Digital Battery Passport page with OEM origin, SoH cascade, and EIS certification.
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
            <a
              href={previewHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-[11px] font-semibold text-white transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              Open Sample Page
            </a>
            <button
              type="button"
              onClick={() => setShowPayload(prev => !prev)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 transition-colors"
            >
              {showPayload ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
              {showPayload ? 'Hide Payload' : 'View Payload'}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-emerald-50 text-[11px] font-semibold text-emerald-700 transition-colors"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copied ? 'Link Copied!' : 'Copy Link'}
            </button>
          </div>
        </div>
      </div>

      {showPayload && (
        <pre className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-[11px] font-mono overflow-x-auto leading-relaxed">
          {`URL: ${passportUrl}\n\n${payload}`}
        </pre>
      )}
    </div>
  );
}
