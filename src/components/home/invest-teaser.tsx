import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { getFeaturedInvestments } from "@/lib/data/investments";
import { InvestmentCard } from "@/components/invest/investment-card";
import { Button } from "@/components/ui/button";

export function InvestTeaser() {
  const featured = getFeaturedInvestments();
  if (featured.length === 0) return null;

  return (
    <section className="py-20 lg:py-28">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
              <TrendingUp className="h-3.5 w-3.5" />
              Invest With Us
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
              Own a share, collect the dividends
            </h2>
            <p className="mt-3 text-muted-foreground">
              Fund a share of income-producing real estate alongside Chesterfield Homes. Collect
              dividends from rental income, then share in the profit when the property sells.
            </p>
          </div>
          <Button asChild variant="outline" className="h-11 gap-2">
            <Link href="/invest">
              View all offerings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.slice(0, 3).map((opportunity) => (
            <InvestmentCard key={opportunity.id} opportunity={opportunity} />
          ))}
        </div>
      </div>
    </section>
  );
}
