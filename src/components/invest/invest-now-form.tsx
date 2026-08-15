"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { InvestmentOpportunity } from "@/lib/types";
import { formatCurrency } from "@/lib/format";
import { useInvestments } from "@/lib/investments-context";

const investFormSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  phone: z.string().optional(),
  message: z.string().optional(),
});

type InvestFormValues = z.infer<typeof investFormSchema>;

export function InvestNowForm({
  opportunity,
  amount,
  shares,
  onSuccess,
}: {
  opportunity: InvestmentOpportunity;
  amount: number;
  shares: number;
  onSuccess?: () => void;
}) {
  const { addPledge } = useInvestments();
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InvestFormValues>({
    resolver: zodResolver(investFormSchema),
    defaultValues: {
      message: `I'd like to invest ${formatCurrency(amount)} (${shares} shares) in ${opportunity.title}. Please reach out to discuss funding and next steps.`,
    },
  });

  const onSubmit = async (values: InvestFormValues) => {
    setSubmitError(null);
    const res = await fetch("/api/invest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        opportunitySlug: opportunity.slug,
        amount,
      }),
    });
    if (!res.ok) {
      setSubmitError("Something went wrong sending your request. Please try again.");
      return;
    }
    addPledge({
      id: crypto.randomUUID(),
      opportunityId: opportunity.id,
      opportunitySlug: opportunity.slug,
      opportunityTitle: opportunity.title,
      amount,
      shares,
      name: values.name,
      email: values.email,
      phone: values.phone,
      message: values.message,
      submittedAt: new Date().toISOString(),
    });
    setSubmitted(true);
    onSuccess?.();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 border-2 border-foreground bg-card px-6 py-10 text-center">
        <CheckCircle2 className="h-8 w-8 text-gold" />
        <p className="font-heading text-lg font-semibold text-navy">Request submitted</p>
        <p className="text-sm text-muted-foreground">
          Our investment team will reach out by email within one business day to verify your
          details and walk through funding. No payment has been collected.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div className="border-2 border-foreground bg-beige px-4 py-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Shares</span>
          <span className="font-semibold text-navy">{shares}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Amount</span>
          <span className="font-semibold text-navy">{formatCurrency(amount)}</span>
        </div>
      </div>
      <div>
        <Label htmlFor="invest-name">Full name</Label>
        <Input id="invest-name" className="mt-1.5" aria-invalid={!!errors.name} {...register("name")} />
        {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
      </div>
      <div>
        <Label htmlFor="invest-email">Email</Label>
        <Input
          id="invest-email"
          type="email"
          className="mt-1.5"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
      </div>
      <div>
        <Label htmlFor="invest-phone">Phone (optional)</Label>
        <Input id="invest-phone" type="tel" className="mt-1.5" {...register("phone")} />
      </div>
      <div>
        <Label htmlFor="invest-message">Message</Label>
        <Textarea id="invest-message" rows={3} className="mt-1.5" {...register("message")} />
      </div>
      {submitError && <p className="text-sm text-destructive">{submitError}</p>}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 h-11 bg-navy text-cream hover:bg-navy-light"
      >
        {isSubmitting ? "Submitting..." : "Submit Investment Request"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        This submits an inquiry only. No payment is collected — our team will follow up by email
        to discuss payment and closing.
      </p>
    </form>
  );
}
