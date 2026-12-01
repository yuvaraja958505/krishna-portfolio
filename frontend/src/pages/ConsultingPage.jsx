import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  DollarSign, 
  Globe, 
  Building2, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle,
  FileCheck2,
  Layers
} from 'lucide-react';

export default function ConsultingPage({ consulting, services }) {
  const practiceAreas = consulting && consulting.length > 0 ? consulting : [
    {
      id: 1,
      title: 'Organizational Transformation & Resources Realignment',
      category: 'Business Transformation',
      description: 'Restructuring organizational workflows, cost centers, and departmental capacities to eliminate redundancies, enhance profitability, and optimize workforce performance.',
      methodology: 'Deep diagnostic audit, process re-engineering, structural realignment, milestones review',
      expected_outcomes: '20-35% efficiency gains, optimized overheads, streamlined reporting hierarchy',
      badge: 'Enterprise'
    },
    {
      id: 2,
      title: 'Strategic Sourcing & Supply Chain Optimization',
      category: 'Supply Chain Management',
      description: 'Drawing from 40+ years in defense and industrial procurement to revamp supplier networks, optimize procurement costs, and mitigate supply disruptions.',
      methodology: 'Total Cost of Ownership (TCO) analysis, responsive bidding, vendor matrix audit, risk hedging',
      expected_outcomes: 'Significant procurement savings, resilient vendor partnerships, shortened procurement cycles',
      badge: 'Core Expertise'
    },
    {
      id: 3,
      title: 'Executive Advisory & Board Governance',
      category: 'Board Governance',
      description: 'Providing strategic counsel to enterprise boards, structuring independent director oversight, and institutionalizing disciplined family governance.',
      methodology: 'Governance charters, board evaluations, committee structuring, strategic milestones audit',
      expected_outcomes: 'Enhanced governance integrity, clear succession pathway, aligned stakeholder vision',
      badge: 'Board Advisory'
    }
  ];

  const caseStudies = [
    {
      sector: 'Infrastructure & Heavy Capital Equipment',
      challenge: 'Persistent 18% cost leakages and supplier delays across multi-state project sites due to unhedged raw material purchases and disjointed vendor evaluation.',
      intervention: 'Engineered a unified strategic procurement framework, responsive bidding matrix, and long-term index-linked vendor contracts.',
      impact: 'Procurement cycle reduced by 32%, overall sourcing cost cut by 14%, zero work stoppage.'
    },
    {
      sector: 'Family-Owned Manufacturing Conglomerate',
      challenge: 'Second-generation expansion stalling due to working capital lock-in and informal, undocumented managerial reporting structures.',
      intervention: 'Conducted resource realignment audit, pruned unprofitable legacy product lines, and instituted formal CxO governance.',
      impact: 'Operating margin improved by 22% in 9 months; unlocked institutional credit lines.'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Header */}
      <section className="pt-28 pb-20 bg-[#D8DCDF] border-b border-[#D8DCDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#292D39] border border-[#D8DCDF] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            AVS BUSINESS CONSULTANTS
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#000000] tracking-tight">
            Strategic Business Consulting
          </h1>
          <p className="mt-4 text-lg text-[#55585C] leading-relaxed">
            The Business Doctor for SMEs and Family Businesses: Transforming complex operational logjams into scalable, bankable, and highly profitable enterprises.
          </p>
        </div>
      </section>

      {/* Consulting Practice Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
              AREAS OF EXPERTISE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#000000]">
              High-Impact Consulting Practices
            </h2>
            <p className="mt-3 text-[#55585C] text-sm">
              Rooted in empirical research, defense-tested inventory logistics, and large-scale corporate procurement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {practiceAreas.map((item, idx) => (
              <motion.div
                key={item.id || idx}
                whileHover={{ y: -6 }}
                className="bg-[#F0F1F2]/60 hover:bg-white rounded-3xl p-8 sm:p-10 border border-[#D8DCDF] hover:border-[#292D39] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white text-[#292D39] border border-[#D8DCDF]">
                      {item.badge || item.category}
                    </span>
                    <span className="text-xs text-[#55585C] font-medium">
                      AVS Practice 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#000000] mb-4 tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#55585C] leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {item.methodology && (
                    <div className="mb-4 p-4 rounded-2xl bg-white border border-[#D8DCDF]">
                      <div className="text-xs font-bold text-[#292D39] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#292D39]" />
                        Engagement Methodology
                      </div>
                      <div className="text-xs text-[#55585C] leading-relaxed">
                        {item.methodology}
                      </div>
                    </div>
                  )}

                  {item.expected_outcomes && (
                    <div className="p-4 rounded-2xl bg-[#292D39]/5 border border-[#292D39]/15">
                      <div className="text-xs font-bold text-[#292D39] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-[#292D39]" />
                        Expected Outcomes &amp; Impact
                      </div>
                      <div className="text-xs text-[#55585C] leading-relaxed">
                        {item.expected_outcomes}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-8 mt-6 border-t border-[#D8DCDF] flex items-center justify-between">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#000000] hover:text-[#292D39] uppercase tracking-wider"
                  >
                    <span>Request Practice Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies / Proven Track Record */}
      <section className="py-20 bg-[#F0F1F2]/60 border-t border-[#D8DCDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
              REAL-WORLD IMPACT
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#000000]">
              Selected Advisory Case Studies
            </h2>
            <p className="mt-3 text-[#55585C] text-sm">
              Demonstrating tangible operational improvements and balance sheet transformations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((cs, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-[#D8DCDF] shadow-sm space-y-4">
                <div className="inline-block px-3 py-1 rounded-md bg-[#292D39] text-white text-xs font-bold">
                  {cs.sector}
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#55585C]">The Challenge</h4>
                  <p className="text-sm text-[#000000] mt-1 leading-relaxed">{cs.challenge}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#55585C]">Strategic Intervention</h4>
                  <p className="text-sm text-[#000000] mt-1 leading-relaxed">{cs.intervention}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F0F1F2] border border-[#D8DCDF]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#292D39]">Verified Result</h4>
                  <p className="text-xs font-semibold text-[#55585C] mt-1 leading-relaxed">{cs.impact}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Box */}
          <div className="mt-16 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white bg-[#000000] hover:bg-[#292D39] shadow-md hover:scale-105 transition-all"
            >
              <span>Schedule an Organizational Health Check</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
