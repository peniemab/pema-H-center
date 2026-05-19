import type { StaffRole, StaffStatus } from "@/lib/auth/types";
import { createAdminClient } from "@/lib/supabase/admin";

export type StaffRow = {
  id: string;
  user_id: string | null;
  auth0_user_id: string | null;
  hospital_id: string | null;
  email: string;
  first_name: string | null;
  last_name: string | null;
  role: StaffRole;
  status: StaffStatus;
};

const staffSelect =
  "id, user_id, auth0_user_id, hospital_id, email, first_name, last_name, role, status";

export async function getStaffByUserId(userId: string): Promise<StaffRow | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("staff")
    .select(staffSelect)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  return (data as StaffRow | null) ?? null;
}

export async function getStaffByAuth0UserId(
  auth0UserId: string,
): Promise<StaffRow | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("staff")
    .select(staffSelect)
    .eq("auth0_user_id", auth0UserId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  return (data as StaffRow | null) ?? null;
}

export async function getStaffByEmail(
  email: string,
  hospitalId?: string | null,
): Promise<StaffRow | null> {
  const supabase = createAdminClient();
  let query = supabase
    .from("staff")
    .select(staffSelect)
    .ilike("email", email);

  if (hospitalId) {
    query = query.eq("hospital_id", hospitalId);
  }

  const { data, error } = await query.maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  return (data as StaffRow | null) ?? null;
}

export async function createStaff(input: {
  hospitalId: string | null;
  email: string;
  role: StaffRole;
  firstName?: string | null;
  lastName?: string | null;
  userId?: string | null;
  auth0UserId?: string | null;
  status?: StaffStatus;
}): Promise<StaffRow> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("staff")
    .insert({
      hospital_id: input.hospitalId,
      email: input.email.toLowerCase(),
      first_name: input.firstName ?? null,
      last_name: input.lastName ?? null,
      role: input.role,
      user_id: input.userId ?? null,
      auth0_user_id: input.auth0UserId ?? null,
      status: input.status ?? "pending",
    })
    .select(staffSelect)
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Impossible de créer le compte personnel.");
  }
  return data as StaffRow;
}

export async function activateStaffFromAuth0(input: {
  staffId: string;
  auth0UserId: string;
  firstName?: string | null;
  lastName?: string | null;
}): Promise<StaffRow> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("staff")
    .update({
      auth0_user_id: input.auth0UserId,
      first_name: input.firstName ?? null,
      last_name: input.lastName ?? null,
      status: "active",
    })
    .eq("id", input.staffId)
    .select(staffSelect)
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Impossible d'activer le personnel.");
  }
  return data as StaffRow;
}

export async function linkAuth0ToPendingStaffByEmail(input: {
  email: string;
  auth0UserId: string;
  firstName?: string | null;
  lastName?: string | null;
}): Promise<StaffRow | null> {
  const supabase = createAdminClient();
  const { data: pending, error: findError } = await supabase
    .from("staff")
    .select("id")
    .ilike("email", input.email)
    .eq("status", "pending")
    .is("auth0_user_id", null)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (findError) {
    throw new Error(findError.message);
  }
  if (!pending) {
    return null;
  }

  return activateStaffFromAuth0({
    staffId: pending.id,
    auth0UserId: input.auth0UserId,
    firstName: input.firstName,
    lastName: input.lastName,
  });
}

/**
 * Premier login d'un e-mail listé dans PLATFORM_SUPERADMIN_EMAILS (.env.local).
 * Évite le script SQL manuel en dev.
 */
export async function ensureSuperadminBootstrap(input: {
  auth0UserId: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
}): Promise<StaffRow | null> {
  const allowlist = (process.env.PLATFORM_SUPERADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  if (!allowlist.includes(input.email.toLowerCase())) {
    return null;
  }

  const existing = await getStaffByAuth0UserId(input.auth0UserId);
  if (existing) {
    return existing;
  }

  return createStaff({
    hospitalId: null,
    email: input.email,
    role: "superadmin",
    firstName: input.firstName,
    lastName: input.lastName,
    auth0UserId: input.auth0UserId,
    status: "active",
  });
}
