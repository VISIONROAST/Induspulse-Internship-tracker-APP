import React, { useState } from 'react';
import { Compass, Search } from 'lucide-react';
import { Opportunity, UserProfile } from '../types';
import { OpportunityCard } from '../components/OpportunityCard';

interface OpportunitiesViewProps {
  opportunities: Opportunity[];
  profile: UserProfile | null;
  onSelectOpportunity: (opp: Opportunity) => void;
  onToggleSave: (id: string) => void;
}

export const OpportunitiesView: React.FC<OpportunitiesViewProps> = ({
  opportunities,
  profile,
  onSelectOpportunity,
  onToggleSave,
}) => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [domainFilter, setDomainFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'relevant' | 'newest' | 'deadline'>('relevant');

  let list = [...opportunities];

  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      (o) =>
        o.title.toLowerCase().includes(q) ||
        o.organization.toLowerCase().includes(q) ||
        o.category.toLowerCase().includes(q) ||
        o.requiredSkills.some((s) => s.toLowerCase().includes(q))
    );
  }

  if (typeFilter !== 'all') {
    list = list.filter((o) => o.type === typeFilter);
  }

  if (domainFilter !== 'all') {
    list = list.filter((o) => o.category.toLowerCase() === domainFilter.toLowerCase());
  }

  list.sort((a, b) => {
    if (sortBy === 'relevant') {
      return (b.matchScore || 0) - (a.matchScore || 0);
    }
    if (sortBy === 'newest') {
      return new Date(b.discoveredAt).getTime() - new Date(a.discoveredAt).getTime();
    }
    if (sortBy === 'deadline') {
      if (!a.deadline) return 1;
      if (!b.deadline) return -1;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    }
    return 0;
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs">
                <Compass className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">
                Industrial Opportunity Radar
              </h1>
            </div>
            <p className="text-xs text-slate-600">
              Aggregated real-time directory of internships, research fellowships, certifications, and competitions.
            </p>
          </div>

          <div className="text-right text-xs text-slate-600">
            <span className="text-orange-600 font-bold text-lg">{list.length}</span> Total Records
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search roles, skills, companies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            />
          </div>

          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            >
              <option value="all">Type: All Opportunity Types</option>
              <option value="internship">Internships</option>
              <option value="certification">Certifications</option>
              <option value="competition">Competitions & Hackathons</option>
              <option value="research">Research Fellowships</option>
            </select>
          </div>

          <div>
            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            >
              <option value="all">Domain: All Domains</option>
              <option value="industry 4.0">Industry 4.0</option>
              <option value="industrial automation">Industrial Automation</option>
              <option value="robotics">Robotics</option>
              <option value="manufacturing">Manufacturing</option>
              <option value="ev manufacturing">EV Manufacturing</option>
              <option value="supply chain">Supply Chain</option>
              <option value="iot">IoT</option>
            </select>
          </div>

          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            >
              <option value="relevant">Sort: Best Match for You</option>
              <option value="newest">Sort: Newly Discovered</option>
              <option value="deadline">Sort: Deadline Soon</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((opp) => (
          <OpportunityCard
            key={opp.id}
            opportunity={opp}
            onSelect={onSelectOpportunity}
            onToggleSave={onToggleSave}
            isSaved={profile?.savedOpportunityIds.includes(opp.id)}
          />
        ))}
      </div>
    </div>
  );
};
