import * as cheerio from "cheerio";
import type { ParsedPlan } from "../types";

export function parseOpenAI(html: string, sourceUrl: string): ParsedPlan[] {
  const $ = cheerio.load(html);
  const plans: ParsedPlan[] = [];

  $("table tbody tr, [class*='pricing'] tr, [class*='table'] tr").each((_, row) => {
    const cells = $(row).find("td");
    if (cells.length >= 3) {
      const modelText = $(cells[0]).text().trim();
      const inputText = $(cells[1]).text().trim();
      const outputText = $(cells[2]).text().trim();

      const inputPrice = parseFloat(inputText.replace(/[^0-9.]/g, ""));
      const outputPrice = parseFloat(outputText.replace(/[^0-9.]/g, ""));

      if (modelText && !isNaN(inputPrice) && inputPrice > 0) {
        plans.push({
          providerSlug: "openai",
          planName: modelText,
          billingType: "token",
          inputPricePer1MTokens: inputPrice,
          outputPricePer1MTokens: isNaN(outputPrice) ? undefined : outputPrice,
          sourceUrl,
          confidenceScore: 0.95,
        });
      }
    }
  });

  $("div, p, span, li").each((_, el) => {
    const text = $(el).text();
    const cachedMatch = text.match(/cached.*?input.*?[\$]?([\d.]+)/i);
    if (cachedMatch && plans.length > 0) {
      const cachedPrice = parseFloat(cachedMatch[1]);
      if (!isNaN(cachedPrice)) {
        const lastPlan = plans[plans.length - 1];
        if (!lastPlan.cachedInputPricePer1MTokens) {
          lastPlan.cachedInputPricePer1MTokens = cachedPrice;
        }
      }
    }
  });

  if (plans.length === 0) {
    plans.push({
      providerSlug: "openai",
      planName: "OpenAI API",
      billingType: "token",
      sourceUrl,
      confidenceScore: 0.20,
    });
  }

  return plans;
}
