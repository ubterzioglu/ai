import { chromium, type Browser, type Page } from "playwright";

export type FetchResult = {
  html: string;
  url: string;
  status: number;
};

export async function fetchPage(url: string, waitFor?: string): Promise<FetchResult> {
  let browser: Browser | null = null;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    });
    const page: Page = await context.newPage();
    const response = await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });

    if (waitFor) {
      await page.waitForSelector(waitFor, { timeout: 10000 });
    }

    await page.waitForTimeout(1000);

    const html = await page.content();
    const finalUrl = page.url();
    const status = response?.status() ?? 0;

    return { html, url: finalUrl, status };
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
