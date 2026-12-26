import { ai } from '../geminiClient.ts';
import { store } from '../store.ts';
import type { Opportunity, DataSource, CertificatePricing } from '../types.ts';
import { generateDuplicateHash } from '../services/deduplicator.ts';
import { verifyOpportunity } from '../services/verifier.ts';

export async function runSearchCollector(
  source: DataSource,
  searchTopic: 'internships' | 'certifications' = 'internships'
): Promise<{ discovered: number; added: number; error?: string }> {
  try {
    store.addLog({
      id: `log-search-${Date.now()}`,
      timestamp: new Date().toISOString(),
      sourceId: source.id,
      sourceName: source.name,
      status: 'PARTIAL',
      message: `Executing Gemini live Google Search grounding for: ${searchTopic}`,
      itemsDiscovered: 0,
      itemsAdded: 0,
      duplicatesFound: 0,
    });

    const searchQuery =
      searchTopic === 'internships'
        ? 'current industrial engineering production manufacturing robotics automation internships India 2026'
        : 'free verified industrial automation PLC SCADA Industry 4.0 IoT certification course with free certificate 2026';

    const prompt = `Use Google Search to find real, currently available opportunities for engineering students:
Topic: "${searchQuery}"

Return a valid JSON array of 3 to 5 real opportunities found.
Each item in the array MUST have this exact JSON structure:
{
  "title": "Exact title of the internship or certification",
  "organization": "Exact hiring company, institute, or platform (e.g. Siemens, Rockwell Automation, IIT Madras, L&T, Tata, Cisco)",
  "type": "${searchTopic === 'internships' ? 'internship' : 'certification'}",
  "category": "One of: Industry 4.0, Industrial Automation, Robotics, Manufacturing, IoT, Supply Chain, EV Manufacturing, Semiconductors, Digital Twin",
  "description": "2-3 sentences explaining the responsibilities, project scope, or curriculum.",
  "sourceName": "Publisher or platform name",
  "sourceUrl": "A valid direct webpage or careers URL found in search results",
  "applicationUrl": "A valid application or portal URL",
  "deadline": "YYYY-MM-DD or null if ongoing",
  "eligibility": "Target branch, degree year, or prerequisites",
  "location": "City, Country or Remote",
  "remote": false,
  "paid": true,
  "stipend": "Stipend amount or 'Unpaid' or null",
  "certificateAvailable": true,
  "certificatePricing": "FREE_CERTIFICATE or PAID_CERTIFICATE or PAID_COURSE",
  "certificatePrice": "Description of price or 'Free Verified Certificate'",
  "duration": "Duration e.g. 6 Months or 20 Hours",
  "requiredSkills": ["Skill1", "Skill2", "Skill3"],
  "domains": ["Domain1", "Domain2"],
  "difficulty": "Beginner or Intermediate or Advanced",
  "aiSummary": "1-2 sentence high-level summary",
  "aiTags": ["Tag1", "Tag2"]
}

CRITICAL RULES:
- Never fabricate fake URLs, companies, or opportunities.
- In certificatePricing, strictly mark FREE_CERTIFICATE ONLY if both the course AND certificate are 100% free. If only the course is free to audit and certificate is paid, mark PAID_CERTIFICATE.
- Output ONLY the JSON array inside a standard JSON block.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const rawText = response.text || '';
    let jsonString = rawText.trim();

    // Extract JSON block if surrounded by markdown code fences
    if (jsonString.includes('```json')) {
      jsonString = jsonString.split('```json')[1].split('```')[0].trim();
    } else if (jsonString.includes('```')) {
      jsonString = jsonString.split('```')[1].split('```')[0].trim();
    }

    let parsedList: any[] = [];
    try {
      parsedList = JSON.parse(jsonString);
    } catch {
      // Fallback: try finding array substring [ ... ]
      const startIdx = jsonString.indexOf('[');
      const endIdx = jsonString.lastIndexOf(']');
      if (startIdx !== -1 && endIdx !== -1) {
        parsedList = JSON.parse(jsonString.substring(startIdx, endIdx + 1));
      }
    }

    if (!Array.isArray(parsedList)) {
      throw new Error('Gemini search did not return a valid JSON array.');
    }

    let addedCount = 0;
    let duplicates = 0;

    for (const raw of parsedList) {
      if (!raw.title || !raw.organization) continue;

      const dupHash = generateDuplicateHash(raw.organization, raw.title, raw.deadline || null);

      const candidateOpp: Opportunity = {
        id: `opp-live-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        title: String(raw.title),
        organization: String(raw.organization),
        type: raw.type || (searchTopic === 'internships' ? 'internship' : 'certification'),
        category: raw.category || 'Industry 4.0',
        description: raw.description || 'Discovered via IndusPulse automated web search engine.',
        sourceName: raw.sourceName || `${raw.organization} Public Portal`,
        sourceUrl: raw.sourceUrl || 'https://www.google.com/search?q=' + encodeURIComponent(raw.organization + ' ' + raw.title),
        applicationUrl: raw.applicationUrl || raw.sourceUrl || 'https://www.google.com/search?q=' + encodeURIComponent(raw.organization + ' ' + raw.title),
        publishedAt: new Date().toISOString(),
        discoveredAt: new Date().toISOString(),
        lastVerifiedAt: new Date().toISOString(),
        deadline: raw.deadline || null,
        eligibility: raw.eligibility || 'Open to engineering students and recent graduates.',
        location: raw.location || (raw.remote ? 'Remote' : 'India'),
        remote: Boolean(raw.remote),
        paid: Boolean(raw.paid),
        stipend: raw.stipend || (raw.paid ? 'Stipend provided' : null),
        certificateAvailable: Boolean(raw.certificateAvailable),
        certificatePricing: (raw.certificatePricing as CertificatePricing) || 'FREE_CERTIFICATE',
        certificatePrice: raw.certificatePrice || null,
        duration: raw.duration || 'Flexible',
        requiredSkills: Array.isArray(raw.requiredSkills) ? raw.requiredSkills : ['Engineering Fundamentals'],
        domains: Array.isArray(raw.domains) ? raw.domains : ['Manufacturing'],
        difficulty: raw.difficulty || 'Intermediate',
        aiSummary: raw.aiSummary || raw.description?.slice(0, 150) || '',
        aiTags: Array.isArray(raw.aiTags) ? raw.aiTags : ['Live Discovery'],
        verificationStatus: 'ACTIVE',
        duplicateHash: dupHash,
        status: 'active',
        isDemo: false, // LIVE verified discovery!
      };

      // Perform backend verification
      const verifyResult = await verifyOpportunity(candidateOpp);
      candidateOpp.verificationStatus = verifyResult.status;
      candidateOpp.lastVerifiedAt = verifyResult.verifiedAt;

      const { added, isDuplicate } = store.addOpportunity(candidateOpp);
      if (added) {
        addedCount++;
      } else if (isDuplicate) {
        duplicates++;
      }
    }

    // Update source
    store.updateSource(source.id, {
      lastFetchedAt: new Date().toISOString(),
      lastSuccessfulFetchAt: new Date().toISOString(),
      recordsDiscovered: (source.recordsDiscovered || 0) + parsedList.length,
      recordsAdded: (source.recordsAdded || 0) + addedCount,
      failureCount: 0,
      health: 'HEALTHY',
    });

    store.addLog({
      id: `log-search-done-${Date.now()}`,
      timestamp: new Date().toISOString(),
      sourceId: source.id,
      sourceName: source.name,
      status: 'SUCCESS',
      message: `Gemini Search Discovery completed: ${parsedList.length} discovered, ${addedCount} live opportunities added, ${duplicates} duplicates skipped.`,
      itemsDiscovered: parsedList.length,
      itemsAdded: addedCount,
      duplicatesFound: duplicates,
    });

    return { discovered: parsedList.length, added: addedCount };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    const newFailureCount = (source.failureCount || 0) + 1;
    store.updateSource(source.id, {
      lastFetchedAt: new Date().toISOString(),
      failureCount: newFailureCount,
      health: newFailureCount >= 3 ? 'FAILED' : 'WARNING',
    });

    store.addLog({
      id: `log-search-err-${Date.now()}`,
      timestamp: new Date().toISOString(),
      sourceId: source.id,
      sourceName: source.name,
      status: 'ERROR',
      message: `Search Grounding error: ${errorMsg}`,
      itemsDiscovered: 0,
      itemsAdded: 0,
      duplicatesFound: 0,
    });

    return { discovered: 0, added: 0, error: errorMsg };
  }
}
