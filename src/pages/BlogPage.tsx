import React, { useState, useRef } from 'react';
import { blogPostsData } from '../content/blog';
import { BlogPost } from '../types';
import { CTASection } from '../components/sections/CTASection';
import { BlogListSkeleton } from '../components/ui/Skeleton';
import { ReadingProgressBar } from '../components/ui/ReadingProgressBar';
import { Calendar, Clock, Tag, ArrowRight, User, BookOpen } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isFiltering, setIsFiltering] = useState<boolean>(false);

  const categories = ['All', 'Engineering', 'Marketing', 'Video Production'];

  const handleCategorySelect = (cat: string) => {
    if (cat === selectedCategory) return;
    setIsFiltering(true);
    setSelectedCategory(cat);
    setTimeout(() => {
      setIsFiltering(false);
    }, 220);
  };

  const filteredPosts = blogPostsData.filter((post) => {
    if (selectedCategory === 'All') return true;
    return post.category === selectedCategory;
  });

  return (
    <div className="py-12 space-y-20">
      {/* Subtle Top Reading Progress Bar for Blog & Article Deep Dives */}
      <ReadingProgressBar showBadge={true} label="Article reading progress" />

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Engineering Journal
        </p>
        <h1 className="text-3xl sm:text-6xl font-light text-[#F5F5F0] tracking-tight">
          Engineering &amp; <span className="font-serif italic text-white">Production Insights</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/60 max-w-3xl leading-relaxed">
          Practical teardowns, architectural benchmarks, and post-production workflows from the
          PostersCraft engineering and creative studio teams.
        </p>
      </section>

      {/* Category Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategorySelect(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-[#E4E3E0] text-black shadow-md'
                  : 'bg-[#141414] text-white/60 hover:text-white hover:bg-[#1A1A1A] border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isFiltering ? (
          <BlogListSkeleton />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="p-7 rounded-3xl bg-[#141414] border border-white/10 hover:border-white/20 flex flex-col justify-between transition-all duration-200 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4 text-xs font-mono text-white/50">
                  <span className="px-3 py-1 rounded-full bg-[#1F1F1F] text-[#F27D26] border border-white/5 font-bold">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-white/40">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[#F5F5F0] group-hover:text-white transition-colors mb-3">
                  {post.title}
                </h2>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-6">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#1F1F1F] text-white/50 border border-white/5"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
                <div className="text-[11px] text-white/60">
                  <div className="text-[#F5F5F0] font-medium">{post.author.name}</div>
                  <div className="text-white/40 font-mono">{post.publishedDate}</div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="p-2.5 rounded-full bg-[#1F1F1F] text-white/70 hover:text-black hover:bg-[#E4E3E0] transition-colors"
                  aria-label={`Read article: ${post.title}`}
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
        )}
      </section>

      {/* Article Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-3xl bg-[#141414] border border-white/10 rounded-3xl shadow-2xl p-7 sm:p-9 overflow-hidden max-h-[90vh] flex flex-col">
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#1F1F1F] text-white/60 hover:text-white flex items-center justify-center border border-white/10"
              aria-label="Close article"
            >
              ✕
            </button>

            <div className="mb-6 border-b border-white/10 pb-4">
              <span className="text-xs font-mono text-[#F27D26] uppercase tracking-wider block mb-1 font-bold">
                {selectedPost.category} • {selectedPost.readTime}
              </span>
              <h2 className="text-2xl sm:text-3xl font-light text-[#F5F5F0]">{selectedPost.title}</h2>
              <div className="text-xs text-white/50 mt-2 font-mono">
                By {selectedPost.author.name} ({selectedPost.author.role}) • Published{' '}
                {selectedPost.publishedDate}
              </div>
            </div>

            <div
              data-reading-content="true"
              className="space-y-4 overflow-y-auto pr-2 text-sm text-white/70 leading-relaxed"
            >
              {selectedPost.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {selectedPost.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-3 py-1 rounded-full bg-[#1F1F1F] text-[#F27D26] border border-white/5"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="px-5 py-2.5 rounded-full bg-[#E4E3E0] hover:bg-white text-black font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <CTASection />
    </div>
  );
};
