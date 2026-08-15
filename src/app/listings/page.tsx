import { Suspense } from "react";
import type { Metadata } from "next";
import { ListingsClient } from "@/components/listings/listings-client";
import { ListingsSkeleton } from "@/components/listings/listings-skeleton";

export const metadata: Metadata = {
  title: "Browse Listings",
  description:
    "Search houses, condos, apartments, land, and commercial properties. Filter by price, size, bedrooms, and amenities.",
};

export default function ListingsPage() {
  return (
    <Suspense fallback={<ListingsSkeleton />}>
      <ListingsClient />
    </Suspense>
  );
}
