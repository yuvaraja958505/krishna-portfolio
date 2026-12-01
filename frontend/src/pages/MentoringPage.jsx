import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, HeartHandshake, ShieldCheck, CheckCircle2, ArrowRight, Calendar, Sparkles } from 'lucide-react';

export default function MentoringPage({ mentoring, testimonials }) {
  const programs = mentoring && mentoring.length > 0 ? mentoring : [
    {
      id: 1,
      title: 'SME Enterprise Mentorship Retainer',
      category: 'SME Growth',
      description: 'Ongoing executive sounding board and strategic guardianship for SME owners to address real-time business hurdles, market entry, and governance.',
      focus_areas: 'Business resilience, cash flow stewardship, market positioning, crisis resolution',
      session_format: 'Bi-weekly 90-min sessions + emergency on-call guidance',
      badge: 'Retainer'
    },
    {
      id: 2,
      title: 'Family Business Governance & Succession Mentoring',
      category: 'Family Business',
      description: 'Structured advisory for multi-generational family enterprises establishing family constitutions, council charters, and professionalized board oversight.',
      focus_areas: 'Family constitution, advisory boards, inter-generational harmony, wealth stewardship',
      session_format: 'Monthly council meetings + 1-on-1 successor dialogues',
      badge: 'Governance'
    },
    {
      id: 3,
      title: 'CxO Leadership & Executive Search Mentoring',
      category: 'Executive Advisory',
      description: 'Mentoring emerging C-suite executives and advising boards on CxO placement, competency mapping, and leadership onboarding.',
      focus_areas: 'Executive presence, cross-functional mastery, stakeholder management, strategic vision',
      session_format: 'Personalized developmental roadmap + milestone reviews',
      badge: 'Leadership'
    }
  ];

  const benefits = [
    {
      title: 'Objective External Perspective',
      desc: 'Free from internal company politics, family emotional entanglements, and departmental biases.'
    },
    {
      title: 'Combat-Tested Resilience',
      desc: 'Infusing 16 years of Indian Air Force discipline and high-stakes crisis navigation into your boardroom.'
    },
    {
      title: 'Generational Bridge',
      desc: 'Facilitating respect between founding patriarchs and progressive next-generation inheritors.'
    }
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="pt-28 pb-20 bg-[#D8DCDF] border-b border-[#D8DCDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#292D39] border border-[#D8DCDF] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <HeartHandshake className="w-3.5 h-3.5 text-[#292D39]" />
            CORPORATE MENTORSHIP
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#000000] tracking-tight">
            Mentoring for Founders &amp; Family Successors
          </h1>
          <p className="mt-4 text-lg text-[#55585C] leading-relaxed">
            A trusted senior advisory relationship providing strategic guardianship, governance structures, and next-generation leadership development.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
              ENGAGEMENT TRACKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#000000]">
              Structured Mentorship Programs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((prog, idx) => (
              <motion.div
                key={prog.id || idx}
                whileHover={{ y: -6 }}
                className="bg-[#F0F1F2]/60 hover:bg-white rounded-3xl p-8 border border-[#D8DCDF] hover:border-[#292D39] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-white text-[#292D39] border border-[#D8DCDF]">
                      {prog.badge || prog.category}
                    </span>
                    <span className="text-xs text-[#55585C] font-medium flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Ongoing
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#000000] mb-4 tracking-tight leading-snug">
                    {prog.title}
                  </h3>

                  <p className="text-sm text-[#55585C] leading-relaxed mb-6">
                    {prog.description}
                  </p>

                  <div className="space-y-3 pt-4 border-t border-[#D8DCDF] text-xs">
                    <div>
                      <span className="font-bold text-[#000000]">Focus Areas: </span>
                      <span className="text-[#55585C]">{prog.focus_areas}</span>
                    </div>
                    <div>
                      <span className="font-bold text-[#000000]">Format: </span>
                      <span className="text-[#55585C]">{prog.session_format}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-8 mt-6">
                  <Link
                    to="/contact"
                    className="w-full py-3 px-4 rounded-full text-xs font-bold text-center block bg-[#000000] hover:bg-[#292D39] text-white shadow-md transition-all"
                  >
                    Inquire for Mentorship
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 bg-[#F0F1F2]/60 border-t border-[#D8DCDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
              WHY PROF. KRISHNAN SAMPATH
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#000000]">
              Benefits of Long-Term Advisory Mentorship
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="bg-white p-7 rounded-3xl border border-[#D8DCDF] shadow-2xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#292D39] text-white flex items-center justify-center font-bold text-sm">
                  0{i + 1}
                </div>
                <h4 className="text-base font-bold text-[#000000]">
                  {b.title}
                </h4>
                <p className="text-xs text-[#55585C] leading-relaxed">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white bg-[#000000] hover:bg-[#292D39] shadow-md hover:scale-105 transition-all"
            >
              <span>Apply for a Mentorship Retainer</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
