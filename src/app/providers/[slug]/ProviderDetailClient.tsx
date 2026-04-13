"use client";

import Link from "next/link";
import { PlanTable } from "@/components/PlanTable";
import { ConfidenceScore } from "@/components/ConfidenceScore";
import { ChangeBadge } from "@/components/ChangeBadge";
import type { Provider, Plan, PriceChange } from "@/lib/pricing/types";

type Props = {
  provider: Provider;
  plans: Plan[];
  changes: PriceChange[];
};

export function ProviderDetailClient({ provider, plans, changes }: Props) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link href="/" className="text-sm text-neutral-400 hover:text-white mb-4 inline-block">
          &larr; Back to all providers
        </Link>
        <div className="flex items-center gap-4 mt-2">
          {provider.logo_url && (
            <img
              src={provider.logo_url}
              alt={provider.name}
              className="w-12 h-12 rounded"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          )}
          <div>
            <h1 className="text-3xl font-bold text-white">{provider.name}</h1>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded-full">
                {provider.category}
              </span>
              {provider.website_url && (
                <a
                  href={provider.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:underline"
                >
                  Website
                </a>
              )}
              {provider.pricing_url && (
                <a
                  href={provider.pricing_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:underline"
                >
                  Official Pricing
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">Plans</h2>
        <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl overflow-hidden">
          <PlanTable plans={plans} />
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">Price History</h2>
        {changes.length === 0 ? (
          <p className="text-neutral-500 text-sm">No price changes detected yet.</p>
        ) : (
          <div className="space-y-2">
            {changes.map((change) => (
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
        )}
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-4">Metadata</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-neutral-900/50 border border-neutral-800 rounded-lg p-4">
            <p className="text-neutral-400 mb-1">Confidence</p>
            <ConfidenceScore score={plans[0]?.confidence_score ?? null} />
          </div>
          <div className="bg-neutral-900/50 border border-neutral-800 rounded-lg p-4">
            <p className="text-neutral-400 mb-1">Last Verified</p>
            <p className="text-white">
              {plans[0]?.last_verified_at
                ? new Date(plans[0].last_verified_at).toLocaleString()
                : "Never"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
