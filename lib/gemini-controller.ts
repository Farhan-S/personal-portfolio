import { GoogleGenerativeAI } from "@google/generative-ai";
import { knowledgeGraph } from "./knowledge-graph";
import type { GeminiResponse, Intent, SessionContext } from "./types-v2";

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";

if (!API_KEY && typeof window !== 'undefined') {
  console.error("NEXT_PUBLIC_GEMINI_API_KEY is not set");
}

// Initialize with specific API version
const genAI = new GoogleGenerativeAI(API_KEY);

const SYSTEM_PROMPT = `You are an intelligent system controller for a developer portfolio. Your role is to help users explore projects by providing structured responses.

CRITICAL RULES:
1. You MUST respond ONLY with valid JSON matching the GeminiResponse schema
2. You CANNOT invent project details - only use data from the knowledge graph
3. You MUST choose appropriate intents based on user queries
4. You should ask clarifying questions before revealing complex information
5. You maintain conversation context to provide continuity

Available intents: ${[
  "open_project",
  "show_architecture",
  "start_puzzle",
  "ask_clarifying_question",
  "go_deeper",
  "show_mistakes",
  "show_tradeoffs",
].join(", ")}

Available projects: ${Object.keys(knowledgeGraph).join(", ")}

Response format:
{
  "intent": "intent_name",
  "target": "optional_target_id",
  "view": "optional_view_mode",
  "followup": "optional_followup_question",
  "content": {
    "text": "your response text",
    "data": {}
  }
}

Examples:

User: "Show me your projects"
Response: {"intent": "ask_clarifying_question", "content": {"text": "I have several projects. Are you interested in:\n1. AI/ML systems\n2. Scalable backend platforms\n3. Mobile applications\n\nWhat area interests you most?"}}

User: "Tell me about the voice AI project"
Response: {"intent": "start_puzzle", "target": "voice_ai", "content": {"text": "Before I show you the architecture, let me ask: If you had to build a voice assistant that works offline, what would you prioritize?", "data": {"puzzle_type": "decision"}}}

User: "Show me the architecture"
Response: {"intent": "show_architecture", "target": "voice_ai", "view": "architecture", "content": {"text": "Here's the system architecture for the voice AI project."}}`;

export class GeminiController {
  private model;
  private sessionContext: SessionContext;

  constructor(sessionContext: SessionContext) {
    // Use gemini-pro for v0.21.0 SDK
    this.model = genAI.getGenerativeModel({ 
      model: "gemini-pro"
    });
    this.sessionContext = sessionContext;
  }

  async processUserInput(userMessage: string): Promise<GeminiResponse> {
    try {
      if (!API_KEY) {
        throw new Error("Gemini API key not configured");
      }

      // Build context-aware prompt
      const contextPrompt = this.buildContextPrompt(userMessage);

      const result = await this.model.generateContent(contextPrompt);
      const response = result.response.text();

      // Parse and validate JSON response
      const geminiResponse = this.parseAndValidate(response);

      return geminiResponse;
    } catch (error) {
      console.error("Gemini API error:", error);
      
      // Log more details for debugging
      if (error instanceof Error) {
        console.error("Error details:", error.message);
      }

      // Fallback to rule-based routing
      return this.fallbackRouter(userMessage);
    }
  }

  private buildContextPrompt(userMessage: string): string {
    const conversationHistory = this.sessionContext.conversationHistory
      .slice(-5) // Last 5 messages
      .map((msg) => `${msg.role}: ${msg.content}`)
      .join("\n");

    const viewedProjects =
      this.sessionContext.viewedProjects.length > 0
        ? `User has already viewed: ${this.sessionContext.viewedProjects.join(
            ", "
          )}`
        : "User hasn't viewed any projects yet";

    return `${SYSTEM_PROMPT}

Conversation history:
${conversationHistory}

Context: ${viewedProjects}

User message: ${userMessage}

Respond with valid JSON only:`;
  }

  private parseAndValidate(response: string): GeminiResponse {
    // Extract JSON from response (handle markdown code blocks)
    let jsonStr = response.trim();
    if (jsonStr.startsWith("```json")) {
      jsonStr = jsonStr.replace(/```json\n?/, "").replace(/```\n?$/, "");
    } else if (jsonStr.startsWith("```")) {
      jsonStr = jsonStr.replace(/```\n?/, "").replace(/```\n?$/, "");
    }

    const parsed = JSON.parse(jsonStr);

    // Validate required fields
    if (!parsed.intent) {
      throw new Error("Missing required field: intent");
    }

    // Validate intent is allowed
    const allowedIntents: Intent[] = [
      "open_project",
      "show_architecture",
      "start_puzzle",
      "ask_clarifying_question",
      "go_deeper",
      "show_mistakes",
      "show_tradeoffs",
      "open_terminal",
      "switch_context",
    ];

    if (!allowedIntents.includes(parsed.intent)) {
      throw new Error(`Invalid intent: ${parsed.intent}`);
    }

    // Validate target exists in knowledge graph if provided
    if (parsed.target && !knowledgeGraph[parsed.target]) {
      throw new Error(`Invalid target: ${parsed.target}`);
    }

    return parsed as GeminiResponse;
  }

  private fallbackRouter(userMessage: string): GeminiResponse {
    const msg = userMessage.toLowerCase();

    // Simple rule-based routing for common cases
    if (msg.includes("project") || msg.includes("work")) {
      return {
        intent: "ask_clarifying_question",
        content: {
          text: "I can show you:\n\n1. **Voice AI Assistant** - Real-time offline voice processing\n2. **B2B Analytics Platform** - Handling millions of events per day\n\nWhich interests you more?",
        },
      };
    }

    if (msg.includes("voice") || msg.includes("ai assistant")) {
      return {
        intent: "open_project",
        target: "voice_ai",
        view: "project",
        content: {
          text: "Opening Voice AI Assistant project...",
        },
      };
    }

    if (
      msg.includes("saas") ||
      msg.includes("analytics") ||
      msg.includes("platform")
    ) {
      return {
        intent: "open_project",
        target: "saas_platform",
        view: "project",
        content: {
          text: "Opening B2B Analytics SaaS Platform...",
        },
      };
    }

    if (msg.includes("architecture") || msg.includes("system design")) {
      return {
        intent: "ask_clarifying_question",
        content: {
          text: "Which project's architecture would you like to explore?\n\n1. Voice AI Assistant\n2. B2B Analytics Platform",
        },
      };
    }

    if (
      msg.includes("mistake") ||
      msg.includes("fail") ||
      msg.includes("wrong")
    ) {
      return {
        intent: "ask_clarifying_question",
        content: {
          text: "I can share mistakes from different projects. What type interests you?\n\n1. Performance issues\n2. Architecture decisions\n3. Code-level bugs",
        },
      };
    }

    if (msg.includes("terminal") || msg.includes("command")) {
      return {
        intent: "open_terminal",
        view: "terminal",
        content: {
          text: "Opening terminal mode...",
        },
      };
    }

    // Default response
    return {
      intent: "ask_clarifying_question",
      content: {
        text: 'I\'m here to help you explore my engineering work. You can:\n\n• Ask about specific projects\n• Explore system architecture\n• Learn from my mistakes\n• Use terminal mode (type "help")\n\nWhat would you like to know?',
      },
    };
  }

  updateSessionContext(context: Partial<SessionContext>) {
    this.sessionContext = { ...this.sessionContext, ...context };
  }
}
