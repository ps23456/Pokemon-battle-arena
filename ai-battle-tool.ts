'use server';


import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIBattleToolInputSchema = z.object({
  pokemon1: z.object({
    name: z.string(),
    type: z.array(z.string()),
    baseStats: z.object({
      hp: z.number(),
      attack: z.number(),
      defense: z.number(),
      specialAttack: z.number(),
      specialDefense: z.number(),
      speed: z.number(),
    }),
    moves: z.array(z.string()),
  }).describe('Details of the first Pokémon in battle.'),
  pokemon2: z.object({
    name: z.string(),
    type: z.array(z.string()),
    baseStats: z.object({
      hp: z.number(),
      attack: z.number(),
      defense: z.number(),
      specialAttack: z.number(),
      specialDefense: z.number(),
      speed: z.number(),
    }),
    moves: z.array(z.string()),
  }).describe('Details of the second Pokémon in battle.'),
  currentTurn: z.number().describe('The current turn number in the battle.'),
  battleLog: z.array(z.string()).describe('A log of the battle events so far.'),
});
export type AIBattleToolInput = z.infer<typeof AIBattleToolInputSchema>;

const AIBattleToolOutputSchema = z.object({
  suggestedMove: z.string().describe('The AI-suggested move for the current turn.'),
  reasoning: z.string().describe('The AI reasoning behind the suggested move.'),
});
export type AIBattleToolOutput = z.infer<typeof AIBattleToolOutputSchema>;

export async function aiBattleTool(input: AIBattleToolInput): Promise<AIBattleToolOutput> {
  return aiBattleToolFlow(input);
}

const aiBattlePrompt = ai.definePrompt({
  name: 'aiBattlePrompt',
  input: {schema: AIBattleToolInputSchema},
  output: {schema: AIBattleToolOutputSchema},
  prompt: `You are an expert Pokémon battle strategist. Analyze the current battle conditions and suggest the best move for the active Pokémon.

  Pokemon 1: {{pokemon1.name}} (Type: {{pokemon1.type}}, Stats: HP: {{pokemon1.baseStats.hp}}, Attack: {{pokemon1.baseStats.attack}}, Defense: {{pokemon1.baseStats.defense}}, Special Attack: {{pokemon1.baseStats.specialAttack}}, Special Defense: {{pokemon1.baseStats.specialDefense}}, Speed: {{pokemon1.baseStats.speed}}, Moves: {{pokemon1.moves}})
  Pokemon 2: {{pokemon2.name}} (Type: {{pokemon2.type}}, Stats: HP: {{pokemon2.baseStats.hp}}, Attack: {{pokemon2.baseStats.attack}}, Defense: {{pokemon2.baseStats.defense}}, Special Attack: {{pokemon2.baseStats.specialAttack}}, Special Defense: {{pokemon2.baseStats.specialDefense}}, Speed: {{pokemon2.baseStats.speed}}, Moves: {{pokemon2.moves}})
  Current Turn: {{currentTurn}}
  Battle Log: {{battleLog}}

  Based on the information above, what move should the active Pokémon use? Explain your reasoning.

  Suggested Move: 
  Reasoning: `,
});

const aiBattleToolFlow = ai.defineFlow(
  {
    name: 'aiBattleToolFlow',
    inputSchema: AIBattleToolInputSchema,
    outputSchema: AIBattleToolOutputSchema,
  },
  async input => {
    const {output} = await aiBattlePrompt(input);
    return output!;
  }
);
