"use client";

export function ChangeBadge({ changeType }: { changeType: string | null }) {
  if (!changeType) return null;

  const styles: Record<string, string> = {
    increase: "bg-red-900/50 text-red-300",
    decrease: "bg-green-900/50 text-green-300",
    new: "bg-blue-900/50 text-blue-300",
    removed: "bg-neutral-800 text-neutral-400",
  };

  return (
    <span className={`text-xs px-2 py-0.5 rounded-full ${styles[changeType] ?? "bg-neutral-800 text-neutral-400"}`}>
      {changeType}
    </span>
  );
}
