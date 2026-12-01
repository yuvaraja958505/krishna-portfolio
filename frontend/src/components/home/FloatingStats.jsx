import React from 'react';
import { Briefcase, TrendingUp, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingStats({ profile }) {
  const stats = [
    {
      icon: Briefcase,
      value: profile?.experience_years || '40+ Years',
      label: 'Commercial Leadership',
      sublabel: '16 Yrs IAF & 26 Yrs Corporate Spectrum'
    },
    {
      icon: TrendingUp,
      value: profile?.procurement_scale || '₹20,000+ Cr',
      label: 'Commercial Scale',
      sublabel: 'Procurement & Sourcing Budgets'
    },
    {
      icon: Award,
      value: 'IAF Veteran & Ph.D',
      label: 'Corporate & Military Rigor',
      sublabel: 'IIM-C Alumnus & IIMM Fellow'
    }
  ];

  return (
    <div id="stats" className="relative -mt-12 sm:-mt-16 z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D8DCDF] shadow-[0_15px_40px_-10px_rgba(41,45,57,0.06)] backdrop-blur-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#D8DCDF]">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index} 
                className={`flex items-center gap-4 ${index > 0 ? 'pt-4 md:pt-0 md:pl-6 lg:pl-8' : ''}`}
              >
                {/* Circular Dark Navy & Soft Grey Icon Container */}
                <div className="w-14 h-14 rounded-full bg-[#F0F1F2] border border-[#D8DCDF] flex items-center justify-center shrink-0 text-[#292D39] shadow-2xs group-hover:scale-110 transition-transform">
                  <div className="w-10 h-10 rounded-full bg-[#292D39] flex items-center justify-center text-white shadow-md shadow-[#292D39]/20">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Text Content */}
                <div>
                  <div className="text-2xl lg:text-3xl font-extrabold text-[#000000] tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-sm font-semibold text-[#292D39]">
                    {item.label}
                  </div>
                  <div className="text-xs text-[#55585C] mt-0.5">
                    {item.sublabel}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
