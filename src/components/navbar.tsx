"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Menu } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useFavorites } from "@/lib/favorites-context";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Listings" },
  { href: "/invest", label: "Invest" },
  { href: "/agents", label: "Agents" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function isActive(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { favorites } = useFavorites();

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        transparent ? "bg-transparent" : "bg-background border-b-2 border-foreground"
      )}
    >
      <nav className="container-site flex h-20 items-center justify-between">
        <Logo dark={transparent} />

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = isActive(link.href, pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-200 hover:text-gold",
                  transparent ? "text-cream/90" : "text-foreground",
                  active && (transparent ? "text-gold" : "text-gold-ink")
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gold"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <motion.div whileTap={{ scale: 0.9 }}>
            <Link
              href="/favorites"
              className={cn(
                "relative inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors",
                transparent ? "text-cream hover:bg-white/10" : "text-foreground hover:bg-accent"
              )}
              aria-label={`Saved properties (${favorites.length})`}
            >
              <Heart className="h-5 w-5" strokeWidth={1.75} />
              {favorites.length > 0 && (
                <motion.span
                  key={favorites.length}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                  className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-navy"
                >
                  {favorites.length}
                </motion.span>
              )}
            </Link>
          </motion.div>
          <Button
            asChild
            className="bg-gold text-navy hover:bg-gold-light font-medium"
          >
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <button
              className={cn(
                "lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md",
                transparent ? "text-cream" : "text-foreground"
              )}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-cream text-navy w-[300px]">
            <SheetHeader>
              <SheetTitle>
                <Logo />
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-1 px-4 mt-4">
              {navLinks.map((link) => {
                const active = isActive(link.href, pathname);
                return (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-accent",
                        active && "bg-accent text-gold-ink"
                      )}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                );
              })}
              <SheetClose asChild>
                <Link
                  href="/favorites"
                  className="flex items-center justify-between rounded-md px-3 py-3 text-base font-medium hover:bg-accent transition-colors"
                >
                  <span>Saved Properties</span>
                  {favorites.length > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1.5 text-xs font-semibold text-navy">
                      {favorites.length}
                    </span>
                  )}
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Button asChild className="mt-4 bg-gold text-navy hover:bg-gold-light font-medium">
                  <Link href="/contact">Get in Touch</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
