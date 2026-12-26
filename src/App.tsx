import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { OpportunityModal } from './components/OpportunityModal';
import { IndustriaAiDrawer } from './components/IndustriaAiDrawer';
import { OnboardingModal } from './components/OnboardingModal';
import { NotificationModal } from './components/NotificationModal';
import { DashboardView } from './views/DashboardView';
import { OpportunitiesView } from './views/OpportunitiesView';
import { InternshipsView } from './views/InternshipsView';
import { CertificationsView } from './views/CertificationsView';
import { CompetitionsView } from './views/CompetitionsView';
import { NewsView } from './views/NewsView';
import { RoadmapView } from './views/RoadmapView';
import { SavedTrackerView } from './views/SavedTrackerView';
import { IndustriaAiView } from './views/IndustriaAiView';
import { SourceMonitorView } from './views/SourceMonitorView';
import { ProfileView } from './views/ProfileView';
import { Opportunity, NewsItem, DataSource, UserProfile, DashboardStats } from './types';
import { api } from './api';
import { Sparkles, X } from 'lucide-react';
import indusPulseLogo from './assets/images/induspulse_ai_logo_1795679632571.jpg';
import { LoginView } from './components/LoginView';

const AUTH_STORAGE_KEY = 'induspulse_auth_session';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!saved) return false;
      const parsed = JSON.parse(saved);
      return Boolean(parsed?.isLoggedIn);
    } catch {
      return false;
    }
  });
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [sources, setSources] = useState<DataSource[]>([]);

  // Modals & Panels
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isIngesting, setIsIngesting] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Initial Data Fetch
  const loadInitialData = useCallback(async () => {
    try {
      // If user has a saved login session, sync their profile to the server first
      try {
        const saved = localStorage.getItem(AUTH_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed?.isLoggedIn && parsed?.profile) {
            await api.updateProfile(parsed.profile);
          }
        }
      } catch {
        // Ignore malformed localStorage
      }

      const [profData, oppsData, newsData, sourcesData, statsData] = await Promise.all([
        api.getProfile(),
        api.getOpportunities(),
        api.getNews(),
        api.getSources(),
        api.getDashboardStats(),
      ]);

      setProfile(profData);
      setOpportunities(oppsData);
      setNews(newsData);
      setSources(sourcesData);
      setStats(statsData);
    } catch (e) {
      console.error('Failed to load initial data:', e);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadInitialData();
    }
  }, [isAuthenticated, loadInitialData]);

  const handleLogin = async (loginProfileData: Partial<UserProfile>) => {
    const updatedProfile = await api.updateProfile(loginProfileData);
    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({ isLoggedIn: true, profile: updatedProfile })
    );
    setProfile(updatedProfile);
    setIsAuthenticated(true);
    setCurrentTab('dashboard');
    showToast(`Welcome, ${updatedProfile.name}! Radar calibrated for ${updatedProfile.year} • ${updatedProfile.college}.`);
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setIsAuthenticated(false);
    setGlobalSearch('');
    setSelectedOpportunity(null);
    setIsAiDrawerOpen(false);
  };

  // Trigger Live Ingestion across active sources
  const handleTriggerIngestion = async (sourceId?: string) => {
    setIsIngesting(true);
    showToast('Initiating live radar scan across RSS & Google Search sources...');
    try {
      const result = await api.triggerIngestion(sourceId);
      if (result && result.success) {
        showToast(result.message || 'Ingestion completed successfully.');
      } else {
        showToast(result?.message || 'Ingestion scan completed with warnings.');
      }
      // Reload opportunities & stats
      const [opps, newsItems, updatedStats, updatedSources] = await Promise.all([
        api.getOpportunities(),
        api.getNews(),
        api.getDashboardStats(),
        api.getSources(),
      ]);
      setOpportunities(opps);
      setNews(newsItems);
      setStats(updatedStats);
      setSources(updatedSources);
    } catch (e) {
      console.error('Ingestion trigger failed:', e);
      showToast('Error during ingestion scan.');
    } finally {
      setIsIngesting(false);
    }
  };

  // Bookmark toggle
  const handleToggleSave = async (oppId: string) => {
    try {
      const res = await api.toggleSave(oppId);
      if (profile) {
        const nextProfile = {
          ...profile,
          savedOpportunityIds: res.savedIds,
        };
        setProfile(nextProfile);
        localStorage.setItem(
          AUTH_STORAGE_KEY,
          JSON.stringify({ isLoggedIn: true, profile: nextProfile })
        );
      }
      showToast(res.saved ? 'Opportunity saved to personal tracker' : 'Removed from saved');
    } catch (e) {
      console.error('Failed to toggle save:', e);
    }
  };

  // Application Pipeline status update
  const handleStatusChange = async (
    oppId: string,
    status: 'saved' | 'applied' | 'interview' | 'offer' | 'none'
  ) => {
    try {
      const updatedProfile = await api.updateApplicationStatus(oppId, status);
      setProfile(updatedProfile);
      localStorage.setItem(
        AUTH_STORAGE_KEY,
        JSON.stringify({ isLoggedIn: true, profile: updatedProfile })
      );
      showToast(`Updated pipeline status to: ${status.toUpperCase()}`);
    } catch (e) {
      console.error('Failed to update status:', e);
    }
  };

  // Profile update
  const handleSaveProfile = async (updated: Partial<UserProfile>) => {
    try {
      const updatedProfile = await api.updateProfile(updated);
      setProfile(updatedProfile);
      localStorage.setItem(
        AUTH_STORAGE_KEY,
        JSON.stringify({ isLoggedIn: true, profile: updatedProfile })
      );
      showToast('Engineering profile updated. Recalibrating match radar...');
      // Re-fetch opportunities to get recalculated match scores
      const opps = await api.getOpportunities();
      setOpportunities(opps);
    } catch (e) {
      console.error('Failed to update profile:', e);
    }
  };

  // Filter opportunities by global search if active
  const displayedOpportunities = globalSearch
    ? opportunities.filter((o) => {
        const q = globalSearch.toLowerCase();
        return (
          o.title.toLowerCase().includes(q) ||
          o.organization.toLowerCase().includes(q) ||
          o.category.toLowerCase().includes(q) ||
          o.location.toLowerCase().includes(q) ||
          o.requiredSkills.some((s) => s.toLowerCase().includes(q))
        );
      })
    : opportunities;

  // Determine current opportunity stage in tracker
  const getCurrentStatusForOpp = (
    oppId: string
  ): 'saved' | 'applied' | 'interview' | 'offer' | 'none' => {
    if (!profile) return 'none';
    if (profile.offerOpportunityIds.includes(oppId)) return 'offer';
    if (profile.interviewOpportunityIds.includes(oppId)) return 'interview';
    if (profile.appliedOpportunityIds.includes(oppId)) return 'applied';
    if (profile.savedOpportunityIds.includes(oppId)) return 'saved';
    return 'none';
  };

  if (!isAuthenticated) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Top Header */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        profile={profile}
        stats={stats}
        onTriggerIngestion={() => handleTriggerIngestion()}
        isIngesting={isIngesting}
        onOpenNotifications={() => setIsNotificationOpen(true)}
        onOpenProfile={() => setIsOnboardingOpen(true)}
        globalSearch={globalSearch}
        setGlobalSearch={setGlobalSearch}
        onOpenAi={() => setIsAiDrawerOpen(true)}
        onLogout={handleLogout}
      />

      {/* Navigation Sub-bar */}
      <Navigation
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        savedCount={profile?.savedOpportunityIds.length || 0}
      />

      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-2xl border border-slate-700 flex items-center gap-2.5 animate-bounce">
          <Sparkles className="w-4 h-4 text-orange-400" />
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="ml-2 text-slate-400 hover:text-white">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {currentTab === 'dashboard' && (
          <DashboardView
            profile={profile}
            stats={stats}
            opportunities={displayedOpportunities}
            news={news}
            onSelectOpportunity={(opp) => setSelectedOpportunity(opp)}
            onToggleSave={handleToggleSave}
            onNavigateTab={setCurrentTab}
            onTriggerSync={() => handleTriggerIngestion()}
            isIngesting={isIngesting}
          />
        )}

        {currentTab === 'opportunities' && (
          <OpportunitiesView
            opportunities={displayedOpportunities}
            profile={profile}
            onSelectOpportunity={(opp) => setSelectedOpportunity(opp)}
            onToggleSave={handleToggleSave}
          />
        )}

        {currentTab === 'internships' && (
          <InternshipsView
            opportunities={displayedOpportunities}
            profile={profile}
            onSelectOpportunity={(opp) => setSelectedOpportunity(opp)}
            onToggleSave={handleToggleSave}
          />
        )}

        {currentTab === 'certifications' && (
          <CertificationsView
            opportunities={displayedOpportunities}
            profile={profile}
            onSelectOpportunity={(opp) => setSelectedOpportunity(opp)}
            onToggleSave={handleToggleSave}
          />
        )}

        {currentTab === 'competitions' && (
          <CompetitionsView
            opportunities={displayedOpportunities}
            profile={profile}
            onSelectOpportunity={(opp) => setSelectedOpportunity(opp)}
            onToggleSave={handleToggleSave}
          />
        )}

        {currentTab === 'news' && <NewsView news={news} />}

        {currentTab === 'roadmap' && <RoadmapView profile={profile} />}

        {currentTab === 'saved' && (
          <SavedTrackerView
            opportunities={opportunities}
            profile={profile}
            onSelectOpportunity={(opp) => setSelectedOpportunity(opp)}
            onToggleSave={handleToggleSave}
            onStatusChange={handleStatusChange}
          />
        )}

        {currentTab === 'industria-ai' && (
          <IndustriaAiView
            userProfile={profile}
            onSelectOpportunity={(opp) => setSelectedOpportunity(opp)}
          />
        )}

        {currentTab === 'sources' && (
          <SourceMonitorView
            sources={sources}
            onRefreshSources={loadInitialData}
            onTriggerSync={handleTriggerIngestion}
            isIngesting={isIngesting}
          />
        )}

        {currentTab === 'profile' && (
          <ProfileView
            profile={profile}
            onOpenEditModal={() => setIsOnboardingOpen(true)}
            onLogout={handleLogout}
            opportunities={opportunities}
          />
        )}
      </main>

      {/* Floating Ask IndustriaAI Launcher */}
      {currentTab !== 'industria-ai' && !isAiDrawerOpen && (
        <button
          onClick={() => setIsAiDrawerOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xs font-bold shadow-xl border border-orange-400/40 hover:scale-105 transition-all duration-200"
        >
          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span>Ask IndustriaAI</span>
        </button>
      )}

      {/* Slide-out IndustriaAI Drawer */}
      {currentTab !== 'industria-ai' && (
        <IndustriaAiDrawer
          isOpen={isAiDrawerOpen}
          onClose={() => setIsAiDrawerOpen(false)}
          userProfile={profile}
          onSelectOpportunity={(opp) => {
            setIsAiDrawerOpen(false);
            setSelectedOpportunity(opp);
          }}
          isFloating={true}
        />
      )}

      {/* Opportunity Deep Inspection Modal */}
      {selectedOpportunity && (
        <OpportunityModal
          opportunity={selectedOpportunity}
          onClose={() => setSelectedOpportunity(null)}
          onToggleSave={handleToggleSave}
          isSaved={profile?.savedOpportunityIds.includes(selectedOpportunity.id)}
          onStatusChange={handleStatusChange}
          currentStatus={getCurrentStatusForOpp(selectedOpportunity.id)}
        />
      )}

      {/* Onboarding / Profile Configuration Wizard Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
      />

      {/* Notifications Modal */}
      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        opportunities={opportunities}
        onSelectOpportunity={(opp) => setSelectedOpportunity(opp)}
      />

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-slate-600 font-medium">
            <img
              src={indusPulseLogo}
              alt="IndusPulse Icon"
              className="w-6 h-6 rounded-md object-cover border border-orange-200"
              referrerPolicy="no-referrer"
            />
            <span className="font-bold text-slate-900">IndusPulse</span>
            <span>•</span>
            <span>Industrial Career Intelligence & Industry 4.0 Radar</span>
          </div>
          <div className="text-slate-400 text-xs">
            Verified Source Tracking & Zero-Hallucination Career Engine
          </div>
        </div>
      </footer>
    </div>
  );
}
