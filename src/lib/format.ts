import type { Property } from "@/lib/types";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("en-US");

export function formatPrice(property: Pick<Property, "price" | "priceUnit">): string {
  const amount = currencyFormatter.format(property.price);
  return property.priceUnit === "month" ? `${amount}/mo` : amount;
}

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

export function formatSqft(value: number): string {
  return `${numberFormatter.format(value)} sqft`;
}

export function formatAddress(property: Property): string {
  const { street, city, state, zip } = property.address;
  return `${street}, ${city}, ${state} ${zip}`;
}

export function formatBaths(baths: number): string {
  return Number.isInteger(baths) ? String(baths) : baths.toFixed(1);
}

export function formatLotSize(sqft: number): string {
  const acres = sqft / 43560;
  if (acres >= 1) {
    return `${acres.toFixed(acres >= 10 ? 0 : 1)} acres`;
  }
  return formatSqft(sqft);
}

const propertyTypeLabels: Record<Property["type"], string> = {
  house: "House",
  condo: "Condo",
  apartment: "Apartment",
  land: "Land",
  commercial: "Commercial",
};

export function formatPropertyType(type: Property["type"]): string {
  return propertyTypeLabels[type];
}

const statusLabels: Record<Property["status"], string> = {
  "for-sale": "For Sale",
  "for-rent": "For Rent",
  pending: "Pending",
  sold: "Sold",
};

export function formatStatus(status: Property["status"]): string {
  return statusLabels[status];
}
