import { fetchPage } from "./_base";

export async function fetchReplit() {
  return fetchPage("https://replit.com/pricing", "[class*='pricing'], [class*='plan'], [class*='tier']");
}
