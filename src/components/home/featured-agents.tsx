import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { agents } from "@/lib/data/agents";
import { AgentCard } from "@/components/agent-card";

export function FeaturedAgents() {
  return (
    <section className="bg-beige/40 py-20 lg:py-28">
      <div className="container-site">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
              Our Team
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
              Agents who know the market
            </h2>
          </div>
          <Link
            href="/agents"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-navy hover:text-gold"
          >
            Meet the whole team
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {agents.slice(0, 4).map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>
    </section>
  );
}
