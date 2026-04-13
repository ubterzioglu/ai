import { supabase } from "@/lib/supabase/client";
import { ChangesClient } from "./ChangesClient";

export const revalidate = 60;

export default async function ChangesPage() {
  const { data: changes } = await supabase
    .from("price_changes")
    .select("*, providers(name, slug)")
    .order("changed_at", { ascending: false })
    .limit(100);

  const { data: providers } = await supabase
    .from("providers")
    .select("*")
    .order("name");

  return <ChangesClient changes={changes ?? []} providers={providers ?? []} />;
}
