import Image from "next/image";
import Link from "next/link";
import { TrendingUp, Wallet } from "lucide-react";
import type { InvestmentOpportunity } from "@/lib/types";
import { formatCurrency } from "@/lib/format";
import { minInvestmentAmount } from "@/lib/investment-math";
import { FundingProgressBar } from "@/components/invest/funding-progress-bar";
import { cn } from "@/lib/utils";

const statusStyles: Record<InvestmentOpportunity["status"], string> = {
  open: "bg-gold text-navy",
  funded: "bg-charcoal text-cream",
  closed: "bg-navy text-cream",
};

const statusLabels: Record<InvestmentOpportunity["status"], string> = {
  open: "Open for Investment",
  funded: "Fully Funded",
  closed: "Closed",
};

export function InvestmentCard({ opportunity }: { opportunity: InvestmentOpportunity }) {
  return (
    <article className="group relative flex flex-col overflow-hidden border-2 border-foreground bg-card shadow-brutal-sm transition-[transform,box-shadow] duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal">
      <Link
        href={`/invest/${opportunity.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`View investment details for ${opportunity.title}`}
      />

      <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
        <Image
          src={opportunity.images[0]}
          alt={opportunity.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span
            className={cn(
              "border-2 border-foreground px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide",
              statusStyles[opportunity.status]
            )}
          >
            {statusLabels[opportunity.status]}
          </span>
          <span className="border-2 border-foreground bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-navy">
            {opportunity.riskLevel}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="line-clamp-2 font-heading text-lg font-semibold text-navy">
            {opportunity.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {opportunity.address.city}, {opportunity.address.state}
          </p>
        </div>

        <FundingProgressBar opportunity={opportunity} />

        <div className="mt-1 grid grid-cols-2 gap-3 border-t border-border pt-3 text-sm">
          <div>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Wallet className="h-3.5 w-3.5 text-gold" strokeWidth={1.75} />
              Min. investment
            </p>
            <p className="mt-0.5 font-semibold text-navy">
              {formatCurrency(minInvestmentAmount(opportunity))}
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <TrendingUp className="h-3.5 w-3.5 text-gold" strokeWidth={1.75} />
              Annual dividend
            </p>
            <p className="mt-0.5 font-semibold text-navy">{opportunity.annualDividendYieldPct}%</p>
          </div>
        </div>
      </div>
    </article>
  );
}
