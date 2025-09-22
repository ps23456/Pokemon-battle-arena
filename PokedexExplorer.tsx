'use client';

import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { getPokedexAnalysis } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CodeBlock } from '@/components/CodeBlock';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const flowCode = `
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePokedexEntriesInputSchema = z.object({
  query: z.string().describe('The query or topic for analyzing Pokédex entries.'),
});

const AnalyzePokedexEntriesOutputSchema = z.object({
  analysisResult: z
    .string()
    .describe('The result of analyzing the Pokédex entries.'),
});

const prompt = ai.definePrompt({
  name: 'analyzePokedexEntriesPrompt',
  // ...
  prompt: \`You are a Pokémon expert. Analyze the following query...
  
Query: {{{query}}}

Analyze all accessible Pokédex entries and related information...\`
});
`.trim();

const exampleQuery = `
curl -X POST http://your-mcp-server/analyzePokedexEntries \\
-H "Content-Type: application/json" \\
-d '{
  "query": "Compare the base speed stats of Charizard and Pikachu."
}'
`.trim();

export default function PokedexExplorer() {
  const [query, setQuery] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setIsLoading(true);
    setAnalysis('');
    const result = await getPokedexAnalysis(query);
    setAnalysis(result);
    setIsLoading(false);
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="bg-primary/20 text-primary p-3 rounded-full">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="font-headline text-2xl">Pokédex Data Resource</CardTitle>
            <CardDescription>Analyze Pokémon data using an AI-powered resource.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="e.g., 'What are the strengths of a Water-type Pokémon?'"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-h-[100px] bg-white"
          />
          <Button type="submit" disabled={isLoading || !query} className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
            {isLoading ? 'Analyzing...' : 'Analyze with AI'}
          </Button>
        </form>

        {isLoading && (
          <div className="mt-6 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        )}

        {analysis && (
          <Alert className="mt-6 bg-white">
            <AlertTitle className="font-headline">AI Analysis Result</AlertTitle>
            <AlertDescription className="prose prose-sm max-w-none text-foreground">
              {analysis.split('\\n').map((line, i) => <p key={i}>{line}</p>)}
            </AlertDescription>
          </Alert>
        )}
        
        <Accordion type="single" collapsible className="w-full mt-6">
          <AccordionItem value="item-1">
            <AccordionTrigger>MCP Resource Documentation</AccordionTrigger>
            <AccordionContent className="space-y-4">
              <p>The Pokémon Data Resource is exposed via an MCP flow. Below is a simplified representation of the flow's definition and an example of how an LLM or other service would query it.</p>
              <div>
                <h4 className="font-headline text-lg mb-2">Flow Definition</h4>
                <CodeBlock code={flowCode} />
              </div>
              <div>
                <h4 className="font-headline text-lg mb-2">Example Query</h4>
                <CodeBlock code={exampleQuery} />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
