# Pokémon Battle MCP Server

A simple MCP server that gives AI models access to Pokémon data and battle simulation.

## Quick Setup

You'll need Node.js 18+ and npm.

1. Install dependencies: `npm install`
2. Build the server: `npm run mcp:build`
3. Start the MCP server: `npm run mcp:start`
4. Start the web app: `npm run dev`

## Technology Stack

- **Backend**: Node.js with TypeScript
- **MCP Protocol**: Model Context Protocol for AI integration
- **Data Storage**: CSV files (`metadata_pokemon.csv`, `metadata_pokemon_moves.csv`)
- **Web Interface**: Next.js with React and Tailwind CSS
- **AI Integration**: Genkit framework with Google AI (Gemini)
- **Build System**: TypeScript compilation with ES modules

## Project Overview

### Pokémon Data Resources

**How it works:**
- Reads data from CSV files containing 1000+ Pokémon and 810+ moves
- Loads all data into memory for fast access
- Provides search by ID, name, type, and other criteria
- Returns structured JSON responses with complete Pokémon information

**What you get:**
- Pokémon ID, name, types (all 18 types supported)
- Base stats: HP, Attack, Defense, Special Attack, Special Defense, Speed
- Available moves with power, accuracy, PP, and descriptions
- Evolution data and abilities


### Battle Simulation

**How it works:**
- Takes two Pokémon names and levels as input
- Uses loaded Pokémon data to get stats and moves
- Simulates turn-based battles with realistic mechanics
- Maintains detailed battle log throughout the simulation

**Battle Log Maintenance:**
- Records each turn with timestamps
- Logs move selection, damage calculations, and effectiveness
- Tracks status effects and their impact
- Shows HP changes and battle progression
- Records winner determination and final stats

**What you get:**
- Complete battle log with all actions
- Winner and total turns taken
- Final HP values for both Pokémon
- Detailed damage calculations and type effectiveness


## Battle mechanics

- **Super Effective**: 2x damage
- **Not Very Effective**: 0.5x damage
- **No Effect**: 0x damage
- **Normal**: 1x damage

Status effects:
- **Paralysis**: 25% chance to skip turn
- **Burn**: 1/16 max HP damage per turn
- **Poison**: 1/8 max HP damage per turn

Uses the real Pokémon damage formula.

