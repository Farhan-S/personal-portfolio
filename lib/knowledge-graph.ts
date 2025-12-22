import type { ProjectNode } from "./types-v2";

export const knowledgeGraph: Record<string, ProjectNode> = {
  voice_ai: {
    id: "voice_ai",
    type: "project",
    title: "AI Voice Assistant Platform",
    problem:
      "Build a real-time voice assistant that works offline with multi-language support and maintains conversation context across sessions.",
    context:
      "Users needed a privacy-first voice assistant for mobile devices that could function without internet connectivity while supporting 5+ languages.",
    constraints: [
      "Must work offline (no cloud dependency)",
      "Latency under 200ms for responses",
      "Support 5 languages minimum",
      "Model size under 500MB total",
      "Battery usage < 5% per hour",
    ],
    architecture: {
      overview:
        "Hybrid architecture with on-device STT/TTS models and optional cloud enhancement for complex queries.",
      components: [
        {
          name: "Speech Recognition Layer",
          purpose: "Convert voice to text with minimal latency",
          tech: ["Vosk", "Custom acoustic models", "WebRTC"],
          rationale:
            "Vosk provides offline capability with acceptable accuracy for common languages. Custom models improved domain-specific recognition by 23%.",
        },
        {
          name: "Intent Processing Engine",
          purpose: "Parse user intent and route to appropriate handler",
          tech: ["Custom NLU", "Regex patterns", "Fallback to cloud LLM"],
          rationale:
            "Local intent classification handles 80% of queries offline. Cloud fallback ensures no dead-ends for complex requests.",
        },
        {
          name: "Response Generation",
          purpose: "Generate contextual responses",
          tech: ["Template engine", "Local LLM (Phi-2)", "OpenAI API fallback"],
          rationale:
            "Templates for common queries (instant), local LLM for medium complexity (2s), cloud for complex (5s).",
        },
        {
          name: "TTS Synthesis",
          purpose: "Convert text responses to natural speech",
          tech: ["Piper TTS", "VITS models", "Voice cloning"],
          rationale:
            "Piper offers the best quality/size ratio. VITS models compressed to 50MB per language.",
        },
      ],
      decisions: [
        {
          question: "Should we prioritize model size or audio quality?",
          options: [
            "Smaller models (faster load)",
            "Higher quality (better UX)",
            "Hybrid approach",
          ],
          chosen: "Hybrid approach",
          reasoning:
            "Used quantized models for common languages (small) and full models for primary user language (quality).",
          tradeoff: "Complexity increased but user satisfaction improved 40%.",
        },
        {
          question: "How to handle internet connectivity changes?",
          options: ["Fail gracefully", "Queue requests", "Seamless switching"],
          chosen: "Seamless switching",
          reasoning:
            "Users should never notice connectivity changes. Local processing continues, cloud enhancement happens transparently.",
          tradeoff:
            "Required sophisticated state management but eliminated user frustration.",
        },
      ],
    },
    tradeoffs: [
      {
        id: "model_size_vs_accuracy",
        context:
          "Initial testing showed 800MB models had 95% accuracy vs 300MB at 87%",
        choice: "Chose 300MB models with custom training data",
        gained: [
          "Faster app launch (3s vs 12s)",
          "Lower memory footprint",
          "More languages possible",
        ],
        sacrificed: ["8% accuracy on edge cases", "Some advanced features"],
        wouldChangeIf:
          "If device storage and RAM continue to increase, I would use larger models.",
      },
      {
        id: "offline_first",
        context: "Could have built cloud-only for simplicity",
        choice: "Offline-first architecture",
        gained: [
          "Privacy (no data sent)",
          "Works anywhere",
          "Zero latency core features",
        ],
        sacrificed: [
          "Development complexity 3x",
          "Limited to simpler AI models",
          "Larger app size",
        ],
        wouldChangeIf:
          "If users explicitly wanted cloud features and didn't care about privacy.",
      },
    ],
    mistakes: [
      {
        id: "memory_leak",
        what: "Audio buffer memory leak in continuous listening mode",
        why: "Forgot to clear audio buffers after processing, they accumulated in memory",
        impact:
          "App crashed after 10-15 minutes of continuous use. 30% of beta users reported crashes.",
        learned:
          "Always profile memory usage for long-running processes. Implemented buffer pooling.",
        code: {
          before: `// Bad: buffers never cleared
async function processAudio(stream) {
  const buffer = await captureAudio(stream);
  await processBuffer(buffer);
  // buffer stays in memory!
}`,
          after: `// Good: explicit cleanup with buffer pool
const bufferPool = new AudioBufferPool(10);

async function processAudio(stream) {
  const buffer = bufferPool.acquire();
  try {
    await captureAudio(stream, buffer);
    await processBuffer(buffer);
  } finally {
    bufferPool.release(buffer); // always returned
  }
}`,
          explanation:
            "Created a buffer pool to reuse memory instead of allocating new buffers. Reduced memory usage by 85% and eliminated crashes.",
        },
      },
      {
        id: "wake_word_false_positives",
        what: "Wake word detection triggered too frequently",
        why: "Used sensitivity threshold of 0.6 which was too low",
        impact:
          "Assistant activated randomly, draining battery and annoying users. 1.2 star rating initially.",
        learned:
          "Default sensitivity should be conservative. Let users adjust. Always A/B test thresholds with real users.",
      },
    ],
    tech: [
      "Flutter",
      "Dart",
      "Vosk",
      "Piper TTS",
      "Phi-2 LLM",
      "WebRTC",
      "SQLite",
      "Bloc",
    ],
    outcomes: [
      "10,000+ active users",
      "4.6 star rating (up from 1.2)",
      "Featured on Product Hunt",
      "Works in 7 languages",
      "Average response time: 180ms",
    ],
  },

  saas_platform: {
    id: "saas_platform",
    type: "project",
    title: "B2B Analytics SaaS Platform",
    problem:
      "Enterprise customers needed real-time analytics dashboard that could handle millions of events per day with sub-second query performance.",
    context:
      "Building for companies with 10k-100k users generating behavioral data. Needed to compete with Mixpanel/Amplitude but with better pricing.",
    constraints: [
      "Query latency under 1 second",
      "Handle 10M events/day per tenant",
      "Multi-tenant isolation (security)",
      "Cost per query under $0.001",
      "Real-time updates (not batch)",
    ],
    architecture: {
      overview:
        "Event-driven microservices with CQRS pattern, using time-series database for analytics and PostgreSQL for transactional data.",
      components: [
        {
          name: "Event Ingestion Pipeline",
          purpose: "Receive and validate millions of events per day",
          tech: ["Kafka", "Rust workers", "Schema validation"],
          rationale:
            "Kafka provides durability and replay capability. Rust workers handle 100k events/sec per instance.",
        },
        {
          name: "Time-Series Storage",
          purpose: "Store and query event data efficiently",
          tech: ["ClickHouse", "Custom partitioning", "Materialized views"],
          rationale:
            "ClickHouse provides 100x faster queries than PostgreSQL for time-series. Partitioning by tenant+date enables fast isolation.",
        },
        {
          name: "Query API",
          purpose: "Translate user queries to optimized database queries",
          tech: ["Node.js", "GraphQL", "Query cache (Redis)"],
          rationale:
            "GraphQL allows flexible queries. Redis cache reduces database load by 70% for common queries.",
        },
        {
          name: "Real-time Processing",
          purpose: "Update dashboards without page refresh",
          tech: ["WebSockets", "Server-Sent Events", "Delta updates"],
          rationale:
            "SSE for one-way updates, WebSockets for interactive features. Delta updates minimize bandwidth.",
        },
      ],
      decisions: [
        {
          question: "How to handle multi-tenancy?",
          options: ["Shared tables", "Separate databases", "Hybrid approach"],
          chosen: "Hybrid approach",
          reasoning:
            "Shared ClickHouse with tenant_id partitioning for analytics (cost-effective). Separate PostgreSQL schemas for transactional data (security).",
          tradeoff: "More complex but balances cost and security.",
        },
      ],
    },
    tradeoffs: [
      {
        id: "clickhouse_vs_postgres",
        context: "Could use PostgreSQL for everything (simpler)",
        choice: "Separate databases for different workloads",
        gained: [
          "100x faster analytics queries",
          "10x cost reduction",
          "Better scalability",
        ],
        sacrificed: [
          "System complexity",
          "Data sync overhead",
          "More moving parts",
        ],
        wouldChangeIf:
          "If query volume was < 1M/day, Postgres would be sufficient.",
      },
    ],
    mistakes: [
      {
        id: "n_plus_one_queries",
        what: "Dashboard made 50+ database queries to render",
        why: "Used ORM without understanding lazy loading behavior",
        impact: "Dashboard took 8 seconds to load. Enterprise demo failed.",
        learned:
          "Always use query profiling tools. Implement DataLoader pattern for GraphQL.",
        code: {
          before: `// Bad: N+1 query problem
async function getDashboard(userId) {
  const widgets = await db.widgets.findMany({ userId });
  // Each widget triggers separate query!
  for (const widget of widgets) {
    widget.data = await db.data.findMany({ widgetId: widget.id });
  }
  return widgets;
}`,
          after: `// Good: Single query with joins
async function getDashboard(userId) {
  const widgets = await db.widgets.findMany({
    where: { userId },
    include: { data: true } // Single JOIN query
  });
  return widgets;
}`,
          explanation:
            "Reduced queries from 50+ to 1. Dashboard load time: 8s → 300ms.",
        },
      },
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "ClickHouse",
      "PostgreSQL",
      "Kafka",
      "Redis",
      "Rust",
      "GraphQL",
    ],
    outcomes: [
      "50+ enterprise customers",
      "Processing 100M+ events/month",
      "Average query latency: 400ms",
      "$2M ARR",
      "99.9% uptime",
    ],
  },
};
