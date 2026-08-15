"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { inquirySchema, type InquiryValues } from "@/lib/schemas";

export function InquiryForm({ defaultMessage = "" }: { defaultMessage?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { message: defaultMessage },
  });

  const onSubmit = async (values: InquiryValues) => {
    setSubmitError(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      setSubmitError("Something went wrong sending your message. Please try again.");
      return;
    }
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card px-6 py-10 text-center">
        <CheckCircle2 className="h-8 w-8 text-gold" />
        <p className="font-heading text-lg font-semibold text-navy">Message sent</p>
        <p className="text-sm text-muted-foreground">
          Thanks for reaching out. We&apos;ll follow up shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div>
        <Label htmlFor="inquiry-name">Full name</Label>
        <Input id="inquiry-name" className="mt-1.5" aria-invalid={!!errors.name} {...register("name")} />
        {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
      </div>
      <div>
        <Label htmlFor="inquiry-email">Email</Label>
        <Input
          id="inquiry-email"
          type="email"
          className="mt-1.5"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
      </div>
      <div>
        <Label htmlFor="inquiry-message">Message</Label>
        <Textarea
          id="inquiry-message"
          rows={4}
          className="mt-1.5"
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>}
      </div>
      {submitError && <p className="text-sm text-destructive">{submitError}</p>}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 h-11 bg-navy text-cream hover:bg-navy-light"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
