import type { PokemonType, BattlePokemon, Move } from '@/types/pokemon';

type TypeChart = {
  [key in PokemonType]?: { [key in PokemonType]?: number };
};

const typeChart: TypeChart = {
  Normal: { Rock: 0.5, Ghost: 0, Steel: 0.5 },
  Fire: { Fire: 0.5, Water: 0.5, Grass: 2, Ice: 2, Bug: 2, Rock: 0.5, Dragon: 0.5, Steel: 2 },
  Water: { Fire: 2, Water: 0.5, Grass: 0.5, Ground: 2, Rock: 2, Dragon: 0.5 },
  Grass: { Fire: 0.5, Water: 2, Grass: 0.5, Poison: 0.5, Ground: 2, Flying: 0.5, Bug: 0.5, Rock: 2, Dragon: 0.5, Steel: 0.5 },
  Electric: { Water: 2, Grass: 0.5, Electric: 0.5, Ground: 0, Flying: 2, Dragon: 0.5 },
  Ice: { Fire: 0.5, Water: 0.5, Grass: 2, Ice: 0.5, Ground: 2, Flying: 2, Dragon: 2, Steel: 0.5 },
  Fighting: { Normal: 2, Ice: 2, Poison: 0.5, Flying: 0.5, Psychic: 0.5, Bug: 0.5, Rock: 2, Ghost: 0, Dark: 2, Steel: 2, Fairy: 0.5 },
  Poison: { Grass: 2, Poison: 0.5, Ground: 0.5, Rock: 0.5, Ghost: 0.5, Steel: 0, Fairy: 2 },
  Ground: { Fire: 2, Grass: 0.5, Electric: 2, Poison: 2, Flying: 0, Bug: 0.5, Rock: 2, Steel: 2 },
  Flying: { Grass: 2, Electric: 0.5, Fighting: 2, Bug: 2, Rock: 0.5, Steel: 0.5 },
  Psychic: { Fighting: 2, Poison: 2, Psychic: 0.5, Dark: 0, Steel: 0.5 },
  Bug: { Fire: 0.5, Grass: 2, Fighting: 0.5, Poison: 0.5, Flying: 0.5, Psychic: 2, Ghost: 0.5, Dark: 2, Steel: 0.5, Fairy: 0.5 },
  Rock: { Fire: 2, Ice: 2, Fighting: 0.5, Ground: 0.5, Flying: 2, Bug: 2, Steel: 0.5 },
  Ghost: { Normal: 0, Psychic: 2, Ghost: 2, Dark: 0.5 },
  Dragon: { Dragon: 2, Steel: 0.5, Fairy: 0 },
  Dark: { Fighting: 0.5, Psychic: 2, Ghost: 2, Dark: 0.5, Fairy: 0.5 },
  Steel: { Fire: 0.5, Water: 0.5, Electric: 0.5, Ice: 2, Rock: 2, Steel: 0.5, Fairy: 2 },
  Fairy: { Fire: 0.5, Fighting: 2, Poison: 0.5, Dragon: 2, Dark: 2, Steel: 0.5 },
};

export function getTypeEffectiveness(attackType: PokemonType, defendTypes: PokemonType[]): number {
  if (!typeChart[attackType]) return 1;
  return defendTypes.reduce((multiplier, type) => {
    return multiplier * (typeChart[attackType]?.[type] ?? 1);
  }, 1);
}

export function calculateDamage(attacker: BattlePokemon, defender: BattlePokemon, move: Move): { damage: number, effectiveness: string } {
  if (move.power === null) return { damage: 0, effectiveness: "No damage" };

  const level = attacker.level;
  const power = move.power;
  
  const attackStat = move.category === 'Special' ? attacker.baseStats.specialAttack : attacker.baseStats.attack;
  const defenseStat = move.category === 'Special' ? defender.baseStats.specialDefense : defender.baseStats.defense;

  const stab = attacker.types.includes(move.type) ? 1.5 : 1;
  const typeEffectiveness = getTypeEffectiveness(move.type, defender.types);

  let effectivenessString = "Normal damage";
  if (typeEffectiveness > 1) effectivenessString = "It's super effective!";
  if (typeEffectiveness < 1 && typeEffectiveness > 0) effectivenessString = "It's not very effective...";
  if (typeEffectiveness === 0) effectivenessString = "It had no effect!";

  const baseDamage = Math.floor((((2 * level / 5 + 2) * power * attackStat / defenseStat) / 50) + 2);
  const totalDamage = Math.floor(baseDamage * stab * typeEffectiveness * (Math.random() * (1 - 0.85) + 0.85)); // Add random factor

  return { damage: totalDamage, effectiveness: effectivenessString };
}
