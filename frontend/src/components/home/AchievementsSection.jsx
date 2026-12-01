import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  BarChart3,
  Users,
  GraduationCap,
  Check,
  ArrowRight
} from 'lucide-react';

const iconMap = {
  ShieldCheck,
  BarChart3,
  Users,
  GraduationCap
};

export default function AchievementsSection({ achievements }) {
  const fallbackAchievements = [
    {
      metric_value: '40+ Yrs',
      metric_label: 'Corporate & Defense Leadership',
      icon_name: 'ShieldCheck'
    },
    {
      metric_value: '₹20,000+ Cr',
      metric_label: 'Budgets & Sourcing Managed',
      icon_name: 'BarChart3'
    },
    {
      metric_value: '100+',
      metric_label: 'Enterprises Advised & Mentored',
      icon_name: 'Users'
    },
    {
      metric_value: 'Ph.D & IIM',
      metric_label: 'Doctoral & Executive Honors',
      icon_name: 'GraduationCap'
    }
  ];

  const items = achievements && achievements.length >= 4 ? achievements.slice(0, 4) : fallbackAchievements;

  const bulletPoints = [
    'Indian Air Force Veteran – 16 years of strategic defense inventory and logistics',
    'Ph.D. in Construction Supply Chain & Senior Program alumnus of IIM Calcutta',
    'Directly directed large-scale procurement and supply chains up to ₹20,000 Crores',
    'Elected Fellow of the Indian Institute of Materials Management (IIMM Fellow)'
  ];

  return (
    <section className="py-20 lg:py-28 bg-white border-t border-[#D8DCDF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Heading, Narrative, Checkmarks & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
                VERIFIED MILESTONES
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#000000] tracking-tight">
                Marking Significant Achievements
              </h2>
            </div>

            <p className="text-base text-[#55585C] leading-relaxed font-normal">
              A distinctive career bridging military-precision operational discipline with Fortune-scale corporate procurement and transformative SME consulting across India.
            </p>

            {/* Bullet Points with Checkmarks */}
            <div className="space-y-3.5 pt-2">
              {bulletPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-md bg-[#F0F1F2] border border-[#D8DCDF] text-[#292D39] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-semibold text-[#292D39] leading-snug">{point}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold text-white bg-[#000000] hover:bg-[#292D39] shadow-md transition-all hover:scale-105 active:scale-95"
              >
                <span>Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: 2x2 Achievement Metric Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {items.map((stat, idx) => {
                const Icon = iconMap[stat.icon_name] || ShieldCheck;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -6 }}
                    className="bg-[#F0F1F2]/60 hover:bg-white rounded-3xl p-7 border border-[#D8DCDF] hover:border-[#292D39] shadow-2xs hover:shadow-lg transition-all"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#292D39] text-white flex items-center justify-center mb-5 shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="text-3xl lg:text-4xl font-extrabold text-[#000000] tracking-tight">
                      {stat.metric_value}
                    </div>

                    <div className="text-xs font-semibold uppercase tracking-wider text-[#55585C] mt-2">
                      {stat.metric_label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
