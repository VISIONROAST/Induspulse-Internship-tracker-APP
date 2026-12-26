import React, { useState } from 'react';
import { Award, Search } from 'lucide-react';
import { Opportunity, UserProfile } from '../types';
import { OpportunityCard } from '../components/OpportunityCard';

interface CertificationsViewProps {
  opportunities: Opportunity[];
  profile: UserProfile | null;
  onSelectOpportunity: (opp: Opportunity) => void;
  onToggleSave: (id: string) => void;
}

export const CertificationsView: React.FC<CertificationsViewProps> = ({
  opportunities,
  profile,
  onSelectOpportunity,
  onToggleSave,
}) => {
  const [search, setSearch] = useState('');
  const [pricingFilter, setPricingFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [domainFilter, setDomainFilter] = useState<string>('all');

  // Filter to certifications only
  let list = opportunities.filter((o) => o.type === 'certification');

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

  if (pricingFilter !== 'all') {
    list = list.filter((o) => o.certificatePricing === pricingFilter);
  }

  if (difficultyFilter !== 'all') {
    list = list.filter((o) => o.difficulty?.toLowerCase() === difficultyFilter.toLowerCase());
  }

  if (domainFilter !== 'all') {
    list = list.filter((o) => o.category.toLowerCase() === domainFilter.toLowerCase());
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs">
                <Award className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">
                Verified Industrial & Automation Certifications
              </h1>
            </div>
            <p className="text-xs text-slate-600">
              Verified credentials for Industry 4.0, PLC/SCADA, Robotics, IoT, and Lean Manufacturing.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
              {list.filter((c) => c.certificatePricing === 'FREE_CERTIFICATE').length} Free Badges Available
            </span>
          </div>
        </div>

        {/* Pricing Transparency Explainer Banner */}
        <div className="mt-4 p-3.5 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="flex items-start gap-2 text-emerald-800">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 mt-1 shrink-0" />
            <div>
              <span className="font-bold">100% Free Certificate: </span>
              Both the curriculum and verified credential/badge are completely free.
            </div>
          </div>

          <div className="flex items-start gap-2 text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 mt-1 shrink-0" />
            <div>
              <span className="font-bold">Free Audit / Paid Cert: </span>
              Course materials are free to study; verified certificate requires an exam fee or aid.
            </div>
          </div>

          <div className="flex items-start gap-2 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400 mt-1 shrink-0" />
            <div>
              <span className="font-bold">Paid Course + Cert: </span>
              Standard industrial program provided by major OEMs or universities.
            </div>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search PLC, Siemens, IoT..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            />
          </div>

          {/* Pricing Filter */}
          <div>
            <select
              value={pricingFilter}
              onChange={(e) => setPricingFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            >
              <option value="all">Pricing: All Credential Types</option>
              <option value="FREE_CERTIFICATE">100% Free Course + Free Certificate</option>
              <option value="PAID_CERTIFICATE">Free Audit Mode + Paid Certificate</option>
              <option value="PAID_COURSE">Paid Course + Certificate</option>
            </select>
          </div>

          {/* Domain Filter */}
          <div>
            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            >
              <option value="all">Domain: All Categories</option>
              <option value="industry 4.0">Industry 4.0</option>
              <option value="industrial automation">Industrial Automation & PLC</option>
              <option value="robotics">Robotics</option>
              <option value="manufacturing">Digital Manufacturing</option>
              <option value="iot">Industrial IoT</option>
              <option value="digital twin">Digital Twins</option>
              <option value="supply chain">Supply Chain</option>
            </select>
          </div>

          {/* Difficulty Level */}
          <div>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            >
              <option value="all">Level: All Difficulties</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      {list.length === 0 ? (
        <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl shadow-xs">
          <Award className="w-10 h-10 text-slate-400 mx-auto mb-2" />
          <h3 className="text-base font-bold text-slate-900">No certifications match selected filters</h3>
          <p className="text-xs text-slate-500 mt-1">
            Try adjusting your search criteria or switching to all pricing types.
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
