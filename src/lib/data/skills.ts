export type SkillCategory = {
  category: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    items: ["Java", "Python", "C#", "JavaScript"],
  },
  {
    category: "Backend & APIs",
    items: ["Spring Boot", "REST APIs", "Microservices", "Software Architecture"],
  },
  {
    category: "Cloud & Infrastructure",
    items: ["AWS EC2", "AWS EKS", "AWS S3", "AWS SQS", "CloudWatch", "Docker", "Kubernetes"],
  },
  {
    category: "Databases",
    items: ["MongoDB", "MariaDB", "MySQL", "PostgreSQL", "Redis"],
  },
  {
    category: "Messaging",
    items: ["RabbitMQ", "Kafka"],
  },
  {
    category: "Testing & Quality",
    items: ["JUnit", "Cucumber", "OWASP", "Coverity"],
  },
  {
    category: "CI/CD & Tooling",
    items: ["Git", "Bitbucket", "Maven", "Gradle", "Linux"],
  },
  {
    category: "AI-Assisted Development",
    items: ["Claude", "Codex"],
  },
];
