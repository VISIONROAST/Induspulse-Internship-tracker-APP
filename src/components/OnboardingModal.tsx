import React, { useState, useEffect } from 'react';
import { X, Check, Sparkles, User, Briefcase, Award } from 'lucide-react';
import { UserProfile } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile | null;
  onSave: (updated: Partial<UserProfile>) => void;
}

const BRANCHES = [
  'Production Engineering',
  'Industrial Engineering',
  'Manufacturing Engineering',
  'Mechanical Engineering',
  'Electrical & Electronics Engineering',
  'Mechatronics & Robotics Engineering',
  'Automation & Instrumentation',
  'Computer Science & Engineering',
];

const YEARS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Diploma / Polytechnic',
  'Graduate / Masters',
  'Alumni / Professional',
];

const ALL_INTERESTS = [
  'Industrial Production',
  'Manufacturing',
  'Industry 4.0',
  'Automation',
  'Industrial Automation',
  'Robotics',
  'IoT',
  'AI & Machine Learning',
  'Data Science',
  'Supply Chain',
  'Quality Engineering',
  'CAD/CAM',
  'PLC/SCADA',
  'Digital Twin',
  'EV & Battery',
  'Semiconductors',
];

const ALL_SKILLS = [
  'Python',
  'C++',
  'SQL',
  'CAD',
  'MATLAB',
  'PLC',
  'SCADA',
  'Arduino',
  'Raspberry Pi',
  'IoT',
  'Machine Learning',
  'Data Analysis',
  'Excel',
  'Power BI',
  'Six Sigma',
  'ROS2',
  'OPC-UA',
  'MQTT',
];

