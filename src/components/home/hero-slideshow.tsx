"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const SLIDE_SECONDS = 6;

export function HeroSlideshow({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, SLIDE_SECONDS * 1000);
    return () => clearInterval(timer);
  }, [paused, images.length]);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          className="absolute inset-0 overflow-hidden"
        >
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.12 }}
            transition={{ duration: SLIDE_SECONDS + 1.4, ease: "linear" }}
            className="absolute inset-0"
          >
            <Image
              src={images[index]}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div
        className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3 sm:flex lg:right-10"
        role="tablist"
        aria-label="Hero slideshow navigation"
      >
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show slide ${i + 1} of ${images.length}`}
            onClick={() => setIndex(i)}
            className="group flex items-center justify-center p-1"
          >
            <span
              className={cn(
                "block rounded-full border border-cream/70 transition-all duration-300",
                i === index ? "h-2.5 w-2.5 bg-gold border-gold" : "h-1.5 w-1.5 bg-transparent group-hover:bg-cream/60"
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
