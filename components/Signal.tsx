"use client";
import { useEffect, useRef } from "react";

export function Signal() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const scale = Math.min(2, Math.max(1, Math.ceil(canvas.clientWidth * devicePixelRatio / 600)));
    canvas.width = 600 * scale;
    canvas.height = 420 * scale;
    ctx.setTransform(scale,0,0,scale,0,0);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = -100, target = 0, offset = 0, lift = 0, heightTarget = 0, visible = false;
    function paint(time: number) {
      if (!visible) return;
      if (!reduced.matches) frame = requestAnimationFrame(paint);
      if (!reduced.matches && time - last < 15) return;
      const blend = 1 - Math.exp(-Math.min(50, time-last) / 130);
      last = time;
      const t = reduced.matches ? 2 : time / 1700;
      offset += (target - offset) * blend;
      lift += (heightTarget - lift) * blend;
      ctx.clearRect(0, 0, 600, 420);
      const dark = document.documentElement.classList.contains("dark");
      for (let row = 0; row < 46; row++) {
        const z = row / 45;
        ctx.fillStyle = row % 12 === 0 ? (dark ? "#ffffff" : "#2b2d31") : (dark ? "#ffc93c" : "#926000");
        for (let col = 0; col < 80; col++) {
          const x = col / 79;
          const phase = x * 9 + z * 3 + t;
          const envelope = Math.sin(x * Math.PI);
          const wave = Math.sin(phase) * 78 + Math.cos(x * 14 - z * 5 - t) * 32;
          const y = 110 + z * 195 + (wave + lift * Math.sin(z * 4)) * envelope;
          const size = 2 + z * 2.7;
          ctx.globalAlpha = (.26 + z * .74) * Math.min(1,envelope * 5);
          ctx.fillRect(300 + (x - .5) * (448 + z * 144) + offset * envelope,y,size,size);
        }
      }
    }
    function start() { cancelAnimationFrame(frame); frame = requestAnimationFrame(paint); }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); });
    observer.observe(canvas);
    const theme = new MutationObserver(start);
    theme.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
    reduced.addEventListener("change",start);
    canvas.onpointermove = e => { if (reduced.matches) return;
      target = 100 * (e.offsetX / canvas.clientWidth - .5);
      heightTarget = 72 * (e.offsetY / canvas.clientHeight - .5); };
    canvas.onpointerleave = canvas.onpointercancel = () => { target = heightTarget = 0; };
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect(); theme.disconnect();
      reduced.removeEventListener("change",start);
      canvas.onpointermove = canvas.onpointerleave = canvas.onpointercancel = null;
    };
  },[]);
  return <canvas ref={ref} width={1200} height={840} aria-hidden className="touch-pan-y w-full max-w-[560px] mx-auto"/>;
}
