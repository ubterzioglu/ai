"use client";

import { useState } from "react";
import { ChangeBadge } from "@/components/ChangeBadge";
import type { PriceChange, Provider } from "@/lib/pricing/types";

type ChangeWithProvider = PriceChange & {
  providers: { name: string; slug: string } | null;
};

type Props = {
  changes: ChangeWithProvider[];
  providers: Provider[];
};

export function ChangesClient({ changes, providers }: Props) {
  const [providerFilter, setProviderFilter] = useState("all");
  const [changeTypeFilter, setChangeTypeFilter] = useState("all");

  const filtered = changes.filter((c) => {
    const matchesProvider =
      providerFilter === "all" ||
      (c.providers && c.providers.slug === providerFilter);
    const matchesType =
      changeTypeFilter === "all" || c.change_type === changeTypeFilter;
    return matchesProvider && matchesType;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-white mb-2">Price Changes Timeline</h1>
      <p className="text-neutral-400 mb-8">
        Chronological list of all detected price changes.
      </p>

      <div className="flex flex-wrap gap-4 mb-6">
        <select
          value={providerFilter}
          onChange={(e) => setProviderFilter(e.target.value)}
          className="bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-neutral-600"
        >
          <option value="all">All Providers</option>
          {providers.map((p) => (
            <option key={p.id} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          value={changeTypeFilter}
          onChange={(e) => setChangeTypeFilter(e.target.value)}
          className="bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-neutral-600"
        >
          <option value="all">All Types</option>
          <option value="increase">Increase</option>
          <option value="decrease">Decrease</option>
          <option value="new">New</option>
          <option value="removed">Removed</option>
        </select>
      </div>

      <div className="space-y-2">
        {filtered.map((change) => (
          <div
            key={change.id}
            className="flex items-center justify-between p-3 bg-neutral-900/50 border border-neutral-800 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <ChangeBadge changeType={change.change_type} />
              <span className="text-sm text-neutral-300">{change.field_name}</span>
              {change.providers && (
                <span className="text-xs text-neutral-500">
                  {change.providers.name}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-neutral-500">{change.old_value ?? "—"}</span>
              <span className="text-neutral-600">&rarr;</span>
              <span className="text-white">{change.new_value ?? "—"}</span>
              <span className="text-neutral-500 text-xs">
                {new Date(change.changed_at).toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-neutral-500">
          No price changes found.
        </div>
      )}
    </div>
  );
}
