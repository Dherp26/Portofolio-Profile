import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/reveal";
import { experience } from "@/lib/data/experience";

export function Timeline() {
  return (
    <section id="experience" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
            Experience
          </h2>
          <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug text-foreground sm:text-3xl">
            Five years across enterprise backend engineering, cloud
            infrastructure, and technical consulting.
          </p>
        </Reveal>

        <div className="relative mt-14">
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-[15px] w-px bg-border sm:left-[19px]"
          />
          <ol className="flex flex-col gap-10">
            {experience.map((entry, i) => (
              <Reveal as="li" key={`${entry.company}-${entry.period}`} delay={i * 0.05}>
                <div className="relative pl-10 sm:pl-14">
                  <div className="absolute left-0 top-0.5 flex size-8 items-center justify-center rounded-full border border-border bg-card text-xs font-semibold text-primary sm:size-10">
                    {entry.company
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </div>

                  <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {entry.role}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {entry.company} &middot; {entry.location}
                        </p>
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">
                        {entry.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {entry.summary}
                    </p>

                    <Accordion className="mt-2">
                      <AccordionItem value="details">
                        <AccordionTrigger className="text-sm text-primary hover:no-underline">
                          Responsibilities &amp; achievements
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                            {entry.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tech.map((t) => (
                        <Badge key={t} variant="secondary">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
