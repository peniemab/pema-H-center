import type { SessionData } from "@auth0/nextjs-auth0/types";
import type { ResolvedStaff } from "@/lib/auth/types";
import { getHospitalById } from "@/lib/db/hospitals";
import { getStaffByAuth0UserId } from "@/lib/db/staff";
import { auth0 } from "@/lib/auth0";

async function loadActiveStaff(
  auth0UserId: string,
): Promise<ResolvedStaff | null> {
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

export type DiscoverAccess = {
  session: SessionData | null;
  resolved: ResolvedStaff | null;
};

/** Session Auth0 + staff actif éventuel (sans redirection). */
export async function getDiscoverAccess(): Promise<DiscoverAccess> {
  const session = await auth0.getSession();
  if (!session?.user?.sub) {
    return { session: null, resolved: null };
  }

  const resolved = await loadActiveStaff(session.user.sub);
  return { session, resolved };
}
