import type { InvestmentOpportunity } from "@/lib/types";

export interface InvestmentProjection {
  /** Whole shares purchasable at this amount — fractional shares aren't sold. */
  shares: number;
  /** Actual capital invested (shares * pricePerShare), which may be less than the entered amount. */
  amountInvested: number;
  annualDividend: number;
  /** Sum of dividend payouts across the full hold period. */
  totalDividends: number;
  /** Profit from property value growth, realized at sale. */
  appreciationValue: number;
  /** Capital returned at exit (principal + appreciation). */
  exitValue: number;
  /** Total profit: dividends collected along the way plus appreciation at exit. */
  totalProfit: number;
  /** Total cash an investor receives across the life of the investment (exit value + dividends). */
  totalPayout: number;
  totalReturnPct: number;
  annualizedReturnPct: number;
}

type ProjectionInputs = Pick<
  InvestmentOpportunity,
  "pricePerShare" | "annualDividendYieldPct" | "projectedAnnualAppreciationPct" | "holdPeriodYears"
>;

/**
 * Simplified but internally consistent return model: dividends accrue
 * annually on invested capital (not reinvested/compounded), while property
 * value compounds and is realized as a lump sum at sale. This mirrors how
 * real estate income funds typically describe projected returns.
 */
export function projectInvestmentReturn(
  opportunity: ProjectionInputs,
  amount: number
): InvestmentProjection {
  const { pricePerShare, annualDividendYieldPct, projectedAnnualAppreciationPct, holdPeriodYears } =
    opportunity;

  const shares = pricePerShare > 0 ? Math.floor(Math.max(0, amount) / pricePerShare) : 0;
  const amountInvested = shares * pricePerShare;

  const annualDividend = amountInvested * (annualDividendYieldPct / 100);
  const totalDividends = annualDividend * holdPeriodYears;

  const appreciationValue =
    amountInvested *
    (Math.pow(1 + projectedAnnualAppreciationPct / 100, holdPeriodYears) - 1);

  const exitValue = amountInvested + appreciationValue;
  const totalProfit = totalDividends + appreciationValue;
  const totalPayout = exitValue + totalDividends;

  const totalReturnPct = amountInvested > 0 ? (totalProfit / amountInvested) * 100 : 0;
  const annualizedReturnPct =
    amountInvested > 0 && holdPeriodYears > 0
      ? (Math.pow(1 + totalReturnPct / 100, 1 / holdPeriodYears) - 1) * 100
      : 0;

  return {
    shares,
    amountInvested,
    annualDividend,
    totalDividends,
    appreciationValue,
    exitValue,
    totalProfit,
    totalPayout,
    totalReturnPct,
    annualizedReturnPct,
  };
}

export function fundingProgressPct(
  opportunity: Pick<InvestmentOpportunity, "sharesFunded" | "totalShares">
): number {
  if (opportunity.totalShares <= 0) return 0;
  return Math.min(100, Math.round((opportunity.sharesFunded / opportunity.totalShares) * 100));
}

export function sharesRemaining(
  opportunity: Pick<InvestmentOpportunity, "sharesFunded" | "totalShares">
): number {
  return Math.max(0, opportunity.totalShares - opportunity.sharesFunded);
}

export function minInvestmentAmount(
  opportunity: Pick<InvestmentOpportunity, "minInvestmentShares" | "pricePerShare">
): number {
  return opportunity.minInvestmentShares * opportunity.pricePerShare;
}
