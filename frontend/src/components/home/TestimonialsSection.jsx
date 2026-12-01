import React from 'react';
import { motion } from 'framer-motion';
import { Star, User } from 'lucide-react';

export default function TestimonialsSection({ testimonials }) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-20 lg:py-28 bg-[#F0F1F2]/60 border-t border-[#D8DCDF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
            CUSTOMER REVIEWS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#000000] tracking-tight">
            What Clients and Colleagues Say About My Work
          </h2>
          <p className="mt-4 text-base text-[#55585C]">
            Endorsements from founders, managing directors, and senior leaders transformed through structured advisory.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-8 border border-[#D8DCDF] hover:border-[#292D39] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                {/* 5 Dark Navy Stars */}
                <div className="flex items-center gap-1 mb-6 text-[#292D39]">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#292D39] text-[#292D39]" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-sm sm:text-base text-[#55585C] leading-relaxed italic mb-8">
                  "{item.testimonial_text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 border-t border-[#D8DCDF] flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F0F1F2] border border-[#D8DCDF] flex items-center justify-center text-[#292D39] font-bold shrink-0">
                  {item.avatar_url ? (
                    <img
                      src={item.avatar_url}
                      alt={item.author_name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <User className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#000000]">
                    {item.author_name}
                  </h4>
                  <p className="text-xs text-[#55585C]">
                    {item.designation} {item.company ? `• ${item.company}` : ''}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
