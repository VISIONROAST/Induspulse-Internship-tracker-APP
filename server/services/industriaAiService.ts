import { ai } from '../geminiClient.ts';
import { store } from '../store.ts';
import type { UserProfile, Opportunity } from '../types.ts';

export interface IndustriaAiResponse {
  answer: string;
  citations: { title: string; url: string }[];
  matchedOpportunities?: Partial<Opportunity>[];
}

export async function askIndustriaAi(
  query: string,
  userProfile?: UserProfile | null,
  conversationHistory: { sender: 'user' | 'assistant'; text: string }[] = []
): Promise<IndustriaAiResponse> {
  // 1. Gather context from IndusPulse database
  const opps = store.getOpportunities();
  const news = store.getNews().slice(0, 5);

  // Check if query is looking for opportunities in the database
  const queryLower = query.toLowerCase();
  let dbContextOpportunities: Opportunity[] = [];

  if (
    queryLower.includes('intern') ||
    queryLower.includes('certif') ||
    queryLower.includes('deadline') ||
    queryLower.includes('opportunity') ||
    queryLower.includes('remote') ||
    queryLower.includes('free') ||
    queryLower.includes('job') ||
    queryLower.includes('competition') ||
    queryLower.includes('hackathon')
  ) {
    dbContextOpportunities = opps.filter((o) => {
      if (queryLower.includes('intern') && o.type !== 'internship') return false;
      if (queryLower.includes('certif') && o.type !== 'certification') return false;
      if (queryLower.includes('free') && o.certificatePricing !== 'FREE_CERTIFICATE') return false;
      if (queryLower.includes('remote') && !o.remote) return false;
      return true;
    }).slice(0, 6);
  }

  // Summarize opportunities for prompt context
  const oppsSummary = dbContextOpportunities.map((o) => ({
    id: o.id,
    title: o.title,
    organization: o.organization,
    type: o.type,
    category: o.category,
    location: o.location,
    remote: o.remote,
    deadline: o.deadline ? o.deadline.split('T')[0] : 'Ongoing',
    stipend: o.stipend,
    certificatePricing: o.certificatePricing,
    eligibility: o.eligibility,
    requiredSkills: o.requiredSkills,
    url: o.applicationUrl || o.sourceUrl,
    isDemo: o.isDemo,
  }));

  const newsSummary = news.map((n) => ({
    headline: n.headline,
    source: n.source,
    published: n.publishedAt.split('T')[0],
    summary: n.shortAiSummary,
    url: n.sourceUrl,
  }));

  // Build system prompt
  const profileContext = userProfile
    ? `Current User Profile:
- Name: ${userProfile.name}
- Degree & Year: ${userProfile.degree} (${userProfile.year})
- Branch: ${userProfile.branch}
- Interests: ${userProfile.interests.join(', ')}
- Skills: ${userProfile.skills.join(', ')}
- Preferred Work Location: ${userProfile.preferredWorkLocation}
- Remote Preference: ${userProfile.remotePreference}`
    : 'User Profile: Guest engineering student';

  const systemInstruction = `You are "IndustriaAI", the dedicated industrial technology and career assistant inside IndusPulse ("Your AI-Powered Industrial Career & Intelligence Hub").
Tagline: "Ask. Learn. Explore Industry."

YOUR PERSONALITY & CORE PRINCIPLES:
1. Helpful, crystal-clear, patient, beginner-friendly, and technically authoritative.
2. NEVER shame or judge users for asking basic questions (e.g. "What is a PLC?", "Difference between Industry 3.0 and Industry 4.0?"). Always explain simply first using intuitive factory/real-world analogies, then provide technical depth, hardware standards, and engineering context.
3. ACCURACY & ZERO HALLUCINATION:
   - Never fabricate internships, certifications, companies, deadlines, URLs, or technical specs.
   - If citing an opportunity, use ONLY the verified IndusPulse database opportunities provided in your context or discovered via Google Search.
   - Strictly distinguish "FREE COURSE + FREE CERTIFICATE" from "FREE COURSE + PAID CERTIFICATE".
4. When the user asks about opportunities, internships, certifications, or news, leverage the IndusPulse database context provided.
5. Structure answers cleanly with Markdown, bullet points, and clear headers.

${profileContext}

INDUSPULSE CURRENT DATABASE CONTEXT:
Opportunities: ${JSON.stringify(oppsSummary, null, 2)}
Recent Industry 4.0 News: ${JSON.stringify(newsSummary, null, 2)}`;

  // Construct chat history for multi-turn
  const historyPromptParts: string[] = [];
  for (const h of conversationHistory.slice(-4)) {
    historyPromptParts.push(`${h.sender === 'user' ? 'User' : 'IndustriaAI'}: ${h.text}`);
  }
  historyPromptParts.push(`User: ${query}\nIndustriaAI:`);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: historyPromptParts.join('\n\n'),
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }], // Live search grounding for fresh topics/unknown queries
      },
    });

    const answer = response.text || "I'm sorry, I could not generate a response at this moment.";

    // Extract search citations if returned by model
    const citations: { title: string; url: string }[] = [];
    const webChunks = (response.candidates?.[0] as any)?.groundingMetadata?.groundingChunks;
    if (Array.isArray(webChunks)) {
      for (const chunk of webChunks) {
        if (chunk.web?.uri) {
          citations.push({
            title: chunk.web.title || chunk.web.uri,
            url: chunk.web.uri,
          });
        }
      }
    }

    return {
      answer,
      citations,
      matchedOpportunities: dbContextOpportunities.slice(0, 3),
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error('IndustriaAI generation error:', err);
    return {
      answer: `I encountered an issue processing your request: ${errorMsg}. Please try rephrasing your question!`,
      citations: [],
    };
  }
}
