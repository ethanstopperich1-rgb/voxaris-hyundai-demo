'use client';

import { motion } from 'framer-motion';

interface ConfirmationCardProps {
  firstName: string;
  vehicle: string;
  booked: boolean;
}

export function ConfirmationCard({ firstName, vehicle, booked }: ConfirmationCardProps) {
  if (booked) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        {/* Green ambient glow */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-64 w-96 opacity-15"
          style={{ background: 'radial-gradient(ellipse, #34C759 0%, transparent 70%)' }}
        />

        {/* Check circle — matching existing buyback page style */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 20 }}
          className="mb-6 flex h-20 w-20 items-center justify-center rounded-full"
          style={{ background: 'rgba(52,199,89,0.12)', border: '1.5px solid rgba(52,199,89,0.3)' }}
        >
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M9 18.5L15 24.5L27 12" stroke="#34C759" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="space-y-2"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {firstName}, you&apos;re all set.
          </h2>
          <p className="text-sm leading-relaxed text-white/45">
            Check your email for appointment details and what to bring.
          </p>
        </motion.div>

        {/* Vehicle chip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mt-5 rounded-full px-4 py-2 text-sm text-white/60"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          {vehicle}
        </motion.div>

        {/* What to bring card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-8 w-full rounded-2xl p-6 text-left"
          style={{ background: 'rgba(52,199,89,0.06)', border: '1px solid rgba(52,199,89,0.15)' }}
        >
          <p className="mb-3 text-sm font-semibold text-[#34C759]">When you arrive:</p>
          <ul className="space-y-2 text-sm text-white/50">
            <li className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#34C759]" />
              Bring your mailer and spare keys
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#34C759]" />
              Ask for the VIP desk
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#34C759]" />
              Have your vehicle registration handy
            </li>
          </ul>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-[11px]"
          style={{ color: 'rgba(255,255,255,0.18)' }}
        >
          Powered by Voxaris AI
        </motion.p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-md flex-col items-center text-center">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
      >
        Thanks for your time, {firstName}.
      </motion.h2>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="mt-2 rounded-full px-4 py-2 text-sm text-white/60"
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        {vehicle}
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-5 text-sm leading-relaxed text-white/45"
      >
        No worries — our team may reach out if a great opportunity comes up.
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-[11px]"
        style={{ color: 'rgba(255,255,255,0.18)' }}
      >
        Powered by Voxaris AI
      </motion.p>
    </div>
  );
}
