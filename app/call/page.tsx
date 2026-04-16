'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect, useCallback, Suspense } from 'react';
import { CallFrame } from '@/components/CallFrame';
import { StatusBadge } from '@/components/StatusBadge';

function CallContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const conversationUrl = searchParams.get('conversation_url') ?? '';
  const conversationId = searchParams.get('conversation_id') ?? '';
  const firstName = searchParams.get('first_name') ?? '';
  const vehicle = searchParams.get('vehicle') ?? '';
  const dealershipName = searchParams.get('dealership_name') ?? '';

  const [status, setStatus] = useState<'connecting' | 'live' | 'ended'>('connecting');
  const [elapsed, setElapsed] = useState(0);
  const [dailyError, setDailyError] = useState(false);

  // Timer
  useEffect(() => {
    if (status !== 'live') return;
    const interval = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [status]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleCallEnd = useCallback(
    (booked: boolean) => {
      const params = new URLSearchParams({
        first_name: firstName,
        vehicle,
        booked: booked ? 'true' : 'false',
      });
      router.push(`/confirmation?${params.toString()}`);
    },
    [firstName, vehicle, router]
  );

  const handleStatusChange = useCallback((newStatus: 'connecting' | 'live' | 'ended') => {
    setStatus(newStatus);
  }, []);

  if (!conversationUrl) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-black px-6 text-center">
        <p className="mb-4 text-lg text-[#f8fafc]">No call session found.</p>
        <a href="/" className="text-[#3b82f6] underline">
          Go back
        </a>
      </div>
    );
  }

  if (dailyError) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-black px-6 text-center">
        <p className="mb-2 text-lg text-[#f8fafc]">Having trouble connecting?</p>
        <p className="mb-4 text-sm text-[#94a3b8]">
          Try refreshing the page or call the dealership directly.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="rounded-xl bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1d4ed8]"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-black">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-sm font-medium text-[#94a3b8]">{dealershipName}</span>
        <div className="flex items-center gap-3">
          <StatusBadge status={status} />
          {status === 'live' && (
            <span className="font-mono text-sm text-[#94a3b8]">{formatTime(elapsed)}</span>
          )}
        </div>
      </div>

      {/* Call frame */}
      <div className="relative flex-1">
        {status === 'connecting' && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/80">
            <div className="mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[#2563eb] border-t-transparent" />
            <p className="text-sm text-[#94a3b8]">Connecting to Anna...</p>
          </div>
        )}
        <CallFrame
          conversationUrl={conversationUrl}
          conversationId={conversationId}
          firstName={firstName}
          onCallEnd={handleCallEnd}
          onStatusChange={handleStatusChange}
        />
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="text-xs text-[#64748b]">
          {firstName && <span>{firstName}</span>}
          {vehicle && <span> &middot; {vehicle}</span>}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#64748b]">
          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 1a4.5 4.5 0 0 0-4.5 4.5V9H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-.5V5.5A4.5 4.5 0 0 0 10 1Zm3 8V5.5a3 3 0 1 0-6 0V9h6Z" clipRule="evenodd" />
          </svg>
          Secure &middot; Recorded for Quality
        </div>
      </div>

      {/* Watermark */}
      <div className="pointer-events-none absolute bottom-14 right-4 text-[10px] font-medium tracking-wider text-white/10">
        VOXARIS
      </div>
    </div>
  );
}

export default function CallPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center bg-black">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2563eb] border-t-transparent" />
        </div>
      }
    >
      <CallContent />
    </Suspense>
  );
}
