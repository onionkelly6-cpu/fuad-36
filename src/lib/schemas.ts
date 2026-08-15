import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

export type InquiryValues = z.infer<typeof inquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const investSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  phone: z.string().optional(),
  opportunitySlug: z.string().min(1),
  amount: z.number().min(1, "Enter an investment amount"),
  message: z.string().optional(),
});

export type InvestValues = z.infer<typeof investSchema>;
