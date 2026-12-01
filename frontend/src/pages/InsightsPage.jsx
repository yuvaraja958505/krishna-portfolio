import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Calendar, User, Eye, ArrowRight, BookOpen, Tag } from 'lucide-react';
import { portfolioApi } from '../services/api';
import { resolveMediaUrl } from '../utils/mediaUrl';

export default function InsightsPage() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [postsRes, catsRes] = await Promise.all([
          portfolioApi.getBlogPosts({ category: selectedCategory || undefined, search: searchQuery || undefined }),
          portfolioApi.getBlogCategories()
        ]);
        if (postsRes.success) setPosts(postsRes.data || []);
        if (catsRes.success) setCategories(catsRes.data || []);
      } catch (err) {
        console.error('Error fetching blog data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="pt-28 pb-20 bg-[#D8DCDF] border-b border-[#D8DCDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#292D39] border border-[#D8DCDF] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <BookOpen className="w-3.5 h-3.5 text-[#292D39]" />
            THOUGHT LEADERSHIP &amp; PUBLICATIONS
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#000000] tracking-tight">
            Insights, Articles &amp; Case Stories
          </h1>
          <p className="mt-4 text-lg text-[#55585C] leading-relaxed">
            Analytical insights on Construction Supply Chain Management (SCM), CaaS models, family enterprise succession, and strategic defense logistics.
          </p>

          {/* Search Box */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search className="w-5 h-5 text-[#55585C] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles by title, keyword or theme..."
              className="w-full pl-12 pr-4 py-3.5 rounded-full border border-[#D8DCDF] bg-white shadow-sm focus:border-[#292D39] focus:ring-2 focus:ring-[#292D39]/20 outline-none text-sm text-[#000000] transition-all"
            />
          </div>
        </div>
      </section>

      {/* Categories Filter Tabs */}
      <section className="py-8 bg-white border-b border-[#D8DCDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(0)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCategory === 0
                  ? 'bg-[#292D39] text-white shadow-sm'
                  : 'bg-[#F0F1F2] text-[#55585C] hover:bg-[#D8DCDF] hover:text-[#000000]'
              }`}
            >
              All Insights
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#292D39] text-white shadow-sm'
                    : 'bg-[#F0F1F2] text-[#55585C] hover:bg-[#D8DCDF] hover:text-[#000000]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-3 border-[#292D39] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <BookOpen className="w-12 h-12 text-[#55585C]/40 mx-auto" />
            <h3 className="text-xl font-bold text-[#292D39]">No articles matched your criteria</h3>
            <p className="text-sm text-[#55585C]">Try adjusting your search terms or selecting another category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <motion.article
                key={post.id || idx}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl border border-[#D8DCDF] hover:border-[#292D39] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden group"
              >
                {post.cover_image && (
                  <div className="w-full h-48 overflow-hidden bg-[#F0F1F2] border-b border-[#D8DCDF]">
                    <img 
                      src={resolveMediaUrl(post.cover_image)} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      onError={(e) => {
                        const filename = post.cover_image.split('/').pop();
                        if (!e.currentTarget.src.endsWith(filename)) {
                          e.currentTarget.src = `/uploads/${filename}`;
                        } else {
                          e.currentTarget.parentElement.style.display = 'none';
                        }
                      }}
                    />
                  </div>
                )}
                <div className="p-8">
                  {/* Category & Date */}
                  <div className="flex items-center justify-between text-xs text-[#55585C] mb-4">
                    <span className="px-3 py-1 rounded-full font-bold bg-[#F0F1F2] text-[#292D39] border border-[#D8DCDF]">
                      {post.category_name || 'Supply Chain'}
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.published_at || 'Recent'}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#000000] mb-3 leading-snug group-hover:text-[#292D39] transition-colors">
                    <Link to={`/insights/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-[#55585C] leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer Info */}
                <div className="px-8 pb-8 pt-4 border-t border-[#D8DCDF] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-[#55585C]">
                    <User className="w-3.5 h-3.5 text-[#292D39]" />
                    <span>{post.author || 'Dr. Krishnan Sampath'}</span>
                  </div>

                  <Link
                    to={`/insights/${post.slug}`}
                    className="inline-flex items-center gap-1.5 font-bold text-[#000000] group-hover:text-[#292D39] transition-colors"
                  >
                    <span>Read Full</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
