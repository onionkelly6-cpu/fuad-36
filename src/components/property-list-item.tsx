"use client";

import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, Ruler } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatAddress, formatBaths, formatPrice, formatSqft, formatStatus } from "@/lib/format";
import { FavoriteHeartButton } from "@/components/favorite-heart-button";
import { cn } from "@/lib/utils";

const statusStyles: Record<Property["status"], string> = {
  "for-sale": "bg-navy text-cream",
  "for-rent": "bg-navy text-cream",
  pending: "bg-signal-ink text-cream",
  sold: "bg-charcoal text-cream",
};

export function PropertyListItem({ property }: { property: Property }) {
  return (
    <div className="@container">
      <article className="group relative flex flex-col overflow-hidden border-2 border-foreground bg-card shadow-brutal-sm transition-[transform,box-shadow] duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal @lg:flex-row">
        <Link
          href={`/listings/${property.slug}`}
          className="absolute inset-0 z-10"
          aria-label={`View details for ${property.title}`}
        />

        <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden bg-muted @lg:aspect-auto @lg:w-2/5">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            sizes="(max-width: 640px) 100vw, 40vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span
            className={cn(
              "absolute left-3 top-3 border-2 border-foreground px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide",
              statusStyles[property.status]
            )}
          >
            {formatStatus(property.status)}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-3 p-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <p className="font-heading text-2xl font-semibold text-navy">
                {formatPrice(property)}
              </p>
              <FavoriteHeartButton
                propertyId={property.id}
                buttonClassName="relative z-20 flex h-8 w-8 shrink-0 items-center justify-center border-2 border-foreground bg-muted text-navy transition-transform hover:scale-105"
                iconClassName="h-4 w-4"
              />
            </div>
            <h3 className="mt-1 text-base font-medium text-foreground">{property.title}</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">{formatAddress(property)}</p>
            <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{property.description}</p>
          </div>

          {property.type !== "land" && property.type !== "commercial" ? (
            <div className="flex items-center gap-5 border-t border-border pt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <BedDouble className="h-4 w-4 text-gold" strokeWidth={1.75} />
                {property.beds} bd
              </span>
              <span className="flex items-center gap-1.5">
                <Bath className="h-4 w-4 text-gold" strokeWidth={1.75} />
                {formatBaths(property.baths)} ba
              </span>
              <span className="flex items-center gap-1.5">
                <Ruler className="h-4 w-4 text-gold" strokeWidth={1.75} />
                {formatSqft(property.sqft)}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-5 border-t border-border pt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Ruler className="h-4 w-4 text-gold" strokeWidth={1.75} />
                {property.sqft > 0 ? formatSqft(property.sqft) : "Lot size varies"}
              </span>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
