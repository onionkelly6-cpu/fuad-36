"use client";

import Link from "next/link";
import { Clock, PiggyBank, Search, TrendingUp } from "lucide-react";
import { useInvestments } from "@/lib/investments-context";
import { getInvestmentBySlug } from "@/lib/data/investments";
import { projectInvestmentReturn } from "@/lib/investment-math";
import { formatCurrency } from "@/lib/format";
import { Button } from "@/components/ui/button";

export function InvestmentPortfolioClient() {
  const { pledges } = useInvestments();

  const totalPledged = pledges.reduce((sum, pledge) => sum + pledge.amount, 0);
  const totalProjectedProfit = pledges.reduce((sum, pledge) => {
    const opportunity = getInvestmentBySlug(pledge.opportunitySlug);
    if (!opportunity) return sum;
    return sum + projectInvestmentReturn(opportunity, pledge.amount).totalProfit;
  }, 0);

  return (
    <div className="container-site py-14 lg:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
          {pledges.length} Requests
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold text-navy sm:text-5xl">
          Your Investment Requests
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Requests you submit are stored on this device, so they&apos;ll be here next time you
          visit. Nothing here reflects a completed transaction — our team confirms each request
          by email.
        </p>
      </div>

      {pledges.length > 0 ? (
        <>
          <div className="mt-10 grid grid-cols-2 gap-6 border-2 border-foreground bg-card p-6 shadow-brutal-sm sm:p-8 lg:grid-cols-3">
            <div className="text-center lg:text-left">
              <p className="font-heading text-3xl font-semibold text-navy sm:text-4xl">
                {formatCurrency(totalPledged)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Total requested</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="font-heading text-3xl font-semibold text-navy sm:text-4xl">
                {formatCurrency(totalProjectedProfit)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Total projected profit</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="font-heading text-3xl font-semibold text-navy sm:text-4xl">
                {pledges.length}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Pending requests</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-5">
            {pledges.map((pledge) => {
              const opportunity = getInvestmentBySlug(pledge.opportunitySlug);
              const projection = opportunity
                ? projectInvestmentReturn(opportunity, pledge.amount)
                : null;

              return (
                <div
                  key={pledge.id}
                  className="flex flex-col gap-4 border-2 border-foreground bg-card p-5 shadow-brutal-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 border-2 border-foreground bg-gold-ink px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-cream">
                      <Clock className="h-3 w-3" />
                      Submitted — Pending Review
                    </span>
                    {opportunity ? (
                      <Link
                        href={`/invest/${opportunity.slug}`}
                        className="mt-2 block font-heading text-lg font-semibold text-navy hover:text-gold"
                      >
                        {pledge.opportunityTitle}
                      </Link>
                    ) : (
                      <p className="mt-2 font-heading text-lg font-semibold text-navy">
                        {pledge.opportunityTitle}
                      </p>
                    )}
                    <p className="mt-1 text-sm text-muted-foreground">
                      Requested {new Date(pledge.submittedAt).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div className="flex gap-6 border-t border-border pt-4 sm:border-t-0 sm:border-l sm:pl-6 sm:pt-0">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <PiggyBank className="h-3.5 w-3.5 text-gold" strokeWidth={1.75} />
                        Amount
                      </p>
                      <p className="mt-0.5 font-semibold text-navy">{formatCurrency(pledge.amount)}</p>
                    </div>
                    {projection && (
                      <div>
                        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <TrendingUp className="h-3.5 w-3.5 text-gold" strokeWidth={1.75} />
                          Projected profit
                        </p>
                        <p className="mt-0.5 font-semibold text-navy">
                          {formatCurrency(projection.totalProfit)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="mt-16 flex flex-col items-center gap-4 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center border-2 border-foreground bg-beige">
            <PiggyBank className="h-6 w-6 text-gold-ink" strokeWidth={1.75} />
          </div>
          <p className="font-heading text-xl text-navy">No investment requests yet</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Browse open offerings and use the calculator on any listing to submit a request.
          </p>
          <Button asChild className="mt-2 h-11 gap-2 bg-navy text-cream hover:bg-navy-light">
            <Link href="/invest">
              <Search className="h-4 w-4" />
              Browse Offerings
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
