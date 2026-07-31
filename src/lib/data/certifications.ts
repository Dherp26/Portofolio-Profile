export type Certification = {
  name: string;
  issuer: string;
  status: "Planned";
};

export const certifications: Certification[] = [
  { name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", status: "Planned" },
  { name: "Oracle Certified Professional: Java", issuer: "Oracle", status: "Planned" },
  { name: "Azure Fundamentals", issuer: "Microsoft", status: "Planned" },
  { name: "Google Cloud Certified", issuer: "Google Cloud", status: "Planned" },
];
