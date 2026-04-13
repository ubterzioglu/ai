"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";
import type { Plan } from "@/lib/pricing/types";

export default function AdminReviewsPage() {
  const [plans, setPlans] = useState<(Plan & { providers?: { name: string; slug: string } })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReviews = async () => {
      const { data } = await supabase
        .from("plans")
        .select("*, providers(name, slug)")
        .or("needs_review.eq.true,confidence_score.lt.0.8")
        .order("updated_at", { ascending: false });
      setPlans(data ?? []);
      setLoading(false);
    };
    loadReviews();
  }, []);

  const approve = async (id: string) => {
    await supabase
      .from("plans")
      .update({ confidence_score: 0.95, needs_review: false })
      .eq("id", id);
    setPlans((prev) => prev.filter((p) => p.id !== id));
  };

  if (loading) {
    return <div className="text-neutral-500 py-8 text-center">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Review Queue</h1>
      <p className="text-neutral-400 text-sm mb-6">
        Plans flagged for manual review (low confidence or needs_review=true).
      </p>

      {plans.length === 0 ? (
        <div className="text-center py-12 text-neutral-500">No items need review.</div>
      ) : (
        <div className="space-y-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">{plan.plan_name}</p>
                  <p className="text-sm text-neutral-400">
                    {plan.providers?.name ?? "Unknown"} &middot; Confidence:{" "}
                    {((plan.confidence_score ?? 0) * 100).toFixed(0)}%
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => approve(plan.id)}
                    className="text-xs bg-green-900/50 text-green-300 px-3 py-1.5 rounded-lg hover:bg-green-900/80 transition-colors"
                  >
                    Approve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
