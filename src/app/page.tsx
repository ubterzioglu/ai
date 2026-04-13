import { supabase } from "@/lib/supabase/client";
import { HomeClient } from "./HomeClient";

export const revalidate = 300;

export default async function HomePage() {
  const { data: providers } = await supabase
    .from("providers")
    .select("*")
    .eq("is_active", true)
    .order("name");

  const { data: plans } = await supabase
    .from("plans")
    .select("*");

  const { data: recentChanges } = await supabase
    .from("price_changes")
    .select("*")
    .order("changed_at", { ascending: false })
    .limit(20);

  const providersWithPlans = (providers ?? []).map((p) => ({
    ...p,
    plans: (plans ?? []).filter((pl) => pl.provider_id === p.id),
    latestChange: (recentChanges ?? []).find((c) => c.provider_id === p.id) ?? null,
  }));

  return <HomeClient providers={providersWithPlans} recentChanges={recentChanges ?? []} />;
}
