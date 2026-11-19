import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CalendarClock,
  ChevronRight,
  Phone,
  PiggyBank,
  Repeat,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { getInvestmentBySlug, getSimilarInvestments, investmentOpportunities } from "@/lib/data/investments";
import { getAgentById } from "@/lib/data/agents";
import { offices } from "@/lib/data/offices";
import { formatCurrency } from "@/lib/format";
import { minInvestmentAmount, fundingProgressPct } from "@/lib/investment-math";
import { ImageGallery } from "@/components/property/image-gallery";
import { FundingProgressBar } from "@/components/invest/funding-progress-bar";
import { InvestmentCalculator } from "@/components/invest/investment-calculator";
import { InvestmentCard } from "@/components/invest/investment-card";
import { InvestmentDisclaimer } from "@/components/invest/investment-disclaimer";

export function generateStaticParams() {
  return investmentOpportunities.map((opportunity) => ({ slug: opportunity.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const opportunity = getInvestmentBySlug(slug);
  if (!opportunity) return {};

  const description = `${opportunity.annualDividendYieldPct}% projected annual dividend · ${formatCurrency(
    minInvestmentAmount(opportunity)
  )} minimum in ${opportunity.address.city}, ${opportunity.address.state}. ${opportunity.description.slice(0, 120)}`;

  return {
    title: opportunity.title,
    description,
    openGraph: {
      title: opportunity.title,
      description,
      images: [{ url: opportunity.images[0] }],
    },
  };
}

const statusLabels = { open: "Open for Investment", funded: "Fully Funded", closed: "Closed" } as const;

export default async function InvestmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const opportunity = getInvestmentBySlug(slug);
  if (!opportunity) notFound();

  const sponsor = getAgentById(opportunity.sponsorId);
  const similar = getSimilarInvestments(opportunity);
  const pct = fundingProgressPct(opportunity);

  const terms = [
    { icon: Wallet, label: "Price per share", value: formatCurrency(opportunity.pricePerShare) },
    { icon: PiggyBank, label: "Minimum investment", value: formatCurrency(minInvestmentAmount(opportunity)) },
    { icon: TrendingUp, label: "Annual dividend yield", value: `${opportunity.annualDividendYieldPct}%` },
    { icon: TrendingUp, label: "Projected appreciation", value: `${opportunity.projectedAnnualAppreciationPct}%/yr` },
    { icon: CalendarClock, label: "Hold period", value: `${opportunity.holdPeriodYears} years` },
    { icon: Repeat, label: "Payout frequency", value: opportunity.payoutFrequency },
  ];

  return (
    <div className="container-site py-10 lg:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-navy">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/invest" className="hover:text-navy">
          Invest
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-navy">{opportunity.title}</span>
      </nav>

      <ImageGallery images={opportunity.images} title={opportunity.title} />

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-10">
          <header>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block border-2 border-foreground bg-navy px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-cream">
                    {statusLabels[opportunity.status]}
                  </span>
                  <span className="inline-block border-2 border-foreground bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-navy">
                    {opportunity.riskLevel}
                  </span>
                </div>
                <h1 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
                  {opportunity.title}
                </h1>
                <p className="mt-2 text-muted-foreground">
                  {opportunity.address.city}, {opportunity.address.state}
                </p>
              </div>
              <div className="text-right">
                <p className="font-heading text-3xl font-semibold text-navy sm:text-4xl">
                  {formatCurrency(opportunity.totalRaise)}
                </p>
                <p className="text-sm text-muted-foreground">total raise</p>
              </div>
            </div>

            <div className="mt-6 border-y border-border py-5">
              <FundingProgressBar opportunity={opportunity} showDetail={false} />
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-navy">{pct}% funded</span>
                <span className="text-muted-foreground">
                  {formatCurrency(opportunity.sharesFunded * opportunity.pricePerShare)} of{" "}
                  {formatCurrency(opportunity.totalRaise)} raised
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {terms.map((term) => (
                <div key={term.label} className="flex items-center gap-3 border-2 border-foreground bg-card p-4">
                  <term.icon className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.75} />
                  <span>
                    <span className="block font-heading text-base font-semibold text-navy">
                      {term.value}
                    </span>
                    <span className="block text-xs text-muted-foreground">{term.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </header>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-navy">About this offering</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{opportunity.description}</p>
            {opportunity.highlights.length > 0 && (
              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {opportunity.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-heading text-2xl font-semibold text-navy">
              <ShieldCheck className="h-5 w-5 text-gold" strokeWidth={1.75} />
              Exit strategy
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{opportunity.exitStrategy}</p>
          </section>

          <InvestmentCalculator opportunity={opportunity} />

          <InvestmentDisclaimer />
        </div>

        <aside className="flex flex-col gap-6">
          <div className="sticky top-24 flex flex-col gap-6">
            {sponsor && (
              <div className="border-2 border-foreground bg-card p-6 shadow-brutal-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Investment Lead
                </p>
                <div className="mt-3 flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                    <Image src={sponsor.photo} alt={sponsor.name} fill sizes="64px" className="object-cover" />
                  </div>
                  <div>
                    <Link
                      href={`/agents/${sponsor.slug}`}
                      className="font-heading text-lg font-semibold text-navy hover:text-gold"
                    >
                      {sponsor.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">{sponsor.title}</p>
                  </div>
                </div>
                <a
                  href={`tel:${offices[0].phone.replace(/[^\d+]/g, "")}`}
                  className="mt-5 flex items-center gap-2.5 border-t border-border pt-5 text-sm text-foreground hover:text-gold"
                >
                  <Phone className="h-4 w-4 text-gold" strokeWidth={1.75} />
                  {offices[0].phone}
                </a>
              </div>
            )}

            <div className="border-2 border-foreground bg-navy p-6 text-cream">
              <p className="font-heading text-lg font-semibold">Funding deadline</p>
              <p className="mt-1 text-sm text-cream/70">
                {opportunity.status === "open"
                  ? `This offering closes to new investment on ${new Date(
                      opportunity.fundingDeadline
                    ).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}.`
                  : "This offering is no longer accepting new investment."}
              </p>
            </div>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <div className="mt-20">
          <h2 className="font-heading text-2xl font-semibold text-navy">Similar Offerings</h2>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <InvestmentCard key={item.id} opportunity={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
