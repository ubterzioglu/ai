import * as cheerio from "cheerio";
import type { ParsedPlan } from "../types";

export function parseDevin(html: string, sourceUrl: string): ParsedPlan[] {
  const $ = cheerio.load(html);
  const plans: ParsedPlan[] = [];

  const planElements = $("[class*='plan'], [class*='tier'], [class*='card'], [class*='pricing']");
  planElements.each((_, el) => {
    const text = $(el).text();

    const acuMatch = text.match(/ACU.*?[\$]?([\d.]+)/i);
    const priceMatch = text.match(/\$(\d+)/);
    const planNameMatch = text.match(/(Team|Enterprise|Starter|Pro)/i);

    if (acuMatch || priceMatch) {
      const planName = planNameMatch ? planNameMatch[1] : "Devin";

      if (!plans.find((p) => p.planName.toLowerCase() === planName.toLowerCase())) {
        plans.push({
          providerSlug: "devin",
          planName,
          billingType: "credit",
          monthlyPrice: priceMatch ? parseFloat(priceMatch[1]) : undefined,
          includedCredits: acuMatch ? parseFloat(acuMatch[1]) : undefined,
          sourceUrl,
          confidenceScore: acuMatch && priceMatch ? 0.95 : 0.55,
        });
      }
    }
  });

  if (plans.length === 0) {
    plans.push({
      providerSlug: "devin",
      planName: "Devin",
      billingType: "credit",
      sourceUrl,
      confidenceScore: 0.20,
    });
  }

  return plans;
}
