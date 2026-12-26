import type { Opportunity, UserProfile, MatchReason } from '../types.ts';

export function calculateMatch(opp: Opportunity, profile: UserProfile | null): MatchReason {
  if (!profile) {
    return {
      score: 50,
      reasons: ['Complete your profile to see personalized match reasons.'],
    };
  }

  let points = 20; // Base score
  const reasons: string[] = [];

  // 1. Branch match
  const oppText = `${opp.title} ${opp.category} ${opp.description} ${opp.eligibility} ${opp.domains.join(' ')}`.toLowerCase();
  const userBranch = (profile.branch || '').toLowerCase();
  
  if (userBranch) {
    if (
      oppText.includes(userBranch) ||
      (userBranch.includes('production') && (oppText.includes('manufacturing') || oppText.includes('production') || oppText.includes('industrial'))) ||
      (userBranch.includes('industrial') && (oppText.includes('operations') || oppText.includes('supply chain') || oppText.includes('quality'))) ||
      (userBranch.includes('mechanical') && (oppText.includes('cad') || oppText.includes('robotics') || oppText.includes('manufacturing'))) ||
      (userBranch.includes('electrical') && (oppText.includes('plc') || oppText.includes('scada') || oppText.includes('automation')))
    ) {
      points += 25;
      reasons.push(`Directly relevant to your ${profile.branch} background`);
    }
  }

  // 2. Year / Eligibility match
  const userYear = (profile.year || '').toLowerCase();
  const oppEligibility = (opp.eligibility || '').toLowerCase();
  if (userYear && oppEligibility) {
    if (oppEligibility.includes('all years') || oppEligibility.includes('any') || oppEligibility.includes(userYear)) {
      points += 15;
      reasons.push(`Open to ${profile.year} engineering students`);
    }
  }

  // 3. Skills match
  const userSkills = (profile.skills || []).map((s) => s.toLowerCase());
  const oppSkills = (opp.requiredSkills || []).map((s) => s.toLowerCase());
  const matchedSkills: string[] = [];

  for (const skill of userSkills) {
    if (oppSkills.some((os) => os.includes(skill) || skill.includes(os)) || oppText.includes(skill)) {
      matchedSkills.push(skill);
    }
  }

  if (matchedSkills.length > 0) {
    const skillScore = Math.min(25, matchedSkills.length * 8);
    points += skillScore;
    reasons.push(`Matches your skills in ${matchedSkills.slice(0, 3).map(s => s.toUpperCase()).join(', ')}`);
  }

  // 4. Interests match
  const userInterests = (profile.interests || []).map((i) => i.toLowerCase());
  const matchedInterests: string[] = [];
  for (const interest of userInterests) {
    if (oppText.includes(interest)) {
      matchedInterests.push(interest);
    }
  }
  if (matchedInterests.length > 0) {
    points += 15;
    reasons.push(`Aligns with your interest in ${matchedInterests.slice(0, 2).join(' & ')}`);
  }

  // 5. Remote preference
  if (profile.remotePreference === 'remote_only' && opp.remote) {
    points += 10;
    reasons.push('100% Remote opportunity aligned with your preference');
  } else if (profile.remotePreference === 'in_person' && !opp.remote) {
    points += 10;
    reasons.push(`On-site in ${opp.location}`);
  } else if (opp.remote) {
    points += 5;
    reasons.push('Remote flexibility available');
  }

  // Bound score between 20 and 98%
  const finalScore = Math.min(98, Math.max(25, points));

  if (reasons.length === 0) {
    reasons.push('Broad foundational engineering relevance');
  }

  return {
    score: finalScore,
    reasons,
  };
}
