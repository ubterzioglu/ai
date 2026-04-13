"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { PlanTable } from "@/components/PlanTable";
import type { Provider, Plan } from "@/lib/pricing/types";

export default function ComparePage() {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [planMap, setPlanMap] = useState<Record<string, Plan[]>>({});
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Provider[]>([]);

  const searchProviders = async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }
    const { data } = await supabase
      .from("providers")
      .select("*")
      .ilike("name", `%${query}%`)
      .limit(5);
    setSearchResults(data ?? []);
  };

  const addProvider = async (slug: string) => {
    if (selectedSlugs.includes(slug) || selectedSlugs.length >= 4) return;
    setLoading(true);
    const newSlugs = [...selectedSlugs, slug];
    setSelectedSlugs(newSlugs);
    setSearchQuery("");
    setSearchResults([]);

    const { data: prov } = await supabase
      .from("providers")
      .select("*")
      .eq("slug", slug)
      .single();
    if (prov) {
      setProviders((prev) => [...prev, prov]);
      const { data: plans } = await supabase
        .from("plans")
        .select("*")
        .eq("provider_id", prov.id);
      setPlanMap((prev) => ({ ...prev, [slug]: plans ?? [] }));
    }
    setLoading(false);
  };

  const removeProvider = (slug: string) => {
    setSelectedSlugs((prev) => prev.filter((s) => s !== slug));
    setProviders((prev) => prev.filter((p) => p.slug !== slug));
    setPlanMap((prev) => {
      const next = { ...prev };
      delete next[slug];
      return next;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-white mb-2">Compare Providers</h1>
      <p className="text-neutral-400 mb-8">Select 2-4 providers to compare side by side.</p>

      <div className="mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => searchProviders(e.target.value)}
          placeholder="Search providers to add..."
          className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2.5 text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600 text-sm"
        />
        {searchResults.length > 0 && (
          <div className="mt-2 max-w-md bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
            {searchResults
              .filter((p) => !selectedSlugs.includes(p.slug))
              .map((p) => (
                <button
                  key={p.id}
                  onClick={() => addProvider(p.slug)}
                  className="w-full text-left px-4 py-2.5 text-sm text-white hover:bg-neutral-800 transition-colors"
                >
                  {p.name}{" "}
                  <span className="text-neutral-500 text-xs">({p.category})</span>
                </button>
              ))}
          </div>
        )}
      </div>

      <div className="flex gap-2 mb-8">
        {providers.map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-1.5 text-sm"
          >
            <span className="text-white">{p.name}</span>
            <button
              onClick={() => removeProvider(p.slug)}
              className="text-neutral-500 hover:text-red-400"
            >
              &times;
            </button>
          </div>
        ))}
      </div>

      {selectedSlugs.length === 0 && (
        <div className="text-center py-12 text-neutral-500">
          Search and select providers above to compare.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {providers.map((p) => (
          <div key={p.id} className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-4">
              {p.logo_url && (
                <img
                  src={p.logo_url}
                  alt={p.name}
                  className="w-6 h-6 rounded"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              )}
              <h3 className="font-semibold text-white">{p.name}</h3>
            </div>
            <PlanTable plans={planMap[p.slug] ?? []} />
          </div>
        ))}
      </div>

      {loading && (
        <div className="text-center py-4 text-neutral-500 text-sm">Loading...</div>
      )}
    </div>
  );
}
