export type ProjectCategory = "Backend" | "Cloud & Automation" | "Personal";

export type Project = {
  slug: string;
  title: string;
  org?: string;
  category: ProjectCategory;
  problem: string;
  solution: string;
  impact: string;
  tech: string[];
  lessons: string;
  url?: string;
  hasDiagramPlaceholder?: boolean;
};

export const projects: Project[] = [
  {
    slug: "audit-trail",
    title: "Audit Trail",
    org: "ESGpedia",
    category: "Backend",
    problem:
      "Enterprise ESG data changes needed to be fully traceable for compliance and customer trust, but there was no complete record of who changed what, and when.",
    solution:
      "Designed and delivered a backend Audit Trail feature that tracks data changes end-to-end across the platform's services, backed by MongoDB and MariaDB for optimized storage and retrieval.",
    impact:
      "Improved transparency, traceability, and audit readiness for enterprise customers relying on ESGpedia's data integrity.",
    tech: ["Java", "Spring Boot", "MongoDB", "MariaDB"],
    lessons:
      "Designing an audit layer that stays performant under write-heavy workloads requires careful schema and indexing decisions up front.",
    hasDiagramPlaceholder: true,
  },
  {
    slug: "cdl-ingestion-pipeline",
    title: "Enterprise Data Ingestion Pipeline",
    org: "ESGpedia — City Developments Limited (CDL)",
    category: "Cloud & Automation",
    problem:
      "Onboarding enterprise client City Developments Limited (CDL) required migrating large datasets manually from the client's SFTP server, which was slow and error-prone.",
    solution:
      "Led the backend implementation of an automated data ingestion pipeline from the client's SFTP server to AWS S3, paired with Python automation scripts to validate, transform, and migrate the datasets.",
    impact:
      "Eliminated manual migration processes and improved operational efficiency for a large enterprise client onboarding.",
    tech: ["AWS S3", "AWS SQS", "AWS EC2", "CloudWatch", "Python"],
    lessons:
      "Automation pays off most where manual processes are repeated across large enterprise clients — validation and error handling matter as much as the transfer itself.",
    hasDiagramPlaceholder: true,
  },
  {
    slug: "multi-cloud-deployments",
    title: "Multi-Cloud Deployment & Microservices",
    org: "EDTS — Salim Group",
    category: "Cloud & Automation",
    problem:
      "Multiple enterprise clients within Salim Group, including Klik Indomaret, needed reliable backend microservices deployed across a mix of on-premises, AWS, and GCP environments.",
    solution:
      "Designed and developed backend microservices and REST APIs using Java Spring Boot, and maintained CI/CD pipelines on Bitbucket to keep deployments consistent across environments.",
    impact:
      "Reduced manual release activity, improved deployment consistency, and supported customer-facing functionality for multiple enterprise applications.",
    tech: ["Java", "Spring Boot", "AWS", "GCP", "Kubernetes", "Bitbucket CI/CD"],
    lessons:
      "Consistent CI/CD pipelines are the difference between deployments being routine versus risky, especially across heterogeneous environments.",
    hasDiagramPlaceholder: true,
  },
  {
    slug: "secure-rest-platform",
    title: "Secure REST API Platform",
    org: "Verint",
    category: "Backend",
    problem:
      "Enterprise CCaaS products needed secure, responsive REST APIs, while carrying forward OWASP and Coverity findings that had to be remediated without regressions.",
    solution:
      "Built and maintained REST APIs integrated with internal services and Redis, remediated OWASP security findings and Coverity issues, and added JUnit/Cucumber automated tests to guard against regressions during the Java 17 migration.",
    impact:
      "Strengthened application security and code quality, and increased regression test coverage across the platform.",
    tech: ["Java 17", "Spring Boot", "Redis", "OWASP", "Coverity", "JUnit", "Cucumber"],
    lessons:
      "Security remediation is most sustainable when paired with regression tests — otherwise fixes tend to regress silently.",
    hasDiagramPlaceholder: true,
  },
  {
    slug: "portfolio-site",
    title: "This Portfolio",
    category: "Personal",
    problem:
      "Needed a fast, accessible, recruiter-friendly way to present backend engineering experience without relying on a static PDF.",
    solution:
      "Built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui — statically generated, dark/light mode, and structured data (JSON-LD) for search engines.",
    impact:
      "A single, up-to-date source of truth for experience and projects that's easy to share and keep current.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
    lessons:
      "Constraining a design system early (a handful of color tokens, one type scale) makes every section faster to build and keeps the site coherent.",
    url: "https://github.com/Dherp26",
  },
  {
    slug: "student-service-platform",
    title: "Student Service Platform",
    category: "Personal",
    problem:
      "Wanted to explore building a full-stack platform end-to-end, from product validation to an admin control panel, outside of work projects.",
    solution:
      "Initiated and built a full-stack web platform with product validation and an admin control panel, from concept to deployment.",
    impact: "Shipped and deployed independently, covering the full product lifecycle.",
    tech: ["Full-Stack Web"],
    lessons:
      "Owning a project end-to-end — including deployment — surfaces operational concerns that never come up when only writing backend code.",
    url: "https://student-serviceu33x.onrender.com/",
  },
  {
    slug: "toko-render-app",
    title: "Toko Render App",
    category: "Personal",
    problem: "Personal web application project built and deployed independently.",
    solution: "Designed, built, and deployed a web application from scratch.",
    impact: "Live, deployed personal project.",
    tech: ["Full-Stack Web"],
    lessons: "Shipping small personal projects end-to-end keeps deployment and ops skills sharp.",
    url: "https://toko-renderapp.onrender.com/",
  },
  {
    slug: "arduino-color-aimbot",
    title: "Arduino Color Detection Bot",
    category: "Personal",
    problem:
      "Curious about applying computer vision and hardware automation concepts outside of typical backend work.",
    solution:
      "Reverse-engineered game mechanics and built an Arduino-based color detection bot to explore game logic and computer vision techniques.",
    impact: "A hands-on exploration of computer vision and hardware automation.",
    tech: ["Arduino", "Computer Vision"],
    lessons:
      "Working with hardware and vision pipelines builds intuition for latency and signal-noise trade-offs that transfer back to distributed backend systems.",
    url: "https://drive.google.com/file/d/1uuDRU0LqgoIgikQBvm7ONlGinaTDb1bj/view",
  },
];

export const projectCategories: ProjectCategory[] = [
  "Backend",
  "Cloud & Automation",
  "Personal",
];
