import type { PokemonType } from "@/types/pokemon";
import { cn } from "@/lib/utils";

const typeColors: Record<PokemonType, string> = {
  Normal: "bg-gray-400",
  Fire: "bg-orange-500",
  Water: "bg-blue-500",
  Grass: "bg-green-500",
  Electric: "bg-yellow-400",
  Ice: "bg-cyan-300",
  Fighting: "bg-red-700",
  Poison: "bg-purple-600",
  Ground: "bg-yellow-600",
  Flying: "bg-indigo-400",
  Psychic: "bg-pink-500",
  Bug: "bg-lime-500",
  Rock: "bg-yellow-700",
  Ghost: "bg-indigo-800",
  Dragon: "bg-indigo-600",
  Dark: "bg-gray-700",
  Steel: "bg-gray-500",
  Fairy: "bg-pink-300",
};

export function PokemonTypeIcon({ type, className }: { type: PokemonType; className?: string }) {
  return (
    <div className={cn(
      "px-2.5 py-1 rounded-full text-xs font-medium text-white inline-flex items-center justify-center shadow",
      typeColors[type],
      className
    )}>
      {type}
    </div>
  );
}
