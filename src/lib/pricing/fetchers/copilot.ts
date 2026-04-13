import { fetchPage } from "./_base";

export async function fetchCopilot() {
  return fetchPage("https://github.com/features/copilot/plans", "[class*='pricing'], [class*='plan'], [class*='tier']");
}
