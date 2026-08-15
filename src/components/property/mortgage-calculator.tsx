"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency } from "@/lib/format";

const termOptions = [
  { value: "30", label: "30-year fixed" },
  { value: "15", label: "15-year fixed" },
];

export function MortgageCalculator({ price }: { price: number }) {
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [termYears, setTermYears] = useState("30");

  const { monthlyPayment, loanAmount, downPayment } = useMemo(() => {
    const downPayment = price * (downPaymentPct / 100);
    const loanAmount = price - downPayment;
    const monthlyRate = rate / 100 / 12;
    const n = Number(termYears) * 12;
    const monthlyPayment =
      monthlyRate === 0
        ? loanAmount / n
        : (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
          (Math.pow(1 + monthlyRate, n) - 1);
    return { monthlyPayment, loanAmount, downPayment };
  }, [price, downPaymentPct, rate, termYears]);

  return (
    <div className="border-2 border-foreground bg-card p-6 shadow-brutal-sm sm:p-8">
      <div className="flex items-center gap-2.5">
        <Calculator className="h-5 w-5 text-gold" />
        <h2 className="font-heading text-xl font-semibold text-navy">Mortgage Calculator</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Estimate your monthly payment. This is a simplified calculation and does not
        include taxes, insurance, or HOA dues.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <Label>Down Payment</Label>
              <span className="text-sm font-medium text-navy">
                {downPaymentPct}% · {formatCurrency(downPayment)}
              </span>
            </div>
            <Slider
              min={0}
              max={80}
              step={5}
              value={[downPaymentPct]}
              onValueChange={(v: number[]) => setDownPaymentPct(v[0])}
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <Label>Interest Rate</Label>
              <span className="text-sm font-medium text-navy">{rate.toFixed(2)}%</span>
            </div>
            <Slider
              min={2}
              max={10}
              step={0.125}
              value={[rate]}
              onValueChange={(v: number[]) => setRate(v[0])}
            />
          </div>

          <div>
            <Label className="mb-2">Loan Term</Label>
            <Select value={termYears} onValueChange={setTermYears}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {termOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col justify-center border-2 border-foreground bg-navy p-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold">
            Estimated Monthly Payment
          </p>
          <p className="mt-2 font-heading text-4xl font-semibold text-cream">
            {formatCurrency(Math.round(monthlyPayment))}
          </p>
          <p className="mt-1 text-xs text-cream/60">principal & interest only</p>
          <div className="mt-5 space-y-1.5 border-t border-cream/10 pt-4 text-left text-sm text-cream/80">
            <div className="flex justify-between">
              <span>Loan amount</span>
              <span className="font-medium text-cream">{formatCurrency(loanAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span>Down payment</span>
              <span className="font-medium text-cream">{formatCurrency(downPayment)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
