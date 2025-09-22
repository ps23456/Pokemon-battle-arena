export type PokemonType =
  | 'Normal' | 'Fire' | 'Water' | 'Grass' | 'Electric' | 'Ice' | 'Fighting'
  | 'Poison' | 'Ground' | 'Flying' | 'Psychic' | 'Bug' | 'Rock' | 'Ghost'
  | 'Dragon' | 'Dark' | 'Steel' | 'Fairy';

export type MoveCategory = 'Physical' | 'Special' | 'Status';

export type StatusEffect = 'Paralyzed' | 'Burned' | 'Poisoned' | null;

export interface Move {
  name: string;
  type: PokemonType;
  category: MoveCategory;
  power: number | null;
  accuracy: number | null;
  pp: number;
  shortDescription: string;
  effect?: {
    status?: StatusEffect;
    chance?: number;
  };
}

export interface Pokemon {
  id: number;
  name: string;
  types: PokemonType[];
  baseStats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
  moves: Move[];
  sprite: string;
}

export interface BattlePokemon extends Pokemon {
  currentHp: number;
  status: StatusEffect;
  level: number;
}
