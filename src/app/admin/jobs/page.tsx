"use client";

import { useState } from "react";

export default function AdminJobsPage() {
  const [syncStatus, setSyncStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const triggerSync = async (endpoint: string, label: string) => {
    setLoading(true);
    setSyncStatus(`Running ${label}...`);
    try {
      const res = await fetch(endpoint, { method: "POST" });
      const data = await res.json();
      setSyncStatus(
        `${label} completed: ${data.results?.length ?? 0} providers processed. ` +
        `${data.results?.filter((r: { status: string }) => r.status === "success").length ?? 0} succeeded.`
      );
    } catch (err) {
      setSyncStatus(`Error: ${err instanceof Error ? err.message : "Unknown error"}`);
    }
    setLoading(false);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Sync Jobs</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <button
          onClick={() => triggerSync("/api/sync/full", "Full Sync")}
          disabled={loading}
          className="bg-white text-black font-medium py-3 px-4 rounded-xl hover:bg-neutral-200 disabled:opacity-50 transition-colors"
        >
          Full Sync (All 10)
        </button>
        <button
          onClick={() => triggerSync("/api/sync/critical", "Critical Sync")}
          disabled={loading}
          className="bg-blue-600 text-white font-medium py-3 px-4 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          Critical Sync (Top 5)
        </button>
        <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-4">
          <p className="text-sm text-neutral-400 mb-2">Single Provider</p>
          <div className="grid grid-cols-2 gap-2">
            {["openai", "anthropic", "gemini", "cursor", "windsurf"].map((slug) => (
              <button
                key={slug}
                onClick={() => triggerSync(`/api/sync/provider/${slug}`, slug)}
                disabled={loading}
                className="text-xs bg-neutral-800 text-neutral-300 py-1.5 px-2 rounded hover:bg-neutral-700 disabled:opacity-50 transition-colors"
              >
                {slug}
              </button>
            ))}
          </div>
        </div>
      </div>

      {syncStatus && (
        <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-4 text-sm text-white">
          {syncStatus}
        </div>
      )}
    </div>
  );
}
