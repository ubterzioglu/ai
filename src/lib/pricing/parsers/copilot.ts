import * as cheerio from "cheerio";
import type { ParsedPlan } from "../types";

const KNOWN_PLANS = [
  { name: "Free", price: 0 },
  { name: "Pro", price: 19 },
  { name: "Pro+", price: 39 },
];

export function parseCopilot(html: string, sourceUrl: string): ParsedPlan[] {
  const $ = cheerio.load(html);
  const plans: ParsedPlan[] = [];

  const planElements = $("[class*='plan'], [class*='tier'], [class*='card'], [class*='pricing']");
  planElements.each((_, el) => {
    const text = $(el).text();
    for (const known of KNOWN_PLANS) {
      if (text.toLowerCase().includes(known.name.toLowerCase())) {
        const priceMatch = text.match(/\$(\d+)/);
        const price = priceMatch ? parseFloat(priceMatch[1]) : known.price;

        if (!plans.find((p) => p.planName === known.name)) {
          plans.push({
            providerSlug: "github-copilot",
            planName: known.name,
            billingType: "seat",
            monthlyPrice: price,
            seatPriceMonthly: price,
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
        providerSlug: "github-copilot",
        planName: known.name,
        billingType: "seat",
        monthlyPrice: known.price,
        seatPriceMonthly: known.price,
        sourceUrl,
        confidenceScore: 0.20,
      });
    }
  }

  return plans;
}
