import React, { useState } from 'react';
import {
  X,
  ExternalLink,
  MapPin,
  Clock,
  Bookmark,
  Building2,
  Sparkles,
  ShieldCheck,
  RefreshCw,
  Award,
  CheckCircle,
  Share2,
} from 'lucide-react';
import { Opportunity } from '../types';
import { api } from '../api';

interface OpportunityModalProps {
  opportunity: Opportunity | null;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  isSaved?: boolean;
  onStatusChange?: (oppId: string, status: 'saved' | 'applied' | 'interview' | 'offer' | 'none') => void;
  currentStatus?: 'saved' | 'applied' | 'interview' | 'offer' | 'none';
}

export const OpportunityModal: React.FC<OpportunityModalProps> = ({
  opportunity,
  onClose,
  onToggleSave,
  isSaved = false,
  onStatusChange,
  currentStatus = 'none',
}) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [currentOpp, setCurrentOpp] = useState<Opportunity | null>(opportunity);
  const [verificationFeedback, setVerificationFeedback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!currentOpp) return null;

  const handleLiveReverify = async () => {
    setIsVerifying(true);
    setVerificationFeedback(null);
    try {
      const res = await api.verifyOpportunity(currentOpp.id);
      if (res && res.opportunity) {
        setCurrentOpp(res.opportunity);
        setVerificationFeedback(res.verificationReport?.notes || 'Live source check completed successfully.');
      }
    } catch {
      setVerificationFeedback('Failed to reach verification endpoint.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentOpp.applicationUrl || currentOpp.sourceUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 bg-slate-50/70">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center flex-wrap gap-2 mb-2 text-xs">
                {currentOpp.isDemo ? (
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-medium">
                    Demo Record
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                    Live Verified Record
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-800 border border-orange-200 font-semibold uppercase text-[11px]">
                  {currentOpp.type}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                  {currentOpp.category}
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 leading-snug">{currentOpp.title}</h2>
              <div className="flex items-center gap-2 mt-1.5 text-sm text-slate-700">
                <Building2 className="w-4 h-4 text-orange-500" />
                <span className="font-semibold">{currentOpp.organization}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-200 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Match Score Reason */}
          {currentOpp.matchScore !== undefined && (
            <div className="p-4 rounded-xl bg-orange-50/80 border border-orange-200">
              <div className="flex items-center gap-2 text-orange-900 font-bold text-sm mb-2">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span>{currentOpp.matchScore}% Match for Your Engineering Profile</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-800 font-sans">
                {currentOpp.matchReasons &&
                  currentOpp.matchReasons.map((reason, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-orange-600 mt-0.5 shrink-0" />
                      <span>{reason}</span>
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {/* Key Facts Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-slate-500 text-[11px] uppercase font-medium">Location</div>
              <div className="font-semibold text-slate-900 mt-1 truncate">
                {currentOpp.remote ? 'Remote' : currentOpp.location}
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-slate-500 text-[11px] uppercase font-medium">Deadline</div>
              <div className="font-semibold text-slate-900 mt-1 truncate">
                {currentOpp.deadline ? currentOpp.deadline.split('T')[0] : 'Rolling / Open'}
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-slate-500 text-[11px] uppercase font-medium">Stipend / Value</div>
              <div className="font-semibold text-emerald-700 mt-1 truncate">
                {currentOpp.stipend || (currentOpp.paid ? 'Paid' : 'Unpaid / Free')}
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-slate-500 text-[11px] uppercase font-medium">Duration</div>
              <div className="font-semibold text-slate-900 mt-1 truncate">{currentOpp.duration}</div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
              Role Scope & Curriculum Overview
            </h4>
            <div className="text-sm text-slate-800 leading-relaxed space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p>{currentOpp.description}</p>
              {currentOpp.aiSummary && currentOpp.aiSummary !== currentOpp.description && (
                <div className="pt-2 border-t border-slate-200 text-xs text-orange-800">
                  <span className="font-bold">Engineering Summary: </span>
                  {currentOpp.aiSummary}
                </div>
              )}
            </div>
          </div>

          {/* Eligibility */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
              Eligibility & Prerequisites
            </h4>
            <div className="text-xs text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200">
              {currentOpp.eligibility}
            </div>
          </div>

          {/* Required Skills */}
          {currentOpp.requiredSkills && currentOpp.requiredSkills.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                Target Competencies & Tools
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {currentOpp.requiredSkills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-100 text-slate-800 border border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Personal Application Tracker Pipeline */}
          {onStatusChange && (
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs font-semibold uppercase text-slate-700 mb-2">
                Application Tracker Pipeline Status:
              </div>
              <div className="grid grid-cols-4 gap-2 text-xs">
                {[
                  { id: 'saved', label: '1. Saved' },
                  { id: 'applied', label: '2. Applied' },
                  { id: 'interview', label: '3. Interview' },
                  { id: 'offer', label: '4. Offer 🎉' },
                ].map((st) => (
                  <button
                    key={st.id}
                    onClick={() =>
                      onStatusChange(
                        currentOpp.id,
                        currentStatus === st.id ? 'none' : (st.id as any)
                      )
                    }
                    className={`py-2 px-2 rounded-lg text-center font-medium transition ${
                      currentStatus === st.id
                        ? 'bg-orange-500 text-white font-bold shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-200'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Verification Audit Details */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-slate-900 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Source Verification Integrity</span>
              </div>
              <button
                onClick={handleLiveReverify}
                disabled={isVerifying}
                className="flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 disabled:opacity-50 font-medium"
              >
                <RefreshCw className={`w-3 h-3 ${isVerifying ? 'animate-spin' : ''}`} />
                <span>{isVerifying ? 'Checking...' : 'Re-verify Live'}</span>
              </button>
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>Source: <span className="text-slate-900 font-medium">{currentOpp.sourceName}</span></div>
              <div>Last Verified: {new Date(currentOpp.lastVerifiedAt).toLocaleString()}</div>
              <div>Status: <span className="font-semibold text-slate-900">{currentOpp.verificationStatus}</span></div>
              {verificationFeedback && (
                <div className="mt-2 p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {verificationFeedback}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleSave(currentOpp.id)}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition ${
                isSaved
                  ? 'bg-orange-50 text-orange-600 border-orange-300'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 transition"
            >
              <Share2 className="w-4 h-4" />
              <span>{copied ? 'Copied!' : 'Share'}</span>
            </button>
          </div>

          <a
            href={currentOpp.applicationUrl || currentOpp.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded-lg bg-orange-500 hover:bg-orange-600 text-white shadow-sm transition"
          >
            <span>Apply on Official Website</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
