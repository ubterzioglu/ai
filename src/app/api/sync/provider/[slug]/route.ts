import { NextResponse } from "next/server";
import { syncProvider } from "@/lib/pricing/sync";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  try {
    const result = await syncProvider(slug);
    return NextResponse.json({
      timestamp: new Date().toISOString(),
      results: [result],
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Sync failed" },
      { status: 500 }
    );
  }
}
