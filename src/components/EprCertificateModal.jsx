import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Printer, ShieldCheck, CheckCircle2, Building2 } from 'lucide-react';

export default function EprCertificateModal({ batch, onClose }) {
  useEffect(() => {
    if (!batch) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [batch, onClose]);

  if (!batch) return null;

  const totalFee = batch.packs * batch.feeRatePerPack;

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-start sm:items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl my-auto bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="epr-cert-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                Central Pollution Control Board (CPCB) • BWMR 2022
              </div>
              <h3 id="epr-cert-title" className="text-sm font-bold tracking-tight">
                Extended Producer Responsibility (EPR) Refurbishment Certificate
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close EPR certificate"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Body */}
        <div className="p-6 space-y-5">
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                CPCB Registration &amp; Certificate No.
              </div>
              <div className="font-mono text-lg font-black text-slate-900 mt-0.5">
                {batch.certNumber}
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                Batch ID: <span className="font-mono font-semibold">{batch.batchId}</span> • Issued {batch.approvalDate}
              </div>
            </div>

            <div className="px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-center shrink-0">
              <div className="text-[10px] font-bold uppercase text-emerald-700">EPR Credits Issued</div>
              <div className="text-xl font-black text-emerald-700">+{batch.creditsIssued}</div>
            </div>
          </div>

          {/* Chain of Custody Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="text-[10px] font-bold uppercase text-slate-400">Decommissioning EV OEM</div>
              <div className="font-bold text-slate-900 mt-1 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                {batch.oem}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="text-[10px] font-bold uppercase text-slate-400">Diagnostic Intake Hub</div>
              <div className="font-bold text-slate-900 mt-1">{batch.facilityHub}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="text-[10px] font-bold uppercase text-slate-400">Feedstock &amp; Cell Volume</div>
              <div className="font-bold text-slate-900 mt-1">
                {batch.packs} Retired Packs ({batch.cellsRetrieved.toLocaleString()} Cells)
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="text-[10px] font-bold uppercase text-slate-400">Closed-Loop Recycler Partner</div>
              <div className="font-bold text-slate-900 mt-1">{batch.recyclerPartner}</div>
            </div>
          </div>

          {/* Chain-of-Custody Verification Strip */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Verified BWMR 2022 Chain of Custody
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>EIS Impedance Screened (ΔIR ≤ 2.0 mΩ)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>BIS IS 16893 / IS 16046 Pack Certified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Digital Battery Passports Bound to Fleet</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>
                  B2B Compliance Fee: <strong>₹{totalFee.toLocaleString()}</strong> (₹{batch.feeRatePerPack}/pack)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <span className="text-[11px] font-mono text-slate-500">
            Status: <strong className="text-emerald-700">{batch.cpcbStatus}</strong>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print?.()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
