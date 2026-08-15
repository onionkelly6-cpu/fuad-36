"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="Previous page"
        className="flex h-9 w-9 items-center justify-center border-2 border-foreground text-navy transition-colors hover:bg-gold hover:text-navy disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" />
      </motion.button>

      {pages.map((p) => (
        <motion.button
          key={p}
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => onPageChange(p)}
          aria-current={p === page ? "page" : undefined}
          className={cn(
            "relative flex h-9 w-9 items-center justify-center border-2 border-transparent text-sm font-medium transition-colors",
            p === page ? "text-cream" : "text-foreground hover:border-foreground hover:bg-muted"
          )}
        >
          {p === page && (
            <motion.span
              layoutId="pagination-active-pill"
              className="absolute inset-0 border-2 border-foreground bg-navy"
              transition={{ type: "spring", stiffness: 500, damping: 34 }}
            />
          )}
          <span className="relative z-10">{p}</span>
        </motion.button>
      ))}

      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        aria-label="Next page"
        className="flex h-9 w-9 items-center justify-center border-2 border-foreground text-navy transition-colors hover:bg-gold hover:text-navy disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4" />
      </motion.button>
    </nav>
  );
}
