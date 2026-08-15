import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function InvestmentDisclaimer({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 border-2 border-foreground bg-beige px-4 py-3.5 text-xs leading-relaxed text-navy",
        className
      )}
    >
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} />
      <p>
        Projected dividends, appreciation, and total returns shown here are illustrative
        estimates based on the assumptions stated for each offering, not guarantees. Real estate
        investments are illiquid and involve risk, including loss of principal. Submitting an
        investment request does not move any funds or create a binding commitment — a member of
        our investment team will follow up by email to verify accreditation where required and
        walk through funding and closing.
      </p>
    </div>
  );
}
