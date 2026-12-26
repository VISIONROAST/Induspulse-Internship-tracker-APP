import React from 'react';
import {
  LayoutDashboard,
  Compass,
  Briefcase,
  Award,
  Trophy,
  Newspaper,
  GitFork,
  BookmarkCheck,
  Bot,
  Activity,
  UserCheck,
} from 'lucide-react';

interface NavigationProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  savedCount?: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentTab,
  onSelectTab,
  savedCount = 0,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'opportunities', label: 'All Opportunities', icon: Compass },
    { id: 'internships', label: 'Internships', icon: Briefcase },
    { id: 'certifications', label: 'Certifications', icon: Award },
    { id: 'competitions', label: 'Competitions', icon: Trophy },
    { id: 'news', label: 'Industry News', icon: Newspaper },
    { id: 'roadmap', label: 'Learning Roadmap', icon: GitFork },
    { id: 'saved', label: 'Saved Tracker', icon: BookmarkCheck, badge: savedCount > 0 ? savedCount : null },
    { id: 'industria-ai', label: 'IndustriaAI', icon: Bot, isHighlight: true },
    { id: 'sources', label: 'Source Monitor', icon: Activity },
    { id: 'profile', label: 'My Profile', icon: UserCheck },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-16 z-20 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-1 overflow-x-auto py-2.5 scrollbar-none text-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-150 font-medium ${
                  isActive
                    ? 'bg-orange-500 text-white font-semibold shadow-xs'
                    : item.isHighlight
                    ? 'text-orange-600 hover:bg-orange-50 font-semibold'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.isHighlight ? 'text-orange-500' : 'text-slate-500'}`} />
                <span>{item.label}</span>
                {item.badge !== null && item.badge !== undefined && (
                  <span
                    className={`ml-1 px-1.5 py-0.2 rounded-full text-xs font-bold ${
                      isActive ? 'bg-white text-orange-600' : 'bg-orange-100 text-orange-800'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
