import React, { useState } from 'react';
import {
  BookmarkCheck,
  ExternalLink,
  Trash2,
  Clock,
  Building2,
} from 'lucide-react';
import { Opportunity, UserProfile } from '../types';

interface SavedTrackerViewProps {
  opportunities: Opportunity[];
  profile: UserProfile | null;
  onSelectOpportunity: (opp: Opportunity) => void;
  onToggleSave: (id: string) => void;
  onStatusChange: (id: string, status: 'saved' | 'applied' | 'interview' | 'offer' | 'none') => void;
}

export const SavedTrackerView: React.FC<SavedTrackerViewProps> = ({
  opportunities,
  profile,
  onSelectOpportunity,
  onToggleSave,
  onStatusChange,
}) => {
  const [activeStage, setActiveStage] = useState<'all' | 'saved' | 'applied' | 'interview' | 'offer'>('all');

  const savedIds = profile?.savedOpportunityIds || [];
  const appliedIds = profile?.appliedOpportunityIds || [];
  const interviewIds = profile?.interviewOpportunityIds || [];
  const offerIds = profile?.offerOpportunityIds || [];

  // Filter opportunities in tracker
  const allTrackedIds = Array.from(new Set([...savedIds, ...appliedIds, ...interviewIds, ...offerIds]));
  let trackedOpps = opportunities.filter((o) => allTrackedIds.includes(o.id));

  if (activeStage === 'saved') {
    trackedOpps = trackedOpps.filter((o) => savedIds.includes(o.id) && !appliedIds.includes(o.id));
  } else if (activeStage === 'applied') {
    trackedOpps = trackedOpps.filter((o) => appliedIds.includes(o.id) && !interviewIds.includes(o.id));
  } else if (activeStage === 'interview') {
    trackedOpps = trackedOpps.filter((o) => interviewIds.includes(o.id) && !offerIds.includes(o.id));
  } else if (activeStage === 'offer') {
    trackedOpps = trackedOpps.filter((o) => offerIds.includes(o.id));
  }

  const getOppStage = (id: string): 'offer' | 'interview' | 'applied' | 'saved' => {
    if (offerIds.includes(id)) return 'offer';
    if (interviewIds.includes(id)) return 'interview';
    if (appliedIds.includes(id)) return 'applied';
    return 'saved';
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs">
                <BookmarkCheck className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">
                Application Pipeline & Tracker
              </h1>
            </div>
            <p className="text-xs text-slate-600">
              Manage your saved opportunities and advance them through your recruitment stages.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-xl bg-orange-50 text-orange-800 border border-orange-200 font-bold">
              {allTrackedIds.length} Total Tracked
            </span>
          </div>
        </div>

        {/* Stage Filter Tabs */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 overflow-x-auto text-xs">
          {[
            { id: 'all', label: `All (${allTrackedIds.length})` },
            { id: 'saved', label: `Saved (${savedIds.length})` },
            { id: 'applied', label: `Applied (${appliedIds.length})` },
            { id: 'interview', label: `Interviewing (${interviewIds.length})` },
            { id: 'offer', label: `Offers (${offerIds.length}) 🎉` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveStage(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl whitespace-nowrap transition font-medium border ${
                activeStage === tab.id
                  ? 'bg-orange-500 text-white border-orange-500 font-semibold shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tracker Grid / Table */}
      {trackedOpps.length === 0 ? (
        <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl shadow-xs">
          <BookmarkCheck className="w-10 h-10 text-slate-400 mx-auto mb-2" />
          <h3 className="text-base font-bold text-slate-900">No opportunities in this stage</h3>
          <p className="text-xs text-slate-500 mt-1">
            Browse the radar and click the bookmark icon on any opportunity to track it here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {trackedOpps.map((opp) => {
            const stage = getOppStage(opp.id);
            return (
              <div
                key={opp.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-orange-300 transition flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-xs mb-1">
                    <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-800 border border-orange-200 uppercase font-semibold text-[11px]">
                      {opp.type}
                    </span>
                    <span className="text-slate-600 font-medium">{opp.category}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-600">{opp.remote ? 'Remote' : opp.location}</span>
                  </div>

                  <h3
                    onClick={() => onSelectOpportunity(opp)}
                    className="text-base font-bold text-slate-900 hover:text-orange-600 cursor-pointer transition leading-snug"
                  >
                    {opp.title}
                  </h3>

                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-600 font-medium">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{opp.organization}</span>
                    {opp.deadline && (
                      <>
                        <span className="text-slate-300">•</span>
                        <span className="text-orange-600 font-semibold flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Deadline: {opp.deadline.split('T')[0]}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Pipeline Status Selector */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
                    {[
                      { id: 'saved', label: 'Saved' },
                      { id: 'applied', label: 'Applied' },
                      { id: 'interview', label: 'Interview' },
                      { id: 'offer', label: 'Offer' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        onClick={() => onStatusChange(opp.id, s.id as any)}
                        className={`px-3 py-1.5 rounded-lg transition font-medium ${
                          stage === s.id
                            ? 'bg-orange-500 text-white font-bold shadow-2xs'
                            : 'text-slate-700 hover:text-slate-900'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => onSelectOpportunity(opp)}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium transition"
                  >
                    Details
                  </button>

                  <a
                    href={opp.applicationUrl || opp.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-2xs transition"
                  >
                    <span>Apply</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    onClick={() => onToggleSave(opp.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                    title="Remove from tracker"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
