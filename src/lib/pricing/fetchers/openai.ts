import { fetchPage } from "./_base";

export async function fetchOpenAI() {
  return fetchPage("https://openai.com/api/pricing/", "table, [class*='pricing'], [class*='table']");
}
