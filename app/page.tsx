'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, Suspense } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { toast } from 'sonner';

function LandingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const firstName = searchParams.get('first_name') ?? 'there';
  const vehicle = searchParams.get('vehicle') ?? 'your vehicle';
  const dealershipName = searchParams.get('dealership_name') ?? 'the dealership';
  const dealershipAddress = searchParams.get('dealership_address') ?? '';
  const dealershipHours = searchParams.get('dealership_hours') ?? '';
  const equityEstimate = searchParams.get('equity_estimate') ?? '';
  const qrScanId = searchParams.get('qr_scan_id') ?? '';
  const scanTimestamp = searchParams.get('scan_timestamp') ?? '';

  const startCall = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/tavus/create-conversation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: firstName,
          vehicle,
          dealership_name: dealershipName,
          dealership_address: dealershipAddress,
          dealership_hours: dealershipHours,
          equity_estimate: equityEstimate,
          qr_scan_id: qrScanId,
          scan_timestamp: scanTimestamp,
        }),
      });

      const data = await res.json();

      if (!data.success || !data.conversation_url) {
        throw new Error(data.error ?? 'Failed to start call');
      }

      const params = new URLSearchParams({
        conversation_url: data.conversation_url,
        conversation_id: data.conversation_id,
        first_name: firstName,
        vehicle,
        dealership_name: dealershipName,
      });

      router.push(`/call?${params.toString()}`);
    } catch (err) {
      console.error('startCall error:', err);
      toast.error('Something went wrong — please try again.');
      setLoading(false);
    }
  };

  return (
    <>
      {/* Navbar — Genesis-inspired floating nav */}
      <header className="fixed top-0 z-50 w-full">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-12">
          {/* Left: Voxaris logo */}
          <img
            src="/voxaris-logo.png"
            alt="Voxaris AI"
            className="h-6 w-auto opacity-90 sm:h-7"
          />

          {/* Right: Dealership brand */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden flex-col text-right sm:flex">
              <span className="mb-0.5 text-[10px] font-light uppercase tracking-widest text-[#64748b]">
                VIP Buyback Center
              </span>
              <span className="text-sm font-medium tracking-wide text-white/90">{dealershipName}</span>
            </div>
            <img
              src="/hyundai-logo.svg"
              alt="Hyundai"
              className="h-9 w-9 rounded-full border border-white/20 bg-white/5 object-contain p-1 backdrop-blur-sm"
            />
          </div>
        </div>
      </header>

      <HeroSection
        firstName={firstName}
        vehicle={vehicle}
        equityEstimate={equityEstimate}
        dealershipName={dealershipName}
        dealershipHours={dealershipHours}
        onStartCall={startCall}
        loading={loading}
      />

      {/* Footer */}
      <footer className="relative z-50 w-full border-t border-white/[0.04] bg-[#0a0f1e]/50 backdrop-blur-md">
        <div className="mx-auto max-w-[1440px] px-6 py-6 text-center">
          <p className="text-xs font-light uppercase tracking-[0.15em] text-[#64748b]">
            Powered by <span className="font-medium text-white/70">Voxaris</span>
            <span className="mx-2 opacity-50">&middot;</span>
            AI Video Appraisal Technology
          </p>
        </div>
      </footer>
    </>
  );
}

export default function LandingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center bg-[#0a0f1e]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2563eb] border-t-transparent" />
        </div>
      }
    >
      <LandingContent />
    </Suspense>
  );
}
