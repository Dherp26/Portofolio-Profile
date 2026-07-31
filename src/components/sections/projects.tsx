"use client";

import { useState } from "react";
import { ArrowUpRight, LayoutTemplate } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/lib/data/projects";

const filters: ("All" | ProjectCategory)[] = ["All", ...projectCategories];

export function Projects() {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="border-b border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
            Projects
          </h2>
          <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug text-foreground sm:text-3xl">
            Backend systems, automation pipelines, and cloud migrations built
            for enterprise clients — plus a few personal builds.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {filters.map((f) => (
              <Button
                key={f}
                size="sm"
                variant={active === f ? "default" : "outline"}
                onClick={() => setActive(f)}
                aria-pressed={active === f}
              >
                {f}
              </Button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 0.05}>
              <article className="flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {project.title}
                    </h3>
                    {project.org && (
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {project.org}
                      </p>
                    )}
                  </div>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>

                {project.hasDiagramPlaceholder && (
                  <div className="mt-4 flex h-28 items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                    <LayoutTemplate className="size-4" />
                    Architecture diagram coming soon
                  </div>
                )}

                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-medium text-foreground">Problem</dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {project.problem}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Solution</dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {project.solution}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Business impact
                    </dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {project.impact}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>

                <p className="mt-auto pt-4 text-xs italic leading-relaxed text-muted-foreground">
                  Lesson learned: {project.lessons}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
