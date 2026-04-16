'use client';

export function StatusBadge({ status }: { status: 'connecting' | 'live' | 'ended' }) {
  if (status === 'connecting') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-medium text-yellow-400">
        <span className="h-2 w-2 rounded-full bg-yellow-400 animate-pulse" />
        Connecting
      </span>
    );
  }

  if (status === 'live') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
        LIVE
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e293b] px-3 py-1 text-xs font-medium text-[#64748b]">
      <span className="h-2 w-2 rounded-full bg-[#64748b]" />
      Ended
    </span>
  );
}
