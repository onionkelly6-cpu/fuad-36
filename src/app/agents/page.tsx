import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Search, Users } from "lucide-react";
import { agents } from "@/lib/data/agents";
import { properties } from "@/lib/data/properties";
import { AgentCard } from "@/components/agent-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Our Agents",
  description:
    "Meet the Chesterfield Homes team, experienced local agents specializing in luxury homes, new construction, first-time buyers, commercial, and urban living.",
};

const teamStats = [
  {
    label: "Combined Experience",
    value: `${agents.reduce((sum, a) => sum + a.yearsExperience, 0)}+ yrs`,
  },
  {
    label: "Active Listings",
    value: `${properties.filter((p) => p.status === "for-sale" || p.status === "for-rent").length}`,
  },
  {
    label: "Average Rating",
    value: `${(agents.reduce((sum, a) => sum + a.rating, 0) / agents.length).toFixed(1)} / 5`,
  },
  {
    label: "Languages Spoken",
    value: `${new Set(agents.flatMap((a) => a.languages)).size}`,
  },
];

const steps = [
  {
    icon: MessageCircle,
    title: "Tell us what you need",
    description:
      "Share your budget, timeline, and must-haves. Takes about two minutes.",
  },
  {
    icon: Users,
    title: "We match you with an agent",
    description: "Based on the neighborhood and property type they know best.",
  },
  {
    icon: Search,
    title: "Start touring",
    description:
      "Your agent sets up showings, handles paperwork, and negotiates on your behalf.",
  },
];

export default function AgentsPage() {
  return (
    <div className="py-14 lg:py-20">
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
            Our Team
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold text-navy sm:text-5xl">
            Agents who know the market
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Every Chesterfield Homes agent specializes in a different corner of the market
            from waterfront estates to first-time starter homes. Find the right
            fit below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-4">
          {teamStats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="font-heading text-3xl font-semibold text-navy sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>

      <div className="mt-24 bg-beige/40 py-20 lg:py-24">
        <div className="container-site">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
              How It Works
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
              Not sure who to pick?
            </h2>
            <p className="mt-3 text-muted-foreground">
              You don&apos;t have to guess, tell us what you&apos;re looking
              for and we&apos;ll point you to the right person on the first try.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.12} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-cream">
                  <step.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <p className="mt-4 font-heading text-lg font-semibold text-navy">
                  {i + 1}. {step.title}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12">
            <Button
              asChild
              className="h-11 gap-2 bg-navy text-cream hover:bg-navy-light"
            >
              <Link href="/contact">
                Get matched with an agent
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
