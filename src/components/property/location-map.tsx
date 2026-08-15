import { MapPin, Navigation } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatAddress } from "@/lib/format";

// Placeholder for a real map SDK (Mapbox / Google Maps) — swap this panel
// for a <Map center={property.coordinates} /> component when wiring one up.
export function LocationMap({ property }: { property: Property }) {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    formatAddress(property)
  )}`;

  return (
    <div className="relative h-80 overflow-hidden border-2 border-foreground bg-beige shadow-brutal-sm">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,17,17,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.1) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15"
      />
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <MapPin className="h-9 w-9 text-gold drop-shadow-md" fill="currentColor" strokeWidth={1.5} stroke="var(--navy)" />
      </div>

      <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 border-2 border-foreground bg-white px-4 py-3">
        <div>
          <p className="text-sm font-medium text-navy">{formatAddress(property)}</p>
          <p className="text-xs text-muted-foreground">
            Map view · connect Mapbox or Google Maps here
          </p>
        </div>
        <a
          href={mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 border-2 border-foreground bg-navy px-3 py-1.5 text-xs font-medium text-cream hover:bg-navy-light"
        >
          <Navigation className="h-3.5 w-3.5" />
          Directions
        </a>
      </div>
    </div>
  );
}
