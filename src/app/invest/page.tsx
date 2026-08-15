import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, PiggyBank, Phone, TrendingUp, Wallet } from "lucide-react";
import { investmentOpportunities } from "@/lib/data/investments";
import { formatCurrency } from "@/lib/format";
import { InvestmentCard } from "@/components/invest/investment-card";
import { InvestmentDisclaimer } from "@/components/invest/investment-disclaimer";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Invest",
  description:
    "Invest alongside Chesterfield Homes in income-producing real estate. Browse open offerings, see projected dividends and total return, and submit an investment request.",
};

const sortedOpportunities = [...investmentOpportunities].sort((a, b) => {
  const rank = { open: 0, funded: 1, closed: 2 } as const;
  return rank[a.status] - rank[b.status];
});

const totalRaised = investmentOpportunities.reduce(
  (sum, o) => sum + o.sharesFunded * o.pricePerShare,
  0
);
const openCount = investmentOpportunities.filter((o) => o.status === "open").length;
const avgYield =
  investmentOpportunities.reduce((sum, o) => sum + o.annualDividendYieldPct, 0) /
  investmentOpportunities.length;
const avgHold =
  investmentOpportunities.reduce((sum, o) => sum + o.holdPeriodYears, 0) /
  investmentOpportunities.length;

const programStats = [
  { label: "Capital Raised to Date", value: formatCurrency(totalRaised) },
  { label: "Open Offerings", value: `${openCount}` },
  { label: "Average Annual Dividend", value: `${avgYield.toFixed(1)}%` },
  { label: "Average Hold Period", value: `${avgHold.toFixed(1)} yrs` },
];

const steps = [
  {
    icon: FileText,
    title: "Browse an offering",
    description:
      "Review the terms: raise amount, price per share, projected dividend yield, and hold period.",
  },
  {
    icon: PiggyBank,
    title: "Size your investment",
    description:
      "Use the calculator to see projected shares, annual dividends, and total profit at exit.",
  },
  {
    icon: Wallet,
    title: "Submit a request",
    description:
      "Send your investment request. No payment is collected online — our team follows up by email.",
  },
  {
    icon: TrendingUp,
    title: "Collect dividends",
    description:
      "Once funded, receive dividend payouts on the offering's schedule, plus your share of profit at sale.",
  },
];

export default function InvestPage() {
  return (
    <div className="py-14 lg:py-20">
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
            Invest With Us
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold text-navy sm:text-5xl">
            Own a share of income-producing real estate
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Chesterfield Homes sources, underwrites, and manages each offering below. Investors
            fund the acquisition or build-out, collect dividends from rental income along the
            way, and share in the profit when the property sells.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 border-2 border-foreground bg-card p-6 shadow-brutal-sm sm:p-8 lg:grid-cols-4">
          {programStats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="font-heading text-3xl font-semibold text-navy sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <InvestmentDisclaimer />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-2xl font-semibold text-navy">
            {sortedOpportunities.length} Offerings
          </h2>
          <Button asChild variant="outline" className="h-10 gap-2">
            <Link href="/invest/portfolio">
              View my investment requests
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {sortedOpportunities.map((opportunity) => (
            <InvestmentCard key={opportunity.id} opportunity={opportunity} />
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
              From browsing to your first dividend
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1} className="relative">
                <div className="flex h-12 w-12 items-center justify-center border-2 border-foreground bg-navy text-cream">
                  <step.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <p className="mt-4 font-heading text-lg font-semibold text-navy">
                  {i + 1}. {step.title}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6">
            <Button asChild className="h-11 gap-2 bg-navy text-cream hover:bg-navy-light">
              <Link href="/contact">
                Talk to our investment team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <a
              href="tel:+12133975692"
              className="flex items-center gap-2.5 text-sm font-medium text-navy hover:text-gold-ink"
            >
              <Phone className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
              Or call the investments line: +1 (213) 397-5692
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
