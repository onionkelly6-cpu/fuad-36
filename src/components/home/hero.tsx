"use client";

import { motion } from "framer-motion";
import { heroSlides } from "@/lib/data/images";
import { HeroSlideshow } from "@/components/home/hero-slideshow";
import { SearchBar } from "@/components/search-bar";

export function Hero() {
  return (
    <section className="relative -mt-20 flex min-h-[92vh] w-full items-end overflow-hidden lg:min-h-[88vh]">
      <HeroSlideshow images={heroSlides} />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-transparent to-transparent" />

      <div className="container-site relative z-10 flex flex-col gap-10 pb-16 pt-40 lg:pb-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold"
          >
            Distinctive Homes, Trusted Guidance
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance font-heading text-4xl font-semibold leading-[1.1] text-cream sm:text-5xl lg:text-6xl"
          >
            Find the home that finally feels like yours
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-lg text-balance text-base leading-relaxed text-cream/80 sm:text-lg"
          >
            Chesterfield Homes pairs curated listings with agents who actually pick up the
            phone. Search houses, condos, and land across the region in one place.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          <SearchBar />
        </motion.div>
      </div>
    </section>
  );
}
