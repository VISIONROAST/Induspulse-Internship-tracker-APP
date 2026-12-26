import React, { useState } from 'react';
import {
  RefreshCw,
  Bell,
  Search,
  Sparkles,
  X,
  LogOut,
} from 'lucide-react';
import { UserProfile, DashboardStats } from '../types';
import indusPulseLogo from '../assets/images/induspulse_ai_logo_1795679632571.jpg';

interface HeaderProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  profile: UserProfile | null;
  stats: DashboardStats | null;
  onTriggerIngestion: () => void;
  isIngesting: boolean;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  onOpenAi: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectTab,
  profile,
  stats,
  onTriggerIngestion,
  isIngesting,
  onOpenNotifications,
  onOpenProfile,
  globalSearch,
  setGlobalSearch,
  onOpenAi,
  onLogout,
}) => {
  const [showSearchTips, setShowSearchTips] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Brand */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => onSelectTab('dashboard')}
          >
            <div className="w-11 h-11 rounded-xl overflow-hidden border border-orange-200/80 shadow-sm bg-[#FFF3E0] shrink-0 flex items-center justify-center">
              <img
                src={indusPulseLogo}
                alt="IndusPulse Industrial AI Logo"
                className="w-full h-full object-cover scale-125"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-slate-900 font-sans">
                  Indus<span className="text-orange-500">Pulse</span>
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-medium bg-orange-50 text-orange-700 border border-orange-200 rounded-md">
                  Industry 4.0 Hub
                </span>
              </div>
              <p className="text-xs text-slate-500 font-sans hidden md:block">
                Industrial Careers & Opportunity Radar
              </p>
            </div>
          </div>

          {/* Clean, Easy-to-use Search Input */}
          <div className="flex-1 max-w-lg relative hidden md:block">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search opportunities (e.g. 'PLC', 'Tata Motors', 'Remote', 'Robotics')..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onFocus={() => setShowSearchTips(true)}
                onBlur={() => setTimeout(() => setShowSearchTips(false), 200)}
                className="w-full pl-9 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
              />
              {globalSearch && (
                <button
                  onClick={() => setGlobalSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {showSearchTips && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-xs z-50">
                <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider mb-2">
                  Popular Searches:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['Free Certificate', 'PLC & SCADA', 'Robotics', 'Tata Motors', 'Remote', 'EV Battery', 'L&T'].map((tag) => (
                    <button
                      key={tag}
                      onMouseDown={() => setGlobalSearch(tag)}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 text-slate-700 rounded-md text-xs border border-slate-200 transition"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live Data Sync Button */}
            <button
              onClick={onTriggerIngestion}
              disabled={isIngesting}
              title="Refresh radar with live web sources"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-slate-50 hover:bg-orange-50 text-slate-700 hover:text-orange-700 border border-slate-200 hover:border-orange-200 disabled:opacity-50 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-orange-500 ${isIngesting ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">{isIngesting ? 'Scanning...' : 'Sync Radar'}</span>
            </button>

            {/* Ask IndustriaAI Fast Button */}
            <button
              onClick={onOpenAi}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-orange-500 hover:bg-orange-600 text-white shadow-sm transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask IndustriaAI</span>
            </button>

            {/* Notification Bell */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg border border-slate-200 transition"
              title="Alerts & Deadlines"
            >
              <Bell className="w-4 h-4" />
              {stats && stats.deadlinesThisWeekCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white shadow-xs">
                  {stats.deadlinesThisWeekCount}
                </span>
              )}
            </button>

            {/* Profile Avatar */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 p-1.5 pl-2 pr-3 text-xs bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition"
              title="Edit Profile"
            >
              <div className="w-6 h-6 rounded-md bg-orange-500 text-white flex items-center justify-center font-bold text-xs">
                {profile ? profile.name.charAt(0) : 'E'}
              </div>
              <div className="text-left hidden lg:block">
                <div className="font-semibold text-slate-900 text-xs leading-tight truncate max-w-[110px]">
                  {profile ? profile.name.split(' ')[0] : 'Profile'}
                </div>
                <div className="text-[10px] text-slate-500 leading-none truncate max-w-[110px]">
                  {profile ? profile.year : 'Engineer'}
                </div>
              </div>
            </button>

            {/* Sign Out / Switch Student */}
            <button
              onClick={onLogout}
              className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg border border-slate-200 hover:border-rose-200 transition"
              title="Sign Out / Switch Student"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
