"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { newsletterSchema, type NewsletterValues } from "@/lib/schemas";

export function NewsletterForm({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = async (values: NewsletterValues) => {
    setSubmitError(null);
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      setSubmitError("Something went wrong. Please try again.");
      return;
    }
    setSubmitted(true);
    reset();
  };

  const dark = variant === "dark";

  if (submitted) {
    return (
      <div
        className={cn(
          "flex items-center gap-2 text-sm font-medium",
          dark ? "text-gold-light" : "text-navy",
          className
        )}
      >
        <CheckCircle2 className="h-4 w-4" />
        You&apos;re subscribed. Welcome aboard.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("", className)} noValidate>
      <div
        className={cn(
          "flex items-center gap-1 border-2 pl-4 pr-1 py-1 transition-colors",
          dark
            ? "border-cream bg-transparent focus-within:border-gold-light"
            : "border-foreground bg-background focus-within:border-gold"
        )}
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          placeholder="you@example.com"
          className={cn(
            "w-full min-w-0 bg-transparent py-1.5 text-sm outline-none placeholder:text-current/40",
            dark ? "text-cream placeholder:text-cream/40" : "text-foreground"
          )}
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          aria-label="Subscribe"
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center border-2 bg-gold text-navy transition-colors hover:bg-gold-light disabled:opacity-60",
            dark ? "border-cream" : "border-foreground"
          )}
        >
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
      {errors.email && (
        <p className={cn("mt-2 text-xs", dark ? "text-gold-light" : "text-destructive")}>
          {errors.email.message}
        </p>
      )}
      {submitError && (
        <p className={cn("mt-2 text-xs", dark ? "text-gold-light" : "text-destructive")}>
          {submitError}
        </p>
      )}
    </form>
  );
}
