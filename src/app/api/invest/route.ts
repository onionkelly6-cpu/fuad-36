import { NextResponse } from "next/server";
import { investSchema } from "@/lib/schemas";
import { sendNotificationEmail } from "@/lib/email";
import { getInvestmentBySlug } from "@/lib/data/investments";
import { projectInvestmentReturn, minInvestmentAmount } from "@/lib/investment-math";
import { formatCurrency } from "@/lib/format";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = investSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  const { name, email, phone, opportunitySlug, amount, message } = parsed.data;

  const opportunity = getInvestmentBySlug(opportunitySlug);
  if (!opportunity) {
    return NextResponse.json({ error: "Investment opportunity not found" }, { status: 404 });
  }

  const minAmount = minInvestmentAmount(opportunity);
  if (amount < minAmount) {
    return NextResponse.json(
      { error: `Amount is below the ${formatCurrency(minAmount)} minimum` },
      { status: 400 }
    );
  }

  const projection = projectInvestmentReturn(opportunity, amount);
  if (projection.shares < 1) {
    return NextResponse.json({ error: "Amount is below one share" }, { status: 400 });
  }

  const lines = [
    `New investment interest: ${opportunity.title}`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    "",
    `Requested amount: ${formatCurrency(amount)}`,
    `Shares at ${formatCurrency(opportunity.pricePerShare)}/share: ${projection.shares}`,
    `Actual amount invested: ${formatCurrency(projection.amountInvested)}`,
    `Projected annual dividend: ${formatCurrency(projection.annualDividend)} (${opportunity.annualDividendYieldPct}%/yr, paid ${opportunity.payoutFrequency.toLowerCase()})`,
    `Projected total profit over ${opportunity.holdPeriodYears}-year hold: ${formatCurrency(projection.totalProfit)} (${projection.totalReturnPct.toFixed(1)}% total return)`,
    "",
    message ? `Message:\n${message}` : null,
    "",
    "This request did not collect payment. Follow up to walk through funding and next steps.",
  ].filter((line): line is string => line !== null);

  try {
    await sendNotificationEmail({
      subject: `Investment interest: ${opportunity.title} (${formatCurrency(amount)})`,
      text: lines.join("\n"),
      replyTo: email,
    });
  } catch (error) {
    console.error("Investment inquiry email failed:", error);
    return NextResponse.json({ error: "Failed to send request" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, shares: projection.shares, amountInvested: projection.amountInvested });
}
