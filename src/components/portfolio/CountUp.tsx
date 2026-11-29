import { useEffect, useRef, useState } from "react";

export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const target = parseFloat(value);
  const decimals = value.split(".")[1]?.length ?? 0;
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(target); return; }
    let raf = 0;
    const obs = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / duration, 1);
        setN(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    if (ref.current) obs.observe(ref.current);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [target, duration]);

  if (Number.isNaN(target)) return <span>{value}</span>;
  return <span ref={ref} className="tabular-nums">{n.toFixed(decimals)}</span>;
}
