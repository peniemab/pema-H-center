import type { HospitalStatus } from "@/lib/auth/types";
import { createAdminClient } from "@/lib/supabase/admin";

export type HospitalRow = {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  status: HospitalStatus;
};

function slugify(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

export async function createHospital(input: {
  name: string;
  slug: string;
  status?: HospitalStatus;
}): Promise<HospitalRow> {
  const supabase = createAdminClient();
  const slug = slugify(input.slug) || slugify(input.name) || "hopital";

  const { data, error } = await supabase
    .from("hospitals")
    .insert({
      name: input.name,
      slug,
      status: input.status ?? "active",
    })
    .select("id, name, slug, logo_url, status")
    .single();

  if (error) {
    if (error.code === "23505") {
      throw new Error("Ce slug est déjà utilisé par un autre établissement.");
    }
    throw new Error(error.message ?? "Impossible de créer l'hôpital.");
  }

  return data as HospitalRow;
}

export async function getHospitalById(id: string): Promise<HospitalRow | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("hospitals")
    .select("id, name, slug, logo_url, status")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  return (data as HospitalRow | null) ?? null;
}

export async function listHospitals(): Promise<HospitalRow[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("hospitals")
    .select("id, name, slug, logo_url, status")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }
  return (data ?? []) as HospitalRow[];
}

export async function linkHospitalToOnboarding(
  hospitalId: string,
  onboardingTokenId: string,
) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("hospital_onboarding_tokens")
    .update({ hospital_id: hospitalId })
    .eq("id", onboardingTokenId);

  if (error) {
    throw new Error(error.message);
  }
}
