import * as cheerio from "cheerio";
import type { ParsedPlan } from "../types";

const KNOWN_PLANS = [
  { name: "Hobby", price: 0 },
  { name: "Pro", price: 20 },
  { name: "Pro+", price: 40 },
  { name: "Ultra", price: 200 },
];

export function parseCursor(html: string, sourceUrl: string): ParsedPlan[] {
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
            providerSlug: "cursor",
            planName: known.name,
            billingType: "subscription",
            monthlyPrice: price,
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
        providerSlug: "cursor",
        planName: known.name,
        billingType: "subscription",
        monthlyPrice: known.price,
        sourceUrl,
        confidenceScore: 0.20,
      });
    }
  }

  return plans;
}
