// Domain types for the site. Kept independent of the mock data source so the
// same shapes can later be backed by a real API/database (e.g. Supabase).

export type PropertyType = "house" | "condo" | "apartment" | "land" | "commercial";

export type ListingStatus = "for-sale" | "for-rent" | "pending" | "sold";

export interface Address {
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  zip: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  type: PropertyType;
  status: ListingStatus;
  price: number;
  /** Set for rentals — omit for sale listings. */
  priceUnit?: "month";
  address: Address;
  coordinates: Coordinates;
  beds: number;
  baths: number;
  sqft: number;
  lotSizeSqft?: number;
  yearBuilt: number;
  description: string;
  highlights: string[];
  amenities: string[];
  images: string[];
  agentId: string;
  featured: boolean;
  isNew: boolean;
  createdAt: string;
}

export interface Agent {
  id: string;
  slug: string;
  name: string;
  title: string;
  photo: string;
  email: string;
  bio: string;
  specialties: string[];
  yearsExperience: number;
  rating: number;
  reviewsCount: number;
  languages: string[];
  social: {
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface Stat {
  id: string;
  label: string;
  value: string;
  suffix?: string;
}

export interface AgentReview {
  id: string;
  agentId: string;
  name: string;
  quote: string;
  rating: number;
  date: string;
}

export type InvestmentRiskLevel = "Conservative" | "Balanced" | "Growth";

export type InvestmentStatus = "open" | "funded" | "closed";

export type PayoutFrequency = "Monthly" | "Quarterly" | "Annually";

export interface InvestmentOpportunity {
  id: string;
  slug: string;
  title: string;
  propertyType: PropertyType;
  address: Address;
  coordinates: Coordinates;
  images: string[];
  description: string;
  highlights: string[];
  /** Total equity being raised from investors, in USD. */
  totalRaise: number;
  pricePerShare: number;
  totalShares: number;
  sharesFunded: number;
  minInvestmentShares: number;
  /** Projected annual cash yield paid out to investors, as a percent of amount invested. */
  annualDividendYieldPct: number;
  /** Projected annual growth in property value, realized as profit at sale/exit. */
  projectedAnnualAppreciationPct: number;
  holdPeriodYears: number;
  payoutFrequency: PayoutFrequency;
  riskLevel: InvestmentRiskLevel;
  status: InvestmentStatus;
  fundingDeadline: string;
  exitStrategy: string;
  /** Agent id of the team member managing this offering. */
  sponsorId: string;
  featured: boolean;
  createdAt: string;
}

export interface InvestmentPledge {
  id: string;
  opportunityId: string;
  opportunitySlug: string;
  opportunityTitle: string;
  amount: number;
  shares: number;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  submittedAt: string;
}
