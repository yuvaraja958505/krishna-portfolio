import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Briefcase, Users, ArrowRight } from 'lucide-react';

export default function ExpertiseSection({ coaching, consulting, mentoring }) {
  const cards = [
    {
      title: 'Coaching',
      badge: '1-on-1 Strategic Immersion',
      description: coaching?.[0]?.description || 'Personalized strategic guidance for founders, CEOs, and next-generation family business leaders navigating high-stakes decisions and organizational scale.',
      link: '/coaching',
      icon: Compass,
      isHighlighted: true // Dark Navy Flagship Card
    },
    {
      title: 'Consulting',
      badge: 'Transformative Turnaround',
      description: consulting?.[0]?.description || 'Organizational restructuring, resources realignment, capital advisory, and strategic sourcing frameworks that drive sustainable profitability for SMEs.',
      link: '/consulting',
      icon: Briefcase,
      isHighlighted: false
    },
    {
      title: 'Mentoring',
      badge: 'Next-Gen & Governance',
      description: mentoring?.[0]?.description || 'Long-term mentorship for multi-generational enterprises, resolving family business succession, establishing councils, and empowering leadership.',
      link: '/mentoring',
      icon: Users,
      isHighlighted: false
    }
  ];

  return (
    <section id="expertise" className="py-20 lg:py-28 bg-[#F0F1F2]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
              CORE PILLARS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#000000] tracking-tight">
              Exploring My Expertise
            </h2>
          </div>
          <div className="max-w-lg">
            <p className="text-base text-[#55585C] leading-relaxed">
              A combination of military discipline and executive boardroom leadership results in actionable, high-growth frameworks for SMEs and family businesses.
            </p>
          </div>
        </div>

        {/* 3 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => {
            const Icon = card.icon;

            if (card.isHighlighted) {
              // Flagship Dark Navy Card (#292D39)
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="rounded-3xl p-8 bg-[#292D39] text-white shadow-xl shadow-[#292D39]/20 flex flex-col justify-between relative overflow-hidden group border border-[#292D39]"
                >
                  {/* Subtle Background Pattern */}
                  <div className="absolute top-0 right-0 w-36 h-36 bg-white/5 rounded-full blur-xl pointer-events-none" />

                  <div>
                    {/* Top Icon Container */}
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform shadow-inner">
                      <Icon className="w-7 h-7" />
                    </div>

                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-[#D8DCDF] mb-3 border border-white/10">
                      {card.badge}
                    </span>

                    <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">
                      {card.title}
                    </h3>

                    <p className="text-sm text-[#D8DCDF] leading-relaxed mb-8">
                      {card.description}
                    </p>
                  </div>

                  <Link
                    to={card.link}
                    className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#D8DCDF] group/link transition-colors pt-4 border-t border-white/15"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
                  </Link>
                </motion.div>
              );
            }

            // White Minimalist Cards (#FFFFFF + #D8DCDF Border)
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="rounded-3xl p-8 bg-white border border-[#D8DCDF] hover:border-[#292D39] text-[#292D39] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Top Icon Container */}
                  <div className="w-14 h-14 rounded-2xl bg-[#F0F1F2] border border-[#D8DCDF] flex items-center justify-center text-[#292D39] mb-8 group-hover:scale-110 transition-transform shadow-2xs">
                    <Icon className="w-7 h-7" />
                  </div>

                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#F0F1F2] text-[#55585C] border border-[#D8DCDF] mb-3">
                    {card.badge}
                  </span>

                  <h3 className="text-2xl font-bold text-[#000000] mb-4 tracking-tight group-hover:text-[#292D39] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-sm text-[#55585C] leading-relaxed mb-8">
                    {card.description}
                  </p>
                </div>

                <Link
                  to={card.link}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#000000] group-hover:text-[#292D39] group/link transition-colors pt-4 border-t border-[#D8DCDF]"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
