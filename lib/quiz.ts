import { Grant } from './data';

export interface QuizAnswers {
  state: string;
  industry: string;
  stage: string;
  blackOwned: boolean;
  womenOwned: boolean;
  timeAvailable: string;
}

export function matchGrants(answers: QuizAnswers, allGrants: Grant[]): Grant[] {
  const scored = allGrants.map((grant) => {
    let score = 0;

    // Check eligibility requirements
    const eligibilityText = grant.eligibility.join(' ').toLowerCase();
    const tagsText = grant.tags.join(' ').toLowerCase();
    const combinedText = `${eligibilityText} ${tagsText} ${grant.notes.toLowerCase()}`;

    // Black-owned business match
    if (answers.blackOwned && (combinedText.includes('black') || combinedText.includes('minority'))) {
      score += 10;
    }

    // Women-owned business match
    if (answers.womenOwned && (combinedText.includes('woman') || combinedText.includes('women'))) {
      score += 10;
    }

    // Region match
    if (grant.region.toLowerCase().includes(answers.state.toLowerCase()) || grant.region === 'United States' || grant.region === 'Global') {
      score += 5;
    }

    // Stage/revenue match
    if (answers.stage === 'idea' && combinedText.includes('no revenue')) {
      score += 8;
    } else if (answers.stage === 'early' && (combinedText.includes('early') || combinedText.includes('startup'))) {
      score += 8;
    }

    // Quick application for time-constrained founders
    if (answers.timeAvailable === 'less-than-2' && grant.notes.toLowerCase().includes('quick')) {
      score += 3;
    }

    return { grant, score };
  });

  // Sort by score descending and return top 3
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.grant);
}
