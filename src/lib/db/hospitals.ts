import type { HospitalStatus } from "@/lib/auth/types";
import { createAdminClient } from "@/lib/supabase/admin";

export type HospitalRow = {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  status: HospitalStatus;
};

export type HospitalSettingsRow = HospitalRow & {
  display_name: string | null;
  phone: string | null;
  email: string | null;
  commune: string | null;
  quarter: string | null;
  avenue_and_number: string | null;
  rccm: string | null;
  tax_number: string | null;
  national_identification: string | null;
  description: string | null;
  configured_at: string | null;
};

const hospitalSettingsSelect =
  "id, name, slug, logo_url, status, display_name, phone, email, commune, quarter, avenue_and_number, rccm, tax_number, national_identification, description, configured_at";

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

export async function getHospitalSettingsById(
  id: string,
): Promise<HospitalSettingsRow | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("hospitals")
    .select(hospitalSettingsSelect)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  return (data as HospitalSettingsRow | null) ?? null;
}

export async function updateHospitalSettings(
  hospitalId: string,
  input: {
    name: string;
    displayName?: string | null;
    logoUrl?: string | null;
    phone?: string | null;
    email?: string | null;
    commune?: string | null;
    quarter?: string | null;
    avenueAndNumber?: string | null;
    rccm?: string | null;
    taxNumber?: string | null;
    nationalIdentification?: string | null;
    description?: string | null;
  },
): Promise<HospitalSettingsRow> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("hospitals")
    .update({
      name: input.name,
      display_name: input.displayName?.trim() || null,
      logo_url: input.logoUrl?.trim() || null,
      phone: input.phone?.trim() || null,
      email: input.email?.trim().toLowerCase() || null,
      commune: input.commune?.trim() || null,
      quarter: input.quarter?.trim() || null,
      avenue_and_number: input.avenueAndNumber?.trim() || null,
      rccm: input.rccm?.trim() || null,
      tax_number: input.taxNumber?.trim() || null,
      national_identification: input.nationalIdentification?.trim() || null,
      description: input.description?.trim() || null,
      configured_at: new Date().toISOString(),
    })
    .eq("id", hospitalId)
    .select(hospitalSettingsSelect)
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Impossible de sauvegarder l'établissement.");
  }
  return data as HospitalSettingsRow;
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
