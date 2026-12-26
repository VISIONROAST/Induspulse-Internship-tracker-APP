import React, { useState, useEffect } from 'react';
import {
  GitFork,
  Sparkles,
  CheckCircle,
  Wrench,
  Layers,
  Award,
  RefreshCw,
} from 'lucide-react';
import { UserProfile, PersonalizedRoadmap } from '../types';
import { api } from '../api';

interface RoadmapViewProps {
  profile: UserProfile | null;
}

const DOMAINS = [
  'Industry 4.0 & Smart Manufacturing',
  'Industrial Automation & PLC/SCADA',
  'Robotics & Autonomous Systems',
  'Industrial IoT & Edge Telemetry',
  'Supply Chain Analytics & Digital Twins',
];

export const RoadmapView: React.FC<RoadmapViewProps> = ({ profile }) => {
  const [selectedDomain, setSelectedDomain] = useState(DOMAINS[0]);
  const [roadmap, setRoadmap] = useState<PersonalizedRoadmap | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchRoadmap = async (domain: string) => {
    setLoading(true);
    try {
      const data = await api.getRoadmap(domain);
      setRoadmap(data);
    } catch (e) {
      console.error('Roadmap error:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap(selectedDomain);
  }, [selectedDomain, profile?.branch]);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs">
                <GitFork className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">
                Industrial Engineering Learning Roadmap
              </h1>
            </div>
            <p className="text-xs text-slate-600">
              5-Level industry-calibrated technical progression from engineering foundations to autonomous plant systems.
            </p>
          </div>

          <button
            onClick={() => fetchRoadmap(selectedDomain)}
            disabled={loading}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition disabled:opacity-50 shadow-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Regenerate for {profile?.branch?.split(' ')[0] || 'My Branch'}</span>
          </button>
        </div>

        {/* Domain Track Selector */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-slate-600 shrink-0 font-semibold">Specialization Track:</span>
          {DOMAINS.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDomain(d)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition font-medium border ${
                selectedDomain === d
                  ? 'bg-orange-500 text-white border-orange-500 font-semibold shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl shadow-xs">
          <Sparkles className="w-8 h-8 text-orange-500 animate-spin mx-auto mb-2" />
          <div className="text-sm font-bold text-slate-900">
            Synthesizing personalized curriculum...
          </div>
        </div>
      )}

      {!loading && roadmap && (
        <div className="space-y-6">
          {/* Industry Insights Card */}
          {roadmap.industryInsights && (
            <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200 text-xs">
              <div className="flex items-center gap-2 text-orange-900 font-bold mb-1 text-sm">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span>Industry Demand & Employability Analysis</span>
              </div>
              <p className="text-slate-700 leading-relaxed text-xs">
                {roadmap.industryInsights}
              </p>
            </div>
          )}

          {/* 5-Level Vertical Timeline */}
          <div className="space-y-4">
            {roadmap.levels.map((lvl) => (
              <div
                key={lvl.levelNumber}
                className="bg-white border border-slate-200 hover:border-orange-300 rounded-2xl p-5 shadow-xs relative overflow-hidden transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-orange-500 text-white font-bold flex items-center justify-center text-sm shadow-xs">
                      L{lvl.levelNumber}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{lvl.title}</h3>
                      <div className="text-xs text-orange-600 font-medium">{lvl.theme}</div>
                    </div>
                  </div>

                  <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium w-fit">
                    Est. Duration: {lvl.estimatedDuration}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  {/* Skills & Tools */}
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-1.5 text-slate-700 font-bold uppercase text-[11px] mb-2">
                      <Wrench className="w-3.5 h-3.5 text-orange-500" />
                      <span>Competencies & Tools</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {lvl.skills.map((s, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-white text-slate-800 border border-slate-200 font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    {lvl.tools && (
                      <div className="mt-2.5 pt-2 border-t border-slate-200 text-slate-600">
                        Tools: <span className="font-semibold text-slate-800">{lvl.tools.join(', ')}</span>
                      </div>
                    )}
                  </div>

                  {/* Hands-on Factory Projects */}
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 md:col-span-2">
                    <div className="flex items-center gap-1.5 text-slate-700 font-bold uppercase text-[11px] mb-2">
                      <Layers className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Hands-on Factory & Engineering Projects</span>
                    </div>
                    <ul className="space-y-1.5 text-slate-700 text-xs">
                      {lvl.projects.map((p, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    {lvl.suggestedCertifications && lvl.suggestedCertifications.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-slate-200 flex items-center gap-2 text-xs text-orange-800 font-medium">
                        <Award className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                        <span>Target Credentials: {lvl.suggestedCertifications.join(' • ')}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
