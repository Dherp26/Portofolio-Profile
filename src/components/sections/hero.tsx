import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { site } from "@/lib/data/site";

const techBadges = [
  "Java",
  "Spring Boot",
  "AWS",
  "Microservices",
  "REST APIs",
  "MongoDB",
  "MariaDB",
  "PostgreSQL",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,var(--color-primary)_0%,transparent_100%)] opacity-[0.06]"
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24 sm:py-28 lg:py-32">
        <Reveal>
          <Badge variant="outline" className="w-fit text-muted-foreground">
            Open to Remote &middot; Hybrid &middot; Relocation &middot; Visa Sponsorship
          </Badge>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {site.name}
            </h1>
            <p className="mt-3 text-xl font-medium text-primary sm:text-2xl">
              {site.title}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {site.headline}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              nativeButton={false}
              render={<a href={site.resumeUrl} download />}
            >
              Download Resume
              <ArrowRight className="ml-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<a href="#contact" />}
            >
              Contact Me
            </Button>
            <Button
              size="lg"
              variant="ghost"
              aria-label="GitHub profile"
              nativeButton={false}
              render={
                <a href={site.github} target="_blank" rel="noreferrer" />
              }
            >
              <GithubIcon className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="ghost"
              aria-label="LinkedIn profile"
              nativeButton={false}
              render={
                <a href={site.linkedin} target="_blank" rel="noreferrer" />
              }
            >
              <LinkedinIcon className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="ghost"
              aria-label="Send email"
              nativeButton={false}
              render={<a href={`mailto:${site.email}`} />}
            >
              <Mail />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex flex-wrap gap-2 pt-2">
            {techBadges.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
