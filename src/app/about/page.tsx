import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aboutOfficeImage, houseExteriors } from "@/lib/data/images";
import { agents } from "@/lib/data/agents";
import { stats } from "@/lib/data/testimonials";
import { AgentCard } from "@/components/agent-card";
import { AnimatedNumber } from "@/components/animated-number";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Chesterfield Homes has helped buyers and sellers across the region since 2011. Learn our story, our mission, and meet the team.",
};

const timeline = [
  {
    year: "2011",
    title: "Chesterfield Homes is founded",
    description:
      "Three agents open a single storefront office in Crosby, betting that real estate could be done without pressure tactics.",
  },
  {
    year: "2014",
    title: "Second office opens",
    description:
      "A second location follows the growing waterfront market, staffed by agents who actually live in the neighborhoods they sell.",
  },
  {
    year: "2018",
    title: "250 homes sold",
    description:
      "We cross the 250-sale mark and bring on our first dedicated commercial and land team.",
  },
  {
    year: "2022",
    title: "Top-rated brokerage",
    description:
      "Recognized as Crosby's top-rated brokerage in a regional buyers' survey for the third year running.",
  },
  {
    year: "2026",
    title: "500+ properties, one philosophy",
    description:
      "The number has grown, but the approach hasn't: patient guidance, straight answers, and agents who pick up the phone.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative flex min-h-[50vh] items-end overflow-hidden">
        <Image
          src={houseExteriors[9]}
          alt="A Chesterfield Homes listing at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/10" />
        <div className="container-site relative z-10 pb-16 pt-32">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            About Chesterfield Homes
          </p>
          <h1 className="mt-4 max-w-2xl text-balance font-heading text-4xl font-semibold text-cream sm:text-5xl">
            Real estate, done the way it should be
          </h1>
        </div>
      </section>

      <section className="container-site py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-4/5 overflow-hidden rounded-2xl">
            <Image
              src={aboutOfficeImage}
              alt="Chesterfield Homes's Crosby office"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
              Our Story
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
              Founded on a simple idea
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-muted-foreground">
              <p>
                Chesterfield Homes started in 2011 with three agents and a single
                storefront office in Crosby. They were tired of
                watching buyers get rushed through the biggest purchase of their
                lives, so they built something slower and more honest instead.
              </p>
              <p>
                Fifteen years later, we&apos;re still a locally owned brokerage.
                Every agent on our team lives in the community they sell, which
                means the advice you get is the same advice they&apos;d give a
                neighbor, because usually, that&apos;s exactly what you are.
              </p>
              <p>
                Our mission hasn&apos;t changed: pair people with homes that
                actually fit their lives, and treat every closing, whether a first-time
                condo or a five-acre ranch, with the same level of care.
              </p>
            </div>
            <Button
              asChild
              className="mt-8 h-11 gap-2 bg-navy text-cream hover:bg-navy-light"
            >
              <Link href="/agents">
                Meet the team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16">
        <div className="container-site grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="text-center lg:text-left">
              <p className="font-heading text-4xl font-semibold text-gold sm:text-5xl">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-cream/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-site py-20 lg:py-28">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
            Milestones
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Fifteen years, one office at a time
          </h2>
        </div>

        <ol className="mt-14 flex flex-col gap-10 border-l border-border pl-8 sm:pl-10">
          {timeline.map((item) => (
            <li key={item.year} className="relative">
              <span className="absolute -left-[2.6rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold bg-cream sm:-left-[3.15rem]" />
              <p className="font-heading text-sm font-semibold text-gold-ink">
                {item.year}
              </p>
              <h3 className="mt-1 font-heading text-xl font-semibold text-navy">
                {item.title}
              </h3>
              <p className="mt-2 max-w-xl text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-beige/40 py-20 lg:py-28">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
                Our Team
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
                The people behind Chesterfield Homes
              </h2>
            </div>
            <Link
              href="/agents"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-navy hover:text-gold"
            >
              View full team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
