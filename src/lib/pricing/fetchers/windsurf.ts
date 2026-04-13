import { fetchPage } from "./_base";

export async function fetchWindsurf() {
  return fetchPage("https://windsurf.com/pricing", "[class*='pricing'], [class*='plan'], [class*='tier']");
}
