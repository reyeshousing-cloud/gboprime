import { User } from 'lucide-react';
import { COMPANY } from '../data/company';

export function DirectorPortrait({ className = '' }) {
  return (
    <div
      className={`relative overflow-hidden rounded-sm bg-gradient-to-br from-[#071B42] via-[#0A2455] to-[#10326E] flex flex-col items-center justify-center text-center p-8 border border-[#F8B900]/30 ${className}`}
      role="img"
      aria-label={`Official portrait placeholder for ${COMPANY.managingDirector}`}
    >
      {/* Subtle architectural blueprint corner hairlines */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#F8B900]/60" aria-hidden="true" />
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#F8B900]/60" aria-hidden="true" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#F8B900]/60" aria-hidden="true" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#F8B900]/60" aria-hidden="true" />

      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/10 border-2 border-[#F8B900] flex items-center justify-center mb-5 text-[#FFC928]">
        <User className="w-12 h-12 sm:w-14 sm:h-14 stroke-[1.5]" aria-hidden="true" />
      </div>

      <span className="font-display font-bold text-white text-lg tracking-wide">
        GBO
      </span>
      <span className="text-xs text-slate-300 tracking-wider uppercase mt-1">
        Official Portrait Pending
      </span>
      <span className="mt-4 inline-block px-3 py-1 bg-[#F8B900] text-[#071B42] font-display font-bold text-[11px] tracking-wider uppercase rounded-sm tabular-nums">
        {COMPANY.rcNumber}
      </span>
    </div>
  );
}
