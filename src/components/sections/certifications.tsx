import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { certifications } from "@/lib/data/certifications";
import { education, languages } from "@/lib/data/education";

export function Certifications() {
  return (
    <section id="education" className="border-b border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
              Certifications
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Planned for the coming year — not yet completed.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-card/60 p-4"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {cert.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {cert.issuer}
                    </p>
                  </div>
                  <Badge variant="outline" className="shrink-0">
                    Planned
                  </Badge>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="h-full rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
                Education
              </h3>
              <p className="mt-3 text-base font-medium text-foreground">
                {education.degree}
              </p>
              <p className="text-sm text-muted-foreground">
                {education.school}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                GPA: {education.gpa}
              </p>

              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-primary">
                Languages
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {languages.map((l) => (
                  <li key={l.name} className="flex justify-between">
                    <span className="text-foreground">{l.name}</span>
                    <span>{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
