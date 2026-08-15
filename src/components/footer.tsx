import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { NewsletterForm } from "@/components/newsletter-form";
import { Separator } from "@/components/ui/separator";
import { FacebookIcon, InstagramIcon, LinkedinIcon, XIcon } from "@/components/social-icons";
import { offices } from "@/lib/data/offices";

const office = offices[0];

const sitemap = {
  Explore: [
    { href: "/listings", label: "All Listings" },
    { href: "/listings?type=house", label: "Houses" },
    { href: "/listings?type=condo", label: "Condos" },
    { href: "/listings?type=commercial", label: "Commercial" },
  ],
  Invest: [
    { href: "/invest", label: "Open Offerings" },
    { href: "/invest/portfolio", label: "My Investment Requests" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/agents", label: "Our Agents" },
    { href: "/contact", label: "Contact" },
    { href: "/favorites", label: "Saved Properties" },
  ],
};

const socials = [
  { href: "#", label: "Facebook", icon: FacebookIcon },
  { href: "#", label: "Instagram", icon: InstagramIcon },
  { href: "#", label: "Twitter", icon: XIcon },
  { href: "#", label: "LinkedIn", icon: LinkedinIcon },
];

export function Footer() {
  return (
    <footer className="bg-navy text-cream/80">
      <div className="container-site py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_0.9fr_0.9fr_0.9fr_1.3fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
              Distinctive homes and trusted guidance since 2011. Chesterfield Homes pairs
              deep local knowledge with a genuinely patient approach to buying and selling.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(sitemap).map(([section, links]) => (
            <nav key={section} aria-label={section}>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
                {section}
              </h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/70 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Stay Updated
            </h3>
            <p className="mt-4 text-sm text-cream/70">
              New listings and market notes, once or twice a month. No noise.
            </p>
            <NewsletterForm variant="dark" className="mt-4" />

            <ul className="mt-6 space-y-2.5 text-sm text-cream/70">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                {office.address}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                <a href={`mailto:${office.email}`} className="hover:text-cream">
                  {office.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                <a href={`tel:${office.phone.replace(/[^\d+]/g, "")}`} className="hover:text-cream">
                  {office.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-cream/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-cream/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Chesterfield Homes. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-cream/80">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cream/80">
              Terms of Service
            </Link>
            <Link href="/fair-housing" className="hover:text-cream/80">
              Fair Housing
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
