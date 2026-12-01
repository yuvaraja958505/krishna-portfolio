import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, GraduationCap, Award, CheckCircle, ArrowRight, BookOpen, Download } from 'lucide-react';
import defaultPortrait from '../../assets/dr-krishnan-sampath.webp';
import cvFile from '../../assets/Prof_Dr_Krishnan_Sampath_CV.pdf';

export default function AboutJourneySection({ profile, qualifications, experience }) {
  const fullBio = profile?.full_bio || `Prof. (Dr.) Krishnan Sampath is an Indian Air Force veteran with over 40 years of multi-domain experience spanning 16 years in the IAF managing complex logistics, defense inventory, and critical strategic procurement, followed by 26 years across the Indian corporate spectrum managing commercial values up to ₹20,000 Crores in the construction, capital equipment, and industrial sectors.

He holds a Ph.D. in Construction Supply Chain, an MBA, M.Phil, M.A., and is an alumnus of IIM Calcutta (Senior Program) and Fellow of the Indian Institute of Materials Management (IIMM Fellow). Today, as founder of AVS Business Consultants, he is widely recognized as "The Business Doctor" empowering SMEs, family businesses, and boardrooms to resolve operational bottlenecks, realign resources, and scale sustainably.`;

  const highlights = [
    'Indian Air Force Veteran – 16 Years of Defense Logistics & Strategic Procurement',
    'Ph.D. in Construction Supply Chain & IIM Calcutta (Senior Executive Program)',
    'Commercial Values Managed Up To ₹20,000 Crores Across Indian Corporate Sectors',
    'Fellow of the Indian Institute of Materials Management (IIMM Fellow)',
    'Founder of AVS Business Consultants – "The Business Doctor for SME and Family Business"'
  ];

  const hasCustomUpload = profile?.portrait_url && (
    profile.portrait_url.startsWith('data:') ||
    profile.portrait_url.includes('/uploads/') ||
    profile.portrait_url.startsWith('blob:') ||
    profile.portrait_url.startsWith('http')
  );
  const portraitUrl = hasCustomUpload ? profile.portrait_url : defaultPortrait;

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F0F1F2]/60 border-t border-[#D8DCDF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Visual Portrait & Credentials Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md">
              {/* Decorative Accent Background Box */}
              <div className="absolute -inset-4 bg-[#D8DCDF] rounded-3xl -rotate-2 -z-10" />

              <div className="bg-white rounded-3xl p-6 border border-[#D8DCDF] shadow-xl overflow-hidden text-center">
                <div className="w-56 h-56 mx-auto rounded-full bg-[#D8DCDF] p-1.5 shadow-md mb-6 overflow-hidden">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                    <img
                      src={portraitUrl}
                      alt={profile?.full_name || 'Dr. Krishnan Sampath'}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src = defaultPortrait;
                      }}
                    />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#000000]">
                  {profile?.honorific_title || 'Prof. (Dr.)'} {profile?.full_name || 'Dr. Krishnan Sampath'}
                </h3>
                <p className="text-xs font-semibold text-[#292D39] uppercase tracking-wider mt-1">
                  IAF Veteran • Ph.D. • IIM Calcutta • IIMM Fellow
                </p>

                <div className="mt-6 pt-6 border-t border-[#D8DCDF] grid grid-cols-2 gap-4 text-left">
                  <div className="bg-[#F0F1F2] rounded-xl p-3 border border-[#D8DCDF]">
                    <div className="text-xs text-[#55585C]">Service Record</div>
                    <div className="text-sm font-bold text-[#000000] mt-0.5">16 Yrs IAF | 26 Yrs Corporate Spectrum</div>
                  </div>
                  <div className="bg-[#F0F1F2] rounded-xl p-3 border border-[#D8DCDF]">
                    <div className="text-xs text-[#55585C]">Commercial Scale</div>
                    <div className="text-sm font-bold text-[#000000] mt-0.5">₹20,000+ Crores</div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-2 bg-[#292D39] text-white rounded-2xl px-5 py-3 shadow-lg flex items-center gap-2 border border-[#292D39]">
                <Award className="w-5 h-5 text-[#D8DCDF]" />
                <span className="text-xs font-bold uppercase tracking-wider">The Business Doctor</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative & Professional Journey */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
                ABOUT &amp; PROFESSIONAL JOURNEY
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#000000] tracking-tight leading-[1.2]">
                Four Decades of Strategic Mastery in Military and Corporate
              </h2>
            </div>

            <div className="space-y-4 text-base text-[#55585C] leading-relaxed font-normal">
              {fullBio.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Structured Credentials Checklist */}
            <div className="space-y-3 pt-2">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-md bg-[#292D39] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-semibold text-[#292D39] leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={cvFile}
                download="Prof_Dr_Krishnan_Sampath_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#000000] hover:bg-[#292D39] shadow-md transition-all hover:scale-105 active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>Download Executive CV</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#000000] bg-white hover:bg-[#F0F1F2] border border-[#000000] transition-all hover:scale-105 active:scale-95"
              >
                <span>Request Detailed Dossier</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
