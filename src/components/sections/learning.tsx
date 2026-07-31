import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { learningItems } from "@/lib/data/learning";

export function Learning() {
  return (
    <section id="learning" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
            Currently Learning
          </h2>
          <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug text-foreground sm:text-3xl">
            Deliberately investing in the next layer of the stack.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {learningItems.map((item, i) => (
            <Reveal key={item.topic} delay={(i % 4) * 0.05}>
              <div className="h-full rounded-xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.topic}
                  </h3>
                  <Badge variant="outline" className="shrink-0">
                    In progress
                  </Badge>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
