'use server';
/**
 * @fileOverview Generates a short summary of a volunteer listing.
 *
 * - generateListingSummary - A function that generates a summary of a volunteer listing.
 * - ListingSummaryInput - The input type for the generateListingSummary function.
 * - ListingSummaryOutput - The return type for the generateListingSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ListingSummaryInputSchema = z.object({
  title: z.string().describe('The title of the volunteer listing.'),
  description: z.string().describe('The full description of the volunteer listing.'),
  organization: z.string().describe('The name of the organization posting the listing.'),
});
export type ListingSummaryInput = z.infer<typeof ListingSummaryInputSchema>;

const ListingSummaryOutputSchema = z.object({
  summary: z.string().describe('A short, concise summary of the volunteer listing.'),
});
export type ListingSummaryOutput = z.infer<typeof ListingSummaryOutputSchema>;

export async function generateListingSummary(input: ListingSummaryInput): Promise<ListingSummaryOutput> {
  return listingSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'listingSummaryPrompt',
  input: {schema: ListingSummaryInputSchema},
  output: {schema: ListingSummaryOutputSchema},
  prompt: `You are a helpful assistant that generates summaries of volunteer listings.

  Given the following information about a volunteer opportunity, create a short, concise summary that highlights the key aspects of the role and what volunteers can expect to gain from the experience.

  Title: {{{title}}}
  Description: {{{description}}}
  Organization: {{{organization}}}

  Summary:`,
});

const listingSummaryFlow = ai.defineFlow(
  {
    name: 'listingSummaryFlow',
    inputSchema: ListingSummaryInputSchema,
    outputSchema: ListingSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
