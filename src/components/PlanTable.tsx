"use client";

import type { Plan } from "@/lib/pricing/types";

type PlanTableProps = {
  plans: Plan[];
};

export function PlanTable({ plans }: PlanTableProps) {
  if (plans.length === 0) {
    return <p className="text-neutral-400 text-sm">No plans found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-neutral-800">
            <th className="text-left py-3 px-4 text-neutral-400 font-medium">Plan</th>
            <th className="text-left py-3 px-4 text-neutral-400 font-medium">Monthly</th>
            <th className="text-left py-3 px-4 text-neutral-400 font-medium">Yearly</th>
            <th className="text-left py-3 px-4 text-neutral-400 font-medium">Input / 1M tok</th>
            <th className="text-left py-3 px-4 text-neutral-400 font-medium">Output / 1M tok</th>
            <th className="text-left py-3 px-4 text-neutral-400 font-medium">Credits</th>
            <th className="text-left py-3 px-4 text-neutral-400 font-medium">Confidence</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((plan) => (
            <tr key={plan.id} className="border-b border-neutral-800/50 hover:bg-neutral-900/30">
              <td className="py-3 px-4 text-white font-medium">
                {plan.plan_name}
                {plan.monthly_price === 0 && (
                  <span className="ml-2 text-xs bg-green-900/50 text-green-300 px-1.5 py-0.5 rounded">
                    Free
                  </span>
                )}
              </td>
              <td className="py-3 px-4 text-neutral-300">
                {plan.monthly_price != null ? `$${plan.monthly_price}` : "—"}
              </td>
              <td className="py-3 px-4 text-neutral-300">
                {plan.yearly_price != null ? `$${plan.yearly_price}` : "—"}
              </td>
              <td className="py-3 px-4 text-neutral-300">
                {plan.input_price_per_1m_tokens != null
                  ? `$${plan.input_price_per_1m_tokens}`
                  : "—"}
              </td>
              <td className="py-3 px-4 text-neutral-300">
                {plan.output_price_per_1m_tokens != null
                  ? `$${plan.output_price_per_1m_tokens}`
                  : "—"}
              </td>
              <td className="py-3 px-4 text-neutral-300">
                {plan.included_credits != null ? String(plan.included_credits) : "—"}
              </td>
              <td className="py-3 px-4">
                <ConfidenceIndicator score={plan.confidence_score} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ConfidenceIndicator({ score }: { score: number | null }) {
  if (score == null) return <span className="text-neutral-500">—</span>;
  const pct = (score * 100).toFixed(0);
  const color =
    score >= 0.9
      ? "text-green-400"
      : score >= 0.8
        ? "text-yellow-400"
        : "text-red-400";
  return <span className={`text-xs ${color}`}>{pct}%</span>;
}
