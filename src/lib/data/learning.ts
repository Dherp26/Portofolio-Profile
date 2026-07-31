export type LearningItem = {
  topic: string;
  note: string;
};

export const learningItems: LearningItem[] = [
  { topic: "Go", note: "Exploring for high-throughput backend services" },
  { topic: "Kotlin", note: "JVM-ecosystem alternative to Java" },
  { topic: "AI Engineering", note: "Applying LLMs to real product workflows" },
  { topic: "LLM Applications", note: "Prompting, tool use, and agentic patterns" },
  { topic: "System Design", note: "Scalability and reliability patterns" },
  { topic: "Distributed Systems", note: "Consistency, consensus, and fault tolerance" },
  { topic: "Platform Engineering", note: "Internal developer platforms and tooling" },
  { topic: "Cloud Architecture", note: "Deepening AWS and multi-cloud design skills" },
];
