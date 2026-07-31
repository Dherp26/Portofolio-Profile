import {
  Activity,
  Bot,
  Cloud,
  Database,
  Gauge,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { achievements } from "@/lib/data/achievements";

const icons = [Server, Workflow, Cloud, Bot, Database, ShieldCheck, Activity, Gauge];

export function Achievements() {
  return (
    <section className="border-b border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
            Featured Achievements
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={item} delay={(i % 4) * 0.05}>
                <div className="flex h-full items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-4" />
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {item}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
