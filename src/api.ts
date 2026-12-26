import {
  Opportunity,
  NewsItem,
  DataSource,
  IngestionLog,
  UserProfile,
  DashboardStats,
  ChatMessage,
  PersonalizedRoadmap,
} from './types';

export const api = {
  async getDashboardStats(): Promise<DashboardStats> {
    const res = await fetch('/api/dashboard/stats');
    const data = await res.json();
    return data.stats;
  },

  async getOpportunities(params?: {
    type?: string;
    category?: string;
    remote?: boolean;
    verificationStatus?: string;
    search?: string;
    isDemo?: boolean;
    certificatePricing?: string;
  }): Promise<Opportunity[]> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== 'all') {
          query.append(k, String(v));
        }
      });
    }
    const res = await fetch(`/api/opportunities?${query.toString()}`);
    const data = await res.json();
    return data.opportunities || [];
  },

  async getOpportunity(id: string): Promise<Opportunity> {
    const res = await fetch(`/api/opportunities/${id}`);
    const data = await res.json();
    return data.opportunity;
  },

  async verifyOpportunity(id: string): Promise<{ opportunity: Opportunity; verificationReport: any }> {
    const res = await fetch(`/api/opportunities/${id}/verify`, { method: 'POST' });
    return await res.json();
  },

  async deleteOpportunity(id: string): Promise<boolean> {
    const res = await fetch(`/api/opportunities/${id}`, { method: 'DELETE' });
    const data = await res.json();
    return data.success;
  },

  async getNews(category?: string, search?: string): Promise<NewsItem[]> {
    const query = new URLSearchParams();
    if (category && category !== 'all') query.append('category', category);
    if (search) query.append('search', search);
    const res = await fetch(`/api/news?${query.toString()}`);
    const data = await res.json();
    return data.news || [];
  },

  async getSources(): Promise<DataSource[]> {
    const res = await fetch('/api/sources');
    const data = await res.json();
    return data.sources || [];
  },

  async toggleSource(id: string, enabled: boolean): Promise<DataSource> {
    const res = await fetch(`/api/sources/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled }),
    });
    const data = await res.json();
    return data.source;
  },

  async getLogs(limit = 40): Promise<IngestionLog[]> {
    const res = await fetch(`/api/logs?limit=${limit}`);
    const data = await res.json();
    return data.logs || [];
  },

  async triggerIngestion(sourceId?: string): Promise<any> {
    const res = await fetch('/api/ingestion/trigger', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sourceId }),
    });
    return await res.json();
  },

  async expireCheck(): Promise<{ expiredCount: number }> {
    const res = await fetch('/api/ingestion/expire-check', { method: 'POST' });
    return await res.json();
  },

  async getProfile(): Promise<UserProfile> {
    const res = await fetch('/api/profile');
    const data = await res.json();
    return data.profile;
  },

  async updateProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
    const res = await fetch('/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    });
    const data = await res.json();
    return data.profile;
  },

  async toggleSave(opportunityId: string): Promise<{ saved: boolean; savedIds: string[] }> {
    const res = await fetch('/api/saved/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ opportunityId }),
    });
    return await res.json();
  },

  async updateApplicationStatus(
    opportunityId: string,
    status: 'saved' | 'applied' | 'interview' | 'offer' | 'none'
  ): Promise<UserProfile> {
    const res = await fetch('/api/applications/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ opportunityId, status }),
    });
    const data = await res.json();
    return data.profile;
  },

  async askIndustriaAi(
    query: string,
    conversationHistory: { sender: 'user' | 'assistant'; text: string }[] = []
  ): Promise<{
    answer: string;
    citations: { title: string; url: string }[];
    matchedOpportunities?: Partial<Opportunity>[];
  }> {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, conversationHistory }),
    });
    const data = await res.json();
    return data.response;
  },

  async getRoadmap(domain?: string): Promise<PersonalizedRoadmap> {
    const res = await fetch('/api/roadmap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ domain }),
    });
    const data = await res.json();
    return data.roadmap;
  },
};
