import { NewsletterForm } from "@/components/newsletter-form";

export function NewsletterCta() {
  return (
    <section className="container-site py-20 lg:py-28">
      <div className="relative overflow-hidden border-2 border-foreground bg-navy px-8 py-16 text-center shadow-brutal-lg sm:px-16">
        <div className="relative mx-auto max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Stay in the loop
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-cream sm:text-4xl">
            New listings before they hit the market
          </h2>
          <p className="mt-4 text-cream/70">
            Join our list for early access to new listings, price changes, and the
            occasional market note worth reading.
          </p>
          <NewsletterForm variant="dark" className="mx-auto mt-8 max-w-sm" />
        </div>
      </div>
    </section>
  );
}
