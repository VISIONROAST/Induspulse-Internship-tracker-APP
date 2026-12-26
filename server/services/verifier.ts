import type { Opportunity, VerificationStatus } from '../types.ts';

export async function verifyOpportunity(opp: Opportunity): Promise<{
  status: VerificationStatus;
  notes: string;
  verifiedAt: string;
}> {
  const now = new Date();
  const verifiedAt = now.toISOString();

  // 1. Deadline check
  if (opp.deadline) {
    const deadlineDate = new Date(opp.deadline);
    if (!isNaN(deadlineDate.getTime()) && deadlineDate < now) {
      return {
        status: 'EXPIRED',
        notes: `Application deadline (${opp.deadline.split('T')[0]}) has passed.`,
        verifiedAt,
      };
    }
  }

  // 2. Source URL accessibility check
  const targetUrl = opp.applicationUrl || opp.sourceUrl;
  if (!targetUrl || !targetUrl.startsWith('http')) {
    return {
      status: 'NEEDS_REVIEW',
      notes: 'No valid HTTP/HTTPS source URL provided.',
      verifiedAt,
    };
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const response = await fetch(targetUrl, {
      method: 'HEAD',
      headers: {
        'User-Agent': 'IndusPulse-Verifier/1.0 (+https://induspulse.engineers.internal)',
      },
      signal: controller.signal,
    }).catch(async () => {
      // Fallback to GET with small range
      return await fetch(targetUrl, {
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          Range: 'bytes=0-1024',
        },
        signal: controller.signal,
      });
    });

    clearTimeout(timeoutId);

    if (response && response.status < 400) {
      return {
        status: 'ACTIVE',
        notes: `Source endpoint responded with HTTP ${response.status}.`,
        verifiedAt,
      };
    } else if (response && (response.status === 404 || response.status === 410)) {
      return {
        status: 'EXPIRED',
        notes: `Source endpoint is no longer found (HTTP ${response.status}).`,
        verifiedAt,
      };
    } else {
      return {
        status: 'NEEDS_REVIEW',
        notes: `Source endpoint returned HTTP ${response?.status || 'unreachable'}. Requires manual review.`,
        verifiedAt,
      };
    }
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    return {
      status: 'SOURCE_UNAVAILABLE',
      notes: `Failed to reach source server: ${errorMessage.slice(0, 80)}`,
      verifiedAt,
    };
  }
}
