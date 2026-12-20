import { capabilities } from "@/lib/data";
const shapes = [
  "polygon(0 20%,100% 20%,100% 40%,0 40%,0 60%,100% 60%,100% 80%,0 80%)",
  "polygon(0 50%,25% 0,50% 50%,75% 0,100% 50%,75% 100%,50% 50%,25% 100%)",
  "ellipse(48% 45% at 50% 50%)",
  "polygon(0 75%,25% 75%,25% 50%,50% 50%,50% 25%,75% 25%,75% 0,100% 0,100% 100%,0 100%)",
];
import { SectionLabel } from "@/components/SectionLabel";

export function Capabilities() {
  return (
    <section id="capabilities" className="section">
      <div className="container-page">
        <SectionLabel right="Python first, TypeScript when needed">What I build</SectionLabel>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <article key={c.n} className="skill-panel">
              <div className="flex h-full flex-col border border-ink/20 p-6">
                <div aria-hidden className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-accent">{c.n}</span>
                  <span className="skill-lines" style={{clipPath:shapes[i]}} />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.body}</p>
                <p className="mt-6 border-t border-ink/15 pt-4 font-mono text-xs leading-relaxed text-muted">
                  {c.tools.join(" / ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
