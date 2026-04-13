import { supabase } from "@/lib/supabase/client";
import { ProviderDetailClient } from "./ProviderDetailClient";
import { notFound } from "next/navigation";

export const revalidate = 300;

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProviderDetailPage({ params }: Props) {
  const { slug } = await params;

  const { data: provider } = await supabase
    .from("providers")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!provider) notFound();

  const { data: plans } = await supabase
    .from("plans")
    .select("*")
    .eq("provider_id", provider.id);

  const { data: changes } = await supabase
    .from("price_changes")
    .select("*")
    .eq("provider_id", provider.id)
    .order("changed_at", { ascending: false })
    .limit(50);

  return (
    <ProviderDetailClient
      provider={provider}
      plans={plans ?? []}
      changes={changes ?? []}
    />
  );
}
