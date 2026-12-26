import React, { useState } from 'react';
import {
  User,
  GraduationCap,
  Building2,
  Factory,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Compass,
  Award,
} from 'lucide-react';
import { UserProfile } from '../types';
import indusPulseLogo from '../assets/images/induspulse_ai_logo_1795679632571.jpg';

interface LoginViewProps {
  onLogin: (profileData: Partial<UserProfile>) => Promise<void>;
}

const CLASS_OPTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Diploma / Polytechnic',
  'Graduate / Masters',
  'Alumni / Professional',
];

const BRANCH_OPTIONS = [
  'Production Engineering',
  'Industrial Engineering',
  'Manufacturing Engineering',
  'Mechanical Engineering',
  'Electrical & Electronics Engineering',
  'Mechatronics & Robotics Engineering',
  'Automation & Instrumentation',
  'Computer Science & Engineering',
];

const INDUSTRY_PREFERENCES = [
  'Industry 4.0',
  'Industrial Automation',
  'Manufacturing',
  'Robotics',
  'IoT',
  'EV & Battery',
  'PLC/SCADA',
  'CAD/CAM',
  'AI & Machine Learning',
  'Supply Chain',
  'Semiconductors',
  'Quality Engineering',
  'Digital Twin',
  'Data Science',
];

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [studentClass, setStudentClass] = useState('3rd Year');
  const [branch, setBranch] = useState('Production Engineering');
  const [college, setCollege] = useState('');
  const [industryPreferences, setIndustryPreferences] = useState<string[]>([
    'Industry 4.0',
    'Industrial Automation',
  ]);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const togglePreference = (pref: string) => {
    setIndustryPreferences((prev) =>
      prev.includes(pref) ? prev.filter((item) => item !== pref) : [...prev, pref]
    );
  };

  const handleQuickFill = () => {
    setName('Arjun Sharma');
    setStudentClass('3rd Year');
    setBranch('Production Engineering');
    setCollege('National Institute of Technology (NIT)');
    setIndustryPreferences(['Industry 4.0', 'Industrial Automation', 'IoT', 'EV & Battery']);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!college.trim()) {
      setError('Please enter your college or university name.');
      return;
    }
    if (industryPreferences.length === 0) {
      setError('Please select at least one industry preference.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onLogin({
        name: name.trim(),
        year: studentClass,
        branch,
        college: college.trim(),
        interests: industryPreferences,
        careerInterests: industryPreferences.slice(0, 3),
      });
    } catch {
      setError('Unable to sign in right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8EE] via-slate-50 to-[#EFF8FF] flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-5xl bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand & Value Panel */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#FFF4E4] via-[#FFF9F2] to-[#F4FAFF] p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200">
          <div>
            <div className="flex items-center gap-3.5 mb-8">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border border-orange-200/80 shadow-sm bg-[#FFF3E0] shrink-0">
                <img
                  src={indusPulseLogo}
                  alt="IndusPulse Industrial AI Logo"
                  className="w-full h-full object-cover scale-125"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="text-2xl font-bold tracking-tight text-slate-900">
                  Indus<span className="text-orange-500">Pulse</span>
                </div>
                <span className="inline-block px-2 py-0.5 text-[11px] font-semibold bg-orange-100/80 text-orange-800 border border-orange-200 rounded-md">
                  Industry 4.0 Career Hub
                </span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-3">
              Smart Manufacturing & Industrial AI Radar
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed mb-8">
              Sign in with your academic profile and industry preferences to unlock curated internships, 100% free certifications, and AI mentorship.
            </p>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-orange-100 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Calibrated Opportunity Radar</div>
                  <div className="text-slate-600 mt-0.5">
                    Matches core internships & plant roles to your class, college, and domain interests.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-orange-100 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Free Verified Certifications</div>
                  <div className="text-slate-600 mt-0.5">
                    Transparently filtered PLC, SCADA, Robotics & IIoT credentials with zero hidden fees.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-orange-100 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">IndustriaAI Career Mentor</div>
                  <div className="text-slate-600 mt-0.5">
                    5-level Industry 4.0 learning roadmaps and real-time engineering guidance.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-orange-200/60 flex items-center justify-between text-xs text-slate-500">
            <span>Zero-Hallucination Verified Sources</span>
            <button
              type="button"
              onClick={handleQuickFill}
              className="font-semibold text-orange-600 hover:text-orange-700 hover:underline"
            >
              Fill sample profile
            </button>
          </div>
        </div>

        {/* Right Login Form Panel */}
        <div className="lg:col-span-7 p-8 sm:p-10 bg-white flex flex-col justify-center">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">Student Sign In</h2>
            <p className="text-xs text-slate-500 mt-1">
              Enter your name, class, college, and industry preference to launch your dashboard.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 text-sm">
            {/* Name */}
            <div>
              <label htmlFor="login-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Full Name <span className="text-orange-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Arjun Sharma"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-sm"
                  required
                />
              </div>
            </div>

            {/* Class & Branch */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="login-class" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Class / Year <span className="text-orange-500">*</span>
                </label>
                <div className="relative">
                  <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="login-class"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-sm"
                  >
                    {CLASS_OPTIONS.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="login-branch" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Department / Branch
                </label>
                <select
                  id="login-branch"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-sm"
                >
                  {BRANCH_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* College */}
            <div>
              <label htmlFor="login-college" className="block text-xs font-semibold text-slate-700 mb-1.5">
                College / University <span className="text-orange-500">*</span>
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-college"
                  type="text"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="e.g. NIT Trichy, COEP Pune, IIT Madras"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-sm"
                  required
                />
              </div>
            </div>

            {/* Industry Preference */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Factory className="w-3.5 h-3.5 text-orange-500" />
                  <span>Industry Preference</span>
                  <span className="text-orange-500">*</span>
                </label>
                <span className="text-[11px] text-slate-500">
                  {industryPreferences.length} selected
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {INDUSTRY_PREFERENCES.map((pref) => {
                  const selected = industryPreferences.includes(pref);
                  return (
                    <button
                      type="button"
                      key={pref}
                      onClick={() => togglePreference(pref)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                        selected
                          ? 'bg-orange-500 text-white border-orange-500 shadow-2xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-orange-50 hover:border-orange-200 hover:text-orange-800'
                      }`}
                    >
                      {selected && <CheckCircle2 className="w-3 h-3" />}
                      <span>{pref}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-sm hover:shadow transition flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <span>{isSubmitting ? 'Personalizing Your Hub...' : 'Sign In & Launch Radar'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
