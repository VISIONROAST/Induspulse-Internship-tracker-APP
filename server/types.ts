export type OpportunityType =
  | 'internship'
  | 'certification'
  | 'competition'
  | 'research'
  | 'scholarship'
  | 'training';

export type CertificatePricing =
  | 'FREE_CERTIFICATE'      // Both course and certificate are 100% free
  | 'PAID_CERTIFICATE'      // Free course but certificate requires payment
  | 'PAID_COURSE';          // Paid course + certificate

export type VerificationStatus =
  | 'ACTIVE'
  | 'EXPIRED'
  | 'NEEDS_REVIEW'
  | 'SOURCE_UNAVAILABLE';

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  type: OpportunityType;
  category: string;
  description: string;
  sourceName: string;
  sourceUrl: string;
  applicationUrl: string;
  publishedAt: string;
  discoveredAt: string;
  lastVerifiedAt: string;
  deadline: string | null; // ISO date string or null if ongoing
  eligibility: string;
  location: string;
  remote: boolean;
  paid: boolean;
  stipend: string | null;
  certificateAvailable: boolean;
  certificatePricing?: CertificatePricing;
  certificatePrice?: string | null;
  duration: string;
  requiredSkills: string[];
  domains: string[];
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  aiSummary: string;
  aiTags: string[];
  verificationStatus: VerificationStatus;
  duplicateHash: string;
  status: 'active' | 'archived' | 'expired';
  isDemo: boolean;
}

export interface NewsItem {
  id: string;
  headline: string;
  source: string;
  sourceUrl: string;
  publishedAt: string;
  category: string;
  shortAiSummary: string;
  whyItMatters: string;
  isDemo: boolean;
}

export type SourceType = 'rss' | 'api' | 'google_search';
export type SourceHealth = 'HEALTHY' | 'WARNING' | 'FAILED';

export interface DataSource {
  id: string;
  name: string;
  type: SourceType;
  baseUrl: string;
  feedUrl: string;
  category: string;
  enabled: boolean;
  lastFetchedAt: string | null;
  lastSuccessfulFetchAt: string | null;
  failureCount: number;
  reliability: number; // 0 to 100%
  recordsDiscovered: number;
  recordsAdded: number;
  health: SourceHealth;
  createdAt: string;
}

export interface IngestionLog {
  id: string;
  timestamp: string;
  sourceId: string;
  sourceName: string;
  status: 'SUCCESS' | 'ERROR' | 'PARTIAL';
  message: string;
  itemsDiscovered: number;
  itemsAdded: number;
  duplicatesFound: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  degree: string;
  year: string;
  branch: string;
  college: string;
  location: string;
  preferredWorkLocation: string;
  remotePreference: 'remote_only' | 'hybrid' | 'in_person' | 'any';
  interests: string[];
  skills: string[];
  careerInterests: string[];
  savedOpportunityIds: string[];
  appliedOpportunityIds: string[];
  interviewOpportunityIds: string[];
  offerOpportunityIds: string[];
}

export interface MatchReason {
  score: number; // 0 to 100
  reasons: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citations?: { title: string; url: string }[];
  referencedOpportunities?: Partial<Opportunity>[];
}

export const IS_TYPES_MODULE = true;
