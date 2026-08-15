"use client";

import Link from "next/link";
import { Heart, Search } from "lucide-react";
import { properties } from "@/lib/data/properties";
import { useFavorites } from "@/lib/favorites-context";
import { PropertyCard } from "@/components/property-card";
import { Button } from "@/components/ui/button";

export function FavoritesClient() {
  const { favorites } = useFavorites();
  const saved = properties.filter((property) => favorites.includes(property.id));

  return (
    <div className="container-site py-14 lg:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
          {saved.length} Saved
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold text-navy sm:text-5xl">
          Your Saved Properties
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Properties you save are stored on this device, so they&apos;ll be here next
          time you visit.
        </p>
      </div>

      {saved.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center gap-4 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-beige/60">
            <Heart className="h-6 w-6 text-gold-ink" strokeWidth={1.75} />
          </div>
          <p className="font-heading text-xl text-navy">Nothing saved yet</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Tap the heart icon on any listing to save it here for later.
          </p>
          <Button asChild className="mt-2 h-11 gap-2 bg-navy text-cream hover:bg-navy-light">
            <Link href="/listings">
              <Search className="h-4 w-4" />
              Browse Listings
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
