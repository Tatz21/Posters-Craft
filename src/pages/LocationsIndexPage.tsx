import React, { useState } from 'react';
import { Link } from '../lib/router';
import { ROUTES, getLocationRoute } from '../lib/links';
import {
  WEST_BENGAL_CITY_NAMES,
  INDIAN_STATE_NAMES,
} from '../config/keywords';
import { LocationHubGrid } from '../components/locations/LocationHubGrid';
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D8D2C5] text-xs font-mono text-[#D9381E]">
            <MapPin className="w-3.5 h-3.5" />
            <span>Regional &amp; National Service Centers</span>
          </div>

          <h1 className="text-3xl sm:text-6xl font-light text-[#141311] tracking-tight">
            Digital Marketing, Web &amp; App Development{' '}
            <span className="font-serif italic text-[#D9381E]">Across India</span>
          </h1>

          <p className="text-sm sm:text-base text-[#524E46] leading-relaxed">
            Headquartered with a 1,200 sq.ft. creative studio in Baguiati, Kolkata, PostersCraft
            delivers performance digital marketing, custom React websites, and Flutter mobile apps
            to startups and businesses across West Bengal and 30 Indian states.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-3 rounded-2xl bg-white border border-[#D8D2C5]">
          {/* Tabs */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('wb')}
              className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'wb'
                  ? 'bg-[#141311] text-[#F6F3EC] shadow'
                  : 'bg-[#EDE8DC] text-[#524E46] hover:text-[#141311]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>West Bengal Cities ({WEST_BENGAL_CITY_NAMES.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('india')}
              className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'india'
                  ? 'bg-[#141311] text-[#F6F3EC] shadow'
                  : 'bg-[#EDE8DC] text-[#524E46] hover:text-[#141311]'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>All India States ({INDIAN_STATE_NAMES.length})</span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <label htmlFor="location-search-input" className="sr-only">
              Search location by city or state
            </label>
            <Search className="w-4 h-4 text-[#736D63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="location-search-input"
              type="text"
              aria-label={`Search ${activeTab === 'wb' ? 'city in West Bengal' : 'state'}`}
              placeholder={`Search ${activeTab === 'wb' ? 'city in West Bengal' : 'state'}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F6F3EC] border border-[#D8D2C5] text-xs text-[#141311] placeholder-[#736D63] focus:outline-none focus:border-[#D9381E]"
            />
          </div>
        </div>
      </section>

      {/* Grid of Locations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {activeTab === 'wb' ? (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#141311] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D9381E]" />
                West Bengal City Hubs
              </h2>
              <span className="text-xs font-mono text-[#736D63]">
                {filteredWbCities.length} locations available
              </span>
            </div>

            <LocationHubGrid
              id="wb-locations-grid"
              cities={filteredWbCities}
              columns={4}
              showServices={true}
              showDistance={true}
            />
          </div>
        ) : (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#141311] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E4E3E0]" />
                All India State Coverage
              </h2>
              <span className="text-xs font-mono text-[#736D63]">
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
                    className="p-5 rounded-2xl bg-white border border-[#D8D2C5] hover:border-[#D8D2C5] transition-all group flex flex-col justify-between space-y-3 hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono text-[#736D63] uppercase tracking-wider font-bold">
                          India Regional Desk
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#736D63] group-hover:text-[#141311] group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="text-base font-bold text-[#141311] group-hover:text-[#D9381E] transition-colors">
                        {state}
                      </h3>
                      <p className="text-xs text-[#736D63] mt-1 line-clamp-2">
                        Best Digital Marketing Agency, Website Development Company &amp; App Development in {state}.
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#E6E0D3] text-[11px] text-[#D9381E] font-mono flex items-center gap-1.5">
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
