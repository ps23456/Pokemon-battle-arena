'use client';

import { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface BattleLogProps {
  logs: string[];
}

export default function BattleLog({ logs }: BattleLogProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="w-full">
      <h3 className="font-headline text-lg mb-2">Battle Log</h3>
      <ScrollArea className="h-48 w-full rounded-md border bg-white p-4" ref={scrollAreaRef}>
        <div className="flex flex-col gap-2">
          {logs.map((log, index) => (
            <p
              key={index}
              className={cn(
                "text-sm animate-in fade-in slide-in-from-bottom-2 duration-500",
                log.includes("super effective") && "text-green-600 font-medium",
                log.includes("not very effective") && "text-red-500",
                log.includes("fainted") && "text-destructive font-bold",
                log.includes("wins") && "text-primary font-bold"
              )}
            >
              <span className="font-mono mr-2 text-muted-foreground">{`[${index + 1}]`}</span>
              {log}
            </p>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
