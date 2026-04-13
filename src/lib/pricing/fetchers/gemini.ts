import { fetchPage } from "./_base";

export async function fetchGemini() {
  return fetchPage("https://ai.google.dev/pricing", "table, [class*='pricing'], [class*='card']");
}
