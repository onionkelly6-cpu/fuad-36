import type { InvestmentOpportunity } from "@/lib/types";
import {
  houseExteriors as ext,
  interiors as intr,
  apartmentCondoExteriors as acExt,
  commercial as comImg,
} from "@/lib/data/images";

export const investmentOpportunities: InvestmentOpportunity[] = [
  {
    id: "i1",
    slug: "harborview-marina-residences",
    title: "Harborview Marina Residences Income Fund",
    propertyType: "apartment",
    address: { street: "40 Harborview Court", neighborhood: "Old Harbor", city: "Ashford", state: "CA", zip: "94005" },
    coordinates: { lat: 37.807, lng: -122.419 },
    images: [acExt[1], acExt[2], intr[4]],
    description:
      "A stabilized 48-unit waterfront apartment community with a decade of consistent occupancy above 95%. This offering raises equity to acquire the property outright, with rental income distributed to investors quarterly and the property held for five years before an anticipated sale.",
    highlights: [
      "Stabilized asset, 95%+ historical occupancy",
      "Quarterly cash distributions from day one",
      "Deeded marina slips included in the offering",
    ],
    totalRaise: 2400000,
    pricePerShare: 1000,
    totalShares: 2400,
    sharesFunded: 1560,
    minInvestmentShares: 5,
    annualDividendYieldPct: 5.8,
    projectedAnnualAppreciationPct: 3.5,
    holdPeriodYears: 5,
    payoutFrequency: "Quarterly",
    riskLevel: "Conservative",
    status: "open",
    fundingDeadline: "2026-11-30",
    exitStrategy:
      "Property marketed for sale at the end of year 5, or sooner if an unsolicited offer exceeds the underwritten exit valuation. Net sale proceeds distributed pro-rata after debt payoff and closing costs.",
    sponsorId: "a1",
    featured: true,
    createdAt: "2026-05-01",
  },
  {
    id: "i2",
    slug: "austin-hill-country-build-to-rent",
    title: "Austin Hill Country Build-to-Rent Portfolio",
    propertyType: "house",
    address: { street: "600 Bluebonnet Ridge", neighborhood: "Westlake Hills", city: "Austin", state: "TX", zip: "78746" },
    coordinates: { lat: 30.294, lng: -97.815 },
    images: [ext[3], ext[0], intr[2]],
    description:
      "Ground-up construction of 18 single-family rental homes in one of Austin's fastest-growing suburbs. Investors fund the build, then collect rental income once homes are leased, with appreciation captured at a bulk sale or individual unit sell-off after seven years.",
    highlights: [
      "18 new-construction rental homes, single ownership entity",
      "Institutional-grade property management from day one",
      "Land already entitled and under contract",
    ],
    totalRaise: 3600000,
    pricePerShare: 1500,
    totalShares: 2400,
    sharesFunded: 900,
    minInvestmentShares: 4,
    annualDividendYieldPct: 4.2,
    projectedAnnualAppreciationPct: 6.5,
    holdPeriodYears: 7,
    payoutFrequency: "Quarterly",
    riskLevel: "Growth",
    status: "open",
    fundingDeadline: "2026-12-15",
    exitStrategy:
      "Portfolio sold in bulk to an institutional buyer at year 7, or individual homes sold off over years 6-8 if that nets a higher blended price. Proceeds distributed pro-rata as each phase closes.",
    sponsorId: "a2",
    featured: true,
    createdAt: "2026-06-10",
  },
  {
    id: "i3",
    slug: "chicago-loop-office-repositioning",
    title: "Chicago Loop Office Repositioning Fund",
    propertyType: "commercial",
    address: { street: "225 West Jackson Boulevard", neighborhood: "The Loop", city: "Chicago", state: "IL", zip: "60606" },
    coordinates: { lat: 41.878, lng: -87.635 },
    images: [comImg[2], comImg[4], comImg[0]],
    description:
      "A nine-story office building acquired below replacement cost, repositioned with a renovated lobby and new amenity floor to attract law and finance tenants on longer leases. Fully subscribed and now in the execution phase.",
    highlights: [
      "Acquired 22% below independent appraisal",
      "Anchor tenant signed on a 10-year term",
      "Fully funded, no longer accepting new investors",
    ],
    totalRaise: 5000000,
    pricePerShare: 2500,
    totalShares: 2000,
    sharesFunded: 2000,
    minInvestmentShares: 4,
    annualDividendYieldPct: 6.5,
    projectedAnnualAppreciationPct: 4.0,
    holdPeriodYears: 4,
    payoutFrequency: "Quarterly",
    riskLevel: "Balanced",
    status: "funded",
    fundingDeadline: "2026-05-01",
    exitStrategy:
      "Refinance or sale at year 4 once renovated floors are fully leased, targeting a lower cap rate than acquisition. Proceeds distributed pro-rata after debt payoff.",
    sponsorId: "a4",
    featured: false,
    createdAt: "2026-03-18",
  },
  {
    id: "i4",
    slug: "seattle-capitol-hill-multifamily",
    title: "Seattle Capitol Hill Multifamily Fund",
    propertyType: "apartment",
    address: { street: "1420 Belmont Avenue", neighborhood: "Capitol Hill", city: "Seattle", state: "WA", zip: "98122" },
    coordinates: { lat: 47.622, lng: -122.32 },
    images: [acExt[3], acExt[0], intr[7]],
    description:
      "A 32-unit apartment building two blocks from the light rail, acquired at a discount from a seller needing a fast close. Light interior refresh planned unit-by-unit as leases turn, funded from operating cash flow rather than a second capital call.",
    highlights: [
      "Two blocks from light rail, 96% historical occupancy",
      "Unit refresh funded from cash flow, no capital calls",
      "Monthly distributions once refinancing closes",
    ],
    totalRaise: 2800000,
    pricePerShare: 1000,
    totalShares: 2800,
    sharesFunded: 1120,
    minInvestmentShares: 5,
    annualDividendYieldPct: 5.2,
    projectedAnnualAppreciationPct: 3.8,
    holdPeriodYears: 6,
    payoutFrequency: "Monthly",
    riskLevel: "Conservative",
    status: "open",
    fundingDeadline: "2027-01-31",
    exitStrategy:
      "Hold for 6 years while unit refresh program raises achievable rents, then sell to a long-term multifamily holder. Proceeds distributed pro-rata after debt payoff and closing costs.",
    sponsorId: "a1",
    featured: false,
    createdAt: "2026-06-25",
  },
  {
    id: "i5",
    slug: "miami-bal-harbour-oceanfront-condos",
    title: "Miami Bal Harbour Oceanfront Condo Fund",
    propertyType: "condo",
    address: { street: "9701 Collins Avenue", neighborhood: "Bal Harbour", city: "Miami", state: "FL", zip: "33154" },
    coordinates: { lat: 25.891, lng: -80.124 },
    images: [acExt[0], intr[11], intr[6]],
    description:
      "A block of pre-construction oceanfront condo units purchased at developer pricing, to be leased short-term through closing and sold individually once the building's resale market matures. Higher appreciation potential, lower current income than our stabilized offerings.",
    highlights: [
      "Purchased at developer pre-construction pricing",
      "Short-term rental income while the building leases up",
      "Direct oceanfront building with private beach club",
    ],
    totalRaise: 4200000,
    pricePerShare: 2000,
    totalShares: 2100,
    sharesFunded: 630,
    minInvestmentShares: 3,
    annualDividendYieldPct: 4.8,
    projectedAnnualAppreciationPct: 7.2,
    holdPeriodYears: 5,
    payoutFrequency: "Quarterly",
    riskLevel: "Growth",
    status: "open",
    fundingDeadline: "2026-10-31",
    exitStrategy:
      "Units sold individually over years 4-5 as the resale market matures, rather than in a single bulk sale, to capture the highest blended price. Proceeds distributed pro-rata as each unit closes.",
    sponsorId: "a5",
    featured: true,
    createdAt: "2026-07-05",
  },
  {
    id: "i6",
    slug: "denver-union-station-mixed-use",
    title: "Denver Union Station Mixed-Use Fund",
    propertyType: "commercial",
    address: { street: "1701 Wewatta Street", neighborhood: "Union Station", city: "Denver", state: "CO", zip: "80202" },
    coordinates: { lat: 39.753, lng: -105.001 },
    images: [comImg[1], comImg[3], intr[9]],
    description:
      "Ground-floor retail with office space above, steps from Union Station's transit hub. Fully funded and closed to new investment; construction on the retail buildout is underway with two leases already signed.",
    highlights: [
      "Steps from Union Station transit hub",
      "Two ground-floor leases signed pre-construction",
      "Fully funded, no longer accepting new investors",
    ],
    totalRaise: 3100000,
    pricePerShare: 1250,
    totalShares: 2480,
    sharesFunded: 2480,
    minInvestmentShares: 4,
    annualDividendYieldPct: 6.0,
    projectedAnnualAppreciationPct: 4.5,
    holdPeriodYears: 5,
    payoutFrequency: "Quarterly",
    riskLevel: "Balanced",
    status: "closed",
    fundingDeadline: "2026-04-15",
    exitStrategy:
      "Hold for 5 years once retail buildout stabilizes, then sell to a local or regional commercial investor. Proceeds distributed pro-rata after debt payoff and closing costs.",
    sponsorId: "a4",
    featured: false,
    createdAt: "2026-02-11",
  },
  {
    id: "i7",
    slug: "nashville-gulch-build-to-rent",
    title: "Nashville Gulch Build-to-Rent Portfolio",
    propertyType: "house",
    address: { street: "1200 Division Street", neighborhood: "The Gulch", city: "Nashville", state: "TN", zip: "37203" },
    coordinates: { lat: 36.15, lng: -86.789 },
    images: [ext[8], ext[5], intr[1]],
    description:
      "Fourteen new-construction townhomes in one of Nashville's highest-demand rental submarkets, built for long-term hold rather than a quick flip. Income starts as homes are delivered in phases over the first 18 months.",
    highlights: [
      "14 townhomes delivered in phases, income starts early",
      "High-demand rental submarket near downtown",
      "Single ownership entity simplifies eventual exit",
    ],
    totalRaise: 2900000,
    pricePerShare: 1000,
    totalShares: 2900,
    sharesFunded: 1450,
    minInvestmentShares: 5,
    annualDividendYieldPct: 4.5,
    projectedAnnualAppreciationPct: 5.8,
    holdPeriodYears: 6,
    payoutFrequency: "Quarterly",
    riskLevel: "Growth",
    status: "open",
    fundingDeadline: "2026-12-31",
    exitStrategy:
      "Portfolio sold in bulk at year 6 to an institutional single-family-rental buyer, targeting a cap rate compression from acquisition. Proceeds distributed pro-rata at closing.",
    sponsorId: "a2",
    featured: false,
    createdAt: "2026-06-28",
  },
  {
    id: "i8",
    slug: "new-orleans-warehouse-district-adaptive-reuse",
    title: "New Orleans Warehouse District Adaptive Reuse Fund",
    propertyType: "commercial",
    address: { street: "634 Tchoupitoulas Street", neighborhood: "Warehouse District", city: "New Orleans", state: "LA", zip: "70130" },
    coordinates: { lat: 29.941, lng: -90.064 },
    images: [comImg[3], comImg[1], intr[9]],
    description:
      "A former cotton warehouse being converted into ground-floor gallery space with loft residences above. Flood mitigation work is complete and permitted; this raise funds the interior buildout and initial lease-up.",
    highlights: [
      "Flood-mitigation work complete and permitted",
      "Gallery lease signed, loft units near ready for occupancy",
      "Nearly fully subscribed",
    ],
    totalRaise: 2200000,
    pricePerShare: 1000,
    totalShares: 2200,
    sharesFunded: 1980,
    minInvestmentShares: 5,
    annualDividendYieldPct: 5.5,
    projectedAnnualAppreciationPct: 4.8,
    holdPeriodYears: 5,
    payoutFrequency: "Quarterly",
    riskLevel: "Balanced",
    status: "open",
    fundingDeadline: "2026-09-30",
    exitStrategy:
      "Hold for 5 years once gallery and loft units are stabilized, then sell to a local commercial or mixed-use investor. Proceeds distributed pro-rata after debt payoff and closing costs.",
    sponsorId: "a4",
    featured: false,
    createdAt: "2026-07-20",
  },
];

export function getInvestmentOpportunities(): InvestmentOpportunity[] {
  return investmentOpportunities;
}

export function getInvestmentBySlug(slug: string): InvestmentOpportunity | undefined {
  return investmentOpportunities.find((opportunity) => opportunity.slug === slug);
}

export function getFeaturedInvestments(): InvestmentOpportunity[] {
  return investmentOpportunities.filter((opportunity) => opportunity.featured);
}

export function getOpenInvestments(): InvestmentOpportunity[] {
  return investmentOpportunities.filter((opportunity) => opportunity.status === "open");
}

export function getSimilarInvestments(
  opportunity: InvestmentOpportunity,
  limit = 3
): InvestmentOpportunity[] {
  return investmentOpportunities
    .filter(
      (candidate) =>
        candidate.id !== opportunity.id &&
        (candidate.propertyType === opportunity.propertyType ||
          candidate.riskLevel === opportunity.riskLevel)
    )
    .slice(0, limit);
}
