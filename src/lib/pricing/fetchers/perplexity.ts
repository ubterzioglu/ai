import { fetchPage } from "./_base";

export async function fetchPerplexity() {
  return fetchPage("https://www.perplexity.ai/pricing", "[class*='pricing'], [class*='plan'], [class*='tier']");
}
