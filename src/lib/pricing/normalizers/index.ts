import type { ParsedPlan } from "../types";

export function computeConfidence(
  parsed: ParsedPlan,
  sourceKind: "official" | "docs" | "help"
): number {
  const requiredFields = [
    parsed.monthlyPrice,
    parsed.inputPricePer1MTokens,
    parsed.outputPricePer1MTokens,
    parsed.includedCredits,
  ];
  const filledRequired = requiredFields.filter((f) => f !== undefined && f !== null).length;
  const ratio = filledRequired / requiredFields.length;

  if (sourceKind === "official" && ratio >= 0.75) return 0.95;
  if (sourceKind === "official" && ratio >= 0.5) return 0.80;
  if ((sourceKind === "docs" || sourceKind === "help") && ratio >= 0.75) return 0.80;
  if (ratio >= 0.25) return 0.55;
  return 0.20;
}

export function needsReview(confidenceScore: number): boolean {
  return confidenceScore < 0.80;
}

export function normalizePlan(
  raw: Record<string, unknown>,
  providerSlug: string,
  sourceUrl: string,
  sourceKind: "official" | "docs" | "help" = "official"
): ParsedPlan {
  const plan: ParsedPlan = {
    providerSlug,
    planName: String(raw.planName ?? "Unknown"),
    billingType: (raw.billingType as ParsedPlan["billingType"]) ?? "subscription",
    monthlyPrice: raw.monthlyPrice != null ? Number(raw.monthlyPrice) : undefined,
    yearlyPrice: raw.yearlyPrice != null ? Number(raw.yearlyPrice) : undefined,
    seatPriceMonthly: raw.seatPriceMonthly != null ? Number(raw.seatPriceMonthly) : undefined,
    inputPricePer1MTokens:
      raw.inputPricePer1MTokens != null ? Number(raw.inputPricePer1MTokens) : undefined,
    outputPricePer1MTokens:
      raw.outputPricePer1MTokens != null ? Number(raw.outputPricePer1MTokens) : undefined,
    cachedInputPricePer1MTokens:
      raw.cachedInputPricePer1MTokens != null
        ? Number(raw.cachedInputPricePer1MTokens)
        : undefined,
    batchInputPricePer1MTokens:
      raw.batchInputPricePer1MTokens != null ? Number(raw.batchInputPricePer1MTokens) : undefined,
    batchOutputPricePer1MTokens:
      raw.batchOutputPricePer1MTokens != null
        ? Number(raw.batchOutputPricePer1MTokens)
        : undefined,
    includedCredits: raw.includedCredits != null ? Number(raw.includedCredits) : undefined,
    overagePrice: raw.overagePrice != null ? Number(raw.overagePrice) : undefined,
    overageUnit: raw.overageUnit != null ? String(raw.overageUnit) : undefined,
    sourceUrl,
    confidenceScore: 0,
  };

  plan.confidenceScore = computeConfidence(plan, sourceKind);
  return plan;
}
