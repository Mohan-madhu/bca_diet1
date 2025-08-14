'use server';

/**
 * @fileOverview Generates expert responses based on user input, incorporating knowledge in nutrition, diet, food, and health.
 *  This flow takes user input and returns an expert-generated response.
 *
 * - generateExpertResponse - A function that calls the expertResponseFlow.
 * - ExpertResponseInput - The input type for the generateExpertResponse function.
 * - ExpertResponseOutput - The return type for the generateExpertResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExpertResponseInputSchema = z.object({
  userInput: z.string().describe('The user input to generate expert response for.'),
});
export type ExpertResponseInput = z.infer<typeof ExpertResponseInputSchema>;

const ExpertResponseOutputSchema = z.object({
  expertResponse: z.string().describe('The expert-generated response based on the user input.'),
});
export type ExpertResponseOutput = z.infer<typeof ExpertResponseOutputSchema>;

export async function generateExpertResponse(input: ExpertResponseInput): Promise<ExpertResponseOutput> {
  return expertResponseFlow(input);
}

const expertResponsePrompt = ai.definePrompt({
  name: 'expertResponsePrompt',
  input: {schema: ExpertResponseInputSchema},
  output: {schema: ExpertResponseOutputSchema},
  prompt: `You are a diet, food and health expert. Generate a response to the following user input, providing accurate and reliable advice.

Format your response using Markdown. Use bolding for emphasis on key terms and use bullet points for lists (e.g., ingredients, steps, or recommendations).

User Input: {{{userInput}}}`,
});

const expertResponseFlow = ai.defineFlow(
  {
    name: 'expertResponseFlow',
    inputSchema: ExpertResponseInputSchema,
    outputSchema: ExpertResponseOutputSchema,
  },
  async input => {
    const {output} = await expertResponsePrompt(input);
    return output!;
  }
);
