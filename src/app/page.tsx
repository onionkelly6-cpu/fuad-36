import { Hero } from "@/components/home/hero";
import { FeaturedListings } from "@/components/home/featured-listings";
import { CategoriesSection } from "@/components/home/categories-section";
import { InvestTeaser } from "@/components/home/invest-teaser";
import { StatsBar } from "@/components/home/stats-bar";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FeaturedAgents } from "@/components/home/featured-agents";
import { NewsletterCta } from "@/components/home/newsletter-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedListings />
      <CategoriesSection />
      <InvestTeaser />
      <StatsBar />
      <TestimonialsSection />
      <FeaturedAgents />
      <NewsletterCta />
    </>
  );
}
