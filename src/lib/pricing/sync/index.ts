import type { ParsedPlan, SyncJobResult, Plan } from "../types";
import { diffPlans, computeHash } from "../diff/engine";
import { createServiceClient } from "@/lib/supabase/client";

async function getFetcherAndParser(slug: string) {
  const fetcherModules: Record<string, () => Promise<{ html: string; url: string; status: number }>> = {
    openai: () => import("../fetchers/openai").then((m) => m.fetchOpenAI()),
    anthropic: () => import("../fetchers/anthropic").then((m) => m.fetchAnthropic()),
    gemini: () => import("../fetchers/gemini").then((m) => m.fetchGemini()),
    cursor: () => import("../fetchers/cursor").then((m) => m.fetchCursor()),
    windsurf: () => import("../fetchers/windsurf").then((m) => m.fetchWindsurf()),
    "github-copilot": () => import("../fetchers/copilot").then((m) => m.fetchCopilot()),
    replit: () => import("../fetchers/replit").then((m) => m.fetchReplit()),
    devin: () => import("../fetchers/devin").then((m) => m.fetchDevin()),
    perplexity: () => import("../fetchers/perplexity").then((m) => m.fetchPerplexity()),
    manus: () => import("../fetchers/manus").then((m) => m.fetchManus()),
  };

  const parserModules: Record<string, (html: string, url: string) => ParsedPlan[]> = {
    openai: (await import("../parsers/openai")).parseOpenAI,
    anthropic: (await import("../parsers/anthropic")).parseAnthropic,
    gemini: (await import("../parsers/gemini")).parseGemini,
    cursor: (await import("../parsers/cursor")).parseCursor,
    windsurf: (await import("../parsers/windsurf")).parseWindsurf,
    "github-copilot": (await import("../parsers/copilot")).parseCopilot,
    replit: (await import("../parsers/replit")).parseReplit,
    devin: (await import("../parsers/devin")).parseDevin,
    perplexity: (await import("../parsers/perplexity")).parsePerplexity,
    manus: (await import("../parsers/manus")).parseManus,
  };

  return {
    fetcher: fetcherModules[slug],
    parser: parserModules[slug],
  };
}

export async function syncProvider(slug: string): Promise<SyncJobResult> {
  const result: SyncJobResult = {
    providerSlug: slug,
    status: "failed",
    plansFound: 0,
    changesDetected: 0,
  };

  try {
    const { fetcher, parser } = await getFetcherAndParser(slug);
    if (!fetcher || !parser) {
      result.error = `No fetcher/parser for ${slug}`;
      return result;
    }

    const supabase = createServiceClient();

    const { data: provider } = await supabase
      .from("providers")
      .select("*")
      .eq("slug", slug)
      .single();

    if (!provider) {
      result.error = `Provider ${slug} not found`;
      return result;
    }

    const fetchResult = await fetcher();
    const parsedPlans = parser(fetchResult.html, fetchResult.url);

    result.plansFound = parsedPlans.length;

    let totalChanges = 0;

    for (const parsed of parsedPlans) {
      const parsedJson = parsed as unknown as Record<string, unknown>;
      const hash = computeHash(parsedJson);

      const { data: existingPlan } = await supabase
        .from("plans")
        .select("*")
        .eq("provider_id", provider.id)
        .eq("plan_name", parsed.planName)
        .maybeSingle();

      await supabase.from("price_snapshots").insert({
        provider_id: provider.id,
        plan_id: existingPlan?.id ?? null,
        source_url: parsed.sourceUrl,
        raw_text: fetchResult.html.substring(0, 50000),
        parsed_json: parsedJson,
        hash,
        fetch_method: "playwright",
        parser_version: "1.0",
        status: "success",
      });

      if (existingPlan) {
        const changes = diffPlans(existingPlan as Plan, parsedJson);
        totalChanges += changes.length;

        for (const change of changes) {
          await supabase.from("price_changes").insert({
            provider_id: provider.id,
            plan_id: existingPlan.id,
            field_name: change.fieldName,
            old_value: change.oldValue,
            new_value: change.newValue,
            change_type: change.changeType,
          });
        }

        await supabase
          .from("plans")
          .update({
            billing_type: parsed.billingType,
            monthly_price: parsed.monthlyPrice ?? null,
            yearly_price: parsed.yearlyPrice ?? null,
            seat_price_monthly: parsed.seatPriceMonthly ?? null,
            input_price_per_1m_tokens: parsed.inputPricePer1MTokens ?? null,
            output_price_per_1m_tokens: parsed.outputPricePer1MTokens ?? null,
            cached_input_price_per_1m_tokens: parsed.cachedInputPricePer1MTokens ?? null,
            included_credits: parsed.includedCredits ?? null,
            overage_price: parsed.overagePrice ?? null,
            overage_unit: parsed.overageUnit ?? null,
            confidence_score: parsed.confidenceScore,
            needs_review: parsed.confidenceScore < 0.80,
            last_verified_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })
          .eq("id", existingPlan.id);
      } else {
        await supabase.from("plans").insert({
          provider_id: provider.id,
          plan_name: parsed.planName,
          billing_type: parsed.billingType,
          monthly_price: parsed.monthlyPrice ?? null,
          yearly_price: parsed.yearlyPrice ?? null,
          seat_price_monthly: parsed.seatPriceMonthly ?? null,
          input_price_per_1m_tokens: parsed.inputPricePer1MTokens ?? null,
          output_price_per_1m_tokens: parsed.outputPricePer1MTokens ?? null,
          cached_input_price_per_1m_tokens: parsed.cachedInputPricePer1MTokens ?? null,
          included_credits: parsed.includedCredits ?? null,
          overage_price: parsed.overagePrice ?? null,
          overage_unit: parsed.overageUnit ?? null,
          official_source_url: parsed.sourceUrl,
          confidence_score: parsed.confidenceScore,
          needs_review: parsed.confidenceScore < 0.80,
          last_verified_at: new Date().toISOString(),
        });
      }
    }

    await supabase
      .from("providers")
      .update({ updated_at: new Date().toISOString() })
      .eq("id", provider.id);

    result.changesDetected = totalChanges;
    result.status = parsedPlans.length > 0 ? "success" : "partial";
  } catch (error) {
    result.error = error instanceof Error ? error.message : String(error);
    result.status = "failed";
  }

  return result;
}

export async function syncProviders(slugs: string[]): Promise<SyncJobResult[]> {
  const results: SyncJobResult[] = [];
  for (const slug of slugs) {
    const result = await syncProvider(slug);
    results.push(result);
  }
  return results;
}

export const ALL_PROVIDERS = [
  "openai",
  "anthropic",
  "gemini",
  "cursor",
  "windsurf",
  "github-copilot",
  "replit",
  "devin",
  "perplexity",
  "manus",
];

export const CRITICAL_PROVIDERS = [
  "openai",
  "anthropic",
  "gemini",
  "cursor",
  "windsurf",
];
