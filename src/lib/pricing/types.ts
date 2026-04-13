export type BillingType = "subscription" | "seat" | "token" | "credit" | "hybrid";

export type Provider = {
  id: string;
  name: string;
  slug: string;
  category: string;
  website_url: string | null;
  pricing_url: string | null;
  docs_url: string | null;
  help_url: string | null;
  logo_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type Plan = {
  id: string;
  provider_id: string;
  plan_name: string;
  billing_type: BillingType;
  currency: string;
  monthly_price: number | null;
  yearly_price: number | null;
  seat_price_monthly: number | null;
  input_price_per_1m_tokens: number | null;
  output_price_per_1m_tokens: number | null;
  cached_input_price_per_1m_tokens: number | null;
  batch_input_price_per_1m_tokens: number | null;
  batch_output_price_per_1m_tokens: number | null;
  included_credits: number | null;
  overage_price: number | null;
  overage_unit: string | null;
  official_source_url: string | null;
  source_kind: string | null;
  last_verified_at: string | null;
  confidence_score: number | null;
  needs_review: boolean;
  created_at: string;
  updated_at: string;
};

export type PriceSnapshot = {
  id: string;
  provider_id: string | null;
  plan_id: string | null;
  fetched_at: string;
  source_url: string | null;
  raw_text: string | null;
  raw_json: Record<string, unknown> | null;
  parsed_json: Record<string, unknown> | null;
  parser_version: string | null;
  fetch_method: string | null;
  hash: string | null;
  status: string | null;
};

export type PriceChange = {
  id: string;
  provider_id: string | null;
  plan_id: string | null;
  changed_at: string;
  field_name: string | null;
  old_value: string | null;
  new_value: string | null;
  change_type: string | null;
};

export type ParsedPlan = {
  providerSlug: string;
  planName: string;
  billingType: BillingType;
  monthlyPrice?: number;
  yearlyPrice?: number;
  seatPriceMonthly?: number;
  inputPricePer1MTokens?: number;
  outputPricePer1MTokens?: number;
  cachedInputPricePer1MTokens?: number;
  batchInputPricePer1MTokens?: number;
  batchOutputPricePer1MTokens?: number;
  includedCredits?: number;
  overagePrice?: number;
  overageUnit?: string;
  sourceUrl: string;
  confidenceScore: number;
};

export type SyncJobResult = {
  providerSlug: string;
  status: "success" | "partial" | "failed";
  plansFound: number;
  changesDetected: number;
  error?: string;
};

export type SyncResponse = {
  timestamp: string;
  results: SyncJobResult[];
};
