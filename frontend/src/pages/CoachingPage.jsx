import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Compass, 
  CheckCircle2, 
  Clock, 
  Users, 
  Target, 
  ArrowRight, 
  ChevronDown, 
  Sparkles,
  ShieldAlert
} from 'lucide-react';

export default function CoachingPage({ coaching, settings }) {
  const [activeFaq, setActiveFaq] = useState(null);

  const programs = coaching && coaching.length > 0 ? coaching : [
    {
      id: 1,
      title: 'CEO & Founder Strategic Coaching',
      category: 'Executive Coaching',
      description: 'High-impact 1-on-1 strategic guidance for founders and Managing Directors navigating dynamic market shifts, capital allocation, and executive decision-making.',
      duration: '3 to 6 Months',
      target_audience: 'Founders, Managing Directors, Promoters',
      key_deliverables: 'Clarity in decision-making, executive presence, capital strategy, organizational alignment',
      badge: 'High Impact'
    },
    {
      id: 2,
      title: 'Next-Gen Family Business Leadership',
      category: 'Family Business',
      description: 'Empowering second and third-generation successors to bridge generational gaps, assume leadership roles smoothly, and modernize family business operations.',
      duration: '6 Months Program',
      target_audience: 'Next-Gen Family Business Successors & Inheritors',
      key_deliverables: 'Succession readiness, leadership transition, governance frameworks, conflict mitigation',
      badge: 'Flagship'
    },
    {
      id: 3,
      title: 'Operational Discipline & CxO Performance',
      category: 'Leadership Performance',
      description: 'Tailored coaching for operational leaders and divisional heads to build rigorous execution habits, KPI tracking, and cross-functional synergy.',
      duration: '3 Months Immersion',
      target_audience: 'COOs, VP Operations, Supply Chain Directors',
      key_deliverables: 'Operational KPIs, supply chain resilience, team accountability, performance measurement',
      badge: 'Core Operational'
    }
  ];

  const steps = [
    {
      step: '01',
      title: 'Diagnostic Audit & Blindspot Discovery',
      description: 'Comprehensive review of your executive workload, operational bottlenecks, board relationships, and personal decision-making friction points.'
    },
    {
      step: '02',
      title: 'Strategic Blueprint & Priority Matrix',
      description: 'Formulating a clear 90-day execution roadmap, prioritizing high-leverage business interventions, and shedding low-value distractions.'
    },
    {
      step: '03',
      title: 'Bi-Weekly Accountability & Real-Time Advisory',
      description: 'Structured 1-on-1 coaching sessions plus on-call emergency advisory for critical board negotiations, vendor disputes, or capital rounds.'
    },
    {
      step: '04',
      title: 'Institutional Autonomy & Long-Term Mastery',
      description: 'Embedding self-sustaining delegation frameworks and operational dashboards so the business thrives without founder burnout.'
    }
  ];

  const faqs = [
    {
      q: 'How does Dr. Krishnan Sampath’s coaching differ from generic life or business coaches?',
      a: 'Dr. Sampath is an Indian Air Force veteran with 16 years of high-pressure defense logistics and an executive leader who directed procurement and corporate operations managing commercial values up to ₹20,000 Crores. He brings empirical doctoral supply chain expertise and deep ground-level understanding of Indian SMEs and family businesses—not theoretical templates.'
    },
    {
      q: 'What is the standard duration and format of a coaching engagement?',
      a: 'Engagements typically span 3 to 6 months. They consist of bi-weekly 90-minute structured strategy sessions (either in-person or high-definition virtual), supported by weekly progress checkpoints and priority on-call advisory.'
    },
    {
      q: 'How is confidentiality managed during strategic disclosures?',
      a: 'All engagements are conducted under a strict Mutual Non-Disclosure Agreement (NDA). Financial metrics, family ownership structures, and operational data remain entirely privileged.'
    },
    {
      q: 'Can coaching be structured specifically for next-gen family successors?',
      a: 'Yes. The Next-Gen Family Leadership coaching is one of Dr. Sampath’s signature programs, designed specifically to navigate inter-generational communication, build operational credibility, and establish family governance charters.'
    }
  ];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="pt-28 pb-20 bg-[#D8DCDF] border-b border-[#D8DCDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#292D39] border border-[#D8DCDF] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#292D39]" />
            STRATEGIC EXECUTIVE PRACTICE
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#000000] tracking-tight">
            Executive &amp; Founder Coaching
          </h1>
          <p className="mt-4 text-lg text-[#55585C] leading-relaxed">
            Transitioning business leaders from reactive crisis firefighting to strategic clarity, operational autonomy, and disciplined execution.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F0F1F2] rounded-3xl p-8 sm:p-12 border border-[#D8DCDF]">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#000000]">
              The Core Coaching Philosophy
            </h2>
            <p className="text-base text-[#55585C] leading-relaxed italic">
              "Great leadership is not born from working harder; it is engineered through ruthless operational discipline, transparent governance, and decisive strategy. When founders stop micromanaging daily chaos, their businesses begin to scale predictably."
            </p>
            <div className="text-xs font-bold text-[#292D39] uppercase tracking-wider pt-2">
              — Prof. (Dr.) Krishnan Sampath
            </div>
          </div>
        </div>
      </section>

      {/* Available Coaching Programs */}
      <section className="py-16 bg-[#F0F1F2]/60 border-t border-[#D8DCDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
              PROGRAMS &amp; ENGAGEMENTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#000000]">
              Tailored Coaching Frameworks
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((prog, idx) => (
              <motion.div
                key={prog.id || idx}
                whileHover={{ y: -6 }}
                className={`rounded-3xl p-8 border flex flex-col justify-between transition-all ${
                  idx === 0 
                    ? 'bg-[#292D39] text-white shadow-xl shadow-[#292D39]/20 border-[#292D39]' 
                    : 'bg-white text-[#292D39] border-[#D8DCDF] hover:border-[#292D39] shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                      idx === 0 ? 'bg-white/10 text-[#D8DCDF] border border-white/10' : 'bg-[#F0F1F2] text-[#292D39] border border-[#D8DCDF]'
                    }`}>
                      {prog.badge || 'Advisory'}
                    </span>
                    <span className={`text-xs font-medium flex items-center gap-1 ${
                      idx === 0 ? 'text-[#D8DCDF]' : 'text-[#55585C]'
                    }`}>
                      <Clock className="w-3.5 h-3.5" />
                      {prog.duration}
                    </span>
                  </div>

                  <h3 className={`text-2xl font-bold mb-4 tracking-tight ${
                    idx === 0 ? 'text-white' : 'text-[#000000]'
                  }`}>
                    {prog.title}
                  </h3>

                  <p className={`text-sm leading-relaxed mb-6 ${
                    idx === 0 ? 'text-[#D8DCDF]' : 'text-[#55585C]'
                  }`}>
                    {prog.description}
                  </p>

                  <div className={`pt-4 border-t ${idx === 0 ? 'border-white/15' : 'border-[#D8DCDF]'} space-y-2 text-xs`}>
                    <div className="font-semibold">Target Audience:</div>
                    <div className={idx === 0 ? 'text-[#D8DCDF]' : 'text-[#55585C]'}>
                      {prog.target_audience}
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <Link
                    to="/contact"
                    className={`w-full py-3 px-4 rounded-full text-xs font-bold text-center block transition-all shadow-xs ${
                      idx === 0 
                        ? 'bg-white text-[#000000] hover:bg-[#D8DCDF]' 
                        : 'bg-[#000000] text-white hover:bg-[#292D39]'
                    }`}
                  >
                    Apply for this Program
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The 4-Step Coaching Process */}
      <section className="py-20 bg-[#292D39] text-white border-t border-[#292D39]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D8DCDF] block mb-2">
              METHODOLOGY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              The Strategic Coaching Process
            </h2>
            <p className="mt-3 text-[#D8DCDF] text-sm">
              A structured, measurable journey engineered to deliver rapid ROI and sustainable organizational habits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((st, i) => (
              <div key={i} className="bg-white/5 rounded-2xl p-6 border border-white/10 relative">
                <div className="text-3xl font-extrabold text-[#D8DCDF] mb-4 font-mono">
                  {st.step}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">
                  {st.title}
                </h4>
                <p className="text-xs text-[#D8DCDF]/80 leading-relaxed">
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 bg-white border-t border-[#D8DCDF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
              CLARIFICATIONS
            </span>
            <h2 className="text-3xl font-extrabold text-[#000000]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx}
                  className="border border-[#D8DCDF] rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 bg-white hover:bg-[#F0F1F2] transition-colors"
                  >
                    <span className="text-base font-bold text-[#000000]">
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-[#292D39] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#55585C] leading-relaxed border-t border-[#D8DCDF] bg-[#F0F1F2]/40">
                      <p className="pt-4">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom CTA Box */}
          <div className="mt-16 bg-[#292D39] rounded-3xl p-8 sm:p-10 text-white text-center shadow-xl border border-[#292D39]">
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
              Ready to Upgrade Your Executive Clarity?
            </h3>
            <p className="text-sm text-[#D8DCDF] max-w-xl mx-auto mb-6 leading-relaxed">
              Schedule an introductory diagnostic session directly with Prof. (Dr.) Krishnan Sampath.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-[#000000] font-bold text-sm shadow-md hover:bg-[#D8DCDF] transition-transform hover:scale-105"
            >
              <span>Book a Coaching Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
