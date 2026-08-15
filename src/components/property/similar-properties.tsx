import type { Property } from "@/lib/types";
import { PropertyCard } from "@/components/property-card";

export function SimilarProperties({ properties }: { properties: Property[] }) {
  if (properties.length === 0) return null;

  return (
    <section>
      <h2 className="font-heading text-2xl font-semibold text-navy">
        Similar Properties
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
