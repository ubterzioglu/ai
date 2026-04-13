import { fetchPage } from "./_base";

export async function fetchManus() {
  return fetchPage("https://manus.ai/pricing", "[class*='pricing'], [class*='plan'], [class*='tier']");
}
