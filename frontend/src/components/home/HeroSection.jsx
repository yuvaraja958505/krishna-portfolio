import React from 'react';
import { motion } from 'framer-motion';
import heroCutout from '../../assets/dr-krishnan-hero-cutout.png';

export default function HeroSection({ profile, settings }) {
  const name = profile?.full_name || 'Dr. Krishnan Sampath';
  const title = profile?.professional_title || 'The Business Doctor for SME and Family Business';

  // Cutout image source
  const portraitUrl = heroCutout;

  return (
    <section className="relative w-full min-h-[92vh] lg:min-h-screen bg-[#d8dcdf] overflow-hidden flex flex-col justify-between pt-24 sm:pt-28 lg:pt-32 pb-0">

      {/* 1. Subtle Thin Wireframe Line Circles in Background (Matching Reference) */}
      <div
        className="absolute -top-32 -left-32 w-[600px] h-[600px] lg:w-[720px] lg:h-[720px] rounded-full border border-slate-700/20 pointer-events-none select-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute -top-16 -left-16 w-[780px] h-[780px] lg:w-[940px] lg:h-[940px] rounded-full border border-slate-700/15 pointer-events-none select-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -right-24 w-[520px] h-[520px] lg:w-[650px] lg:h-[650px] rounded-full border border-slate-700/20 pointer-events-none select-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-48 -right-48 w-[720px] h-[720px] lg:w-[880px] lg:h-[880px] rounded-full border border-slate-700/10 pointer-events-none select-none -z-0"
        aria-hidden="true"
      />

      {/* 2. Left Floating Subtitle (Matching "Freelance / Designer & Developer") */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="absolute left-6 sm:left-12 lg:left-20 top-28 sm:top-36 lg:top-40 z-20 text-left select-none pointer-events-none max-w-[240px] sm:max-w-xs"
      >
        <p className="text-base sm:text-lg lg:text-xl font-medium text-slate-900 tracking-tight leading-snug">
          The Business Doctor
        </p>
        <p className="text-sm sm:text-base font-normal text-slate-700 tracking-tight leading-snug mt-0.5">
          SME &amp; Family Business Advisor
        </p>
      </motion.div>

      {/* 3. Right Bottom Floating Scroll Cue (Matching "Scroll down ↓") */}
      <motion.a
        href="#stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        className="absolute right-6 sm:right-12 lg:right-20 bottom-8 sm:bottom-12 z-20 flex flex-col items-center gap-1.5 text-slate-900 hover:text-black transition-colors cursor-pointer group select-none"
        aria-label="Scroll to content"
      >
        <span className="text-xs sm:text-sm font-medium tracking-tight text-slate-900">
          Scroll down
        </span>
        <span className="text-xl sm:text-2xl font-light leading-none transform group-hover:translate-y-1.5 transition-transform duration-300">
          ↓
        </span>
      </motion.a>

      {/* 4. Giant Condensed Name Typography in Background (Matching "ED MATTH..." behind person) */}
      <div className="absolute inset-0 flex items-center justify-center -z-0 overflow-hidden select-none pointer-events-none">
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-['Bebas_Neue',sans-serif] text-[22vw] sm:text-[20vw] lg:text-[18.5vw] font-black tracking-[-0.035em] text-black uppercase leading-none text-center whitespace-nowrap w-full"
          style={{ letterSpacing: '-0.02em' }}
        >
          KRISHNAN
        </motion.h1>
      </div>

      {/* 5. Center Portrait Cutout (Image 2) Layered in Foreground Over Giant Text */}
      <div className="relative z-10 mx-auto flex justify-center items-end mt-auto w-full max-w-5xl px-4 pointer-events-none">
        <motion.img
          src={portraitUrl}
          alt={name}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="w-auto h-auto max-h-[520px] sm:max-h-[600px] lg:max-h-[660px] object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.18)] select-none pointer-events-auto"
        />
      </div>

    </section>
  );
}
