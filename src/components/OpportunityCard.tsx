import React from 'react';
import {
  ExternalLink,
  MapPin,
  Clock,
  Bookmark,
  AlertTriangle,
  XCircle,
  Building2,
  Sparkles,
  Award,
  Zap,
} from 'lucide-react';
import { Opportunity } from '../types';

interface OpportunityCardProps {
  opportunity: Opportunity;
  onSelect: (opp: Opportunity) => void;
  onToggleSave: (id: string) => void;
  isSaved?: boolean;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({
  opportunity,
  onSelect,
  onToggleSave,
  isSaved = false,
}) => {
  // Verification status badge
  const getVerificationBadge = () => {
    switch (opportunity.verificationStatus) {
      case 'ACTIVE':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
            Verified
          </span>
        );
      case 'NEEDS_REVIEW':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
            <AlertTriangle className="w-3 h-3 text-amber-600" />
            Needs Review
          </span>
        );
      case 'EXPIRED':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-rose-50 text-rose-800 border border-rose-200">
            <XCircle className="w-3 h-3 text-rose-600" />
            Expired
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
            Unverified
          </span>
        );
    }
  };

  // Certificate pricing badge
  const getCertificateBadge = () => {
    if (opportunity.type !== 'certification' && !opportunity.certificateAvailable) return null;
    if (opportunity.certificatePricing === 'FREE_CERTIFICATE') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
          <Award className="w-3.5 h-3.5 text-emerald-600" />
          100% Free Certificate
        </span>
      );
    } else if (opportunity.certificatePricing === 'PAID_CERTIFICATE') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-slate-200">
          <Award className="w-3.5 h-3.5 text-slate-500" />
          Free Audit / Paid Cert
        </span>
      );
    } else if (opportunity.certificatePricing === 'PAID_COURSE') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
          Paid Course + Cert
        </span>
      );
    }
    return null;
  };

  // Deadline calculation
  const getDeadlineInfo = () => {
    if (!opportunity.deadline) {
      return { text: 'Rolling / Open', urgent: false };
    }
    const d = new Date(opportunity.deadline);
    const now = new Date();
    const diffDays = Math.ceil((d.getTime() - now.getTime()) / (1000 * 3600 * 24));

    if (diffDays < 0) {
      return { text: 'Closed', urgent: true, isClosed: true };
    } else if (diffDays <= 3) {
      return { text: `Closes in ${diffDays} day${diffDays === 1 ? '' : 's'}!`, urgent: true };
    } else if (diffDays <= 7) {
      return { text: `Closes in ${diffDays} days`, urgent: true };
    } else {
      return { text: `Deadline: ${opportunity.deadline.split('T')[0]}`, urgent: false };
    }
  };

  const deadlineInfo = getDeadlineInfo();

  return (
    <div className="bg-white border border-slate-200 hover:border-orange-300 rounded-xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
      <div>
        {/* Top Badges & Save Bookmark */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center flex-wrap gap-1.5">
            {/* Live Discovered vs Demo */}
            {opportunity.isDemo ? (
              <span className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                Demo
              </span>
            ) : (
              <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                Live
              </span>
            )}

            {/* Type badge */}
            <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-orange-50 text-orange-800 border border-orange-200 capitalize">
              {opportunity.type}
            </span>

            {/* Category / Domain */}
            <span className="px-2 py-0.5 text-xs font-medium rounded-md bg-slate-100 text-slate-700 border border-slate-200">
              {opportunity.category}
            </span>

            {/* Certificate Badge */}
            {getCertificateBadge()}
          </div>

          <div className="flex items-center gap-1.5">
            {getVerificationBadge()}

            {/* Save Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(opportunity.id);
              }}
              title={isSaved ? 'Remove from Saved' : 'Save opportunity'}
              className={`p-1.5 rounded-lg border transition ${
                isSaved
                  ? 'text-orange-600 bg-orange-50 border-orange-300'
                  : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100 border-slate-200'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Title */}
        <h3
          onClick={() => onSelect(opportunity)}
          className="text-base font-bold text-slate-900 group-hover:text-orange-600 transition-colors cursor-pointer leading-snug line-clamp-2"
        >
          {opportunity.title}
        </h3>

        {/* Company / Organization */}
        <div className="flex items-center gap-1.5 mt-1.5 text-xs font-semibold text-slate-700">
          <Building2 className="w-3.5 h-3.5 text-slate-400" />
          <span>{opportunity.organization}</span>
        </div>

        {/* Summary */}
        <p className="mt-2.5 text-xs text-slate-600 line-clamp-2 leading-relaxed font-sans">
          {opportunity.aiSummary || opportunity.description}
        </p>

        {/* Personalized Match Score Card */}
        {opportunity.matchScore !== undefined && (
          <div className="mt-3 p-2.5 bg-orange-50/80 rounded-lg border border-orange-200/80">
            <div className="flex items-center justify-between text-xs mb-0.5">
              <div className="flex items-center gap-1.5 text-orange-900 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                <span>{opportunity.matchScore}% Match for Your Profile</span>
              </div>
            </div>
            {opportunity.matchReasons && opportunity.matchReasons.length > 0 && (
              <p className="text-[11px] text-slate-700 line-clamp-1">
                • {opportunity.matchReasons[0]}
              </p>
            )}
          </div>
        )}

        {/* Attributes Grid */}
        <div className="mt-3.5 grid grid-cols-2 gap-2 text-xs text-slate-600">
          <div className="flex items-center gap-1.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{opportunity.remote ? 'Remote' : opportunity.location}</span>
          </div>

          <div className="flex items-center gap-1.5 truncate">
            <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              className={`truncate ${
                deadlineInfo.urgent ? 'text-orange-600 font-semibold' : 'text-slate-600'
              }`}
            >
              {deadlineInfo.text}
            </span>
          </div>

          {opportunity.stipend && (
            <div className="col-span-2 flex items-center gap-1.5 text-emerald-800 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{opportunity.stipend}</span>
            </div>
          )}
        </div>

        {/* Skills Tags */}
        {opportunity.requiredSkills && opportunity.requiredSkills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {opportunity.requiredSkills.slice(0, 4).map((skill, i) => (
              <span
                key={i}
                className="px-2 py-0.5 text-[11px] bg-slate-100 text-slate-700 rounded border border-slate-200"
              >
                {skill}
              </span>
            ))}
            {opportunity.requiredSkills.length > 4 && (
              <span className="px-1.5 py-0.5 text-[11px] text-slate-500 font-medium">
                +{opportunity.requiredSkills.length - 4} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="text-[11px] text-slate-500 truncate max-w-[130px]">
          {opportunity.sourceName}
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelect(opportunity)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition"
          >
            Details
          </button>
          <a
            href={opportunity.applicationUrl || opportunity.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-orange-500 hover:bg-orange-600 text-white shadow-xs transition"
          >
            <span>Apply</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
