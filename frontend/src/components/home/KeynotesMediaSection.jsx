import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Video, ExternalLink, X, Award, Shield } from 'lucide-react';

export default function KeynotesMediaSection({ keynotes }) {
  const [activeVideo, setActiveVideo] = useState(null);

  const fallbackTalks = [
    {
      id: 1,
      title: 'Strategic Supply Chain Realignment & SCM Leadership',
      category: 'Keynote Address',
      duration: 'Executive Masterclass',
      event_date: 'National SCM Conclave',
      description: 'Addressing national industry leaders and enterprise founders on optimizing capital budgets, responsive vendor matrices, and mitigating supply disruption.',
      youtube_id: 'dQw4w9WgXcQ',
      channel_url: 'https://youtube.com/@ithebusinessdoctor?si=ab4pmugp3ELi6Boy'
    },
    {
      id: 2,
      title: 'The Business Doctor: Resolving Operational Logjams in SMEs',
      category: 'Panel Conclave',
      duration: '45 Mins',
      event_date: 'Enterprise Growth Summit',
      description: 'Distilling four decades of corporate and military execution into tactical roadmaps for family business succession and enterprise scaling.',
      youtube_id: 'dQw4w9WgXcQ',
      channel_url: 'https://youtube.com/@ithebusinessdoctor?si=ab4pmugp3ELi6Boy'
    },
    {
      id: 3,
      title: '16 Years in IAF to Executive Boardrooms: The Discipline Framework',
      category: 'Leadership Lecture',
      duration: '35 Mins',
      event_date: 'IIM Alumni Leadership Series',
      description: 'Translating combat-grade defense inventory discipline and critical procurement into boardroom governance and sustained enterprise profitability.',
      youtube_id: 'dQw4w9WgXcQ',
      channel_url: 'https://youtube.com/@ithebusinessdoctor?si=ab4pmugp3ELi6Boy'
    }
  ];

  const getYoutubeVideoId = (item) => {
    if (item?.youtube_id && item.youtube_id.trim()) {
      const raw = item.youtube_id.trim();
      if (!raw.includes('/') && !raw.includes('?')) return raw;
    }
    const url = item?.youtube_url || item?.youtube_id || '';
    const match = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/i);
    return match ? match[1] : (url || 'dQw4w9WgXcQ');
  };

  const displayTalks = keynotes && keynotes.length > 0 ? keynotes : fallbackTalks;

  return (
    <section id="media" className="py-20 lg:py-28 bg-white border-t border-[#D8DCDF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
            MEDIA &amp; KEYNOTES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#000000] tracking-tight">
            Keynote Addresses &amp; Talks
          </h2>
          <p className="mt-4 text-base text-[#55585C]">
            Insights delivered at apex industry conclaves, business summits, and management forums across India.
          </p>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayTalks.map((talk, idx) => {
            const videoId = getYoutubeVideoId(talk);
            const eventLabel = talk.event_date || talk.date || 'Industry Conclave';
            const channelLink = talk.channel_url || 'https://youtube.com/@ithebusinessdoctor?si=ab4pmugp3ELi6Boy';

            return (
              <motion.div
                key={talk.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-[#F0F1F2]/60 hover:bg-white rounded-3xl border border-[#D8DCDF] hover:border-[#292D39] shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
              >
                {/* Media Preview Box */}
                <div className="relative aspect-video bg-[#292D39] flex items-center justify-center overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#000000] to-[#292D39] opacity-90" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(216,220,223,0.15)_0,transparent_70%)]" />

                  {/* Video Indicator */}
                  <div className="relative z-10 flex flex-col items-center gap-3 text-center px-4">
                    <button
                      onClick={() => setActiveVideo(talk)}
                      className="w-14 h-14 rounded-full bg-white text-[#292D39] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-[#000000] group-hover:text-white transition-all cursor-pointer"
                      aria-label={`Play ${talk.title}`}
                    >
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </button>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D8DCDF]/80">
                      Watch Keynote
                    </span>
                  </div>

                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#000000]/70 text-white backdrop-blur-xs border border-white/10">
                      {talk.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 z-10">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#000000]/60 text-[#D8DCDF]">
                      {talk.duration}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#55585C] mb-2">
                      {eventLabel}
                    </div>
                    <h3 className="text-xl font-bold text-[#000000] group-hover:text-[#292D39] transition-colors leading-snug mb-3">
                      {talk.title}
                    </h3>
                    <p className="text-sm text-[#55585C] leading-relaxed mb-6 font-normal">
                      {talk.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D8DCDF] flex items-center justify-between">
                    <button
                      onClick={() => setActiveVideo(talk)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#000000] hover:text-[#292D39] transition-colors cursor-pointer"
                    >
                      <Video className="w-4 h-4 text-[#292D39]" />
                      <span>Watch Session</span>
                    </button>

                    <a
                      href={channelLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#55585C] hover:text-[#000000] flex items-center gap-1 transition-colors"
                    >
                      <span>YouTube Channel</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Video Player Modal */}
        <AnimatePresence>
          {activeVideo && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#292D39] rounded-3xl overflow-hidden max-w-4xl w-full border border-white/20 shadow-2xl relative"
              >
                {/* Modal Header */}
                <div className="p-4 sm:p-6 bg-[#292D39] text-white flex items-center justify-between border-b border-white/10">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D8DCDF]/70">
                      {activeVideo.category} • {activeVideo.duration}
                    </span>
                    <h4 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                      {activeVideo.title}
                    </h4>
                  </div>
                  <button
                    onClick={() => setActiveVideo(null)}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Close video player"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Responsive Embed Player */}
                <div className="relative aspect-video w-full bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${getYoutubeVideoId(activeVideo)}?autoplay=1&rel=0`}
                    title={activeVideo.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                {/* Modal Footer */}
                <div className="p-4 sm:p-6 bg-[#292D39] text-[#D8DCDF] text-xs flex flex-wrap items-center justify-between gap-4">
                  <p className="max-w-xl text-xs text-[#D8DCDF]/80">
                    Keynote addresses can be commissioned for corporate annual conclaves, industrial summits, and executive retreats.
                  </p>
                  <a
                    href="#contact"
                    onClick={() => setActiveVideo(null)}
                    className="px-5 py-2 rounded-full bg-white text-[#292D39] font-bold hover:bg-[#D8DCDF] transition-colors"
                  >
                    Invite for Keynote
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
