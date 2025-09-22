import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PokemonTypeIcon } from '@/components/icons/PokemonTypeIcon';
import type { BattlePokemon } from '@/types/pokemon';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';

interface PokemonCardProps {
  pokemon: BattlePokemon;
  isTurn?: boolean;
}

export default function PokemonCard({ pokemon, isTurn = false }: PokemonCardProps) {
  const hpPercentage = (pokemon.currentHp / pokemon.baseStats.hp) * 100;

  return (
    <Card className={cn("w-full transition-all duration-300", isTurn && "border-primary ring-2 ring-primary shadow-lg")}>
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
        <Image
          src={pokemon.sprite}
          alt={pokemon.name}
          width={80}
          height={80}
          className="rounded-full bg-muted object-cover"
          data-ai-hint={`pokemon ${pokemon.name}`}
        />
        <div className="flex-1">
          <CardTitle className="font-headline text-xl">{pokemon.name} <span className="text-base font-light text-muted-foreground">Lvl {pokemon.level}</span></CardTitle>
          <div className="flex gap-2 mt-1">
            {pokemon.types.map((type) => (
              <PokemonTypeIcon key={type} type={type} />
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-xs font-semibold">HP</span>
            <span className="text-sm font-mono">{pokemon.currentHp} / {pokemon.baseStats.hp}</span>
          </div>
          {pokemon.status && (
            <div className="text-right">
              <Badge variant="destructive">{pokemon.status}</Badge>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
