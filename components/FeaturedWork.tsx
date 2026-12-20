"use client";
import {useEffect,useRef,useState} from "react";
import dynamic from "next/dynamic";
import {motion,useReducedMotion} from "motion/react";
import {ArrowLeft,ArrowRight,ArrowUpRight} from "lucide-react";
import {featuredProjects, socials} from "@/lib/data";
import {SectionLabel} from "./SectionLabel";

const Agent=dynamic(()=>import("./Agent"),{ssr:false});
const roles=["The Analyst","The Debugger","The Retriever"];
const lessons=[
  "Retrieval scores couldn’t reliably tell when a contract lacked an answer. The system now checks citations and withholds answers that fail validation.",
  "The test suite uses a simulated LLM. Coverage measures backend code paths, so it can’t establish how well a live model triages bugs.",
  "Expanding queries with Flan-T5 didn’t improve retrieval. The simpler query was just as useful."
];

export function FeaturedWork(){
  const [id,setId]=useState(-1);
  const selected=featuredProjects[id];
  const back=useRef<HTMLButtonElement>(null);
  const section=useRef<HTMLElement>(null);
  const last=useRef(-1);
  const reduced=useReducedMotion();
  const expanded=!!selected;
  useEffect(()=>{
    if(last.current<0 && !expanded)return;
    const frame=requestAnimationFrame(()=>section.current?.scrollIntoView({block:"start",behavior:"instant"}));
    return ()=>cancelAnimationFrame(frame);
  },[expanded]);
  useEffect(()=>{
    if(id<0){
      if(last.current>=0) section.current?.querySelectorAll<HTMLButtonElement>("[data-agent]")[last.current]?.focus({preventScroll:true});
      return;
    }
    if(!section.current?.contains(document.activeElement) || document.activeElement?.hasAttribute("data-agent")) back.current?.focus({preventScroll:true});
    last.current=id;
    const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setId(-1)};
    window.addEventListener("keydown",close);
    return ()=>window.removeEventListener("keydown",close);
  },[id]);
  return <section id="work" ref={section} className="section !scroll-mt-0 [overflow-anchor:none]">
    <div className="container-page">
      <SectionLabel right={<a href={socials.github} className="hover:text-accent">All repos on GitHub →</a>}>Featured work</SectionLabel>
      {selected&&<div className="mb-4 flex items-center justify-between text-sm">
        <button ref={back} onClick={()=>setId(-1)} className="flex items-center gap-2 py-3 hover:text-accent"><ArrowLeft size={17}/>All projects</button>
        <div className="flex items-center gap-3">
          <button className="p-3 hover:text-accent" aria-label="Previous project" onClick={()=>setId((id+2)%3)}><ArrowLeft size={18}/></button>
          <span className="tabular-nums">0{id+1} / 03</span>
          <button className="p-3 hover:text-accent" aria-label="Next project" onClick={()=>setId((id+1)%3)}><ArrowRight size={18}/></button>
        </div>
      </div>}
      <div className={selected?"grid items-center gap-6 md:grid-cols-2":""}>
        <div className={selected?"relative h-[min(78vw,330px)] md:order-last md:h-[min(46vw,540px)]":"relative h-[calc(min(32vw,360px)+108px)]"}>
          {featuredProjects.map((project,i)=>{
            const active=id===i;
            const hidden=!!selected&&!active;
            return <motion.div layout={!reduced} transition={{layout:{duration:.68,ease:[.22,1,.36,1]}}} key={project.slug} aria-hidden={hidden}
              className={`group/agent absolute top-1/2 transition-opacity duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${hidden?"pointer-events-none opacity-10":"opacity-100"}`}
              style={{translate:"-50% -50%",left:selected?(active?"50%":(i+3-id)%3===1?"89%":"11%"):(i+.5)*100/3+"%",width:selected?(active?"90%":"21%"):"33.333%",zIndex:active?2:1}}>
              <div className="group relative mx-auto aspect-square w-full max-w-[330px] md:max-w-[480px]">
                <div className="absolute inset-x-[23%] bottom-[4%] h-[8%] rounded-[100%] bg-black/30 blur-md"/>
                <Agent index={i} active={active}/>
                {!selected&&<button data-agent className="absolute inset-x-0 top-0 -bottom-[100px] z-10" aria-label={roles[i]+": "+project.title} onClick={()=>setId(i)}/>}
              </div>
              {!selected&&<div className="flex h-[100px] flex-col items-center px-1 pt-4 text-center group-hover/agent:text-accent">
                <strong className="block text-sm tracking-tight sm:text-xl">{roles[i]} <span className="text-accent">↗</span></strong>
                <span className="mt-2 block text-xs text-muted sm:text-sm">{project.title}</span>
              </div>}
            </motion.div>
          })}
        </div>
        {selected&&<motion.article key={id} aria-live="polite" initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.35}} className="space-y-6">
          <div><p className="mb-2 text-sm font-semibold text-accent">{roles[id]}</p>
          <h3 className="text-3xl font-bold tracking-tight lg:text-4xl">{selected.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{selected.summary}</p></div>
          <dl className="space-y-4 text-sm leading-relaxed">
            {["Tech stack","Results",id===1?"Test limitation":"What failed"].map((label,n)=><div key={label}><dt className="font-semibold">{label}</dt><dd className="mt-1 text-muted">{[selected.tech.join(" · "),selected.result,lessons[id]][n]}</dd></div>)}
          </dl>
          {selected.github?<a className="inline-flex items-center gap-2 text-sm font-semibold hover:text-accent" href={selected.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16}/></a>:<p className="text-sm text-muted">Private repository</p>}
        </motion.article>}
      </div>
    </div>
  </section>
}
