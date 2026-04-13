"use client";

import Link from "next/link";
import type { Provider, Plan, PriceChange } from "@/lib/pricing/types";

type ProviderCardProps = {
  provider: Provider & { plans?: Plan[]; latestChange?: PriceChange | null };
};

export function ProviderCard({ provider }: ProviderCardProps) {
  const plans = provider.plans ?? [];
  const startingPrice = plans.reduce<number | null>((min, p) => {
    if (p.monthly_price == null) return min;
    if (min == null || p.monthly_price < min) return p.monthly_price;
    return min;
  }, null);

  const hasFreeTier = plans.some((p) => p.monthly_price === 0);
  const latestPlan = plans[0];
  const hasChange = provider.latestChange != null;

  const confidenceColor =
    (latestPlan?.confidence_score ?? 0) >= 0.9
      ? "text-green-400"
      : (latestPlan?.confidence_score ?? 0) >= 0.8
        ? "text-yellow-400"
        : "text-red-400";

  const categoryColors: Record<string, string> = {
    token: "bg-blue-900/50 text-blue-300",
    subscription: "bg-purple-900/50 text-purple-300",
    seat: "bg-orange-900/50 text-orange-300",
    credit: "bg-pink-900/50 text-pink-300",
    hybrid: "bg-teal-900/50 text-teal-300",
  };

  return (
    <Link href={`/providers/${provider.slug}`}>
      <div className="border border-neutral-800 rounded-xl p-5 bg-neutral-900/50 hover:border-neutral-600 transition-colors group">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            {provider.logo_url && (
              <img
                src={provider.logo_url}
                alt={provider.name}
                className="w-8 h-8 rounded"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            )}
            <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">
              {provider.name}
            </h3>
          </div>
          {hasChange && (
            <span className="text-xs bg-amber-900/50 text-amber-300 px-2 py-0.5 rounded-full">
              Change detected
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className={`text-xs px-2 py-0.5 rounded-full ${categoryColors[provider.category] ?? "bg-neutral-800 text-neutral-400"}`}>
            {provider.category}
          </span>
          {hasFreeTier && (
            <span className="text-xs bg-green-900/50 text-green-300 px-2 py-0.5 rounded-full">
              Free tier
            </span>
          )}
        </div>

        <div className="flex items-end justify-between">
          <div>
            {startingPrice != null ? (
              <p className="text-2xl font-bold text-white">
                ${startingPrice}
                <span className="text-sm text-neutral-400 font-normal">/mo</span>
              </p>
            ) : (
              <p className="text-sm text-neutral-400">Usage-based</p>
            )}
          </div>
          <div className="text-right">
            {latestPlan?.confidence_score != null && (
              <p className={`text-xs ${confidenceColor}`}>
                {(latestPlan.confidence_score * 100).toFixed(0)}% confidence
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
