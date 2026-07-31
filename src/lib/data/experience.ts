export type ExperienceEntry = {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "ESGpedia",
    role: "Backend Software Engineer",
    location: "Singapore",
    period: "Jul 2025 – Present",
    summary:
      "Designing and delivering backend features that translate customer requirements into scalable solutions, with a focus on enterprise data ingestion and audit readiness.",
    highlights: [
      "Delivered the Audit Trail feature, enabling complete tracking of data changes to improve transparency, traceability, and audit readiness",
      "Implemented and managed multiple database solutions including MongoDB and MariaDB for optimized data handling",
      "Led backend implementation for enterprise client City Developments Limited (CDL) by building an automated data ingestion pipeline from client SFTP to AWS S3, eliminating manual migration processes",
      "Managed cloud infrastructure using AWS EC2, S3, SQS, and CloudWatch, supporting reliable deployments and production monitoring",
      "Developed Python automation scripts to validate, transform, and migrate large datasets while minimizing manual intervention",
      "Leveraged AI-assisted development tools (Claude, Codex) to accelerate feature development, debugging, documentation, and code review while maintaining engineering best practices",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "Python",
      "AWS EC2",
      "AWS S3",
      "AWS SQS",
      "CloudWatch",
      "MongoDB",
      "MariaDB",
    ],
  },
  {
    company: "Verint",
    role: "Technical Consultant",
    location: "Jakarta",
    period: "Apr 2024 – Jul 2025",
    summary:
      "Translated business requirements into technical solutions for enterprise CCaaS products, with a strong focus on security remediation and platform modernization.",
    highlights: [
      "Collaborated with product owners and stakeholders using Example Mapping to translate business requirements into technical solutions",
      "Designed and developed backend microservices using Java Spring Boot for enterprise CCaaS products",
      "Remediated OWASP security findings and resolved Coverity code analysis issues to strengthen application security and code quality",
      "Built and maintained secure REST APIs integrated with internal services and Redis, improving application responsiveness and scalability",
      "Participated in the migration to Java 17, improving long-term maintainability and platform performance",
      "Implemented automated testing using JUnit and Cucumber, increasing regression test coverage",
    ],
    tech: ["Java 17", "Spring Boot", "Redis", "REST APIs", "OWASP", "Coverity", "JUnit", "Cucumber"],
  },
  {
    company: "EDTS",
    role: "Backend Engineer",
    location: "Jakarta",
    period: "Jan 2022 – Mar 2024",
    summary:
      "Designed and developed backend microservices and REST APIs for multiple enterprise clients within Salim Group, managing deployments across on-premises and cloud environments.",
    highlights: [
      "Designed and developed backend microservices and REST APIs using Java Spring Boot for multiple enterprise clients within Salim Group",
      "Delivered backend features for Klik Indomaret and other enterprise applications, supporting customer-facing functionality",
      "Managed deployments across on-premises, AWS, and Google Cloud Platform (GCP) environments",
      "Diagnosed and resolved production issues, ensuring application availability",
      "Maintained CI/CD pipelines using Bitbucket, improving deployment consistency and reducing manual release activities",
      "Optimized backend business logic and database interactions, improving application performance",
      "Monitored logs using Kubernetes and Lens",
    ],
    tech: ["Java", "Spring Boot", "AWS", "GCP", "Kubernetes", "Bitbucket CI/CD"],
  },
  {
    company: "EDTS",
    role: "Technology Management Trainee",
    location: "Jakarta",
    period: "Jan 2021 – Jan 2022",
    summary:
      "Completed an intensive backend engineering training program focused on enterprise software development under senior engineer mentorship.",
    highlights: [
      "Developed backend features using Java Spring Boot under senior engineer mentorship",
      "Implemented messaging solutions using Kafka and RabbitMQ for asynchronous communication",
      "Built containerized applications using Docker to support consistent development environments",
      "Created unit tests to improve code reliability and maintainability",
    ],
    tech: ["Java", "Spring Boot", "Kafka", "RabbitMQ", "Docker"],
  },
  {
    company: "Metrodata",
    role: "Developer Internship",
    location: "Jakarta",
    period: "Feb 2020 – Aug 2020",
    summary:
      "Contributed to the development of an internal HRIS application, collaborating with developers across the full software development lifecycle.",
    highlights: [
      "Contributed to the development of an internal HRIS application using Java Spring Boot",
      "Collaborated with developers in designing and implementing backend functionality",
      "Participated in debugging, testing, and feature implementation throughout the SDLC",
    ],
    tech: ["Java", "Spring Boot"],
  },
];
