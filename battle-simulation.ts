import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';
import { calculateDamage, getTypeEffectiveness } from '../../lib/battle-mechanics.js';
import { POKEMON_DATA } from '../../lib/pokemon-data.js';
import type { BattlePokemon, Pokemon, Move } from '../../types/pokemon.js';

const BattleSimulationInputSchema = z.object({
  pokemon1: z.object({
    name: z.string().describe('Name of the first Pokémon'),
    level: z.number().min(1).max(100).default(50).describe('Level of the first Pokémon (1-100)'),
  }),
  pokemon2: z.object({
    name: z.string().describe('Name of the second Pokémon'),
    level: z.number().min(1).max(100).default(50).describe('Level of the second Pokémon (1-100)'),
  }),
  maxTurns: z.number().min(1).max(50).default(20).describe('Maximum number of turns for the battle'),
});

export class BattleSimulationTool {
  private pokemonData: Pokemon[];

  constructor() {
    this.pokemonData = POKEMON_DATA;
  }

  getToolDefinition() {
    return {
      name: 'simulate_battle',
      description: 'Simulate a battle between two Pokémon with realistic mechanics including type effectiveness, damage calculation, turn order, and status effects.',
      inputSchema: BattleSimulationInputSchema,
    };
  }

  async handleCall(args: any) {
    const input = BattleSimulationInputSchema.parse(args);
    
    // Find the Pokémon in our data
    const pokemon1Data = this.pokemonData.find(p => p.name.toLowerCase() === input.pokemon1.name.toLowerCase());
    const pokemon2Data = this.pokemonData.find(p => p.name.toLowerCase() === input.pokemon2.name.toLowerCase());

    if (!pokemon1Data) {
      throw new Error(`Pokémon "${input.pokemon1.name}" not found`);
    }
    if (!pokemon2Data) {
      throw new Error(`Pokémon "${input.pokemon2.name}" not found`);
    }

    // Create battle Pokémon instances
    const pokemon1: BattlePokemon = {
      ...pokemon1Data,
      level: input.pokemon1.level,
      currentHp: this.calculateMaxHp(pokemon1Data.baseStats.hp, input.pokemon1.level),
      status: null,
    };

    const pokemon2: BattlePokemon = {
      ...pokemon2Data,
      level: input.pokemon2.level,
      currentHp: this.calculateMaxHp(pokemon2Data.baseStats.hp, input.pokemon2.level),
      status: null,
    };

    // Simulate the battle
    const battleResult = await this.simulateBattle(pokemon1, pokemon2, input.maxTurns);

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(battleResult, null, 2),
        },
      ],
    };
  }

  private calculateMaxHp(baseHp: number, level: number): number {
    return Math.floor(((2 * baseHp + 31) * level) / 100) + level + 10;
  }

  private async simulateBattle(pokemon1: BattlePokemon, pokemon2: BattlePokemon, maxTurns: number) {
    const battleLog: string[] = [];
    let turn = 1;
    let winner: string | null = null;

    battleLog.push(`Battle started! ${pokemon1.name} vs ${pokemon2.name}`);
    battleLog.push(`${pokemon1.name} HP: ${pokemon1.currentHp}/${this.calculateMaxHp(pokemon1.baseStats.hp, pokemon1.level)}`);
    battleLog.push(`${pokemon2.name} HP: ${pokemon2.currentHp}/${this.calculateMaxHp(pokemon2.baseStats.hp, pokemon2.level)}`);

    while (turn <= maxTurns && pokemon1.currentHp > 0 && pokemon2.currentHp > 0) {
      battleLog.push(`\n--- Turn ${turn} ---`);

      // Determine turn order based on Speed
      const pokemon1Speed = pokemon1.baseStats.speed;
      const pokemon2Speed = pokemon2.baseStats.speed;
      
      const firstAttacker = pokemon1Speed >= pokemon2Speed ? pokemon1 : pokemon2;
      const secondAttacker = pokemon1Speed >= pokemon2Speed ? pokemon2 : pokemon1;

      // First Pokémon attacks
      if (firstAttacker.currentHp > 0) {
        await this.executeTurn(firstAttacker, secondAttacker, battleLog);
      }

      // Second Pokémon attacks (if still alive)
      if (secondAttacker.currentHp > 0 && firstAttacker.currentHp > 0) {
        await this.executeTurn(secondAttacker, firstAttacker, battleLog);
      }

      // Apply status effects
      this.applyStatusEffects(pokemon1, battleLog);
      this.applyStatusEffects(pokemon2, battleLog);

      // Check for winner
      if (pokemon1.currentHp <= 0) {
        winner = pokemon2.name;
        battleLog.push(`\n${pokemon1.name} fainted! ${pokemon2.name} wins!`);
        break;
      } else if (pokemon2.currentHp <= 0) {
        winner = pokemon1.name;
        battleLog.push(`\n${pokemon2.name} fainted! ${pokemon1.name} wins!`);
        break;
      }

      turn++;
    }

    if (!winner) {
      winner = 'Draw (max turns reached)';
      battleLog.push(`\nBattle ended in a draw after ${maxTurns} turns!`);
    }

    return {
      winner,
      totalTurns: turn - 1,
      finalHp: {
        [pokemon1.name]: Math.max(0, pokemon1.currentHp),
        [pokemon2.name]: Math.max(0, pokemon2.currentHp),
      },
      battleLog,
    };
  }

  private async executeTurn(attacker: BattlePokemon, defender: BattlePokemon, battleLog: string[]) {
    // Skip turn if paralyzed
    if (attacker.status === 'Paralyzed' && Math.random() < 0.25) {
      battleLog.push(`${attacker.name} is paralyzed and couldn't move!`);
      return;
    }

    // Select a random move
    const availableMoves = attacker.moves.filter(move => move.pp > 0);
    if (availableMoves.length === 0) {
      battleLog.push(`${attacker.name} has no moves left!`);
      return;
    }

    const selectedMove = availableMoves[Math.floor(Math.random() * availableMoves.length)];
    
    // Check accuracy
    if (selectedMove.accuracy && Math.random() * 100 > selectedMove.accuracy) {
      battleLog.push(`${attacker.name} used ${selectedMove.name}... but it missed!`);
      return;
    }

    // Calculate and apply damage
    const { damage, effectiveness } = calculateDamage(attacker, defender, selectedMove);
    
    if (selectedMove.category === 'Status') {
      battleLog.push(`${attacker.name} used ${selectedMove.name}!`);
      battleLog.push(selectedMove.shortDescription);
      
      // Apply status effects
      if (selectedMove.name.includes('Poison') && defender.status === null) {
        defender.status = 'Poisoned';
        battleLog.push(`${defender.name} was poisoned!`);
      } else if (selectedMove.name.includes('Paralyze') && defender.status === null) {
        defender.status = 'Paralyzed';
        battleLog.push(`${defender.name} was paralyzed!`);
      } else if (selectedMove.name.includes('Burn') && defender.status === null) {
        defender.status = 'Burned';
        battleLog.push(`${defender.name} was burned!`);
      }
    } else {
      defender.currentHp = Math.max(0, defender.currentHp - damage);
      battleLog.push(`${attacker.name} used ${selectedMove.name}!`);
      battleLog.push(`${effectiveness}`);
      battleLog.push(`${defender.name} took ${damage} damage! (HP: ${Math.max(0, defender.currentHp)})`);
    }
  }

  private applyStatusEffects(pokemon: BattlePokemon, battleLog: string[]) {
    if (pokemon.status === 'Poisoned') {
      const damage = Math.floor(this.calculateMaxHp(pokemon.baseStats.hp, pokemon.level) / 8);
      pokemon.currentHp = Math.max(0, pokemon.currentHp - damage);
      battleLog.push(`${pokemon.name} took ${damage} damage from poison!`);
    } else if (pokemon.status === 'Burned') {
      const damage = Math.floor(this.calculateMaxHp(pokemon.baseStats.hp, pokemon.level) / 16);
      pokemon.currentHp = Math.max(0, pokemon.currentHp - damage);
      battleLog.push(`${pokemon.name} took ${damage} damage from burn!`);
    }
  }
} 