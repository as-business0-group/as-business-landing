"use client";

import { useEffect, useRef, useState } from "react";

// Sets data-play="true" the first time its content scrolls into view,
// so CSS animations inside start when people can actually see them.
export default function PlayInView({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-play={play} className={className}>
      {children}
    </div>
  );
}
