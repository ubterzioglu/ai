import { NextResponse } from "next/server";
import { syncProviders, ALL_PROVIDERS } from "@/lib/pricing/sync";

export async function POST() {
  try {
    const results = await syncProviders(ALL_PROVIDERS);
    return NextResponse.json({
      timestamp: new Date().toISOString(),
      results,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Sync failed" },
      { status: 500 }
    );
  }
}
