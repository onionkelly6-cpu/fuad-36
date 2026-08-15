"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

export function AnimatedNumber({
  value,
  suffix = "",
  className,
}: {
  value: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ""));
  const isNumeric = !Number.isNaN(numericValue);

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || !isNumeric) return;

    const controls = animate(0, numericValue, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        node.textContent = `${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, isNumeric, numericValue, suffix]);

  return (
    <span ref={ref} className={className}>
      {isNumeric ? `0${suffix}` : `${value}${suffix}`}
    </span>
  );
}
