'use client';

import { useState, useTransition } from 'react';
import { Swords } from 'lucide-react';
import { POKEMON_DATA } from '@/lib/pokemon-data';
import type { BattlePokemon, Pokemon, StatusEffect } from '@/types/pokemon';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PokemonCard from './PokemonCard';
import { Input } from './ui/input';
import BattleLog from './BattleLog';
import { getSuggestedMove } from '@/app/actions';
import { calculateDamage } from '@/lib/battle-mechanics';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { cn } from '@/lib/utils';

const BATTLE_LEVEL = 50;

export default function BattleSimulator() {
  const [pokemon1, setPokemon1] = useState<BattlePokemon | null>(null);
  const [pokemon2, setPokemon2] = useState<BattlePokemon | null>(null);
  const [selectedPokemon1, setSelectedPokemon1] = useState<string>('');
  const [selectedPokemon2, setSelectedPokemon2] = useState<string>('');
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [isBattling, setIsBattling] = useState(false);
  const [winner, setWinner] = useState<BattlePokemon | null>(null);
  const [currentTurn, setCurrentTurn] = useState<number | null>(null); // Pokemon ID
  const [filter1, setFilter1] = useState('');
  const [filter2, setFilter2] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSelection = (pokemonId: string, player: 1 | 2) => {
    const selected = POKEMON_DATA.find((p) => p.id.toString() === pokemonId);
    if (selected) {
      const battleReadyPokemon: BattlePokemon = {
        ...selected,
        currentHp: selected.baseStats.hp,
        status: null,
        level: BATTLE_LEVEL,
      };
      if (player === 1) {
        setSelectedPokemon1(pokemonId);
        setPokemon1(battleReadyPokemon);
      } else {
        setSelectedPokemon2(pokemonId);
        setPokemon2(battleReadyPokemon);
      }
    }
  };

  const startBattle = () => {
    if (!pokemon1 || !pokemon2) {
      toast({ title: "Error", description: "Please select two Pokémon to battle.", variant: "destructive" });
      return;
    }
    if (pokemon1.id === pokemon2.id) {
       toast({ title: "Error", description: "Pokémon cannot battle themselves. Please select two different Pokémon.", variant: "destructive" });
       return;
    }

    setIsBattling(true);
    setWinner(null);
    setBattleLog([`The battle between ${pokemon1.name} and ${pokemon2.name} begins!`]);
    
    startTransition(() => {
      runBattleLoop();
    });
  };

  const runBattleLoop = async () => {
    let p1 = { ...pokemon1! };
    let p2 = { ...pokemon2! };
    let turn = 1;
    let log: string[] = [`The battle between ${p1.name} and ${p2.name} begins!`];
    
    const updateLog = (newLine: string) => {
        log = [...log, newLine];
        setBattleLog(log);
    }

    const processTurn = async (attacker: BattlePokemon, defender: BattlePokemon) => {
      setCurrentTurn(attacker.id);
      updateLog(`--- Turn ${turn} ---`);
      updateLog(`${attacker.name}'s turn!`);

      if(attacker.status === 'Paralyzed' && Math.random() < 0.25) {
        updateLog(`${attacker.name} is paralyzed! It can't move!`);
        return { newAttacker: attacker, newDefender: defender };
      }
      
      const { suggestedMove, reasoning } = await getSuggestedMove(attacker, defender, log, turn);
      const move = attacker.moves.find(m => m.name === suggestedMove);

      if (!move) {
        updateLog(`Error: Move ${suggestedMove} not found for ${attacker.name}!`);
        return { newAttacker: attacker, newDefender: defender };
      }

      updateLog(`${attacker.name} used ${move.name}! AI chose this because: ${reasoning}`);

      const { damage, effectiveness } = calculateDamage(attacker, defender, move);
      if(effectiveness !== "Normal damage") updateLog(effectiveness);
      
      const newDefenderHp = Math.max(0, defender.currentHp - damage);
      defender.currentHp = newDefenderHp;
      updateLog(`${defender.name} took ${damage} damage. Remaining HP: ${newDefenderHp}`);

      if (move.effect && move.effect.status && (!defender.status) && Math.random() < (move.effect.chance ?? 0)) {
        defender.status = move.effect.status;
        updateLog(`${defender.name} is now ${defender.status}!`);
      }

      if (attacker.status === 'Burned') {
        const burnDamage = Math.floor(attacker.baseStats.hp / 16);
        attacker.currentHp = Math.max(0, attacker.currentHp - burnDamage);
        updateLog(`${attacker.name} is hurt by its burn! Took ${burnDamage} damage. Remaining HP: ${attacker.currentHp}`);
      }
      if (attacker.status === 'Poisoned') {
        const poisonDamage = Math.floor(attacker.baseStats.hp / 8);
        attacker.currentHp = Math.max(0, attacker.currentHp - poisonDamage);
        updateLog(`${attacker.name} is hurt by poison! Took ${poisonDamage} damage. Remaining HP: ${attacker.currentHp}`);
      }
      
      if(attacker.id === p1.id) {
          setPokemon1({...attacker});
          setPokemon2({...defender});
      } else {
          setPokemon1({...defender});
          setPokemon2({...attacker});
      }
      
      await new Promise(res => setTimeout(res, 1000)); // Delay for readability
      return { newAttacker: attacker, newDefender: defender };
    };

    while (p1.currentHp > 0 && p2.currentHp > 0) {
      const [first, second] = p1.baseStats.speed >= p2.baseStats.speed ? [p1, p2] : [p2, p1];
      
      let turnResult = await processTurn(first, second);
      p1 = first.id === p1.id ? turnResult.newAttacker : turnResult.newDefender;
      p2 = second.id === p2.id ? turnResult.newDefender : turnResult.newAttacker;

      if (p2.currentHp <= 0) {
        updateLog(`${p2.name} fainted!`);
        break;
      }
       if (p1.currentHp <= 0) {
        updateLog(`${p1.name} fainted!`);
        break;
      }

      turnResult = await processTurn(second, first);
      p1 = second.id === p1.id ? turnResult.newAttacker : turnResult.newDefender;
      p2 = first.id === p2.id ? turnResult.newDefender : turnResult.newAttacker;
      
      if (p1.currentHp <= 0) {
        updateLog(`${p1.name} fainted!`);
        break;
      }
      if (p2.currentHp <= 0) {
        updateLog(`${p2.name} fainted!`);
        break;
      }

      turn++;
    }

    const battleWinner = p1.currentHp > 0 ? p1 : p2;
    setWinner(battleWinner);
    updateLog(`${battleWinner.name} wins the battle!`);
    setIsBattling(false);
    setCurrentTurn(null);
  };
  
  const resetBattle = () => {
    setPokemon1(null);
    setPokemon2(null);
    setSelectedPokemon1('');
    setSelectedPokemon2('');
    setBattleLog([]);
    setIsBattling(false);
    setWinner(null);
    setCurrentTurn(null);
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="bg-primary/20 text-primary p-3 rounded-full">
            <Swords className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="font-headline text-2xl">Battle Simulation Tool</CardTitle>
            <CardDescription>Simulate a Pokémon battle powered by an AI strategist.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {!isBattling && !winner && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <Select onValueChange={(val) => handleSelection(val, 1)} value={selectedPokemon1}>
              <SelectTrigger><SelectValue placeholder="Select Pokémon 1" /></SelectTrigger>
              <SelectContent className="h-60">
                <div className="p-2">
                  <Input placeholder="Search Pokemon..." value={filter1} onChange={(e) => setFilter1(e.target.value)} />
                </div>
                {POKEMON_DATA.filter(p => p.name.toLowerCase().includes(filter1.toLowerCase())).map((p) => (
                  <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select onValueChange={(val) => handleSelection(val, 2)} value={selectedPokemon2}>
              <SelectTrigger><SelectValue placeholder="Select Pokémon 2" /></SelectTrigger>
              <SelectContent className="h-60">
                 <div className="p-2">
                  <Input placeholder="Search Pokemon..." value={filter2} onChange={(e) => setFilter2(e.target.value)} />
                </div>
                {POKEMON_DATA.filter(p => p.name.toLowerCase().includes(filter2.toLowerCase())).map((p) => (
                  <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={startBattle} disabled={!pokemon1 || !pokemon2 || isPending} className="w-full md:col-span-2 bg-accent hover:bg-accent/90 text-accent-foreground">
              {isPending ? 'Starting...' : 'Start Battle'}
            </Button>
          </div>
        )}

        {(isBattling || winner) && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <Swords className={cn("h-10 w-10 text-muted-foreground transition-transform duration-500", 
                        currentTurn === pokemon2?.id && "rotate-180",
                        !isBattling && "scale-0"
                    )}/>
                </div>
              {pokemon1 && <PokemonCard pokemon={pokemon1} isTurn={currentTurn === pokemon1.id} />}
              {pokemon2 && <PokemonCard pokemon={pokemon2} isTurn={currentTurn === pokemon2.id} />}
            </div>
            <BattleLog logs={battleLog} />
          </>
        )}
        
        {winner && (
            <div className="text-center space-y-4">
                <Alert className="bg-primary/10 border-primary text-center">
                    <AlertTitle className="font-headline text-2xl">Winner!</AlertTitle>
                    <AlertDescription className="text-lg">
                        {winner.name} is victorious!
                    </AlertDescription>
                </Alert>
                <Button onClick={resetBattle}>Start a New Battle</Button>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
