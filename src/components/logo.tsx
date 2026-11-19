import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 group", className)}
      aria-label="Home Heaven, go to homepage"
    >
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-none text-sm font-heading font-bold tracking-tight shadow-[3px_3px_0_0_var(--gold)]",
          dark ? "bg-cream text-navy" : "bg-navy text-cream"
        )}
      >
        H
      </span>
      <span
        className={cn(
          "font-heading text-xl font-semibold tracking-tight leading-none",
          dark ? "text-cream" : "text-navy"
        )}
      >
        Home
        <span
          className={cn(
            "block text-[0.6rem] font-sans font-medium tracking-[0.25em] uppercase mt-0.5",
            dark ? "text-gold" : "text-gold-ink"
          )}
        >
          Heaven
        </span>
      </span>
    </Link>
  );
}
