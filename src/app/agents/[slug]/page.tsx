import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, ChevronRight, Globe2, MapPin, Phone, Star } from "lucide-react";
import { agents, getAgentBySlug, getReviewsForAgent } from "@/lib/data/agents";
import { offices } from "@/lib/data/offices";
import { getPropertiesByAgent } from "@/lib/data/properties";
import { PropertyCard } from "@/components/property-card";
import { AgentContactDialog } from "@/components/agent-contact-dialog";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return agents.map((agent) => ({ slug: agent.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) return {};
  return {
    title: agent.name,
    description: `${agent.title} at Home Heaven. ${agent.bio}`,
  };
}

export default async function AgentProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) notFound();

  const listings = getPropertiesByAgent(agent.id);
  const reviews = getReviewsForAgent(agent.id);
  const areasServed = Array.from(new Set(listings.map((p) => p.address.neighborhood))).sort();

  const agentJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: agent.name,
    jobTitle: agent.title,
    url: `${siteUrl}/agents/${agent.slug}`,
    image: `${siteUrl}${agent.photo}`,
    worksFor: { "@id": `${siteUrl}/#organization` },
    knowsLanguage: agent.languages,
    aggregateRating:
      reviews.length > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: agent.rating,
            reviewCount: agent.reviewsCount,
          }
        : undefined,
  };

  return (
    <div className="container-site py-10 lg:py-14">
      <JsonLd data={agentJsonLd} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-navy">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/agents" className="hover:text-navy">
          Agents
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-navy">{agent.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[320px_1fr]">
        <aside>
          <div className="sticky top-24 flex flex-col gap-6">
            <div className="overflow-hidden border-2 border-foreground bg-card shadow-brutal-sm">
              <div className="relative aspect-4/5 w-full">
                <Image src={agent.photo} alt={agent.name} fill sizes="320px" className="object-cover" priority />
              </div>
              <div className="p-6">
                <h1 className="font-heading text-2xl font-semibold text-navy">{agent.name}</h1>
                <p className="mt-1 text-sm text-gold-ink">{agent.title}</p>
                <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  {agent.rating.toFixed(1)}
                  <span className="text-border">·</span>
                  {agent.reviewsCount} reviews
                </div>

                <div className="mt-5 flex flex-col gap-2.5 border-t border-border pt-5">
                  <a href={`tel:${offices[0].phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2.5 text-sm text-foreground hover:text-gold">
                    <Phone className="h-4 w-4 text-gold" strokeWidth={1.75} />
                    {offices[0].phone}
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-5">
                  {agent.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="border border-foreground bg-beige px-2.5 py-1 text-xs font-medium text-navy"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                <AgentContactDialog agent={agent} />
              </div>
            </div>
          </div>
        </aside>

        <div className="flex flex-col gap-14">
          <section>
            <h2 className="font-heading text-2xl font-semibold text-navy">About {agent.name.split(" ")[0]}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{agent.bio}</p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3 border-2 border-foreground bg-card p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-ink">
                  <Award className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block font-heading text-lg font-semibold text-navy">
                    {agent.yearsExperience} years
                  </span>
                  <span className="block text-xs text-muted-foreground">Experience</span>
                </span>
              </div>
              <div className="flex items-center gap-3 border-2 border-foreground bg-card p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-ink">
                  <MapPin className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block font-heading text-lg font-semibold text-navy">
                    {listings.length}
                  </span>
                  <span className="block text-xs text-muted-foreground">Active Listings</span>
                </span>
              </div>
              <div className="flex items-center gap-3 border-2 border-foreground bg-card p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-ink">
                  <Globe2 className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block font-heading text-lg font-semibold text-navy">
                    {agent.languages.join(", ")}
                  </span>
                  <span className="block text-xs text-muted-foreground">Languages</span>
                </span>
              </div>
            </div>
          </section>

          <Reveal>
            <h2 className="font-heading text-2xl font-semibold text-navy">
              Why work with {agent.name.split(" ")[0]}
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <li className="flex items-start gap-3 border-2 border-foreground bg-card p-4">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span className="text-sm text-foreground">
                  {agent.yearsExperience}+ years focused specifically on{" "}
                  {agent.specialties.slice(0, 2).join(" and ").toLowerCase()}.
                </span>
              </li>
              <li className="flex items-start gap-3 border-2 border-foreground bg-card p-4">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span className="text-sm text-foreground">
                  {agent.rating.toFixed(1)}/5 average rating across {agent.reviewsCount} client
                  reviews.
                </span>
              </li>
              <li className="flex items-start gap-3 border-2 border-foreground bg-card p-4">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span className="text-sm text-foreground">
                  Responds personally, no hand-offs to an assistant or call center.
                </span>
              </li>
              <li className="flex items-start gap-3 border-2 border-foreground bg-card p-4">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span className="text-sm text-foreground">
                  Speaks {agent.languages.join(" and ")}, and knows the local lending and
                  inspection contacts worth trusting.
                </span>
              </li>
            </ul>
          </Reveal>

          {areasServed.length > 0 && (
            <Reveal>
              <h2 className="font-heading text-2xl font-semibold text-navy">Areas Served</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {areasServed.map((area) => (
                  <span
                    key={area}
                    className="border-2 border-foreground bg-card px-3 py-1.5 text-sm text-navy"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </Reveal>
          )}

          <Reveal>
            <h2 className="font-heading text-2xl font-semibold text-navy">
              Active Listings ({listings.length})
            </h2>
            {listings.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {listings.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">
                No active listings right now. Check back soon.
              </p>
            )}
          </Reveal>

          {reviews.length > 0 && (
            <Reveal>
              <h2 className="font-heading text-2xl font-semibold text-navy">Client Reviews</h2>
              <div className="mt-6 flex flex-wrap gap-6">
                {reviews.map((review) => (
                  <div key={review.id} className="w-full rounded-xl border border-border bg-card p-5 sm:w-[calc(50%-0.75rem)]">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${i < review.rating ? "fill-gold text-gold" : "text-border"}`}
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-sm text-foreground">&ldquo;{review.quote}&rdquo;</p>
                    <p className="mt-3 text-xs font-medium text-muted-foreground">{review.name}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </div>
  );
}
