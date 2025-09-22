'use server';


import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePokedexEntriesInputSchema = z.object({
  query: z.string().describe('The query or topic for analyzing Pokédex entries.'),
});
export type AnalyzePokedexEntriesInput = z.infer<
  typeof AnalyzePokedexEntriesInputSchema
>;

const AnalyzePokedexEntriesOutputSchema = z.object({
  analysisResult: z
    .string()
    .describe('The result of analyzing the Pokédex entries.'),
});
export type AnalyzePokedexEntriesOutput = z.infer<
  typeof AnalyzePokedexEntriesOutputSchema
>;

export async function analyzePokedexEntries(
  input: AnalyzePokedexEntriesInput
): Promise<AnalyzePokedexEntriesOutput> {
  return analyzePokedexEntriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzePokedexEntriesPrompt',
  input: {schema: AnalyzePokedexEntriesInputSchema},
  output: {schema: AnalyzePokedexEntriesOutputSchema},
  prompt: `You are a Pokémon expert. Analyze the following query about Pokédex entries and provide insights:

Query: {{{query}}}

Analyze all accessible Pokédex entries and related information to provide a comprehensive answer to the query.
Consider base stats, types, abilities, available moves, evolution information, and any other relevant details.

Format your response in a clear and concise manner.`,
});

const analyzePokedexEntriesFlow = ai.defineFlow(
  {
    name: 'analyzePokedexEntriesFlow',
    inputSchema: AnalyzePokedexEntriesInputSchema,
    outputSchema: AnalyzePokedexEntriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
