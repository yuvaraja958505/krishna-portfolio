import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Eye, ArrowLeft, Share2, BookOpen, Clock } from 'lucide-react';
import { portfolioApi } from '../services/api';
import { resolveMediaUrl } from '../utils/mediaUrl';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await portfolioApi.getBlogPostBySlug(slug);
        if (res.success && res.data) {
          setPost(res.data);
        } else {
          setError('Article could not be found.');
        }
      } catch (err) {
        setError(err.message || 'Error loading article.');
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-3 border-[#292D39] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold text-[#000000] mb-4">Article Not Found</h2>
        <p className="text-[#55585C] mb-8">{error || 'The requested article is currently unavailable.'}</p>
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#000000] text-white hover:bg-[#292D39] font-semibold text-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Insights</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="bg-white min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#55585C] hover:text-[#000000] transition-colors uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        {/* Category & Date */}
        <div className="flex items-center gap-3 mb-6">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#F0F1F2] text-[#292D39] border border-[#D8DCDF]">
            {post.category_name || 'Supply Chain SCM'}
          </span>
          <span className="text-xs text-[#55585C] flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {post.published_at}
          </span>
          <span className="text-xs text-[#55585C] flex items-center gap-1.5 ml-auto">
            <Eye className="w-3.5 h-3.5" />
            {post.views || 0} views
          </span>
        </div>

        {/* Article Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#000000] tracking-tight leading-[1.2] mb-6">
          {post.title}
        </h1>

        {/* Featured Cover Image */}
        {post.cover_image && (
          <div className="mb-10 rounded-3xl overflow-hidden border border-[#D8DCDF] shadow-sm max-h-[460px] bg-[#F0F1F2]">
            <img 
              src={resolveMediaUrl(post.cover_image)} 
              alt={post.title} 
              className="w-full h-full object-cover" 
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

        {/* Author Byline */}
        <div className="p-4 rounded-2xl bg-[#F0F1F2] border border-[#D8DCDF] flex items-center gap-4 mb-10">
          <div className="w-12 h-12 rounded-full bg-[#000000] text-white flex items-center justify-center font-bold text-lg">
            KS
          </div>
          <div>
            <div className="text-sm font-bold text-[#000000]">{post.author || 'Prof. (Dr.) Krishnan Sampath'}</div>
            <div className="text-xs text-[#55585C]">Business Doctor • IAF Veteran • Ph.D. in Construction SCM</div>
          </div>
        </div>

        {/* Excerpt Lead */}
        <div className="text-lg font-medium text-[#292D39] leading-relaxed border-l-4 border-[#292D39] pl-6 mb-10 italic bg-[#F0F1F2]/60 py-3 rounded-r-xl">
          {post.excerpt}
        </div>

        {/* Main Content */}
        <div className="prose prose-slate max-w-none text-base text-[#55585C] leading-relaxed space-y-6">
          {post.content.split('\n\n').map((paragraph, index) => {
            const trimmed = paragraph.trim();
            const imgMatch = trimmed.match(/^!\[(.*?)\]\((.*?)\)$/);
            if (imgMatch) {
              return (
                <figure key={index} className="my-8 rounded-2xl overflow-hidden border border-[#D8DCDF] shadow-sm bg-[#F0F1F2]">
                  <img src={resolveMediaUrl(imgMatch[2])} alt={imgMatch[1]} className="w-full h-auto object-cover max-h-[480px]" />
                  {imgMatch[1] && (
                    <figcaption className="p-3 text-center text-xs text-[#55585C] italic bg-white border-t border-[#D8DCDF]">
                      {imgMatch[1]}
                    </figcaption>
                  )}
                </figure>
              );
            }
            return (
              <p key={index} className="leading-relaxed">
                {paragraph}
              </p>
            );
          })}
        </div>

        {/* Author Footer Bio */}
        <div className="mt-16 pt-8 bg-[#292D39] text-white p-8 rounded-3xl border border-[#292D39] shadow-xl">
          <h3 className="text-lg font-bold text-white mb-2">About the Author</h3>
          <p className="text-sm text-[#D8DCDF] leading-relaxed">
            Prof. (Dr.) Krishnan Sampath is an Indian Air Force veteran with 40+ years of corporate leadership, executive logistics, and doctoral research in construction supply chain risk mitigation. He leads AVS Business Consultants, mentoring SMEs and family businesses across India.
          </p>
          <div className="mt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[#D8DCDF] uppercase tracking-wider"
            >
              <span>Engage Dr. Sampath for Speaking or Consulting</span>
              <span className="text-sm">→</span>
            </Link>
          </div>
        </div>

      </div>
    </article>
  );
}
