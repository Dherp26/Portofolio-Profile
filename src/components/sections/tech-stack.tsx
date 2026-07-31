import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { skillCategories } from "@/lib/data/skills";

export function TechStack() {
  return (
    <section id="stack" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
            Tech Stack
          </h2>
          <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug text-foreground sm:text-3xl">
            The tools I reach for to design, ship, and operate backend
            systems.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((group, i) => (
            <Reveal key={group.category} delay={(i % 4) * 0.05}>
              <div className="h-full rounded-xl border border-border bg-card p-5 shadow-sm">
                <h3 className="text-sm font-semibold text-foreground">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
