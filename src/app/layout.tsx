import type { Metadata } from "next";
import { Inter, Space_Grotesk, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FavoritesProvider } from "@/lib/favorites-context";
import { InvestmentsProvider } from "@/lib/investments-context";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { offices } from "@/lib/data/offices";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chesterfield Homes | Distinctive Homes, Trusted Guidance",
    template: "%s | Chesterfield Homes",
  },
  description:
    "Chesterfield Homes connects discerning buyers and sellers with distinctive properties across the region. Browse curated listings, work with award-winning agents, and find your next home.",
  keywords: [
    "real estate",
    "homes for sale",
    "luxury real estate",
    "real estate agents",
    "property listings",
    "real estate investing",
    "property dividends",
  ],
  openGraph: {
    title: "Chesterfield Homes | Distinctive Homes, Trusted Guidance",
    description:
      "Curated listings and award-winning agents. Find your next home with Chesterfield Homes.",
    url: siteUrl,
    siteName: "Chesterfield Homes",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chesterfield Homes | Distinctive Homes, Trusted Guidance",
    description:
      "Curated listings and award-winning agents. Find your next home with Chesterfield Homes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const office = offices[0];
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${siteUrl}/#organization`,
    name: "Chesterfield Homes",
    url: siteUrl,
    email: office.email,
    telephone: office.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address.split(",")[0],
      addressLocality: "Crosby",
      addressRegion: "MN",
      postalCode: "56441",
      addressCountry: "US",
    },
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <JsonLd data={organizationJsonLd} />
        <TooltipProvider delayDuration={150}>
          <FavoritesProvider>
            <InvestmentsProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </InvestmentsProvider>
          </FavoritesProvider>
        </TooltipProvider>
        <Analytics />
      </body>
    </html>
  );
}
