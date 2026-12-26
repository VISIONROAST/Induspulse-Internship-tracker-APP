import { store } from '../store.ts';
import { runRssCollector } from '../collectors/rssCollector.ts';
import { runSearchCollector } from '../collectors/searchCollector.ts';

let isJobRunning = false;

export async function expireOverdueOpportunities(): Promise<number> {
  const opps = store.getOpportunities();
  const now = new Date();
  let expiredCount = 0;

  for (const opp of opps) {
    if (opp.deadline && opp.verificationStatus !== 'EXPIRED') {
      const d = new Date(opp.deadline);
      if (!isNaN(d.getTime()) && d < now) {
        store.updateOpportunity(opp.id, {
          verificationStatus: 'EXPIRED',
          status: 'expired',
          lastVerifiedAt: now.toISOString(),
        });
        expiredCount++;
      }
    }
  }

  if (expiredCount > 0) {
    store.addLog({
      id: `log-expire-${Date.now()}`,
      timestamp: now.toISOString(),
      sourceId: 'system',
      sourceName: 'Lifecycle Scheduler',
      status: 'SUCCESS',
      message: `Automatic lifecycle check: marked ${expiredCount} overdue opportunities as EXPIRED.`,
      itemsDiscovered: 0,
      itemsAdded: 0,
      duplicatesFound: 0,
    });
  }

  return expiredCount;
}

export async function triggerIngestionJob(sourceId?: string): Promise<{
  success: boolean;
  message: string;
  results: Record<string, any>;
}> {
  if (isJobRunning) {
    return {
      success: false,
      message: 'An ingestion cycle is already currently running.',
      results: {},
    };
  }

  isJobRunning = true;
  const results: Record<string, any> = {};

  try {
    // 1. First run deadline expiry check
    await expireOverdueOpportunities();

    // 2. Determine target sources
    const sources = sourceId
      ? [store.getSourceById(sourceId)].filter(Boolean)
      : store.getSources().filter((s) => s.enabled);

    for (const source of sources) {
      if (!source) continue;

      if (source.type === 'rss') {
        results[source.id] = await runRssCollector(source);
      } else if (source.type === 'google_search') {
        const topic = source.category === 'Certifications' ? 'certifications' : 'internships';
        results[source.id] = await runSearchCollector(source, topic);
      }
    }

    return {
      success: true,
      message: `Ingestion job completed across ${sources.length} active sources.`,
      results,
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return {
      success: false,
      message: `Ingestion job failed: ${errorMsg}`,
      results,
    };
  } finally {
    isJobRunning = false;
  }
}

// Optional background interval scheduler (runs every 45 minutes)
export function startBackgroundScheduler(intervalMinutes = 45) {
  const intervalMs = intervalMinutes * 60 * 1000;
  setInterval(async () => {
    console.log('[Scheduler] Running scheduled periodic opportunity & news sync...');
    try {
      await triggerIngestionJob();
    } catch (e) {
      console.error('[Scheduler] Periodic sync error:', e);
    }
  }, intervalMs);
}
