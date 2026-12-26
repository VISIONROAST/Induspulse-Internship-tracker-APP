import React from 'react';
import { Edit3, LogOut } from 'lucide-react';
import { UserProfile, Opportunity } from '../types';

interface ProfileViewProps {
  profile: UserProfile | null;
  onOpenEditModal: () => void;
  onLogout: () => void;
  opportunities: Opportunity[];
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  onOpenEditModal,
  onLogout,
  opportunities,
}) => {
  if (!profile) return null;

  const savedCount = profile.savedOpportunityIds.length;
  const appliedCount = profile.appliedOpportunityIds.length;
  const highMatchCount = opportunities.filter((o) => (o.matchScore || 0) >= 75).length;

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center font-bold text-2xl shadow-xs">
              {profile.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900">{profile.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs bg-orange-50 text-orange-800 border border-orange-200 font-semibold">
                  Engineering Student
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                {profile.branch} • {profile.year} • {profile.college}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onOpenEditModal}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold shadow-xs transition"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Profile & Preferences</span>
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 border border-slate-200 hover:border-rose-200 text-xs font-semibold transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Quick Profile Summary Metrics */}
        <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-slate-500 uppercase font-medium text-[11px]">High Match Items</div>
            <div className="text-xl font-bold text-orange-600 mt-0.5">{highMatchCount}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Match score ≥ 75%</div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-slate-500 uppercase font-medium text-[11px]">Saved Items</div>
            <div className="text-xl font-bold text-slate-900 mt-0.5">{savedCount}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">In personal tracker</div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-slate-500 uppercase font-medium text-[11px]">Active Applications</div>
            <div className="text-xl font-bold text-emerald-700 mt-0.5">{appliedCount}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">In recruitment pipeline</div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-slate-500 uppercase font-medium text-[11px]">Work Mode</div>
            <div className="text-base font-bold text-slate-900 mt-0.5 capitalize truncate">
              {profile.remotePreference.replace('_', ' ')}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 truncate">{profile.preferredWorkLocation}</div>
          </div>
        </div>
      </div>

      {/* Profile Details Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        {/* Left: Skills & Interests */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
          <div>
            <h3 className="text-xs uppercase text-slate-500 font-bold mb-2">Technical Skills & Software Tools</h3>
            <div className="flex flex-wrap gap-1.5">
              {profile.skills.map((s, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase text-slate-500 font-bold mb-2">Industrial Domain Interests</h3>
            <div className="flex flex-wrap gap-1.5">
              {profile.interests.map((it, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-orange-50 text-orange-800 border border-orange-200 font-medium"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Career Goals & Location */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
          <div>
            <h3 className="text-xs uppercase text-slate-500 font-bold mb-2">Target Career Tracks</h3>
            <div className="flex flex-wrap gap-1.5">
              {profile.careerInterests.map((c, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between text-slate-700">
              <span className="text-slate-500">Class / Year:</span>
              <span className="font-semibold text-slate-900">{profile.year}</span>
            </div>
            <div className="flex items-center justify-between text-slate-700">
              <span className="text-slate-500">College:</span>
              <span className="font-semibold text-slate-900">{profile.college}</span>
            </div>
            <div className="flex items-center justify-between text-slate-700">
              <span className="text-slate-500">Target Locations:</span>
              <span className="font-semibold text-slate-900">{profile.preferredWorkLocation}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
