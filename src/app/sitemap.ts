import type { MetadataRoute } from "next";
import { properties } from "@/lib/data/properties";
import { agents } from "@/lib/data/agents";
import { investmentOpportunities } from "@/lib/data/investments";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/listings",
    "/invest",
    "/agents",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/fair-housing",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));

  const listingRoutes = properties.map((property) => ({
    url: `${siteUrl}/listings/${property.slug}`,
    lastModified: property.createdAt,
  }));

  const agentRoutes = agents.map((agent) => ({
    url: `${siteUrl}/agents/${agent.slug}`,
    lastModified: new Date(),
  }));

  const investmentRoutes = investmentOpportunities.map((opportunity) => ({
    url: `${siteUrl}/invest/${opportunity.slug}`,
    lastModified: opportunity.createdAt,
  }));

  return [...staticRoutes, ...listingRoutes, ...agentRoutes, ...investmentRoutes];
}