const CAREER_GOALS = [
  'Smart Manufacturing',
  'Industrial Automation',
  'Data Science & Analytics',
  'Supply Chain & Operations',
  'Quality Engineering',
  'Industrial IoT Engineering',
  'Production Planning & Control (PPC)',
  'Research & R&D',
];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSave,
}) => {
  const [name, setName] = useState(profile?.name || 'Arjun Sharma');
  const [branch, setBranch] = useState(profile?.branch || 'Production Engineering');
  const [year, setYear] = useState(profile?.year || '3rd Year');
  const [college, setCollege] = useState(profile?.college || 'National Institute of Technology');
  const [location, setLocation] = useState(profile?.location || 'Bengaluru, India');
  const [preferredWorkLocation, setPreferredWorkLocation] = useState(
    profile?.preferredWorkLocation || 'Bengaluru / Pune / Remote'
  );
  const [remotePreference, setRemotePreference] = useState<'remote_only' | 'hybrid' | 'in_person' | 'any'>(
    profile?.remotePreference || 'hybrid'
  );
  const [selectedInterests, setSelectedInterests] = useState<string[]>(
    profile?.interests || ['Industry 4.0', 'Industrial Automation', 'IoT', 'Digital Twin']
  );
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    profile?.skills || ['Python', 'PLC', 'CAD', 'IoT', 'Data Analysis']
  );
  const [selectedCareers, setSelectedCareers] = useState<string[]>(
    profile?.careerInterests || ['Smart Manufacturing', 'Industrial Automation']
  );

  useEffect(() => {
    if (profile && isOpen) {
      setName(profile.name || '');
      setBranch(profile.branch || 'Production Engineering');
      setYear(profile.year || '3rd Year');
      setCollege(profile.college || '');
      setLocation(profile.location || 'Bengaluru, India');
      setPreferredWorkLocation(profile.preferredWorkLocation || 'Bengaluru / Pune / Remote');
      setRemotePreference(profile.remotePreference || 'hybrid');
      setSelectedInterests(profile.interests || []);
      setSelectedSkills(profile.skills || []);
      setSelectedCareers(profile.careerInterests || []);
    }
  }, [profile, isOpen]);

  if (!isOpen) return null;

  const toggleInterest = (item: string) => {
    setSelectedInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const toggleSkill = (item: string) => {
    setSelectedSkills((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const toggleCareer = (item: string) => {
    setSelectedCareers((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      branch,
      year,
      college,
      location,
      preferredWorkLocation,
      remotePreference,
      interests: selectedInterests,
      skills: selectedSkills,
      careerInterests: selectedCareers,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden my-8">
        <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-slate-900">
                Your Engineering Profile
              </span>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-orange-50 text-orange-700 border border-orange-200">
                Personalize Radar
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Select your branch, skills, and goals so IndusPulse can automatically match the best opportunities for you.
            </p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-200 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-sm">
          {/* Basic Student Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-medium mb-1 text-xs">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-slate-700 font-medium mb-1 text-xs">Year of Study</label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-medium mb-1 text-xs">Engineering Discipline</label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
              >
                {BRANCHES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-medium mb-1 text-xs">College / University</label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-medium mb-1 text-xs">Preferred Job Location</label>
              <input
                type="text"
                value={preferredWorkLocation}
                onChange={(e) => setPreferredWorkLocation(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-medium mb-1 text-xs">Work Mode Preference</label>
              <select
                value={remotePreference}
                onChange={(e) => setRemotePreference(e.target.value as any)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
              >
                <option value="hybrid">Hybrid (Plant & Remote)</option>
                <option value="remote_only">Remote Only</option>
                <option value="in_person">On-site Plant Floor</option>
                <option value="any">Flexible / Any</option>
              </select>
            </div>
          </div>

          {/* Interests */}
          <div>
            <label className="block text-slate-800 font-semibold mb-2 text-xs">
              Industrial Technology Interests ({selectedInterests.length} selected)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ALL_INTERESTS.map((item) => {
                const isSelected = selectedInterests.includes(item);
                return (
                  <button
                    type="button"
                    key={item}
                    onClick={() => toggleInterest(item)}
                    className={`px-3 py-1.5 rounded-lg text-xs transition font-medium border ${
                      isSelected
                        ? 'bg-orange-500 text-white border-orange-500 shadow-xs'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Skills */}
          <div>
            <label className="block text-slate-800 font-semibold mb-2 text-xs">
              Your Technical Skills & Tools ({selectedSkills.length} selected)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ALL_SKILLS.map((item) => {
                const isSelected = selectedSkills.includes(item);
                return (
                  <button
                    type="button"
                    key={item}
                    onClick={() => toggleSkill(item)}
                    className={`px-3 py-1.5 rounded-lg text-xs transition font-medium border ${
                      isSelected
                        ? 'bg-orange-500 text-white border-orange-500 shadow-xs'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Career Targets */}
          <div>
            <label className="block text-slate-800 font-semibold mb-2 text-xs">
              Target Career Goals ({selectedCareers.length} selected)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {CAREER_GOALS.map((item) => {
                const isSelected = selectedCareers.includes(item);
                return (
                  <button
                    type="button"
                    key={item}
                    onClick={() => toggleCareer(item)}
                    className={`px-3 py-1.5 rounded-lg text-xs transition font-medium border ${
                      isSelected
                        ? 'bg-orange-500 text-white border-orange-500 shadow-xs'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preset Buttons for Quick Testing */}
          <div className="p-3 bg-orange-50/60 rounded-xl border border-orange-200">
            <span className="text-xs text-orange-900 font-semibold block mb-1.5">
              Quick One-Click Personas:
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setName('Arjun Sharma');
                  setBranch('Production Engineering');
                  setYear('3rd Year');
                  setSelectedInterests(['Industry 4.0', 'Industrial Automation', 'IoT', 'EV & Battery']);
                  setSelectedSkills(['Python', 'PLC', 'CAD', 'IoT', 'SQL']);
                }}
                className="px-2.5 py-1 bg-white hover:bg-orange-100 text-slate-800 font-medium rounded-lg border border-orange-200 shadow-2xs"
              >
                Arjun (3rd Year Production)
              </button>
              <button
                type="button"
                onClick={() => {
                  setName('Priya Patel');
                  setBranch('Automation & Instrumentation');
                  setYear('2nd Year');
                  setSelectedInterests(['Robotics', 'Automation', 'PLC/SCADA', 'Digital Twin']);
                  setSelectedSkills(['PLC', 'SCADA', 'MATLAB', 'Arduino', 'C++']);
                }}
                className="px-2.5 py-1 bg-white hover:bg-orange-100 text-slate-800 font-medium rounded-lg border border-orange-200 shadow-2xs"
              >
                Priya (2nd Year Automation)
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold transition shadow-sm"
            >
              Save & Recalibrate Radar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
