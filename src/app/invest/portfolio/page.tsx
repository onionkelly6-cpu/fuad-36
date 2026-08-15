import type { Metadata } from "next";
import { InvestmentPortfolioClient } from "@/components/invest/investment-portfolio-client";

export const metadata: Metadata = {
  title: "Your Investment Requests",
  description: "Investment requests you've submitted, stored on this device.",
};

export default function InvestmentPortfolioPage() {
  return <InvestmentPortfolioClient />;
}
