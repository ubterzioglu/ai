"use client";

export function ConfidenceScore({ score }: { score: number | null }) {
  if (score == null) return <span className="text-neutral-500 text-xs">—</span>;

  const pct = (score * 100).toFixed(0);
  const color =
    score >= 0.9
      ? "text-green-400"
      : score >= 0.8
        ? "text-yellow-400"
        : "text-red-400";

  return (
    <div className="flex items-center gap-1.5" title="Confidence score: how reliably this data was parsed">
      <div className="w-16 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${score >= 0.9 ? "bg-green-400" : score >= 0.8 ? "bg-yellow-400" : "bg-red-400"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className={`text-xs ${color}`}>{pct}%</span>
    </div>
  );
}
