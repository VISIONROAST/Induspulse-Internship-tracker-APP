import React from 'react';
import { X, Clock, Award, Bell } from 'lucide-react';
import { Opportunity } from '../types';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  opportunities: Opportunity[];
  onSelectOpportunity: (opp: Opportunity) => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  opportunities,
  onSelectOpportunity,
}) => {
  if (!isOpen) return null;

  const now = new Date();
  const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 3600 * 1000);

  // Deadlines this week
  const urgentDeadlines = opportunities.filter((o) => {
    if (!o.deadline) return false;
    const d = new Date(o.deadline);
    return d >= now && d <= sevenDaysFromNow;
  });

  // Free certifications
  const freeCertifications = opportunities.filter(
    (o) => o.type === 'certification' && o.certificatePricing === 'FREE_CERTIFICATE'
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden my-8">
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-500 text-white flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-slate-900 text-base">Alerts & Notifications</span>
              <p className="text-xs text-slate-500">Upcoming deadlines and new opportunities</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-200 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-6 max-h-[70vh] overflow-y-auto text-sm">
          {/* Section: Urgent Deadlines */}
          <div>
            <div className="flex items-center justify-between text-orange-600 font-bold mb-2.5">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>Approaching Deadlines This Week ({urgentDeadlines.length})</span>
              </span>
            </div>

            {urgentDeadlines.length === 0 ? (
              <p className="text-slate-500 text-xs italic p-3 bg-slate-50 rounded-xl border border-slate-200">
                No immediate deadlines in the next 7 days.
              </p>
            ) : (
              <div className="space-y-2">
                {urgentDeadlines.map((opp) => (
                  <div
                    key={opp.id}
                    onClick={() => {
                      onSelectOpportunity(opp);
                      onClose();
                    }}
                    className="p-3.5 bg-orange-50/50 hover:bg-orange-50 border border-orange-200 rounded-xl cursor-pointer transition flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold text-slate-900">{opp.title}</div>
                      <div className="text-xs text-slate-600 mt-0.5">{opp.organization}</div>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-md bg-orange-500 text-white font-semibold shrink-0">
                      {opp.deadline ? opp.deadline.split('T')[0] : 'Closing Soon'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section: Free Certifications Available */}
          <div>
            <div className="flex items-center justify-between text-emerald-700 font-bold mb-2.5">
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span>100% Free Verified Certifications ({freeCertifications.length})</span>
              </span>
            </div>

            <div className="space-y-2">
              {freeCertifications.slice(0, 4).map((opp) => (
                <div
                  key={opp.id}
                  onClick={() => {
                    onSelectOpportunity(opp);
                    onClose();
                  }}
                  className="p-3.5 bg-emerald-50/40 hover:bg-emerald-50 border border-emerald-200 rounded-xl cursor-pointer transition flex items-center justify-between"
                >
                  <div>
                    <div className="font-semibold text-slate-900">{opp.title}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{opp.organization}</div>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-md bg-emerald-600 text-white font-semibold shrink-0">
                    Free Certificate
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-3 bg-slate-50 border-t border-slate-200 text-center">
          <button
            onClick={onClose}
            className="w-full py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium text-xs transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
