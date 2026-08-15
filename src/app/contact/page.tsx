import type { Metadata } from "next";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { offices } from "@/lib/data/offices";
import { InquiryForm } from "@/components/inquiry-form";
import { ContactHero } from "@/components/contact/contact-hero";
import { FaqSection } from "@/components/contact/faq-section";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Chesterfield Homes. Visit our Crosby office, or send a message and an agent will follow up shortly.",
};

export default function ContactPage() {
  return (
    <div>
      <ContactHero />

      <div className="container-site pb-14 pt-24 lg:pb-20 lg:pt-28" id="offices">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[1fr_420px]">
          <div className="flex flex-col gap-10">
            <Reveal className="border-2 border-foreground bg-card p-6 shadow-brutal-sm sm:p-8">
              <h2 className="font-heading text-2xl font-semibold text-navy">Send a Message</h2>
              <div className="mt-6">
                <InquiryForm />
              </div>
            </Reveal>

            <FaqSection />
          </div>

          <div className="flex flex-col gap-8">
            {offices.map((office, i) => (
              <Reveal key={office.id} delay={i * 0.1} className="border-2 border-foreground bg-card p-6 shadow-brutal-sm">
                <h2 className="font-heading text-lg font-semibold text-navy">{office.name}</h2>

                <div className="mt-4 flex flex-col gap-2.5 text-sm text-foreground">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 hover:text-gold"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                    {office.address}
                  </a>
                  <a href={`mailto:${office.email}`} className="flex items-center gap-2.5 hover:text-gold">
                    <Mail className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                    {office.email}
                  </a>
                  <a
                    href={`tel:${office.phone.replace(/[^\d+]/g, "")}`}
                    className="flex items-center gap-2.5 hover:text-gold"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                    {office.phone}
                    <span className="text-xs text-muted-foreground">(Main)</span>
                  </a>
                  <a
                    href="tel:+12133975692"
                    className="flex items-center gap-2.5 hover:text-gold"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                    +1 (213) 397-5692
                    <span className="text-xs text-muted-foreground">(Investments)</span>
                  </a>
                </div>

                <div className="mt-4 flex items-start gap-2.5 border-t border-border pt-4 text-sm text-muted-foreground">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                  <div className="flex flex-col gap-1">
                    {office.hours.map((h) => (
                      <div key={h.days} className="flex justify-between gap-6">
                        <span>{h.days}</span>
                        <span className="text-navy">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative mt-5 h-32 overflow-hidden border-2 border-foreground bg-beige">
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-40"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(17,17,17,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.1) 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
                    <MapPin className="h-7 w-7 text-gold drop-shadow-md" fill="currentColor" strokeWidth={1.5} stroke="var(--navy)" />
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-2 right-2 flex items-center gap-1.5 border-2 border-foreground bg-navy px-2.5 py-1 text-[11px] font-medium text-cream hover:bg-navy-light"
                  >
                    <Navigation className="h-3 w-3" />
                    Directions
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
