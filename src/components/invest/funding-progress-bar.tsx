import type { InvestmentOpportunity } from "@/lib/types";
import { fundingProgressPct, sharesRemaining } from "@/lib/investment-math";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

export function FundingProgressBar({
  opportunity,
  className,
  showDetail = true,
}: {
  opportunity: Pick<InvestmentOpportunity, "sharesFunded" | "totalShares" | "status">;
  className?: string;
  showDetail?: boolean;
}) {
  const pct = fundingProgressPct(opportunity);
  const remaining = sharesRemaining(opportunity);

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="h-3 w-full border-2 border-foreground bg-beige">
        <div
          className={cn("h-full", opportunity.status === "open" ? "bg-gold" : "bg-charcoal")}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showDetail && (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-semibold text-navy">{pct}% funded</span>
          <span>
            {opportunity.status === "open"
              ? `${formatNumber(remaining)} shares left`
              : opportunity.status === "funded"
                ? "Fully funded"
                : "Closed to new investment"}
          </span>
        </div>
      )}
    </div>
  );
}
