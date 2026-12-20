"use client";
import {useEffect,useRef} from "react";
import * as T from "three";
import {makeAgent} from "./agentModel";

// One WebGL context for the entire gallery. Copy each frame into its own small canvas.
let shared:T.WebGLRenderer|undefined;
let clients=0;
function acquire(){
  if(!shared){
    const canvas=document.createElement("canvas");
    const context=canvas.getContext("webgl2",{alpha:true,antialias:true});
    if(!context)return;
    shared=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
    shared.setSize(640,640,false);
  }
  clients++;
  return shared;
}

export default function Agent({index,active,small}:{index:number;active:boolean;small:boolean}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const view=useRef({active,small});
  const refresh=useRef(()=>{});
  const turn=useRef({angle:0,until:0,x:0,dragging:false});
  useEffect(()=>{
    view.current={active,small};
    turn.current.dragging=false;
    refresh.current();
  },[active,small]);
  useEffect(()=>{
    const el=canvas.current!,ctx=el.getContext("2d")!;
    const renderer=acquire();
    if(!renderer){
      el.width=el.height=300;
      ctx.font="135px sans-serif";ctx.textAlign="center";
      ctx.fillText(["📄","🛠️","🔍","⚙️"][index],150,200);
      return;
    }
    const scene=new T.Scene(),camera=new T.OrthographicCamera(-2.55,2.55,2.55,-2.55,.1,40);
    camera.position.set(0,1.85,11);
    camera.lookAt(0,-.13,0);
    const {stage,head,walk}=makeAgent(index);
    scene.add(stage,new T.HemisphereLight(0xffffff,0x9099b0,1.65));
    const key=new T.DirectionalLight(0xfff6eb,2.1),rim=new T.DirectionalLight(0xcde1ff,3);
    key.position.set(-4,6,4);rim.position.set(3,2,-4);
    scene.add(key,rim);
    const reduce=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0,visible=false,last=0;
    function draw(t:number){
      frame=0;
      if(!visible || !renderer)return;
      const {active,small}=view.current;
      const still=reduce.matches||small;
      if(!still)frame=requestAnimationFrame(draw);
      const state=turn.current;
      if(!still && t-last<(state.dragging?12:active?30:38))return;
      const dt=Math.min(60,t-last);
      last=t;
      const clock=still?0:t/1450+index;
      if(active&&!still&&!state.dragging&&t>state.until)state.angle+=dt*.00045;
      stage.rotation.y=active?state.angle-.25:[.78,.58,-.58,-.78][index]+Math.sin(clock*.72)*.12;
      walk(still?0:(t/(1650+index*55)+index*.29)%1,!still);
      head.rotation.y=Math.sin(clock)*.13;
      head.rotation.z=Math.sin(clock*.7)*.04;
      const size=Math.min(active?640:small?160:360,Math.max(96,Math.round(el.clientWidth*Math.min(devicePixelRatio,1.5))));
      if(el.width!==size)el.width=el.height=size;
      renderer.setViewport(0,0,size,size);
      renderer.setScissor(0,0,size,size);
      renderer.setScissorTest(true);
      renderer.render(scene,camera);
      ctx.clearRect(0,0,size,size);
      ctx.drawImage(renderer.domElement,0,640-size,size,size,0,0,size,size);
    }
    const wake=()=>{if(visible&&!frame)frame=requestAnimationFrame(draw)};
    refresh.current=wake;
    const io=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if(visible)wake();else{cancelAnimationFrame(frame);frame=0;}
    });
    io.observe(el);
    const ro=new ResizeObserver(wake);ro.observe(el);
    reduce.addEventListener("change",wake);
    return ()=>{
      io.disconnect();ro.disconnect();cancelAnimationFrame(frame);
      reduce.removeEventListener("change",wake);
      scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();o.material.dispose()}});
      if(--clients===0){renderer.dispose();shared=undefined;}
    };
  },[index]);
  function rotate(delta:number){
    turn.current.angle+=delta;
    turn.current.until=performance.now()+3500;
    refresh.current();
  }
  return <canvas ref={canvas} aria-label="Drag slowly or use arrow keys to rotate. Flick to change project." tabIndex={active?0:-1}
    className={`block aspect-square w-full ${active?"touch-pan-y cursor-grab active:cursor-grabbing":"pointer-events-none"}`}
    onPointerDown={e=>{if(active&&e.isPrimary){turn.current.x=e.clientX;turn.current.dragging=true;e.currentTarget.setPointerCapture(e.pointerId)}}}
    onPointerMove={e=>{if(turn.current.dragging&&e.isPrimary){rotate((e.clientX-turn.current.x)*.017);turn.current.x=e.clientX}}}
    onLostPointerCapture={()=>{turn.current.dragging=false}}
    onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();rotate(e.key==="ArrowLeft"?-.35:.35)}}}/>;
}
