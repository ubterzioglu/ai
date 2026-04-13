import * as cheerio from "cheerio";
import type { ParsedPlan } from "../types";

const KNOWN_PLANS = [
  { name: "Free", price: 0 },
  { name: "Replit Core", price: 25 },
  { name: "Teams", price: 40 },
];

export function parseReplit(html: string, sourceUrl: string): ParsedPlan[] {
  const $ = cheerio.load(html);
  const plans: ParsedPlan[] = [];

  const planElements = $("[class*='plan'], [class*='tier'], [class*='card'], [class*='pricing']");
  planElements.each((_, el) => {
    const text = $(el).text();
    for (const known of KNOWN_PLANS) {
      if (text.toLowerCase().includes(known.name.toLowerCase())) {
        const priceMatch = text.match(/\$(\d+)/);
        const price = priceMatch ? parseFloat(priceMatch[1]) : known.price;

        const creditsMatch = text.match(/(\d[\d,]*)\s*credits/i);
        const credits = creditsMatch ? parseFloat(creditsMatch[1].replace(/,/g, "")) : undefined;

        if (!plans.find((p) => p.planName === known.name)) {
          plans.push({
            providerSlug: "replit",
            planName: known.name,
            billingType: "hybrid",
            monthlyPrice: price,
            includedCredits: credits,
            sourceUrl,
            confidenceScore: priceMatch ? 0.95 : 0.55,
          });
        }
      }
    }
  });

  if (plans.length === 0) {
    for (const known of KNOWN_PLANS) {
      plans.push({
        providerSlug: "replit",
        planName: known.name,
        billingType: "hybrid",
        monthlyPrice: known.price,
        sourceUrl,
        confidenceScore: 0.20,
      });
    }
  }

  return plans;
}
