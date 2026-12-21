import { education, experience, socials } from "@/lib/data";
import { SectionLabel } from "@/components/SectionLabel";
import { ArrowUpRight } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-page">
        <SectionLabel right={<a className="hover:text-accent" href={socials.linkedin}>LinkedIn ↗</a>}>Experience</SectionLabel>
        <ol className="relative ml-2 border-l border-ink/20">
          {experience.map((job, i) => (
            <li key={job.company} className="group relative pb-8 pl-6 md:pl-10">
              <span aria-hidden className={`absolute -left-[5px] top-2 h-[9px] w-[9px] transition-colors group-hover:bg-accent ${i===0?"bg-accent":"border border-muted bg-bg"}`}/>
              <div className="grid gap-4 border-b border-ink/15 pb-8 lg:grid-cols-[32%_1fr] lg:gap-10">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{job.role}</h3>
                  <p className="mt-1 font-medium">{job.company}</p>
                  <p className="mt-2 text-sm text-muted">{i===0?"Current role · London":job.dates}</p>
                </div>

                  <ul className="max-w-[70ch] space-y-3 text-[15px] leading-relaxed text-muted">
                    {job.bullets.map(b=><li key={b}>{b}</li>)}
                    {job.highlights?.map(({ outcome, detail }) => (
                      <li key={outcome} className="pt-2">
                        <h4 className="mb-1 font-semibold text-ink">{outcome}</h4>
                        <p>{detail}</p>
                      </li>
                    ))}
                  </ul>
                {i === 0 && (
                  <a className="flex w-fit items-center gap-2 self-center lg:col-start-2 lg:-mt-5 text-sm font-semibold hover:text-accent" href={`mailto:${socials.email}`}>
                    Discuss a role <ArrowUpRight className="h-4 w-4 text-accent" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className="ml-2 border-l border-ink/20 pl-6 md:pl-10">
          <h3 className="font-semibold">{education.degree}</h3>
          <p className="mt-1 text-sm text-muted">{education.school} · {education.dates}</p>
        </div>
      </div>
    </section>
  );
}
