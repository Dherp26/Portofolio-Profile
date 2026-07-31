import { Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { site } from "@/lib/data/site";

export function Contact() {
  return (
    <section id="contact" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="rounded-2xl bg-primary px-8 py-14 text-center shadow-sm sm:px-16 sm:py-20">
            <h2 className="text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
              Let&apos;s build something great together.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
              Open to backend engineering roles — remote, hybrid, or
              relocation, with visa sponsorship where needed.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                variant="secondary"
                nativeButton={false}
                render={<a href={`mailto:${site.email}`} />}
              >
                <Mail />
                {site.email}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                nativeButton={false}
                render={<a href={site.github} target="_blank" rel="noreferrer" />}
              >
                <GithubIcon className="size-4" />
                GitHub
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                nativeButton={false}
                render={<a href={site.linkedin} target="_blank" rel="noreferrer" />}
              >
                <LinkedinIcon className="size-4" />
                LinkedIn
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1 text-sm text-primary-foreground/80">
                <MapPin className="size-4" />
                {site.location}
              </span>
              {site.openTo.map((item) => (
                <Badge
                  key={item}
                  variant="outline"
                  className="border-primary-foreground/30 text-primary-foreground"
                >
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
