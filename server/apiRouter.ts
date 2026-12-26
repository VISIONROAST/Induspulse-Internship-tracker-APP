import express from 'express';
import type { Request, Response } from 'express';
import { store } from './store.ts';
import { calculateMatch } from './services/recommendationEngine.ts';
import { verifyOpportunity } from './services/verifier.ts';
import { triggerIngestionJob, expireOverdueOpportunities } from './services/scheduler.ts';
import { askIndustriaAi } from './services/industriaAiService.ts';
import { generateLearningRoadmap } from './services/roadmapService.ts';

export const apiRouter = express.Router();

// 1. Dashboard metrics
apiRouter.get('/dashboard/stats', (_req: Request, res: Response) => {
  try {
    const stats = store.getDashboardStats();
    res.json({ success: true, stats });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// 2. Opportunities list (with match score & reasons)
apiRouter.get('/opportunities', (req: Request, res: Response) => {
  try {
    const {
      type,
      category,
      remote,
      verificationStatus,
      search,
      isDemo,
      certificatePricing,
    } = req.query;

    const filters = {
      type: type ? String(type) : undefined,
      category: category ? String(category) : undefined,
      remote: remote !== undefined ? remote === 'true' : undefined,
      verificationStatus: verificationStatus ? String(verificationStatus) : undefined,
      search: search ? String(search) : undefined,
      isDemo: isDemo !== undefined ? isDemo === 'true' : undefined,
      certificatePricing: certificatePricing ? String(certificatePricing) : undefined,
    };

    const opps = store.getOpportunities(filters);
    const profile = store.getUserProfile();

    // Attach match score and "Why this matches you" reasons
    const augmented = opps.map((opp) => {
      const match = calculateMatch(opp, profile);
      return {
        ...opp,
        matchScore: match.score,
        matchReasons: match.reasons,
        isSaved: profile.savedOpportunityIds.includes(opp.id),
        isApplied: profile.appliedOpportunityIds.includes(opp.id),
      };
    });

    res.json({ success: true, opportunities: augmented });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// Single opportunity
apiRouter.get('/opportunities/:id', (req: Request, res: Response) => {
  const opp = store.getOpportunityById(req.params.id);
  if (!opp) {
    res.status(404).json({ success: false, error: 'Opportunity not found' });
    return;
  }
  const profile = store.getUserProfile();
  const match = calculateMatch(opp, profile);
  res.json({
    success: true,
    opportunity: {
      ...opp,
      matchScore: match.score,
      matchReasons: match.reasons,
      isSaved: profile.savedOpportunityIds.includes(opp.id),
      isApplied: profile.appliedOpportunityIds.includes(opp.id),
    },
  });
});

// Verify opportunity
apiRouter.post('/opportunities/:id/verify', async (req: Request, res: Response) => {
  try {
    const opp = store.getOpportunityById(req.params.id);
    if (!opp) {
      res.status(404).json({ success: false, error: 'Opportunity not found' });
      return;
    }
    const result = await verifyOpportunity(opp);
    const updated = store.updateOpportunity(opp.id, {
      verificationStatus: result.status,
      lastVerifiedAt: result.verifiedAt,
    });
    res.json({ success: true, opportunity: updated, verificationReport: result });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// Admin delete opportunity
apiRouter.delete('/opportunities/:id', (req: Request, res: Response) => {
  const deleted = store.deleteOpportunity(req.params.id);
  res.json({ success: deleted });
});

// 3. News list
apiRouter.get('/news', (req: Request, res: Response) => {
  try {
    const { category, search } = req.query;
    const news = store.getNews(
      category ? String(category) : undefined,
      search ? String(search) : undefined
    );
    res.json({ success: true, news });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// 4. Data Sources & Source Monitor
apiRouter.get('/sources', (_req: Request, res: Response) => {
  try {
    const sources = store.getSources();
    res.json({ success: true, sources });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

apiRouter.patch('/sources/:id', (req: Request, res: Response) => {
  try {
    const { enabled } = req.body;
    const updated = store.updateSource(req.params.id, { enabled: Boolean(enabled) });
    if (!updated) {
      res.status(404).json({ success: false, error: 'Source not found' });
      return;
    }
    res.json({ success: true, source: updated });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// 5. Ingestion logs
apiRouter.get('/logs', (req: Request, res: Response) => {
  try {
    const limit = req.query.limit ? Number(req.query.limit) : 50;
    const logs = store.getLogs(limit);
    res.json({ success: true, logs });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// 6. Ingestion Trigger (Live Ingestion)
apiRouter.post('/ingestion/trigger', async (req: Request, res: Response) => {
  try {
    const { sourceId } = req.body;
    const result = await triggerIngestionJob(sourceId);
    res.json(result);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// Lifecycle expire check
apiRouter.post('/ingestion/expire-check', async (_req: Request, res: Response) => {
  try {
    const count = await expireOverdueOpportunities();
    res.json({ success: true, expiredCount: count });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// 7. User Profile
apiRouter.get('/profile', (_req: Request, res: Response) => {
  try {
    const profile = store.getUserProfile();
    res.json({ success: true, profile });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

apiRouter.post('/profile', (req: Request, res: Response) => {
  try {
    const updated = store.updateUserProfile(req.body);
    res.json({ success: true, profile: updated });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// Toggle bookmark
apiRouter.post('/saved/toggle', (req: Request, res: Response) => {
  try {
    const { opportunityId } = req.body;
    if (!opportunityId) {
      res.status(400).json({ success: false, error: 'opportunityId is required' });
      return;
    }
    const result = store.toggleSaveOpportunity(opportunityId);
    res.json({ success: true, saved: result.saved, savedIds: result.savedIds });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// Application tracker status
apiRouter.post('/applications/status', (req: Request, res: Response) => {
  try {
    const { opportunityId, status } = req.body;
    if (!opportunityId || !status) {
      res.status(400).json({ success: false, error: 'opportunityId and status required' });
      return;
    }
    const profile = store.updateApplicationStatus(opportunityId, status);
    res.json({ success: true, profile });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// 8. IndustriaAI Chat
apiRouter.post('/chat', async (req: Request, res: Response) => {
  try {
    const { query, conversationHistory } = req.body;
    if (!query) {
      res.status(400).json({ success: false, error: 'Query is required' });
      return;
    }
    const profile = store.getUserProfile();
    const result = await askIndustriaAi(query, profile, conversationHistory || []);
    res.json({ success: true, response: result });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});

// 9. Learning Roadmap generator
apiRouter.post('/roadmap', async (req: Request, res: Response) => {
  try {
    const { domain } = req.body;
    const profile = store.getUserProfile();
    const roadmap = await generateLearningRoadmap(profile, domain || 'Industry 4.0 & Smart Manufacturing');
    res.json({ success: true, roadmap });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ success: false, error: msg });
  }
});
