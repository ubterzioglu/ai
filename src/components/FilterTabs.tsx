"use client";

type FilterTabsProps = {
  categories: string[];
  active: string;
  onSelect: (category: string) => void;
};

export function FilterTabs({ categories, active, onSelect }: FilterTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
            active === cat
              ? "bg-white text-black font-medium"
              : "bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
          }`}
        >
          {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
      ))}
    </div>
  );
}
