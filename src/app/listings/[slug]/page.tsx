import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BedDouble,
  Bath,
  CalendarDays,
  ChevronRight,
  LandPlot,
  Ruler,
} from "lucide-react";
import { getPropertyBySlug, getSimilarProperties, properties } from "@/lib/data/properties";
import { getAgentById } from "@/lib/data/agents";
import {
  formatAddress,
  formatBaths,
  formatLotSize,
  formatPrice,
  formatPropertyType,
  formatSqft,
  formatStatus,
} from "@/lib/format";
import { getAmenityIcon } from "@/lib/amenity-icons";
import { ImageGallery } from "@/components/property/image-gallery";
import { AgentContactCard } from "@/components/property/agent-contact-card";
import { InquiryForm } from "@/components/inquiry-form";
import { LocationMap } from "@/components/property/location-map";
import { MortgageCalculator } from "@/components/property/mortgage-calculator";
import { SimilarProperties } from "@/components/property/similar-properties";
import { FavoriteHeartButton } from "@/components/favorite-heart-button";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};

  const description = `${formatPrice(property)} · ${property.beds} bd, ${formatBaths(
    property.baths
  )} ba in ${property.address.neighborhood}, ${property.address.city}. ${property.description.slice(0, 140)}`;

  return {
    title: property.title,
    description,
    openGraph: {
      title: property.title,
      description,
      images: [{ url: property.images[0] }],
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const agent = getAgentById(property.agentId);
  const similar = getSimilarProperties(property);
  const isLandOrCommercial = property.type === "land" || property.type === "commercial";

  const availability: Record<typeof property.status, string> = {
    "for-sale": "https://schema.org/InStock",
    "for-rent": "https://schema.org/InStock",
    pending: "https://schema.org/LimitedAvailability",
    sold: "https://schema.org/SoldOut",
  };

  const listingJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description,
    url: `${siteUrl}/listings/${property.slug}`,
    image: property.images.map((src) => `${siteUrl}${src}`),
    datePosted: property.createdAt,
    address: {
      "@type": "PostalAddress",
      streetAddress: property.address.street,
      addressLocality: property.address.city,
      addressRegion: property.address.state,
      postalCode: property.address.zip,
      addressCountry: "US",
    },
    ...(!isLandOrCommercial && {
      numberOfRooms: property.beds,
      numberOfBathroomsTotal: property.baths,
    }),
    ...(property.sqft > 0 && {
      floorSize: { "@type": "QuantitativeValue", value: property.sqft, unitCode: "FTK" },
    }),
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: "USD",
      availability: availability[property.status],
    },
  };

  return (
    <div className="container-site py-10 lg:py-14">
      <JsonLd data={listingJsonLd} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-navy">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/listings" className="hover:text-navy">
          Listings
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-navy">{property.title}</span>
      </nav>

      <ImageGallery images={property.images} title={property.title} />

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-10">
          <header>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-block border-2 border-foreground bg-navy px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-cream">
                  {formatStatus(property.status)}
                </span>
                <h1 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
                  {property.title}
                </h1>
                <p className="mt-2 text-muted-foreground">{formatAddress(property)}</p>
              </div>
              <div className="flex items-center gap-3">
                <p className="font-heading text-3xl font-semibold text-navy sm:text-4xl">
                  {formatPrice(property)}
                </p>
                <FavoriteHeartButton
                  propertyId={property.id}
                  buttonClassName="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-navy transition-colors hover:border-gold hover:text-gold"
                  iconClassName="h-5 w-5"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-y border-border py-5">
              {!isLandOrCommercial && (
                <>
                  <div className="flex items-center gap-2.5">
                    <BedDouble className="h-5 w-5 text-gold" strokeWidth={1.75} />
                    <span className="text-sm text-foreground">
                      <strong className="font-semibold">{property.beds}</strong> Beds
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Bath className="h-5 w-5 text-gold" strokeWidth={1.75} />
                    <span className="text-sm text-foreground">
                      <strong className="font-semibold">{formatBaths(property.baths)}</strong> Baths
                    </span>
                  </div>
                </>
              )}
              {property.sqft > 0 && (
                <div className="flex items-center gap-2.5">
                  <Ruler className="h-5 w-5 text-gold" strokeWidth={1.75} />
                  <span className="text-sm text-foreground">
                    <strong className="font-semibold">{formatSqft(property.sqft)}</strong>
                  </span>
                </div>
              )}
              {property.lotSizeSqft && (
                <div className="flex items-center gap-2.5">
                  <LandPlot className="h-5 w-5 text-gold" strokeWidth={1.75} />
                  <span className="text-sm text-foreground">
                    <strong className="font-semibold">{formatLotSize(property.lotSizeSqft)}</strong> lot
                  </span>
                </div>
              )}
              {property.yearBuilt > 0 && (
                <div className="flex items-center gap-2.5">
                  <CalendarDays className="h-5 w-5 text-gold" strokeWidth={1.75} />
                  <span className="text-sm text-foreground">
                    Built <strong className="font-semibold">{property.yearBuilt}</strong>
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2.5">
                <span className="text-sm text-muted-foreground">
                  {formatPropertyType(property.type)}
                </span>
              </div>
            </div>
          </header>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-navy">About this property</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{property.description}</p>
            {property.highlights.length > 0 && (
              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {property.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-navy">Amenities</h2>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {property.amenities.map((amenity) => {
                const Icon = getAmenityIcon(amenity);
                return (
                  <div key={amenity} className="flex items-center gap-2.5 text-sm text-foreground">
                    <Icon className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                    {amenity}
                  </div>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-navy">Location</h2>
            <div className="mt-5">
              <LocationMap property={property} />
            </div>
          </section>

          {!isLandOrCommercial && property.price > 0 && !property.priceUnit && (
            <section>
              <MortgageCalculator price={property.price} />
            </section>
          )}
        </div>

        <aside className="flex flex-col gap-6">
          <div className="sticky top-24 flex flex-col gap-6">
            {agent && <AgentContactCard agent={agent} propertyTitle={property.title} />}

            <div className="border-2 border-foreground bg-card p-6 shadow-brutal-sm">
              <h2 className="font-heading text-lg font-semibold text-navy">Request Information</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Have a question about this property? Send a message and we&apos;ll get back to
                you within one business day.
              </p>
              <div className="mt-5">
                <InquiryForm
                  defaultMessage={`I'm interested in ${property.title}. Could you tell me more or set up a time to see it?`}
                />
              </div>
            </div>
          </div>
        </aside>
      </div>

      <div className="mt-20">
        <SimilarProperties properties={similar} />
      </div>
    </div>
  );
}
