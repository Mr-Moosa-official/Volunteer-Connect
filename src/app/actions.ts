'use server';

import { recommendOpportunities } from '@/ai/flows/opportunity-recommendation';
import { opportunities, volunteerProfile } from '@/lib/data';

export async function getRecommendations() {
  const opportunityList = opportunities
    .map((opp) => `Title: ${opp.title}\nDescription: ${opp.description}`)
    .join('\n\n');

  const volunteerProfileString = `Skills: ${volunteerProfile.skills.join(
    ', '
  )}\nInterests: ${volunteerProfile.interests.join(
    ', '
  )}\nExperience: ${volunteerProfile.experience}`;

  try {
    const result = await recommendOpportunities({
      volunteerProfile: volunteerProfileString,
      opportunityList: opportunityList,
    });
    
    const recommendedNames = result.recommendedOpportunities.split('\n').map(name => name.replace(/^- /, '').trim()).filter(Boolean);
    const recommendedOpportunities = opportunities.filter(opp => recommendedNames.some(name => opp.title.includes(name) || name.includes(opp.title)));
    
    return { success: true, data: recommendedOpportunities };
  } catch (error) {
    console.error('Error getting recommendations:', error);
    return { success: false, error: 'Failed to get recommendations.' };
  }
}
