// Opportunity Recommendation Flow
'use server';

/**
 * @fileOverview Recommends volunteer opportunities based on a volunteer's skills and interests.
 *
 * - recommendOpportunities - A function that handles the recommendation process.
 * - OpportunityRecommendationInput - The input type for the recommendOpportunities function.
 * - OpportunityRecommendationOutput - The return type for the recommendOpportunities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OpportunityRecommendationInputSchema = z.object({
  volunteerProfile: z
    .string()
    .describe(
      'A detailed description of the volunteer profile, including skills, experience, and interests.'
    ),
  opportunityList: z
    .string()
    .describe(
      'A detailed list of available volunteer opportunities, including descriptions and requirements.'
    ),
});
export type OpportunityRecommendationInput = z.infer<typeof OpportunityRecommendationInputSchema>;

const OpportunityRecommendationOutputSchema = z.object({
  recommendedOpportunities: z
    .string()
    .describe(
      'A list of volunteer opportunities recommended for the volunteer, based on their profile.'
    ),
});
export type OpportunityRecommendationOutput = z.infer<typeof OpportunityRecommendationOutputSchema>;

export async function recommendOpportunities(
  input: OpportunityRecommendationInput
): Promise<OpportunityRecommendationOutput> {
  return opportunityRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'opportunityRecommendationPrompt',
  input: {schema: OpportunityRecommendationInputSchema},
  output: {schema: OpportunityRecommendationOutputSchema},
  prompt: `You are an AI assistant designed to recommend volunteer opportunities to volunteers.

  Given the following volunteer profile:
  {{volunteerProfile}}

  And the following list of available volunteer opportunities:
  {{opportunityList}}

  Recommend the volunteer opportunities that best match the volunteer's skills and interests.
  Return only a list of the names of the recommended opportunities.  Do not include any other text.
  `,
});

const opportunityRecommendationFlow = ai.defineFlow(
  {
    name: 'opportunityRecommendationFlow',
    inputSchema: OpportunityRecommendationInputSchema,
    outputSchema: OpportunityRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
