"use client";

import { useId, useMemo, useState } from "react";
import { Calculator, TrendingUp } from "lucide-react";
import type { InvestmentOpportunity } from "@/lib/types";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { InvestNowForm } from "@/components/invest/invest-now-form";
import { formatCurrency } from "@/lib/format";
import { minInvestmentAmount, projectInvestmentReturn, sharesRemaining } from "@/lib/investment-math";

export function InvestmentCalculator({ opportunity }: { opportunity: InvestmentOpportunity }) {
  const isOpen = opportunity.status === "open";
  const minAmount = minInvestmentAmount(opportunity);
  const remaining = sharesRemaining(opportunity);
  const maxAvailableAmount = remaining * opportunity.pricePerShare;
  const amountFieldId = useId();

  // The investor can type any amount they want — the module figures out the
  // rest. It's only capped against what's actually still available to buy.
  const [amount, setAmount] = useState(minAmount);
  const [dialogOpen, setDialogOpen] = useState(false);

  const requestedShares = Math.floor(Math.max(0, amount) / opportunity.pricePerShare);
  const effectiveShares = Math.min(requestedShares, remaining);
  const investableAmount = effectiveShares * opportunity.pricePerShare;
  const exceedsAvailable = requestedShares > remaining;
  const belowMinimum = amount > 0 && amount < minAmount;
  const canInvest = effectiveShares >= 1 && amount >= minAmount;

  const projection = useMemo(
    () => projectInvestmentReturn(opportunity, investableAmount),
    [opportunity, investableAmount]
  );

  if (!isOpen) {
    return (
      <div className="border-2 border-foreground bg-card p-6 shadow-brutal-sm">
        <div className="flex items-center gap-2.5">
          <Calculator className="h-5 w-5 text-gold" />
          <h2 className="font-heading text-xl font-semibold text-navy">Investment Calculator</h2>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {opportunity.status === "funded"
            ? "This offering is fully funded and no longer accepting new investment. Browse other open opportunities below."
            : "This offering is closed to new investment. Browse other open opportunities below."}
        </p>
      </div>
    );
  }

  return (
    <div className="border-2 border-foreground bg-card p-6 shadow-brutal-sm sm:p-8">
      <div className="flex items-center gap-2.5">
        <Calculator className="h-5 w-5 text-gold" />
        <h2 className="font-heading text-xl font-semibold text-navy">Investment Calculator</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Estimate your shares, annual dividend, and total projected profit at exit. Figures are
        projections based on the terms below, not guarantees.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div>
            <Label htmlFor={amountFieldId}>How much would you like to invest?</Label>
            <div className="relative mt-1.5">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                $
              </span>
              <Input
                id={amountFieldId}
                type="number"
                inputMode="numeric"
                min={0}
                step={opportunity.pricePerShare}
                value={amount === 0 ? "" : amount}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
                placeholder={String(minAmount)}
                className="h-11 pl-6 text-base font-semibold text-navy"
              />
            </div>

            <Slider
              className="mt-4"
              min={minAmount}
              max={Math.max(minAmount, maxAvailableAmount)}
              step={opportunity.pricePerShare}
              value={[Math.min(Math.max(amount, minAmount), Math.max(minAmount, maxAvailableAmount))]}
              onValueChange={(value: number[]) => setAmount(value[0])}
            />
            <div className="mt-2.5 flex items-center justify-between text-xs text-muted-foreground">
              <span>Min {formatCurrency(minAmount)}</span>
              <span>Up to {formatCurrency(maxAvailableAmount)} available</span>
            </div>

            {belowMinimum && (
              <p className="mt-2 text-xs text-destructive">
                Below the {formatCurrency(minAmount)} minimum investment.
              </p>
            )}
            {exceedsAvailable && (
              <p className="mt-2 text-xs text-destructive">
                Only {formatCurrency(maxAvailableAmount)} in shares remain — your investment will
                be capped there.
              </p>
            )}
          </div>

          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Shares purchased</dt>
              <dd className="mt-0.5 font-semibold text-navy">{projection.shares}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Amount invested</dt>
              <dd className="mt-0.5 font-semibold text-navy">
                {formatCurrency(projection.amountInvested)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Dividend / year ({opportunity.payoutFrequency.toLowerCase()})
              </dt>
              <dd className="mt-0.5 font-semibold text-navy">
                {formatCurrency(projection.annualDividend)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Dividends over {opportunity.holdPeriodYears}yr hold
              </dt>
              <dd className="mt-0.5 font-semibold text-navy">
                {formatCurrency(projection.totalDividends)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col justify-center border-2 border-foreground bg-navy p-6 text-center">
          <p className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
            <TrendingUp className="h-3.5 w-3.5" />
            Projected Total Profit
          </p>
          <p className="mt-2 font-heading text-4xl font-semibold text-cream">
            {formatCurrency(projection.totalProfit)}
          </p>
          <p className="mt-1 text-xs text-cream/60">
            {projection.totalReturnPct.toFixed(1)}% total return over {opportunity.holdPeriodYears}{" "}
            years (~{projection.annualizedReturnPct.toFixed(1)}%/yr)
          </p>
          <div className="mt-5 space-y-1.5 border-t border-cream/10 pt-4 text-left text-sm text-cream/80">
            <div className="flex justify-between">
              <span>Appreciation at exit</span>
              <span className="font-medium text-cream">
                {formatCurrency(projection.appreciationValue)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Dividends collected</span>
              <span className="font-medium text-cream">
                {formatCurrency(projection.totalDividends)}
              </span>
            </div>
            <div className="flex justify-between border-t border-cream/10 pt-1.5">
              <span>Total cash received</span>
              <span className="font-medium text-cream">{formatCurrency(projection.totalPayout)}</span>
            </div>
          </div>
        </div>
      </div>

      <Button
        onClick={() => setDialogOpen(true)}
        disabled={!canInvest}
        className="mt-6 h-11 w-full gap-2 bg-gold text-navy hover:bg-gold-light"
      >
        {canInvest
          ? `Invest ${formatCurrency(investableAmount)}`
          : amount > 0
            ? "Enter a valid amount"
            : "Enter an amount to invest"}
      </Button>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        No payment is collected here. Our investment team follows up by email to finalize funding.
      </p>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Invest in {opportunity.title}</DialogTitle>
          </DialogHeader>
          <InvestNowForm
            opportunity={opportunity}
            amount={investableAmount}
            shares={effectiveShares}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
