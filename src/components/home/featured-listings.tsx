import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProperties } from "@/lib/data/properties";
import { PropertyCard } from "@/components/property-card";

export function FeaturedListings() {
  const featured = getFeaturedProperties();

  return (
    <section className="container-site py-20 lg:py-28">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
            Handpicked
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Featured Properties
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            A rotating selection of the listings our agents are most excited to show
            right now.
          </p>
        </div>
        <Link
          href="/listings"
          className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-navy hover:text-gold"
        >
          View all listings
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((property, i) => (
          <PropertyCard key={property.id} property={property} priority={i < 3} />
        ))}
      </div>
    </section>
  );
}
