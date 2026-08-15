"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import type { Agent } from "@/lib/types";
import { getPropertiesByAgent } from "@/lib/data/properties";

export function AgentCard({ agent }: { agent: Agent }) {
  const listingsCount = getPropertiesByAgent(agent.id).length;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      <Link
        href={`/agents/${agent.slug}`}
        className="group flex flex-col overflow-hidden border-2 border-foreground bg-card shadow-brutal-sm transition-[transform,box-shadow] duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal"
      >
        <div className="relative aspect-4/5 w-full overflow-hidden bg-muted">
          <Image
            src={agent.photo}
            alt={agent.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-cream">
              View Profile
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-1 p-5">
          <h3 className="font-heading text-lg font-semibold text-navy">
            {agent.name}
          </h3>
          <p className="text-sm text-gold-ink">{agent.title}</p>
          <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            {agent.rating.toFixed(1)}
            <span className="text-border">·</span>
            {agent.reviewsCount} reviews
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {agent.specialties.slice(0, 2).map((specialty) => (
              <span
                key={specialty}
                className="border border-foreground bg-beige px-2 py-0.5 text-[11px] font-medium text-navy"
              >
                {specialty}
              </span>
            ))}
          </div>
          <p className="mt-3 border-t border-border pt-3 text-sm text-muted-foreground">
            {listingsCount} active{" "}
            {listingsCount === 1 ? "listing" : "listings"}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
