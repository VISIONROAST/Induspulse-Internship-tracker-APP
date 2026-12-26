import React, { useState } from 'react';
import {
  Compass,
  Award,
  Briefcase,
  Newspaper,
  Clock,
  Sparkles,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { Opportunity, NewsItem, UserProfile, DashboardStats } from '../types';
import { OpportunityCard } from '../components/OpportunityCard';

interface DashboardViewProps {
  profile: UserProfile | null;
  stats: DashboardStats | null;
  opportunities: Opportunity[];
  news: NewsItem[];
  onSelectOpportunity: (opp: Opportunity) => void;
  onToggleSave: (id: string) => void;
  onNavigateTab: (tab: string) => void;
  onTriggerSync: () => void;
  isIngesting: boolean;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  stats,
  opportunities,
  news,
  onSelectOpportunity,
  onToggleSave,
  onNavigateTab,
  onTriggerSync,
  isIngesting,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const greetingName = profile ? profile.name.split(' ')[0] : 'Engineer';

  // Filter opportunities on radar
  const filteredOpportunities = opportunities.filter((opp) => {
    if (activeFilter === 'free_certs') {
      return opp.type === 'certification' && opp.certificatePricing === 'FREE_CERTIFICATE';
    }
    if (activeFilter === 'internships') {
      return opp.type === 'internship';
    }
    if (activeFilter === 'remote') {
      return opp.remote;
    }
    if (activeFilter === 'urgent_deadline') {
      if (!opp.deadline) return false;
      const d = new Date(opp.deadline);
      const now = new Date();
      const diff = Math.ceil((d.getTime() - now.getTime()) / (1000 * 3600 * 24));
      return diff >= 0 && diff <= 7;
    }
    if (activeFilter === 'high_match') {
      return (opp.matchScore || 0) >= 70;
    }
    if (activeFilter === 'live_only') {
      return !opp.isDemo;
    }
    return true;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-orange-50/70 via-white to-orange-50/40 border border-orange-200 rounded-2xl p-6 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Welcome back, {greetingName} 👋
              </h1>
              <span className="hidden sm:inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                Radar Active
              </span>
            </div>
            <p className="text-sm text-slate-600">
              Verified Industrial Career & Industry 4.0 Radar calibrated for{' '}
              <span className="font-semibold text-slate-900">{profile?.branch || 'Engineering'}</span>.
            </p>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <button
              onClick={onTriggerSync}
              disabled={isIngesting}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition disabled:opacity-50 shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isIngesting ? 'animate-spin' : ''}`} />
              <span>{isIngesting ? 'Scanning...' : 'Scan New Sources'}</span>
            </button>
            <button
              onClick={() => onNavigateTab('industria-ai')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold transition shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>Ask IndustriaAI</span>
            </button>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-orange-200/60 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <div>
            Target Discipline:{' '}
            <span className="font-semibold text-slate-900">{profile?.branch || 'Production Engineering'}</span> •{' '}
            Passing: <span className="font-semibold text-slate-900">{profile?.year || '3rd Year'}</span>
          </div>
          <div>
            Last Radar Sweep:{' '}
            <span className="font-semibold text-slate-900">
              {stats ? new Date(stats.lastUpdated).toLocaleTimeString() : 'Just now'}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Radar Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div
          onClick={() => onNavigateTab('opportunities')}
          className="bg-white border border-slate-200 hover:border-orange-300 p-4 rounded-2xl shadow-xs cursor-pointer transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] uppercase tracking-wider font-bold">
              Discovered
            </span>
            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600 group-hover:scale-105 transition-transform">
              <Compass className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {stats?.totalOpportunities || opportunities.length}
          </div>
          <div className="text-xs text-slate-500 mt-1">Total Radar Records</div>
        </div>

        <div
          onClick={() => onNavigateTab('certifications')}
          className="bg-white border border-slate-200 hover:border-emerald-300 p-4 rounded-2xl shadow-xs cursor-pointer transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] uppercase tracking-wider font-bold text-emerald-700">
              Free Certs
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {stats?.freeCertificationsCount ||
              opportunities.filter(
                (o) => o.type === 'certification' && o.certificatePricing === 'FREE_CERTIFICATE'
              ).length}
          </div>
          <div className="text-xs text-slate-500 mt-1">100% Free Badges</div>
        </div>

        <div
          onClick={() => onNavigateTab('internships')}
          className="bg-white border border-slate-200 hover:border-orange-300 p-4 rounded-2xl shadow-xs cursor-pointer transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] uppercase tracking-wider font-bold text-orange-700">
              Internships
            </span>
            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600 group-hover:scale-105 transition-transform">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {stats?.internshipsCount || opportunities.filter((o) => o.type === 'internship').length}
          </div>
          <div className="text-xs text-slate-500 mt-1">Plant & R&D Roles</div>
        </div>

        <div
          onClick={() => onNavigateTab('news')}
          className="bg-white border border-slate-200 hover:border-slate-300 p-4 rounded-2xl shadow-xs cursor-pointer transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] uppercase tracking-wider font-bold">
              Industry Intel
            </span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 group-hover:scale-105 transition-transform">
              <Newspaper className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {stats?.industryNewsCount || news.length}
          </div>
          <div className="text-xs text-slate-500 mt-1">Smart Factory News</div>
        </div>

        <div
          onClick={() => setActiveFilter('urgent_deadline')}
          className="bg-white border border-slate-200 hover:border-orange-300 p-4 rounded-2xl shadow-xs cursor-pointer transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] uppercase tracking-wider font-bold text-orange-600">
              Deadlines
            </span>
            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600 group-hover:scale-105 transition-transform">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-orange-600">
            {stats?.deadlinesThisWeekCount || 0}
          </div>
          <div className="text-xs text-slate-500 mt-1">Closing This Week</div>
        </div>
      </div>

      {/* Main Grid: Opportunity Radar Feed + Right Industry Intelligence Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Opportunity Radar */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Compass className="w-5 h-5 text-orange-500" />
                <span>Opportunity Radar Feed</span>
              </h2>
              <p className="text-xs text-slate-500">
                Showing {filteredOpportunities.length} opportunities ranked by profile relevance
              </p>
            </div>

            {/* Clean Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {[
                { id: 'all', label: 'All' },
                { id: 'high_match', label: 'High Match (≥70%)' },
                { id: 'free_certs', label: 'Free Badges' },
                { id: 'internships', label: 'Internships' },
                { id: 'remote', label: 'Remote' },
                { id: 'urgent_deadline', label: 'Closing Soon' },
                { id: 'live_only', label: 'Live Records' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setActiveFilter(pill.id)}
                  className={`px-3 py-1 rounded-lg font-medium transition ${
                    activeFilter === pill.id
                      ? 'bg-orange-500 text-white shadow-xs'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {filteredOpportunities.length === 0 ? (
            <div className="p-8 text-center bg-white border border-slate-200 rounded-2xl shadow-xs">
              <Compass className="w-10 h-10 text-slate-400 mx-auto mb-2" />
              <div className="text-sm font-bold text-slate-900">
                No opportunities matching current radar filter.
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Try switching the filter back to 'All' or scan new sources.
              </p>
              <button
                onClick={() => setActiveFilter('all')}
                className="mt-3 px-4 py-2 rounded-lg text-xs font-semibold bg-orange-500 text-white hover:bg-orange-600 transition shadow-xs"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredOpportunities.map((opp) => (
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

        {/* Right 1 Col: Industry Intelligence & Trending Manufacturing News */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <div className="flex items-center gap-2">
                <Newspaper className="w-4 h-4 text-orange-500" />
                <h3 className="font-bold text-slate-900 text-sm">Industry 4.0 Intel</h3>
              </div>
              <button
                onClick={() => onNavigateTab('news')}
                className="text-xs text-orange-600 hover:text-orange-700 font-semibold flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-3">
              {news.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-slate-50 hover:bg-orange-50/40 border border-slate-200 hover:border-orange-200 transition"
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                    <span className="text-orange-700 font-semibold">{item.category}</span>
                    <span>{item.source}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-2 hover:text-orange-600 leading-snug">
                    <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {item.headline}
                    </a>
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 font-sans">
                    {item.shortAiSummary}
                  </p>
                  <div className="mt-2 pt-1.5 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">
                      {new Date(item.publishedAt).toLocaleDateString()}
                    </span>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-600 font-semibold hover:underline flex items-center gap-0.5"
                    >
                      Source ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Banner: IndustriaAI Prompt Sandbox */}
          <div className="bg-gradient-to-br from-orange-500 to-amber-600 text-white rounded-2xl p-5 shadow-xs">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-white text-base">IndustriaAI Guidance</span>
            </div>
            <p className="text-xs text-orange-50 leading-relaxed font-sans mb-4">
              Curious how Digital Twins are applied in automotive manufacturing or which PLC skills to learn next?
            </p>
            <button
              onClick={() => onNavigateTab('industria-ai')}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-orange-50 text-orange-700 text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
            >
              <span>Ask IndustriaAI Anything</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
