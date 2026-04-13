"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";
import type { Provider } from "@/lib/pricing/types";

export default function AdminProvidersPage() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProviders = async () => {
      const { data } = await supabase.from("providers").select("*").order("name");
      setProviders(data ?? []);
      setLoading(false);
    };
    loadProviders();
  }, []);

  const toggleActive = async (id: string, isActive: boolean) => {
    await supabase.from("providers").update({ is_active: !isActive }).eq("id", id);
    setProviders((prev) =>
      prev.map((p) => (p.id === id ? { ...p, is_active: !isActive } : p))
    );
  };

  if (loading) {
    return <div className="text-neutral-500 py-8 text-center">Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Providers</h1>
        <span className="text-sm text-neutral-500">{providers.length} providers</span>
      </div>

      <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-800">
              <th className="text-left py-3 px-4 text-neutral-400 font-medium">Name</th>
              <th className="text-left py-3 px-4 text-neutral-400 font-medium">Slug</th>
              <th className="text-left py-3 px-4 text-neutral-400 font-medium">Category</th>
              <th className="text-left py-3 px-4 text-neutral-400 font-medium">Pricing URL</th>
              <th className="text-left py-3 px-4 text-neutral-400 font-medium">Active</th>
            </tr>
          </thead>
          <tbody>
            {providers.map((p) => (
              <tr key={p.id} className="border-b border-neutral-800/50 hover:bg-neutral-900/30">
                <td className="py-3 px-4 text-white font-medium">{p.name}</td>
                <td className="py-3 px-4 text-neutral-400">{p.slug}</td>
                <td className="py-3 px-4 text-neutral-300">{p.category}</td>
                <td className="py-3 px-4">
                  {p.pricing_url ? (
                    <a
                      href={p.pricing_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:underline text-xs"
                    >
                      Link
                    </a>
                  ) : (
                    <span className="text-neutral-600">—</span>
                  )}
                </td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => toggleActive(p.id, p.is_active)}
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      p.is_active
                        ? "bg-green-900/50 text-green-300"
                        : "bg-neutral-800 text-neutral-500"
                    }`}
                  >
                    {p.is_active ? "Active" : "Inactive"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
