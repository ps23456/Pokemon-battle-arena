import PokedexExplorer from '@/components/PokedexExplorer';
import BattleSimulator from '@/components/BattleSimulator';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 bg-background">
      <div className="w-full max-w-5xl mx-auto">
        <header className="text-center mb-12">
          <div className="inline-block p-2 bg-primary rounded-full mb-4 shadow-lg">
            <Image 
              src="https://placehold.co/80x80.png" 
              alt="Pokeball Icon" 
              width={80} 
              height={80}
              data-ai-hint="pokeball"
              className="rounded-full"
            />
          </div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-gray-800">
            MCP Pokémon Battle Arena
          </h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            An AI-powered simulator using the Model Context Protocol to bring Pokémon battles and data to life.
          </p>
        </header>

        <div className="space-y-8">
          <PokedexExplorer />
          <BattleSimulator />
        </div>

        <footer className="text-center mt-12 text-muted-foreground text-sm">
          <p>Built for the MCP Server Technical Assessment.</p>
          <p>Pokémon and Pokémon character names are trademarks of Nintendo.</p>
        </footer>
      </div>
    </main>
  );
}
