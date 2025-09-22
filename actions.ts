'use server';

import { analyzePokedexEntries } from '@/ai/flows/analyze-pokedex-entries';
import { aiBattleTool } from '@/ai/flows/ai-battle-tool';
import type { BattlePokemon, Pokemon } from '@/types/pokemon';

export async function getPokedexAnalysis(query: string) {
  try {
    const result = await analyzePokedexEntries({ query });
    return result.analysisResult;
  } catch (error) {
    console.error(error);
    return 'An error occurred while analyzing Pokédex entries.';
  }
}

function toAIPokemon(pokemon: Pokemon) {
  return {
    name: pokemon.name,
    type: pokemon.types,
    baseStats: pokemon.baseStats,
    moves: pokemon.moves.map(m => m.name),
  };
}

export async function getSuggestedMove(
  attacker: BattlePokemon,
  defender: BattlePokemon,
  battleLog: string[],
  turn: number
) {
  try {
    const result = await aiBattleTool({
      pokemon1: toAIPokemon(attacker),
      pokemon2: toAIPokemon(defender),
      currentTurn: turn,
      battleLog,
    });
    return result;
  } catch (error) {
    console.error(error);
    // Fallback to a random move if AI fails
    const randomIndex = Math.floor(Math.random() * attacker.moves.length);
    return {
      suggestedMove: attacker.moves[randomIndex].name,
      reasoning: 'AI failed, a random move was selected as a fallback.',
    };
  }
}
