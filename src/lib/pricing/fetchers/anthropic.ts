import { fetchPage } from "./_base";

export async function fetchAnthropic() {
  return fetchPage("https://www.anthropic.com/pricing", "table, [class*='pricing']");
}
