# MCP Pokémon Battle Arena

A comprehensive Pokémon battle simulation system with both a Next.js web interface and a standalone MCP (Model Context Protocol) server for AI integration.

## Features

### 🌐 **Web Application**
- Interactive Pokémon battle simulator with real-time visualization
- AI-powered battle strategy and move suggestions
- Comprehensive Pokédex explorer with search functionality
- Modern, responsive UI built with Next.js and Tailwind CSS

### 🤖 **MCP Server**
- **Pokémon Data Resource**: Exposes comprehensive Pokémon data to LLMs
- **Battle Simulation Tool**: Allows AI models to simulate battles between any two Pokémon
- **Standard MCP Protocol**: Follows Model Context Protocol specifications
- **Standalone Deployment**: Can run independently of the web application

## Local System Setup

To set up and run this project on your local machine, follow these steps:

1.  **Download the Project:**
    Download the project files from the Firebase Studio interface to your local machine and unzip them.

2.  **Navigate to Project Directory:**
    Open your terminal or command prompt and navigate to the project's root directory.
    ```bash
    cd path/to/your/project
    ```

3.  **Install Dependencies:**
    Install the necessary project dependencies using npm.
    ```bash
    npm install
    ```

4.  **Set Up Environment Variables:**
    Create a new file named `.env` in the root of your project directory. This file will hold your environment variables. Copy the contents of the `.env.example` file into your new `.env` file.
    
    Your `.env` file should look like this:
    ```
    # Get your API key from Google AI Studio: https://aistudio.google.com/app/apikey
    GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
    ```
    You will need to replace `"YOUR_GEMINI_API_KEY"` with your actual Gemini API key. You can obtain one from [Google AI Studio](https://aistudio.google.com/app/apikey).

5.  **Run the Development Server:**
    Start the Next.js development server. The Genkit AI flows will be available as well.
    ```bash
    npm run dev
    ```

6.  **Open in Browser:**
    Once the server is running, you can open your browser and go to [http://localhost:9002](http://localhost:9002) to see your application in action.

That's it! You should now have the project running locally on your system.

## MCP Server Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### MCP Server Installation
1. **Install Dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Build the MCP Server**:
   ```bash
   npm run mcp:build
   ```

3. **Start the MCP Server**:
   ```bash
   npm run mcp:start
   ```

### MCP Server Usage
The MCP server provides two main capabilities:

#### Pokémon Data Resource
- **URI Pattern**: `pokemon://{id}`
- **Examples**: `pokemon://1` (Bulbasaur), `pokemon://25` (Pikachu)
- **Features**: Complete Pokémon stats, types, moves, and evolution data

#### Battle Simulation Tool
- **Tool Name**: `simulate_battle`
- **Input**: Two Pokémon names and levels
- **Output**: Complete battle simulation with logs and winner

For detailed MCP server documentation, see [MCP_README.md](./MCP_README.md).

## Project Technology Stack

### **Core Technologies:**
- **Frontend**: Next.js 15.3.3 with React 18.3.1
- **Styling**: Tailwind CSS with Radix UI components
- **AI Integration**: Genkit framework with Google AI (Gemini 2.0 Flash)
- **Type Safety**: TypeScript throughout
- **Development**: Turbopack for fast development builds

### **Key Dependencies:**
- `@genkit-ai/googleai` & `@genkit-ai/next` for AI integration
- `@radix-ui/*` components for accessible UI elements
- `lucide-react` for modern icons
- `react-hook-form` for form handling
- `recharts` for data visualization


## Pokémon Data Resources

### **Data Sources:**
1. **Static Data** (`src/lib/pokemon-data.ts`): Hardcoded Pokémon with complete stats and moves
2. **CSV Files**: 
   - `metadata_pokemon.csv` (1000 Pokémon entries with comprehensive stats)
   - `metadata_pokemon_moves.csv` (810 move entries with detailed information)



### **Supported Pokémon Types:**
All 18 types are fully supported: Normal, Fire, Water, Grass, Electric, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon, Dark, Steel, Fairy


## Battle Simulator Mechanics

### **Core Battle Engine** (`src/lib/battle-mechanics.ts`):

#### **Type Effectiveness System:**
- Complete type chart with effectiveness multipliers (0x, 0.5x, 1x, 2x)
- Handles dual-type Pokémon with combined effectiveness
- Returns descriptive messages ("It's super effective!", "It's not very effective...", etc.)



**Status Effects:**
- **Paralyzed**: 25% chance to skip turn
- **Burned**: 1/16 HP damage per turn
- **Poisoned**: 1/8 HP damage per turn

 **Battle Flow:**
1. **Pokémon Selection**: Users select two different Pokémon from the database
2. **Turn Order**: Determined by Speed stat comparison
3. **AI Decision Making**: Each turn, AI analyzes current battle conditions
4. **Move Execution**: Damage calculation, status effects, and battle log updates
5. **Battle Logging**: Detailed turn-by-turn action log
6. **Victory Condition**: First Pokémon to reach 0 HP loses

**Battle Features:**
- Real-time battle visualization with turn indicators
- Comprehensive battle log with detailed action descriptions
- HP bars and status effect displays
- AI reasoning for each move selection

## AI Integration & MCP Tools

### **Genkit AI Framework:**
- **Model**: Google Gemini 2.0 Flash
- **Configuration**: `src/ai/genkit.ts`
- **Environment**: Requires `GEMINI_API_KEY` from Google AI Studio

### **MCP Server Implementation:**
- **Server**: Standalone MCP server in `src/mcp/`
- **Resources**: Pokémon data exposed via MCP protocol
- **Tools**: Battle simulation tool for AI models
- **Configuration**: `mcp-config.json` for client integration



## User Interface Components

 **Main Application Components:**

 1. PokedexExplorer (`src/components/PokedexExplorer.tsx`):
- Text input interface for Pokémon queries
- AI-powered analysis results with comprehensive insights
- MCP resource documentation with code examples
- Accordion-style documentation for developers

2. BattleSimulator (`src/components/BattleSimulator.tsx`):
- Pokémon selection with search functionality
- Real-time battle visualization with turn indicators
- Comprehensive turn-by-turn battle log
- AI-powered move suggestions with reasoning
- Battle reset functionality

3. PokemonCard (`src/components/PokemonCard.tsx`):
- Displays Pokémon stats, types, and current status
- Visual turn indicators and HP bars
- Type icons and status effect displays
- Responsive design for different screen sizes

4. BattleLog (`src/components/BattleLog.tsx`):
- Scrollable battle history with detailed action logging
- Turn-by-turn breakdown of all battle events
- Clear formatting for easy reading

# Key Features

**1. AI-Powered Battle Strategy:**
- Each turn, AI analyzes current battle conditions
- Considers type matchups, HP levels, and status effects
- Provides strategic move suggestions with detailed reasoning

 **2. Comprehensive Type System:**
- Full type effectiveness with dual-type support
- Accurate damage multipliers and effectiveness messages
- Visual type indicators throughout the interface

 **3. Realistic Battle Mechanics:**
- Authentic damage calculation formulas
- Status effects with proper implementation
- Turn order based on Speed stats
- Random factors for realistic battle variation

 **4. MCP Integration:**
- Exposes Pokémon data and battle tools for LLMs
- Structured data access through Model Context Protocol
- **Standalone MCP Server**: Complete MCP server implementation
- **MCP Resources**: Pokémon data accessible via `pokemon://` URIs
- **MCP Tools**: Battle simulation tool for AI models
- Clear documentation and examples for AI integration

 **5. Modern UI/UX:**
- Clean, responsive design with Tailwind CSS
- Accessible components using Radix UI
- Smooth animations and visual feedback
- Mobile-friendly interface

 **6. Type Safety:**
- Full TypeScript coverage throughout the application
- Comprehensive type definitions for all data structures
- Error handling with fallback mechanisms



