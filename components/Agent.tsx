"use client";
import {useEffect,useRef} from "react";
import * as T from "three";
import {makeAgent} from "./agentModel";

export default function Agent({index,active}:{index:number;active:boolean}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const turn=useRef(0), drag=useRef<number|null>(null);
  const spin=useRef({active:false,start:0});
  useEffect(()=>{
    turn.current=0;
    spin.current={active,start:performance.now()};
  },[active]);
  useEffect(()=>{
    const el=canvas.current!;
    const context=el.getContext("webgl2",{alpha:true,antialias:true});
    if(!context){
      const ctx=el.getContext("2d");
      if(ctx){
        el.width=el.height=400;
        ctx.font="160px sans-serif";
        ctx.textAlign="center";
        ctx.fillText(["📄","🛠️","🔍"][index],200,255);
      }
      return;
    }
    const renderer=new T.WebGLRenderer({canvas:el,context,alpha:true,antialias:true});
    const scene=new T.Scene(),camera=new T.OrthographicCamera(-2.55,2.55,2.55,-2.55,.1,40);
    camera.position.set(0,1.25,11);
    camera.lookAt(0,0,0);
    const {root,head}=makeAgent(index);
    scene.add(root,new T.HemisphereLight(0xffffff,0x9099b0,1.65));
    const key=new T.DirectionalLight(0xfff6eb,2.1),rim=new T.DirectionalLight(0xcde1ff,3);
    key.position.set(-4,6,4);rim.position.set(3,2,-4);
    scene.add(key,rim);
    const reduce=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0,visible=false,last=-100;
    const draw=(t:number)=>{
      frame=requestAnimationFrame(draw);
      if(!reduce.matches && t-last<30)return;
      last=t;
      const {active,start}=spin.current;
      const p=reduce.matches?1:Math.min(1,Math.max(0,(t-start)/950));
      const clock=reduce.matches?0:t/1150+index;
      root.rotation.y=(active?-.34:[.43,-.15,-.48][index])+turn.current+(active?Math.PI*2*(1-(1-p)**3):0);
      head.rotation.y=Math.sin(clock)*.15;
      head.rotation.z=Math.sin(clock*.7)*.045;
      renderer.render(scene,camera);
      if(reduce.matches){cancelAnimationFrame(frame);frame=0;}
    };
    const wake=()=>{if(visible&&!frame)frame=requestAnimationFrame(draw)};
    const io=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if(visible)wake();else{cancelAnimationFrame(frame);frame=0;}
    });
    io.observe(el);
    const resize=new ResizeObserver(()=>{
      const size=Math.min(1100,Math.round(el.clientWidth*Math.min(2,devicePixelRatio)));
      if(size)renderer.setSize(size,size,false);
      wake();
    });
    resize.observe(el);
    reduce.addEventListener("change",wake);
    el.addEventListener("pointermove",wake);
    el.addEventListener("keydown",wake);
    return ()=>{
      io.disconnect();resize.disconnect();cancelAnimationFrame(frame);
      reduce.removeEventListener("change",wake);
      el.removeEventListener("pointermove",wake);el.removeEventListener("keydown",wake);
      scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();o.material.dispose()}});
      renderer.dispose();
    };
  },[index]);
  return <canvas ref={canvas} aria-label="Rotate agent with left and right arrows" tabIndex={active?0:-1}
    className={`block aspect-square w-full ${active?"touch-pan-y cursor-grab active:cursor-grabbing":"pointer-events-none"}`}
    onPointerDown={e=>{if(active){drag.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}}
    onLostPointerCapture={()=>drag.current=null}
    onPointerMove={e=>{if(drag.current!==null){turn.current+=(e.clientX-drag.current)*.018;drag.current=e.clientX}}}
    onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();turn.current+=e.key==="ArrowLeft"?-.35:.35}}}/>;
}
