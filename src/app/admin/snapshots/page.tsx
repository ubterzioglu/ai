"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";
import type { PriceSnapshot } from "@/lib/pricing/types";

export default function AdminSnapshotsPage() {
  const [snapshots, setSnapshots] = useState<(PriceSnapshot & { providers?: { name: string } })[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSnapshot, setSelectedSnapshot] = useState<(PriceSnapshot & { providers?: { name: string } }) | null>(null);

  useEffect(() => {
    const loadSnapshots = async () => {
      const { data } = await supabase
        .from("price_snapshots")
        .select("*, providers(name)")
        .order("fetched_at", { ascending: false })
        .limit(100);
      setSnapshots(data ?? []);
      setLoading(false);
    };
    loadSnapshots();
  }, []);

  if (loading) {
    return <div className="text-neutral-500 py-8 text-center">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Snapshots</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="space-y-2 max-h-[70vh] overflow-y-auto">
            {snapshots.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSnapshot(s)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  selectedSnapshot?.id === s.id
                    ? "border-blue-500 bg-blue-950/20"
                    : "border-neutral-800 bg-neutral-900/50 hover:border-neutral-600"
                }`}
              >
                <p className="text-sm text-white font-medium">
                  {s.providers?.name ?? "Unknown"}
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  {new Date(s.fetched_at).toLocaleString()} &middot; {s.status}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          {selectedSnapshot ? (
            <div className="space-y-4">
              <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-4">
                <h3 className="text-sm font-medium text-neutral-400 mb-2">Parsed JSON</h3>
                <pre className="text-xs text-green-300 bg-neutral-950 p-3 rounded-lg overflow-auto max-h-64">
                  {JSON.stringify(selectedSnapshot.parsed_json, null, 2)}
                </pre>
              </div>
              <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-4">
                <h3 className="text-sm font-medium text-neutral-400 mb-2">Raw HTML (truncated)</h3>
                <pre className="text-xs text-neutral-300 bg-neutral-950 p-3 rounded-lg overflow-auto max-h-64">
                  {selectedSnapshot.raw_text?.substring(0, 5000) ?? "No raw data"}
                </pre>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-neutral-500">
              Select a snapshot to view details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
