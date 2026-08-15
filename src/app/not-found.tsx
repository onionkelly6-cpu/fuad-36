import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-site flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-heading text-8xl font-semibold text-gold-ink sm:text-9xl">404</p>
      <h1 className="mt-4 font-heading text-3xl font-semibold text-navy sm:text-4xl">
        This address doesn&apos;t exist
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you&apos;re looking for may have been sold, moved, or never existed in
        the first place. Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild className="h-11 gap-2 bg-navy text-cream hover:bg-navy-light">
          <Link href="/">
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <Button asChild variant="outline" className="h-11 gap-2">
          <Link href="/listings">
            <Search className="h-4 w-4" />
            Browse Listings
          </Link>
        </Button>
      </div>
    </div>
  );
}
