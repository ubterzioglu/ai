import * as cheerio from "cheerio";
import type { ParsedPlan } from "../types";

export function parseGemini(html: string, sourceUrl: string): ParsedPlan[] {
  const $ = cheerio.load(html);
  const plans: ParsedPlan[] = [];

  $("table tbody tr, [class*='pricing'] tr").each((_, row) => {
    const cells = $(row).find("td");
    if (cells.length >= 3) {
      const modelText = $(cells[0]).text().trim();
      const inputText = $(cells[1]).text().trim();
      const outputText = $(cells[2]).text().trim();

      const inputPrice = parseFloat(inputText.replace(/[^0-9.]/g, ""));
      const outputPrice = parseFloat(outputText.replace(/[^0-9.]/g, ""));

      if (modelText && !isNaN(inputPrice) && inputPrice > 0) {
        plans.push({
          providerSlug: "gemini",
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

  if (plans.length === 0) {
    $("div, section, p, li").each((_, el) => {
      const text = $(el).text();
      const geminiMatch = text.match(/Gemini\s+(?:1\.5|2\.0|2\.5|Ultra|Pro|Flash)[\w\s.]*/i);
      if (geminiMatch) {
        const inputMatch = text.match(/input.*?[\$]?([\d.]+)/i);
        const outputMatch = text.match(/output.*?[\$]?([\d.]+)/i);
        if (inputMatch || outputMatch) {
          plans.push({
            providerSlug: "gemini",
            planName: geminiMatch[0].trim(),
            billingType: "token",
            inputPricePer1MTokens: inputMatch ? parseFloat(inputMatch[1]) : undefined,
            outputPricePer1MTokens: outputMatch ? parseFloat(outputMatch[1]) : undefined,
            sourceUrl,
            confidenceScore: 0.55,
          });
        }
      }
    });
  }

  if (plans.length === 0) {
    plans.push({
      providerSlug: "gemini",
      planName: "Gemini API",
      billingType: "token",
      sourceUrl,
      confidenceScore: 0.20,
    });
  }

  return plans;
}
