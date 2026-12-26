import React, { useState } from 'react';
import { Trophy, Search } from 'lucide-react';
import { Opportunity, UserProfile } from '../types';
import { OpportunityCard } from '../components/OpportunityCard';

interface CompetitionsViewProps {
  opportunities: Opportunity[];
  profile: UserProfile | null;
  onSelectOpportunity: (opp: Opportunity) => void;
  onToggleSave: (id: string) => void;
}

export const CompetitionsView: React.FC<CompetitionsViewProps> = ({
  opportunities,
  profile,
  onSelectOpportunity,
  onToggleSave,
}) => {
  const [search, setSearch] = useState('');

  let list = opportunities.filter((o) => o.type === 'competition' || o.type === 'research');

  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      (o) =>
        o.title.toLowerCase().includes(q) ||
        o.organization.toLowerCase().includes(q) ||
        o.category.toLowerCase().includes(q) ||
        o.description.toLowerCase().includes(q)
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs">
                <Trophy className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">
                Industrial Hackathons & Engineering Competitions
              </h1>
            </div>
            <p className="text-xs text-slate-600">
              Robotics grand challenges, smart factory hackathons, AGV navigation contests, and student innovation competitions.
            </p>
          </div>

          <div className="text-right text-xs text-slate-600">
            <span className="text-orange-600 font-bold text-lg">{list.length}</span> Active Challenges
          </div>
        </div>

        {/* Search */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search AGV, robotics, case study, hackathons..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      {list.length === 0 ? (
        <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl shadow-xs">
          <Trophy className="w-10 h-10 text-slate-400 mx-auto mb-2" />
          <h3 className="text-base font-bold text-slate-900">No competitions match your search</h3>
          <p className="text-xs text-slate-500 mt-1">Try searching for robotics, AGV, or challenges.</p>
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
