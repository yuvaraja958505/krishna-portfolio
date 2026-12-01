import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  DollarSign,
  Globe,
  Building2,
  Briefcase,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const iconMap = {
  TrendingUp,
  DollarSign,
  Globe,
  Building2,
  Briefcase
};

export default function ServicesSection({ services }) {
  const fallbackServices = [
    {
      id: 1,
      title: 'Business Consulting & Turnaround Transformation',
      category: 'Strategic Consulting',
      short_description: 'Restructuring organizations, optimizing workflows, and aligning business units for peak profitability, resource realignment, and resilient scale.',
      icon_name: 'TrendingUp'
    },
    {
      id: 2,
      title: 'Strategic Sourcing & Enterprise Leadership',
      category: 'Supply Chain & SCM',
      short_description: 'Empirical supply chain frameworks, vendor matrices, inventory optimization, and executive advisory to build sustainable enterprise capability.',
      icon_name: 'Briefcase'
    }
  ];

  const displayServices = services && services.length > 0 ? services : fallbackServices;

  return (
    <section className="py-20 lg:py-28 bg-white border-t border-[#D8DCDF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
            SERVICES &amp; SOLUTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#000000] tracking-tight">
            I Provide Focused Professional Advisory
          </h2>
          <p className="mt-4 text-base text-[#55585C]">
            Rooted in 40 years of multi-domain corporate leadership, military logistics, and academic leaning.
          </p>
        </div>

        {/* Focused Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {displayServices.map((service, index) => {
            const Icon = iconMap[service.icon_name] || Briefcase;

            return (
              <motion.div
                key={service.id || index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-[#F0F1F2]/60 hover:bg-white rounded-3xl p-8 sm:p-10 border border-[#D8DCDF] hover:border-[#292D39] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    {/* Dark Navy Square Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-[#292D39] text-white flex items-center justify-center shadow-md shadow-[#292D39]/15 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>

                    <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-[#292D39] border border-[#D8DCDF] shadow-2xs">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#000000] mb-3 tracking-tight group-hover:text-[#292D39] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#55585C] leading-relaxed mb-6 font-normal">
                    {service.short_description}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#D8DCDF] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#55585C]">
                    <CheckCircle2 className="w-4 h-4 text-[#292D39]" />
                    <span>Executive Advisory Scope</span>
                  </div>

                  <Link
                    to="/consulting"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#000000] hover:text-[#292D39] transition-colors group-hover:translate-x-1 duration-300"
                  >
                    <span>View Methodology</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-[#292D39] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-[#292D39] shadow-xl">
          <div className="max-w-xl text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Looking for Bespoke Institutional Advisory?
            </h3>
            <p className="text-[#D8DCDF] text-sm sm:text-base mt-2">
              We design custom turnaround retainers for promoter-driven enterprises, private equity portfolio companies, and family offices.
            </p>
          </div>

          <Link
            to="/contact"
            className="px-8 py-3.5 rounded-full text-sm font-bold text-[#000000] bg-white hover:bg-[#D8DCDF] transition-all hover:scale-105 active:scale-95 shrink-0 shadow-md"
          >
            Schedule Consultation
          </Link>
        </div>

      </div>
    </section>
  );
}
