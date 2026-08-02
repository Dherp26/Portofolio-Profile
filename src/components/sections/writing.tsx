import { PenLine } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { notes } from "@/lib/data/notes";

export function Writing() {
  return (
    <section className="border-b border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
            Notes
          </h2>
          <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug text-foreground sm:text-3xl">
            Occasional write-ups on the projects I build outside of work.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6">
          {notes.map((note, i) => (
            <Reveal key={note.title} delay={i * 0.05}>
              <article className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <PenLine className="size-4" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {note.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {note.summary}
                      </p>
                    </div>
                  </div>
                  {note.status && (
                    <Badge variant="outline" className="shrink-0">
                      {note.status}
                    </Badge>
                  )}
                </div>

                <div className="mt-5 space-y-3 pl-11 text-sm leading-relaxed text-muted-foreground">
                  {note.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 pl-11">
                  {note.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            More notes on backend architecture and system design coming soon.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
