import { ArrowDown, Github, Linkedin } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { Signal } from "@/components/Signal";

export function Hero() {
  const { headline } = profile;

  return (
    <section className="container-page grid gap-8 pb-8 pt-12 md:pb-12 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12">
      <div className="min-w-0">
        <p className="mb-4 text-sm font-semibold text-accent">AI Engineer · Forward Deployed Engineer (FDE)</p>
        <h1 className="display break-words text-[clamp(2.1rem,4.2vw,3.65rem)]">
          {headline.slice(0, -1)}<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{profile.intro}</p>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">{profile.background}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#work" className="btn-primary">
            See my work <ArrowDown className="h-4 w-4" />
          </a>
          <a href={`mailto:${socials.email}`} className="btn-ghost">Email me</a>
          {profile.cvHref ? (
            <a href={profile.cvHref} className="btn-ghost" download>
              Download CV <ArrowDown className="h-4 w-4" />
            </a>
          ) : null}
          <div className="ml-1 flex items-center gap-2">
            <a
              href={socials.github}
              aria-label="GitHub"
              className="pop grid h-11 w-11 place-items-center border border-ink hover:text-accent"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={socials.linkedin}
              aria-label="LinkedIn"
              className="pop grid h-11 w-11 place-items-center border border-ink hover:text-accent"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="min-w-0">
        <Signal />
      </div>
    </section>
  );
}
