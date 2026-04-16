'use client';

import { motion } from 'framer-motion';

interface VehicleCardProps {
  vehicle: string;
  equityEstimate: string;
  dealershipName: string;
  dealershipHours: string;
}

export function VehicleCard({
  vehicle,
  equityEstimate,
  dealershipName,
  dealershipHours,
}: VehicleCardProps) {
  const parsedEquity = Number(equityEstimate);
  const hasEquity = !isNaN(parsedEquity) && parsedEquity > 0;

  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' as const }}
      className="w-full max-w-md overflow-hidden rounded-[20px] p-7"
      style={{
        background: 'rgba(15,23,42,0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      {/* Vehicle name + equity badge */}
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[28px] font-bold leading-tight text-white">{vehicle}</h3>
        {hasEquity && (
          <span className="shrink-0 rounded-full bg-[#16a34a] px-3.5 py-1.5 text-[13px] font-semibold text-white">
            Est. Equity: ${parsedEquity.toLocaleString()}
          </span>
        )}
      </div>

      {/* Divider */}
      <div className="my-5 h-px w-full bg-white/[0.08]" />

      {/* Dealership info */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <svg className="h-4 w-4 shrink-0 text-[#64748b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
          </svg>
          <span className="text-[14px] text-[#64748b]">{dealershipName}</span>
        </div>
        <div className="flex items-center gap-3">
          <svg className="h-4 w-4 shrink-0 text-[#64748b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <span className="text-[14px] text-[#64748b]">{dealershipHours || 'Mon–Sat 9am–7pm'}</span>
        </div>
      </div>
    </motion.div>
  );
}
