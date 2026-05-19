import { redirect } from "next/navigation";
import type { ResolvedStaff, StaffRole } from "@/lib/auth/types";
import {
  HOSPITAL_DIRECTION_ROLES,
  INVITABLE_ROLES,
} from "@/lib/auth/types";
import { getHospitalById } from "@/lib/db/hospitals";
import { getStaffByAuth0UserId } from "@/lib/db/staff";
import { buildAuthLoginPath } from "@/lib/auth/auth-urls";
import { auth0 } from "@/lib/auth0";

async function loadResolved(auth0UserId: string): Promise<ResolvedStaff | null> {
  const staff = await getStaffByAuth0UserId(auth0UserId);
  if (!staff || staff.status !== "active") {
    return null;
  }

  const hospital =
    staff.hospital_id != null
      ? await getHospitalById(staff.hospital_id)
      : null;

  if (staff.role !== "superadmin" && hospital?.status !== "active") {
    return null;
  }

  return {
    staff,
    hospital: hospital
      ? {
          id: hospital.id,
          name: hospital.name,
          slug: hospital.slug,
          logo_url: hospital.logo_url,
          status: hospital.status,
        }
      : null,
  };
}

export async function requireSession() {
  const session = await auth0.getSession();
  if (!session?.user?.sub) {
    redirect(buildAuthLoginPath());
  }
  return session;
}

export async function requireRole(
  allowedRoles: StaffRole[],
): Promise<ResolvedStaff> {
  const session = await requireSession();
  const resolved = await loadResolved(session.user.sub!);

  if (!resolved || !allowedRoles.includes(resolved.staff.role)) {
    redirect("/auth/error?code=unauthorized");
  }

  return resolved;
}

export async function requireSuperadmin(): Promise<ResolvedStaff> {
  return requireRole(["superadmin"]);
}

/** Direction (dashboard /hospital, invitations). */
export async function requireHospitalDirection(): Promise<ResolvedStaff> {
  return requireRole([...HOSPITAL_DIRECTION_ROLES]);
}

/** Tout personnel d'un hôpital (hors superadmin plateforme). */
export async function requireHospitalStaff(): Promise<ResolvedStaff> {
  return requireRole([
    ...HOSPITAL_DIRECTION_ROLES,
    ...INVITABLE_ROLES,
  ]);
}

/** Médecin, accueil, labo, etc. — espace /app. */
export async function requireOperationalStaff(): Promise<ResolvedStaff> {
  return requireRole([...INVITABLE_ROLES]);
}
