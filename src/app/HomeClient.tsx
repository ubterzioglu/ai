"use client";

import { useState } from "react";
import { ProviderCard } from "@/components/ProviderCard";
import { SearchBar } from "@/components/SearchBar";
import { FilterTabs } from "@/components/FilterTabs";
import { ChangeBadge } from "@/components/ChangeBadge";
import type { Provider, Plan, PriceChange } from "@/lib/pricing/types";

type ProviderWithExtras = Provider & {
  plans: Plan[];
  latestChange: PriceChange | null;
};

type Props = {
  providers: ProviderWithExtras[];
  recentChanges: PriceChange[];
};

const CATEGORIES = ["all", "subscription", "token", "credit", "seat", "hybrid"];

export function HomeClient({ providers, recentChanges }: Props) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = providers.filter((p) => {
    const matchesSearch =
      search === "" ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.slug.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">AI Agent Pricing</h1>
        <p className="text-neutral-400">
          Real-time pricing data for AI agents, coding assistants, and API providers.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <SearchBar onSearch={setSearch} />
        </div>
      </div>

      <div className="mb-8">
        <FilterTabs categories={CATEGORIES} active={category} onSelect={setCategory} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((provider) => (
          <ProviderCard key={provider.id} provider={provider} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-neutral-500">
          No providers found matching your criteria.
        </div>
      )}

      {recentChanges.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold text-white mb-4">Latest Price Changes</h2>
          <div className="space-y-2">
            {recentChanges.slice(0, 10).map((change) => (
              <div
                key={change.id}
                className="flex items-center justify-between p-3 bg-neutral-900/50 border border-neutral-800 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <ChangeBadge changeType={change.change_type} />
                  <span className="text-sm text-neutral-300">{change.field_name}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-neutral-500">{change.old_value ?? "—"}</span>
                  <span className="text-neutral-600">&rarr;</span>
                  <span className="text-white">{change.new_value ?? "—"}</span>
                  <span className="text-neutral-500 text-xs">
                    {new Date(change.changed_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
