import type { PropertyType } from "@/lib/types";
import { properties } from "@/lib/data/properties";
import { houseExteriors, apartmentCondoExteriors, land, commercial } from "@/lib/data/images";

export interface Category {
  type: PropertyType;
  label: string;
  description: string;
  image: string;
  count: number;
}

export const categories: Category[] = [
  {
    type: "house",
    label: "Houses",
    description: "Single-family homes across every neighborhood",
    image: houseExteriors[1],
    count: properties.filter((p) => p.type === "house").length,
  },
  {
    type: "apartment",
    label: "Apartments",
    description: "Rentals and leaseholds ready to move into",
    image: apartmentCondoExteriors[3],
    count: properties.filter((p) => p.type === "apartment").length,
  },
  {
    type: "condo",
    label: "Condos",
    description: "Low-maintenance living in the city's best buildings",
    image: apartmentCondoExteriors[0],
    count: properties.filter((p) => p.type === "condo").length,
  },
  {
    type: "land",
    label: "Land",
    description: "Buildable parcels and acreage",
    image: land[0],
    count: properties.filter((p) => p.type === "land").length,
  },
  {
    type: "commercial",
    label: "Commercial",
    description: "Retail, office, and mixed-use investment properties",
    image: commercial[0],
    count: properties.filter((p) => p.type === "commercial").length,
  },
];
