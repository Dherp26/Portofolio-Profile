import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";

const interests = [
  "Travel",
  "Gym",
  "Gaming",
  "Photography",
  "Learning AI",
  "System Design",
];

export function About() {
  return (
    <section id="about" className="border-b border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
              About
            </h2>
            <p className="mt-4 text-2xl font-medium leading-snug text-foreground sm:text-3xl">
              Backend Software Engineer with 5+ years of experience designing
              and building enterprise backend applications.
            </p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I build with Java, Spring Boot, Python, AWS, REST APIs,
                Microservices, and cloud-native technologies — focused on
                scalable systems, automation pipelines, cloud infrastructure,
                enterprise integrations, and data migration solutions for
                large organizations.
              </p>
              <p>
                I&apos;m passionate about solving complex engineering
                problems, continuously learning new technologies, and
                delivering software that creates measurable business value.
              </p>
              <p>
                Long-term, my goal is to become an IT Consultant capable of
                bridging business needs with scalable technical solutions.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="text-sm font-semibold text-foreground">
                Beyond engineering
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <Badge key={interest} variant="outline">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
