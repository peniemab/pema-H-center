import type { HospitalStatus } from "@/lib/auth/types";
import { createAdminClient } from "@/lib/supabase/admin";
import type { StaffRole, StaffStatus } from "@/lib/auth/types";
import { getOnboardingLinkStatus } from "@/lib/platform/format";
import { buildOnboardingUrl } from "@/lib/platform/onboarding-url";

export type PlatformHospitalRow = {
  id: string;
  name: string;
  slug: string;
  status: HospitalStatus;
  created_at: string;
  director: {
    email: string;
    first_name: string | null;
    last_name: string | null;
    auth0_user_id: string | null;
    status: StaffStatus;
  } | null;
  active_staff_count: number;
};

export type PlatformHospitalStats = {
  total: number;
  active: number;
  suspended: number;
  pending: number;
};

export type PlatformOnboardingRow = {
  id: string;
  hospital_id: string | null;
  email: string | null;
  internal_note: string | null;
  expires_at: string;
  used_at: string | null;
  created_at: string;
  hospital_name: string | null;
  draft_hospital_name: string | null;
  /** URL complète si le lien est encore recopiable (superadmin). */
  onboarding_url: string | null;
  link_status: "pending" | "used" | "expired";
};

type StaffAggRow = {
  hospital_id: string | null;
  role: StaffRole;
  email: string;
  first_name: string | null;
  last_name: string | null;
  status: StaffStatus;
  auth0_user_id: string | null;
};

function pickDirector(rows: StaffAggRow[], hospitalId: string) {
  const admins = rows.filter(
    (r) => r.hospital_id === hospitalId && r.role === "hospital_admin",
  );
  if (admins.length === 0) {
    return null;
  }
  const active = admins.find((a) => a.status === "active");
  return active ?? admins[0];
}

function countActiveStaff(rows: StaffAggRow[], hospitalId: string): number {
  return rows.filter(
    (r) =>
      r.hospital_id === hospitalId &&
      r.status === "active" &&
      r.role !== "superadmin",
  ).length;
}

export async function getPlatformHospitalStats(): Promise<PlatformHospitalStats> {
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("hospitals").select("status");

  if (error) {
    throw new Error(error.message);
  }

  const rows = data ?? [];
  return {
    total: rows.length,
    active: rows.filter((r) => r.status === "active").length,
    suspended: rows.filter((r) => r.status === "suspended").length,
    pending: rows.filter((r) => r.status === "pending").length,
  };
}

export async function listPlatformHospitals(): Promise<PlatformHospitalRow[]> {
  const supabase = createAdminClient();

  const { data: hospitals, error: hError } = await supabase
    .from("hospitals")
    .select("id, name, slug, status, created_at")
    .order("created_at", { ascending: false });

  if (hError) {
    throw new Error(hError.message);
  }

  if (!hospitals?.length) {
    return [];
  }

  const ids = hospitals.map((h) => h.id);
  const { data: staffRows, error: sError } = await supabase
    .from("staff")
    .select(
      "hospital_id, role, email, first_name, last_name, status, auth0_user_id",
    )
    .in("hospital_id", ids);

  if (sError) {
    throw new Error(sError.message);
  }

  const staff = (staffRows ?? []) as StaffAggRow[];

  return hospitals.map((h) => {
    const director = pickDirector(staff, h.id);
    return {
      id: h.id,
      name: h.name,
      slug: h.slug,
      status: h.status as HospitalStatus,
      created_at: h.created_at,
      director: director
        ? {
            email: director.email,
            first_name: director.first_name,
            last_name: director.last_name,
            auth0_user_id: director.auth0_user_id,
            status: director.status,
          }
        : null,
      active_staff_count: countActiveStaff(staff, h.id),
    };
  });
}

export async function getPlatformHospitalById(
  id: string,
): Promise<PlatformHospitalRow | null> {
  const rows = await listPlatformHospitals();
  return rows.find((h) => h.id === id) ?? null;
}

export type PlatformStaffMember = {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  role: StaffRole;
  status: StaffStatus;
  auth0_user_id: string | null;
};

export async function listHospitalStaff(
  hospitalId: string,
): Promise<PlatformStaffMember[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("staff")
    .select(
      "id, email, first_name, last_name, role, status, auth0_user_id",
    )
    .eq("hospital_id", hospitalId)
    .neq("role", "superadmin")
    .order("role", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }
  return (data ?? []) as PlatformStaffMember[];
}

export async function updateHospitalStatus(
  hospitalId: string,
  status: HospitalStatus,
): Promise<void> {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("hospitals")
    .update({ status })
    .eq("id", hospitalId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function listOnboardingTokens(options?: {
  filter?: "pending" | "used" | "expired" | "all";
  limit?: number;
}): Promise<PlatformOnboardingRow[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("hospital_onboarding_tokens")
    .select(
      `
      id,
      hospital_id,
      email,
      internal_note,
      raw_token,
      expires_at,
      used_at,
      created_at,
      draft_hospital_name,
      hospitals ( name )
    `,
    )
    .order("created_at", { ascending: false })
    .limit(options?.limit ?? 200);

  if (error) {
    throw new Error(error.message);
  }

  const mapped: PlatformOnboardingRow[] = (data ?? []).map((row) => {
    const hospitalJoin = row.hospitals as { name: string } | { name: string }[] | null;
    const hospitalName = Array.isArray(hospitalJoin)
      ? hospitalJoin[0]?.name
      : hospitalJoin?.name;

    const linkStatus = getOnboardingLinkStatus({
      used_at: row.used_at,
      expires_at: row.expires_at,
    });
    const rawToken = row.raw_token as string | null;

    return {
      id: row.id,
      hospital_id: row.hospital_id,
      email: row.email,
      internal_note: row.internal_note ?? null,
      expires_at: row.expires_at,
      used_at: row.used_at,
      created_at: row.created_at,
      hospital_name: hospitalName ?? row.draft_hospital_name ?? null,
      draft_hospital_name: row.draft_hospital_name,
      link_status: linkStatus,
      onboarding_url:
        linkStatus === "pending" && rawToken
          ? buildOnboardingUrl(rawToken)
          : null,
    };
  });

  const filter = options?.filter ?? "all";
  if (filter === "all") {
    return mapped;
  }

  return mapped.filter(
    (t) => getOnboardingLinkStatus(t) === filter,
  );
}

export async function getRecentOnboardingSummary() {
  const tokens = await listOnboardingTokens({ limit: 50 });
  return {
    pending: tokens.filter((t) => getOnboardingLinkStatus(t) === "pending")
      .length,
    used: tokens.filter((t) => getOnboardingLinkStatus(t) === "used").length,
    expired: tokens.filter((t) => getOnboardingLinkStatus(t) === "expired")
      .length,
    recent: tokens.slice(0, 5),
  };
}

export async function directorNeedsOnboarding(hospitalId: string): Promise<boolean> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("staff")
    .select("auth0_user_id, status")
    .eq("hospital_id", hospitalId)
    .eq("role", "hospital_admin")
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  if (!data) {
    return true;
  }
  return !data.auth0_user_id || data.status !== "active";
}
