// This is an AI-generated file. Please review before use.

'use server';

/**
 * @fileOverview Analyzes user dietary requests to provide relevant and helpful information.
 *
 * - analyzeDietaryRequest - A function that handles the analysis of dietary requests.
 * - AnalyzeDietaryRequestInput - The input type for the analyzeDietaryRequest function.
 * - AnalyzeDietaryRequestOutput - The return type for the analyzeDietaryRequest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeDietaryRequestInputSchema = z.object({
  request: z.string().describe('The user dietary request or question.'),
});
export type AnalyzeDietaryRequestInput = z.infer<typeof AnalyzeDietaryRequestInputSchema>;

const AnalyzeDietaryRequestOutputSchema = z.object({
  analysis: z.string().describe('The AI analysis of the dietary request.'),
});
export type AnalyzeDietaryRequestOutput = z.infer<typeof AnalyzeDietaryRequestOutputSchema>;

export async function analyzeDietaryRequest(input: AnalyzeDietaryRequestInput): Promise<AnalyzeDietaryRequestOutput> {
  return analyzeDietaryRequestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeDietaryRequestPrompt',
  input: {schema: AnalyzeDietaryRequestInputSchema},
  output: {schema: AnalyzeDietaryRequestOutputSchema},
  prompt: `You are a dietary expert. Please analyze the following dietary request or question from the user and provide a brief analysis of what they are asking for, any underlying health goals, or specific dietary requirements mentioned, return the analysis in the analysis field.

Request: {{{request}}}`,
});

const analyzeDietaryRequestFlow = ai.defineFlow(
  {
    name: 'analyzeDietaryRequestFlow',
    inputSchema: AnalyzeDietaryRequestInputSchema,
    outputSchema: AnalyzeDietaryRequestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
