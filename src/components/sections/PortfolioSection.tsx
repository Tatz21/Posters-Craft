import React, { useState } from 'react';
import { portfolioProjects } from '../../content/portfolio';
import { PortfolioProject } from '../../types';
import { Link } from '../../lib/router';
import { ROUTES } from '../../lib/links';
import {
  ExternalLink,
  Layers,
  ArrowRight,
  Search,
  Sparkles,
  TrendingUp,
  Tag,
  Check,
} from 'lucide-react';

interface PortfolioSectionProps {
  limit?: number;
  initialCategory?: string;
  showSearch?: boolean;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  limit,
  initialCategory = 'All',
  showSearch = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const categories = [
    'All',
    'Web Development',
    'Mobile Apps',
    'Video & Reels',
    'Branding & Design',
    'Marketing & SEO',
  ];

  const filteredProjects = portfolioProjects.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const displayedProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  return (
    <section className="py-20 sm:py-28 bg-[#0A0A0A] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-3">
              Portfolio Directory
            </p>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F5F5F0]">
              Selected Works <span className="font-serif italic text-white">&amp; Deployments</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/60 max-w-2xl leading-relaxed">
              Proven digital platforms, mobile software, viral editing, and brand transformations
              delivered for leading brands across India and global markets.
            </p>
          </div>

          <Link
            href={ROUTES.CONTACT}
            className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E4E3E0] hover:bg-white text-black font-bold text-xs uppercase tracking-widest shadow-xl transition-all"
          >
            <span>Have a Project in Mind?</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 sm:pb-0 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#E4E3E0] text-black shadow-md'
                    : 'bg-[#141414] text-white/60 hover:text-white hover:bg-[#1C1C1C] border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          {showSearch && (
            <div className="relative w-full lg:w-72">
              <label htmlFor="portfolio-search-input" className="sr-only">
                Search portfolio projects or tags
              </label>
              <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="portfolio-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search projects or tags"
                placeholder="Search projects or tags..."
                className="w-full pl-10 pr-4 py-2 bg-[#141414] border border-white/10 focus:border-white/30 rounded-full text-xs text-white placeholder-white/40 focus:outline-none transition-colors font-mono"
              />
            </div>
          )}
        </div>

        {/* Projects Grid */}
        {displayedProjects.length === 0 ? (
          <div className="text-center py-16 bg-[#141414] rounded-2xl border border-white/10">
            <p className="text-white/40 text-sm font-mono">No matching projects found for this filter.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-[#F27D26] text-xs hover:underline font-mono uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project) => (
              <div
                key={project.id}
                className="group relative rounded-2xl bg-[#141414] border border-white/10 hover:border-white/20 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-black/60"
              >
                {/* Visual Header with Gradient & Meta */}
                <div
                  className={`h-44 bg-gradient-to-br ${project.colorGradient} p-5 flex flex-col justify-between relative overflow-hidden`}
                >
                  <div className="absolute -right-4 -bottom-4 w-28 h-28 bg-white/5 rounded-full blur-xl pointer-events-none" />

                  <div className="flex items-center justify-between z-10">
                    <span className="text-[10px] font-mono font-semibold px-3 py-1 rounded-full bg-black/60 text-white backdrop-blur-md border border-white/10">
                      {project.category}
                    </span>

                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md border border-white/10 transition-colors"
                        aria-label={`Visit live website for ${project.title} (${project.client})`}
                        title={`Visit live website for ${project.title} (${project.client})`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {project.stats && (
                    <div className="z-10 bg-black/60 backdrop-blur-md rounded-xl px-3.5 py-1.5 self-start border border-white/10">
                      <span className="text-xs font-mono font-bold text-[#F27D26] mr-1.5">
                        {project.stats.metric}
                      </span>
                      <span className="text-[10px] text-white/80">{project.stats.label}</span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-[11px] font-mono text-[#F27D26] uppercase tracking-wider mb-1">
                      {project.client}
                    </div>
                    <h3 className="text-lg font-bold text-[#F5F5F0] group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs text-white/55 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Deliverables List */}
                  <div className="space-y-1.5 pt-3 border-t border-white/10">
                    {project.deliverables.slice(0, 3).map((deliv, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-white/70">
                        <Check className="w-3 h-3 text-[#F27D26] flex-shrink-0" />
                        <span className="truncate">{deliv}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#1F1F1F] text-white/50 border border-white/5"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="p-5 pt-0 border-t border-white/10 mt-auto">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2.5 px-4 rounded-full bg-[#1F1F1F] hover:bg-[#292929] text-white/80 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    <span>View Project Case Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F27D26]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
            <div className="relative w-full max-w-2xl bg-[#111111] border border-white/15 rounded-2xl shadow-2xl p-7 overflow-hidden max-h-[90vh] flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#1F1F1F] border border-white/10 text-neutral-300 hover:text-white flex items-center justify-center transition-colors text-base"
                aria-label="Close project modal"
              >
                ✕
              </button>

              <div className="mb-5">
                <span className="text-xs font-mono text-[#F27D26] uppercase tracking-wider block mb-1">
                  {selectedProject.client} • {selectedProject.category}
                </span>
                <h3 className="text-2xl font-bold text-[#F5F5F0]">{selectedProject.title}</h3>
              </div>

              <div className="space-y-5 overflow-y-auto pr-1 text-sm text-white/70">
                <p className="leading-relaxed">{selectedProject.description}</p>

                {selectedProject.stats && (
                  <div className="p-4 rounded-xl bg-[#0A0A0A] border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold font-mono text-[#F27D26]">
                        {selectedProject.stats.metric}
                      </div>
                      <div className="text-xs text-white/50">{selectedProject.stats.label}</div>
                    </div>
                    <Sparkles className="w-6 h-6 text-[#E4E3E0]" />
                  </div>
                )}

                <div>
                  <h4 className="font-semibold text-white mb-2 text-xs font-mono uppercase tracking-wider">
                    Full Deliverables:
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.deliverables.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-white/80">
                        <Check className="w-4 h-4 text-[#F27D26]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-2 text-xs font-mono uppercase tracking-wider">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-3 py-1 rounded-full bg-[#1A1A1A] text-white/70 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                {selectedProject.url ? (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit live website for ${selectedProject.title} (${selectedProject.client})`}
                    title={`Visit live website for ${selectedProject.title} (${selectedProject.client})`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1F1F1F] hover:bg-[#2A2A2A] text-xs font-bold uppercase tracking-wider text-white border border-white/10 transition-colors"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div />
                )}

                <Link
                  href={ROUTES.CONTACT}
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-2.5 rounded-full bg-[#E4E3E0] hover:bg-white text-xs font-bold uppercase tracking-widest text-black shadow-lg transition-colors"
                >
                  Start Similar Project →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
