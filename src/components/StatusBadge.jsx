import React from 'react';
import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

export default function StatusBadge({ status, isEn = false }) {
  if (status === 'Expired') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-[#FEF2F2] px-2.5 py-1 text-xs font-semibold text-[#B91C1C]">
        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" strokeWidth={2} />
        <span>{isEn ? 'Expired' : 'Expired'}</span>
      </span>
    );
  }
  if (status === 'Hampir Habis') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-200 bg-[#FFFBEB] px-2.5 py-1 text-xs font-semibold text-[#B45309]">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" strokeWidth={2} />
        <span>{isEn ? 'Low Balance' : 'Hampir Habis'}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#047857]">
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" strokeWidth={2} />
      <span>{isEn ? 'Active' : 'Aktif'}</span>
    </span>
  );
}
