'use client';

import { motion } from 'framer-motion';
import { VehicleCard } from './VehicleCard';

interface HeroSectionProps {
  firstName: string;
  vehicle: string;
  equityEstimate: string;
  dealershipName: string;
  dealershipHours: string;
  onStartCall: () => void;
  loading: boolean;
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export function HeroSection({
  firstName,
  vehicle,
  equityEstimate,
  dealershipName,
  dealershipHours,
  onStartCall,
  loading,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden">
      {/* Hero background image — Tucson on rain-slicked city street */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/bg-hero.jpg)', filter: 'brightness(0.2)' }}
      />
      {/* Gradient overlay for depth */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 50% 100%, rgba(0,44,95,0.45) 0%, transparent 70%),
            linear-gradient(to right, rgba(10,15,30,0.85) 0%, rgba(10,15,30,0.4) 60%, rgba(10,15,30,0.7) 100%)
          `,
        }}
      />

      {/* Content grid */}
      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 pt-[60px] pb-16 md:px-12 md:pt-[80px] lg:grid-cols-2 lg:gap-16 lg:min-h-[100dvh]">
        {/* Left — text */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start"
        >
          {/* Eyebrow */}
          <motion.p
            variants={fadeUp}
            className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#94a3b8]"
          >
            VIP Buyback Offer &middot; Personalized For You
          </motion.p>

          {/* H1 */}
          <motion.h1
            variants={fadeUp}
            className="text-[36px] font-extrabold leading-[1.1] tracking-tight text-white md:text-[52px]"
          >
            Hi {firstName},
            <br />
            <span className="text-[#2563eb]">{vehicle}</span>
            <br />
            is in demand.
          </motion.h1>

          {/* Subhead */}
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-[480px] text-[17px] font-normal leading-[1.6] text-[#94a3b8]"
          >
            Market demand for your {vehicle} is at a seasonal high. Speak with
            Anna, our AI appraisal specialist, to find out what your vehicle is
            worth today.
          </motion.p>

          {/* CTA — left-aligned, fit-content on desktop */}
          <motion.div variants={fadeUp} className="mt-8 w-full lg:w-auto">
            <div className="relative w-full lg:w-auto">
              {!loading && (
                <div className="pointer-events-none absolute inset-0 animate-cta-pulse rounded-[14px] border-2 border-[#2563eb]" />
              )}
              <button
                onClick={onStartCall}
                disabled={loading}
                className="flex h-[56px] w-full items-center justify-center gap-3 rounded-[14px] bg-[#2563eb] px-8 text-[16px] font-bold text-white transition-colors hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-60 lg:w-auto"
                style={{ boxShadow: '0 0 40px rgba(37,99,235,0.3)' }}
                aria-label="Start a free AI video appraisal for your vehicle"
              >
                {loading ? (
                  <>
                    <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Starting...
                  </>
                ) : (
                  <>
                    <span aria-hidden="true">🎥</span>
                    Start My Free Appraisal
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Right — Vehicle card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' as const }}
          className="flex justify-center lg:justify-end"
        >
          <VehicleCard
            vehicle={vehicle}
            equityEstimate={equityEstimate}
            dealershipName={dealershipName}
            dealershipHours={dealershipHours}
          />
        </motion.div>
      </div>
    </section>
  );
}
