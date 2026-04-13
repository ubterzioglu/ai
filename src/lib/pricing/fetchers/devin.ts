import { fetchPage } from "./_base";

export async function fetchDevin() {
  return fetchPage("https://devin.ai/pricing", "[class*='pricing'], [class*='plan'], [class*='tier']");
}
