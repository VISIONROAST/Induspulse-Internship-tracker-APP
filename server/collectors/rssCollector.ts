import Parser from 'rss-parser';
import { store } from '../store.ts';
import { ai } from '../geminiClient.ts';
import type { NewsItem, DataSource } from '../types.ts';

const parser = new Parser({
  timeout: 8000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  },
});

export async function runRssCollector(source: DataSource): Promise<{ discovered: number; added: number; error?: string }> {
  try {
    store.addLog({
      id: `log-fetch-${Date.now()}`,
      timestamp: new Date().toISOString(),
      sourceId: source.id,
      sourceName: source.name,
      status: 'PARTIAL',
      message: `Initiating RSS feed collection from ${source.feedUrl}`,
      itemsDiscovered: 0,
      itemsAdded: 0,
      duplicatesFound: 0,
    });

    const feed = await parser.parseURL(source.feedUrl);
    const items = feed.items || [];
    let addedCount = 0;
    let duplicates = 0;

    // Process top 5 most recent items
    const candidates = items.slice(0, 5);

    for (const item of candidates) {
      if (!item.title || !item.link) continue;

      // Extract clear source name if present in title (e.g., "Headline - Reuters")
      let headline = item.title;
      let pubSource = item.creator || feed.title || 'Industry News';
      if (headline.includes(' - ')) {
        const parts = headline.split(' - ');
        pubSource = parts[parts.length - 1];
        headline = parts.slice(0, -1).join(' - ');
      }

      // Check if already in store
      const existing = store.getNews().some(
        (n) => n.headline.toLowerCase().trim() === headline.toLowerCase().trim()
      );
      if (existing) {
        duplicates++;
        continue;
      }

      // Generate brief AI summary and "Why It Matters" for engineers
      let aiSummary = item.contentSnippet?.slice(0, 200) || 'Latest industrial manufacturing technology report.';
      let whyItMatters = 'Highlights ongoing digital and automated transformation in manufacturing operations.';

      try {
        const aiPrompt = `You are an industrial engineer analyzing manufacturing news.
Title: "${headline}"
Context: "${item.contentSnippet || item.title}"
Provide a JSON object with two fields:
1. "summary": A crisp 1-2 sentence technical summary of the development.
2. "whyItMatters": 1 sentence explaining why this matters specifically to industrial/production/automation engineering students or professionals.`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: aiPrompt,
          config: {
            responseMimeType: 'application/json',
          },
        });

        if (response.text) {
          const parsed = JSON.parse(response.text.trim());
          if (parsed.summary) aiSummary = parsed.summary;
          if (parsed.whyItMatters) whyItMatters = parsed.whyItMatters;
        }
      } catch (geminiErr) {
        // Fallback gracefully without breaking ingestion
        console.warn('Gemini summary generation skipped:', geminiErr);
      }

      const newsItem: NewsItem = {
        id: `news-live-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        headline,
        source: pubSource,
        sourceUrl: item.link,
        publishedAt: item.isoDate || item.pubDate || new Date().toISOString(),
        category: source.category || 'Industry 4.0',
        shortAiSummary: aiSummary,
        whyItMatters,
        isDemo: false, // Verified live news!
      };

      const added = store.addNews(newsItem);
      if (added) addedCount++;
    }

    // Update source metrics
    store.updateSource(source.id, {
      lastFetchedAt: new Date().toISOString(),
      lastSuccessfulFetchAt: new Date().toISOString(),
      recordsDiscovered: (source.recordsDiscovered || 0) + candidates.length,
      recordsAdded: (source.recordsAdded || 0) + addedCount,
      failureCount: 0,
      health: 'HEALTHY',
    });

    store.addLog({
      id: `log-done-${Date.now()}`,
      timestamp: new Date().toISOString(),
      sourceId: source.id,
      sourceName: source.name,
      status: 'SUCCESS',
      message: `Successfully completed RSS ingestion: ${candidates.length} discovered, ${addedCount} added, ${duplicates} duplicates skipped.`,
      itemsDiscovered: candidates.length,
      itemsAdded: addedCount,
      duplicatesFound: duplicates,
    });

    return { discovered: candidates.length, added: addedCount };
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    const newFailureCount = (source.failureCount || 0) + 1;
    store.updateSource(source.id, {
      lastFetchedAt: new Date().toISOString(),
      failureCount: newFailureCount,
      health: newFailureCount >= 3 ? 'FAILED' : 'WARNING',
    });

    store.addLog({
      id: `log-err-${Date.now()}`,
      timestamp: new Date().toISOString(),
      sourceId: source.id,
      sourceName: source.name,
      status: 'ERROR',
      message: `RSS Ingestion error: ${errorMsg}`,
      itemsDiscovered: 0,
      itemsAdded: 0,
      duplicatesFound: 0,
    });

    return { discovered: 0, added: 0, error: errorMsg };
  }
}
