import React, { useState } from 'react';
import { Link } from '../lib/router';
import { ROUTES, getLocationRoute } from '../lib/links';
import {
  WEST_BENGAL_CITY_NAMES,
  INDIAN_STATE_NAMES,
  WEST_BENGAL_LOCATIONS,
  INDIAN_STATE_LOCATIONS,
} from '../config/keywords';
import { CTASection } from '../components/sections/CTASection';
import {
  MapPin,
  Search,
  Building2,
  Compass,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Globe2,
} from 'lucide-react';

export const LocationsIndexPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'wb' | 'india'>('wb');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredWbCities = WEST_BENGAL_CITY_NAMES.filter((city) =>
    city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredStates = INDIAN_STATE_NAMES.filter((state) =>
    state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-12 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center sm:text-left space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-xs font-mono text-[#F27D26]">
            <MapPin className="w-3.5 h-3.5" />
            <span>Regional &amp; National Service Centers</span>
          </div>

          <h1 className="text-3xl sm:text-6xl font-light text-[#F5F5F0] tracking-tight">
            Digital Marketing, Web &amp; App Development{' '}
            <span className="font-serif italic text-white">Across India</span>
          </h1>

          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            Headquartered with a 1,200 sq.ft. creative studio in Baguiati, Kolkata, PostersCraft
            delivers performance digital marketing, custom React websites, and Flutter mobile apps
            to startups and businesses across West Bengal and 30 Indian states.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-3 rounded-2xl bg-[#141414] border border-white/10">
          {/* Tabs */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('wb')}
              className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'wb'
                  ? 'bg-[#E4E3E0] text-black shadow'
                  : 'bg-[#1A1A1A] text-white/70 hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>West Bengal Cities ({WEST_BENGAL_CITY_NAMES.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('india')}
              className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'india'
                  ? 'bg-[#E4E3E0] text-black shadow'
                  : 'bg-[#1A1A1A] text-white/70 hover:text-white'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>All India States ({INDIAN_STATE_NAMES.length})</span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search ${activeTab === 'wb' ? 'city in West Bengal' : 'state'}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0A0A0A] border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#F27D26]"
            />
          </div>
        </div>
      </section>

      {/* Grid of Locations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {activeTab === 'wb' ? (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F27D26]" />
                West Bengal City Hubs
              </h2>
              <span className="text-xs font-mono text-white/50">
                {filteredWbCities.length} locations available
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredWbCities.map((city) => {
                const slug = city.toLowerCase().replace(/\s+/g, '-');
                const data = WEST_BENGAL_LOCATIONS[slug];
                return (
                  <Link
                    key={city}
                    href={getLocationRoute(slug)}
                    className="p-5 rounded-2xl bg-[#141414] border border-white/10 hover:border-[#F27D26]/50 transition-all group flex flex-col justify-between space-y-4 hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono text-[#F27D26] uppercase tracking-wider font-bold">
                          West Bengal
                        </span>
                        <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-[#F27D26] group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-[#F27D26] transition-colors">
                        {city}
                      </h3>
                      <p className="text-xs text-white/50 mt-1 line-clamp-2 leading-relaxed">
                        Best Digital Marketing Agency, Web Development &amp; App Development in {city}.
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/5 flex flex-wrap gap-1.5">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-white/70">
                        Digital Marketing
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-white/70">
                        Web Dev
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-white/70">
                        Mobile Apps
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E4E3E0]" />
                All India State Coverage
              </h2>
              <span className="text-xs font-mono text-white/50">
                {filteredStates.length} states &amp; UTs available
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredStates.map((state) => {
                const slug = state.toLowerCase().replace(/\s+/g, '-');
                return (
                  <Link
                    key={state}
                    href={getLocationRoute(slug)}
                    className="p-5 rounded-2xl bg-[#141414] border border-white/10 hover:border-white/30 transition-all group flex flex-col justify-between space-y-3 hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider font-bold">
                          India Regional Desk
                        </span>
                        <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-[#F27D26] transition-colors">
                        {state}
                      </h3>
                      <p className="text-xs text-white/50 mt-1 line-clamp-2">
                        Best Digital Marketing Agency, Website Development Company &amp; App Development in {state}.
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/5 text-[11px] text-[#F27D26] font-mono flex items-center gap-1.5">
                      <span>View Dedicated {state} Hub</span>
                      <span>→</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Launch in Your City or State?"
        subtitle="Connect with our technical leads for a free engineering audit, custom estimate, and marketing roadmap."
        buttonText="Discuss Your Location Brief"
      />
    </div>
  );
};
