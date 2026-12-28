"use client";
import { useEffect, useState } from "react";

export default function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let frame = 0, start = 0;
    const tick = (t: number) => {
      start ||= t;
      const p = Math.min(1, (t - start) / 900);
      setN(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return <>{n}</>;
}
