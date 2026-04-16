'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { ConfirmationCard } from '@/components/ConfirmationCard';

function ConfirmationContent() {
  const searchParams = useSearchParams();

  const firstName = searchParams.get('first_name') ?? 'there';
  const vehicle = searchParams.get('vehicle') ?? 'your vehicle';
  const booked = searchParams.get('booked') === 'true';

  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center justify-center bg-[#0a0f1e] px-6 py-20">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: booked
              ? 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(22, 163, 106, 0.15) 0%, transparent 70%)'
              : 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(37, 99, 235, 0.1) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10">
        <ConfirmationCard firstName={firstName} vehicle={vehicle} booked={booked} />
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-12 text-center text-xs text-[#64748b]">
        Powered by Voxaris &middot; AI Video Appraisal
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center bg-[#0a0f1e]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2563eb] border-t-transparent" />
        </div>
      }
    >
      <ConfirmationContent />
    </Suspense>
  );
}
