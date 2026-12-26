import React, { useState } from 'react';
import {
  Briefcase,
  Search,
  ArrowUpDown,
} from 'lucide-react';
import { Opportunity, UserProfile } from '../types';
import { OpportunityCard } from '../components/OpportunityCard';

interface InternshipsViewProps {
  opportunities: Opportunity[];
  profile: UserProfile | null;
  onSelectOpportunity: (opp: Opportunity) => void;
  onToggleSave: (id: string) => void;
}

export const InternshipsView: React.FC<InternshipsViewProps> = ({
  opportunities,
  profile,
  onSelectOpportunity,
  onToggleSave,
}) => {
  const [search, setSearch] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [paidOnly, setPaidOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'relevant' | 'newest' | 'deadline' | 'verified'>('relevant');

  // Filter to internships only
  let list = opportunities.filter((o) => o.type === 'internship');

  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      (o) =>
        o.title.toLowerCase().includes(q) ||
        o.organization.toLowerCase().includes(q) ||
        o.requiredSkills.some((s) => s.toLowerCase().includes(q)) ||
        o.location.toLowerCase().includes(q)
    );
  }

  if (selectedDomain !== 'all') {
    list = list.filter((o) => o.category.toLowerCase() === selectedDomain.toLowerCase());
  }

  if (remoteOnly) {
    list = list.filter((o) => o.remote);
  }

  if (paidOnly) {
    list = list.filter((o) => o.paid);
  }

  // Sort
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
    if (sortBy === 'verified') {
      return new Date(b.lastVerifiedAt).getTime() - new Date(a.lastVerifiedAt).getTime();
    }
    return 0;
  });

  const domains = [
    'All',
    'Industry 4.0',
    'Industrial Automation',
    'Robotics',
    'Manufacturing',
    'EV Manufacturing',
    'Supply Chain',
    'Quality Engineering',
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs">
                <Briefcase className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">
                Industrial & Manufacturing Internships
              </h1>
            </div>
            <p className="text-xs text-slate-600">
              Verified plant engineering, smart factory, IIoT, robotics, and supply chain internships.
            </p>
          </div>

          <div className="text-right text-xs text-slate-600">
            <span className="text-orange-600 font-bold text-lg">{list.length}</span> Active Internships
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search company, skill, city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            />
          </div>

          {/* Domain Filter */}
          <div>
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            >
              {domains.map((d) => (
                <option key={d} value={d.toLowerCase()}>
                  Domain: {d}
                </option>
              ))}
            </select>
          </div>

          {/* Checkbox toggles */}
          <div className="flex items-center gap-4 px-2">
            <label className="flex items-center gap-1.5 cursor-pointer text-slate-700 font-medium text-xs">
              <input
                type="checkbox"
                checked={remoteOnly}
                onChange={(e) => setRemoteOnly(e.target.checked)}
                className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
              />
              <span>Remote Only</span>
            </label>

            <label className="flex items-center gap-1.5 cursor-pointer text-slate-700 font-medium text-xs">
              <input
                type="checkbox"
                checked={paidOnly}
                onChange={(e) => setPaidOnly(e.target.checked)}
                className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
              />
              <span>Paid Only</span>
            </label>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            >
              <option value="relevant">Sort: Most Relevant to Profile</option>
              <option value="newest">Sort: Newly Discovered</option>
              <option value="deadline">Sort: Deadline Approaching</option>
              <option value="verified">Sort: Recently Verified</option>
            </select>
          </div>
        </div>
      </div>

      {/* Internships Grid */}
      {list.length === 0 ? (
        <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl shadow-xs">
          <Briefcase className="w-10 h-10 text-slate-400 mx-auto mb-2" />
          <h3 className="text-base font-bold text-slate-900">No internships match these filters</h3>
          <p className="text-xs text-slate-500 mt-1">
            Try adjusting your search criteria or resetting filters.
          </p>
        </div>
      ) : (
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
      )}
    </div>
  );
};
