import { fetchPage } from "./_base";

export async function fetchCursor() {
  return fetchPage("https://www.cursor.com/pricing", "[class*='pricing'], [class*='plan'], [class*='tier']");
}
