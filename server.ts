#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { PokemonDataResource } from './resources/pokemon-data.js';
import { BattleSimulationTool } from './tools/battle-simulation.js';

// Initialize the MCP server
const server = new Server({
  name: 'pokemon-battle-mcp-server',
  version: '1.0.0',
}, {
  capabilities: {
    tools: {},
    resources: {},
  },
});

// Register the Pokémon data resource
const pokemonResource = new PokemonDataResource();
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return await pokemonResource.listResources();
});

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  return await pokemonResource.readResource(request.params.uri);
});

// Register the battle simulation tool
const battleTool = new BattleSimulationTool();
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [battleTool.getToolDefinition()],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === 'simulate_battle') {
    return await battleTool.handleCall(request.params.arguments);
  }
  throw new Error(`Unknown tool: ${request.params.name}`);
});

// Start the server
if (import.meta.url === `file://${process.argv[1]}`) {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Pokémon Battle MCP Server started');
} 