import React, { useState } from 'react';
import { portfolioProjects } from '../../content/portfolio';
import { PortfolioProject } from '../../types';
import { Link } from '../../lib/router';
import { ROUTES } from '../../lib/links';
import {
  ExternalLink,
  ArrowRight,
  Search,
  Sparkles,
  Check,
  X,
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
      searchQuery.trim() === '' ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const displayedProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  return (
    <section className="py-16 sm:py-24 bg-transparent border-b border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[var(--text-primary)] leading-tight">
              Selected Works{' '}
              <span className="font-serif italic font-normal text-[var(--accent-vermilion)]">
                &amp; Deployments
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              Proven digital platforms, mobile software, viral editing, and brand transformations
              delivered for leading brands across India and global markets.
            </p>
          </div>

          <Link
            href={ROUTES.CONTACT}
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion-hover)] text-[#F6F3EC] font-semibold text-xs tracking-wide transition-colors"
          >
            <span>Have a Project in Mind?</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Filter Controls & Search */}
        {(showSearch || !limit) && (
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 sm:pb-0 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[var(--text-primary)] text-[var(--bg-main)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {showSearch && (
              <div className="relative w-full lg:w-72">
                <label htmlFor="portfolio-search-input" className="sr-only">
                  Search portfolio projects or tags
                </label>
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="portfolio-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search projects or tags"
                  placeholder="Search projects or tags..."
                  className="w-full pl-10 pr-4 py-2 bg-[var(--bg-surface)] border border-[var(--border-color)] focus:border-[var(--accent-vermilion)] rounded-lg text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none transition-colors font-mono"
                />
              </div>
            )}
          </div>
        )}

        {/* Projects Grid */}
        {displayedProjects.length === 0 ? (
          <div className="text-center py-16 paper-sheet">
            <p className="text-[var(--text-muted)] text-sm font-mono">
              No matching projects found for this filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-[var(--accent-vermilion)] text-xs hover:underline font-mono uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project) => (
              <article
                key={project.id}
                data-cursor="card"
                data-cursor-label="CASE"
                className="paper-sheet paper-sheet-hover overflow-hidden flex flex-col justify-between"
              >
                {/* Visual Header */}
                <div
                  className={`h-40 bg-gradient-to-br ${project.colorGradient} p-5 flex flex-col justify-between relative overflow-hidden`}
                >
                  <div className="flex items-center justify-between z-10">
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-black/70 text-[#F6F3EC] backdrop-blur-sm">
                      {project.category}
                    </span>

                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg bg-black/70 hover:bg-black text-[#F6F3EC] flex items-center justify-center transition-colors"
                        aria-label={`Visit live website for ${project.title} (${project.client})`}
                        title={`Visit live website for ${project.title} (${project.client})`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {project.stats && (
                    <div className="z-10 bg-black/75 backdrop-blur-sm rounded-lg px-3 py-1.5 self-start">
                      <span className="text-xs font-mono font-bold text-[#F6F3EC] mr-1.5 tabular-nums">
                        {project.stats.metric}
                      </span>
                      <span className="text-[11px] text-[#BEB8AA]">{project.stats.label}</span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-[11px] font-mono text-[var(--accent-vermilion)] uppercase tracking-wider mb-1">
                      {project.client}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-3 border-t border-[var(--border-subtle)]">
                    {project.deliverables.slice(0, 3).map((deliv, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]"
                      >
                        <Check className="w-3 h-3 text-[var(--accent-vermilion)] flex-shrink-0" />
                        <span className="truncate">{deliv}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[var(--bg-paper-alt)] text-[var(--text-muted)] border border-[var(--border-color)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action */}
                <div className="p-5 pt-0 mt-auto">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2.5 px-4 rounded-lg bg-[var(--bg-paper-alt)] hover:bg-[var(--bg-surface-variant)] border border-[var(--border-color)] text-[var(--text-primary)] text-xs font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <span>View Case Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-vermilion)]" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <div className="relative w-full max-w-2xl paper-sheet p-7 overflow-hidden max-h-[90vh] flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[var(--bg-paper-alt)] border border-[var(--border-color)] text-[var(--text-primary)] flex items-center justify-center transition-colors"
                aria-label="Close project modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-5 pr-10">
                <span className="text-xs font-mono text-[var(--accent-vermilion)] uppercase tracking-wider block mb-1">
                  {selectedProject.client} • {selectedProject.category}
                </span>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="space-y-5 overflow-y-auto pr-1 text-sm text-[var(--text-secondary)]">
                <p className="leading-relaxed">{selectedProject.description}</p>

                {selectedProject.stats && (
                  <div className="p-4 rounded-xl bg-[var(--bg-paper-alt)] border border-[var(--border-color)] flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold font-mono text-[var(--accent-vermilion)] tabular-nums">
                        {selectedProject.stats.metric}
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {selectedProject.stats.label}
                      </div>
                    </div>
                    <Sparkles className="w-6 h-6 text-[var(--accent-vermilion)]" />
                  </div>
                )}

                <div>
                  <h4 className="font-semibold text-[var(--text-primary)] mb-2 text-xs font-mono uppercase tracking-wider">
                    Full Deliverables
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.deliverables.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-[var(--text-primary)]">
                        <Check className="w-4 h-4 text-[var(--accent-vermilion)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-[var(--text-primary)] mb-2 text-xs font-mono uppercase tracking-wider">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-3 py-1 rounded-md bg-[var(--bg-paper-alt)] text-[var(--text-secondary)] border border-[var(--border-color)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-color)] flex items-center justify-between gap-3">
                {selectedProject.url ? (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[var(--bg-paper-alt)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-primary)] transition-colors"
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
                  className="px-5 py-2.5 rounded-lg bg-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion-hover)] text-xs font-semibold text-[#F6F3EC] transition-colors"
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
