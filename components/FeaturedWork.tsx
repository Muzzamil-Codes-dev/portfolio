"use client";
import {useEffect,useRef,useState} from "react";
import dynamic from "next/dynamic";
import {motion,useReducedMotion} from "motion/react";
import {ArrowLeft,ArrowRight,ArrowUpRight} from "lucide-react";
import {featuredProjects, socials} from "@/lib/data";
import {SectionLabel} from "./SectionLabel";

const Agent=dynamic(()=>import("./Agent"),{ssr:false});
const roles=["The Analyst","The Debugger","The Retriever","The Engineer"];
export function FeaturedWork(){
  const [id,setId]=useState(-1);
  const [ready,setReady]=useState(false);
  const count=featuredProjects.length;
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){setReady(true);observer.disconnect()}
    });
    observer.observe(section.current!);
    return ()=>observer.disconnect();
  },[]);
  const gesture=useRef<{x:number;y:number;pointer:number;time:number;twist:boolean}|null>(null);
  const direction=useRef(1);
  function step(delta:number){
    direction.current=delta;
    setId(current=>(current+delta+featuredProjects.length)%featuredProjects.length);
  }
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
          <span className="hidden text-xs text-muted sm:inline">Drag to rotate · Flick to switch</span>
          <button className="p-3 hover:text-accent" aria-label="Previous project" onClick={()=>step(-1)}><ArrowLeft size={18}/></button>
          <span className="tabular-nums">0{id+1} / 0{count}</span>
          <button className="p-3 hover:text-accent" aria-label="Next project" onClick={()=>step(1)}><ArrowRight size={18}/></button>
        </div>
      </div>}
      <div className={selected?"grid items-start gap-6 md:grid-cols-2":""}>
        <div
          onPointerDown={e=>{
            if(!expanded || !e.isPrimary || e.button!==0)return;
            gesture.current={x:e.clientX,y:e.clientY,pointer:e.pointerId,time:e.timeStamp,twist:e.target instanceof HTMLCanvasElement};
            if(e.target===e.currentTarget)e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={e=>{
            const start=gesture.current;
            if(!start || start.pointer!==e.pointerId)return;
            gesture.current=null;
            const dx=e.clientX-start.x,dy=e.clientY-start.y;
            if((!start.twist || Math.abs(dx)/Math.max(1,e.timeStamp-start.time)>.55) && Math.abs(dx)>Math.max(42,Math.abs(dy)*1.35))step(dx<0?1:-1);
          }}
          onPointerCancel={()=>gesture.current=null}
          onLostPointerCapture={e=>{if(e.target===e.currentTarget)gesture.current=null}}
          className={selected?"relative touch-pan-y select-none cursor-grab active:cursor-grabbing h-[min(78vw,330px)] md:order-last md:sticky md:top-24 md:h-[min(46vw,540px)]":"relative h-[calc(100vw+248px)] sm:h-[calc(min(25vw,284px)+136px)]"}>
          {featuredProjects.map((project,i)=>{
            const active=id===i;
            const side=expanded&&!active;
            const slot=(i-id+count)%count;
            const x=expanded?[50,89,50,11][slot]:(i+.5)*100/count;
            return <motion.div layout={!reduced} transition={{layout:{duration:.55,ease:[.22,1,.36,1]}}} key={project.slug}
              className={`group/agent absolute transition-opacity duration-300 ${side?"opacity-60 hover:opacity-100 focus-within:opacity-100":"opacity-100"} ${expanded?"":"agent-lineup"}`}
              style={{translate:"-50% -50%",top:side&&slot===2?"86%":active?"43%":"50%",left:x+"%",width:expanded?(active?"72%":slot===2?"15%":"22%"):"25%",zIndex:active?2:3}}>
              <div className="group relative mx-auto aspect-square w-full max-w-[330px] md:max-w-[480px]">
                <div className="absolute inset-x-[23%] bottom-[4%] h-[8%] rounded-[100%] bg-black/30 blur-md"/>
                {ready&&<Agent index={i} active={active} small={side}/>}
                {!active&&<button data-agent className={side?"absolute inset-0 z-10":"absolute inset-x-0 top-0 -bottom-[136px] z-10"} aria-label={roles[i]+": "+project.title} onClick={()=>{direction.current=slot===count-1?-1:1;setId(i)}}/>}
              </div>
              {!selected&&<div className="flex h-[136px] flex-col items-center px-1 pt-4 text-center group-hover/agent:text-accent">
                <strong className="block text-sm tracking-tight lg:text-xl sm:text-base">{roles[i]} <span className="text-accent">↗</span></strong>
                <span className="mt-2 block text-xs text-muted sm:text-sm">{project.title}</span>
                <span className="mt-2 block text-xs font-semibold text-accent">{project.highlight}</span>
              </div>}
            </motion.div>
          })}
        </div>
        {selected&&<motion.article key={id} aria-live="polite" initial={reduced?false:{opacity:0,x:direction.current*22}} animate={{opacity:1,x:0}} transition={{duration:.42,ease:"easeOut"}} className="space-y-6">
          <div><p className="mb-2 text-sm font-semibold text-accent">{roles[id]}</p>
          <h3 className="text-3xl font-bold tracking-tight lg:text-4xl">{selected.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{selected.summary}</p></div>
          <dl className="space-y-4 text-sm leading-relaxed">
            <div><dt className="font-semibold">Result</dt><dd className="mt-1 text-muted">{selected.result}</dd></div>
            <div><dt className="font-semibold">{selected.slug==="bug-triage"?"Agent evals":"Evaluation"}</dt><dd className="mt-1 text-muted">{selected.evaluation}</dd></div>
            <div><dt className="font-semibold">Limitation</dt><dd className="mt-1 text-muted">{selected.limitation}</dd></div>
          </dl>
          <div className="border-t border-ink/20 pt-4 text-sm">
            <h4 className="mb-3 font-semibold">How I built it</h4>
            <dl className="space-y-3">
              {selected.implementation.map(([layer, detail])=>(
                <div key={layer} className="grid gap-1 leading-relaxed sm:grid-cols-[7.5rem_1fr]">
                  <dt className="font-medium text-accent">{layer}</dt>
                  <dd className="text-muted">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          {selected.github?<a className="inline-flex items-center gap-2 text-sm font-semibold hover:text-accent" href={selected.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16}/></a>:<p className="text-sm text-muted">Private repository</p>}
        </motion.article>}
      </div>
    </div>
  </section>
}
