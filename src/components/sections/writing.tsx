import { PenLine } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function Writing() {
  return (
    <section className="border-b border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-card/60 px-6 py-14 text-center">
            <PenLine className="size-6 text-muted-foreground" />
            <h2 className="text-lg font-semibold text-foreground">
              Writing &amp; System Design Notes
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Long-form notes on backend architecture and system design are
              in progress — check back soon.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
