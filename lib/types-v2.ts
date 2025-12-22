// Core Intent System
export type Intent =
  | "open_project"
  | "open_terminal"
  | "show_architecture"
  | "start_puzzle"
  | "ask_clarifying_question"
  | "go_deeper"
  | "switch_context"
  | "show_mistakes"
  | "show_tradeoffs";

export type ViewMode =
  | "chat"
  | "project"
  | "architecture"
  | "terminal"
  | "puzzle"
  | "code";

// Gemini Output Schema (Strict)
export interface GeminiResponse {
  intent: Intent;
  target?: string;
  view?: ViewMode;
  followup?: string;
  content?: {
    text?: string;
    data?: Record<string, unknown>;
  };
}

// Knowledge Graph Node Types
export interface ProjectNode {
  id: string;
  type: "project";
  title: string;
  problem: string;
  context: string;
  constraints: string[];
  architecture: {
    overview: string;
    components: ArchitectureComponent[];
    decisions: TechnicalDecision[];
  };
  tradeoffs: Tradeoff[];
  mistakes: Mistake[];
  tech: string[];
  outcomes: string[];
}

export interface ArchitectureComponent {
  name: string;
  purpose: string;
  tech: string[];
  rationale: string;
}

export interface TechnicalDecision {
  question: string;
  options: string[];
  chosen: string;
  reasoning: string;
  tradeoff: string;
}

export interface Tradeoff {
  id: string;
  context: string;
  choice: string;
  gained: string[];
  sacrificed: string[];
  wouldChangeIf: string;
}

export interface Mistake {
  id: string;
  what: string;
  why: string;
  impact: string;
  learned: string;
  code?: {
    before: string;
    after: string;
    explanation: string;
  };
}

// Puzzle Types
export interface DecisionPuzzle {
  type: "decision";
  question: string;
  context: string;
  options: PuzzleOption[];
  correctAnswer?: string; // optional - some puzzles have no "right" answer
  reasoning: string;
}

export interface ReasoningPuzzle {
  type: "reasoning";
  scenario: string;
  question: string;
  code?: string;
  evaluationCriteria: string[];
}

export type Puzzle = DecisionPuzzle | ReasoningPuzzle;

export interface PuzzleOption {
  id: string;
  label: string;
  explanation?: string;
}

// Session Context
export interface SessionContext {
  viewedProjects: string[];
  answeredPuzzles: string[];
  currentView: ViewMode;
  conversationHistory: ConversationMessage[];
  userPreferences: {
    skipPuzzles: boolean;
    preferTerminal: boolean;
  };
}

export interface ConversationMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  intent?: Intent;
}
