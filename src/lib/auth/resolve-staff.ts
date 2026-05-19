import type { SessionData } from "@auth0/nextjs-auth0/types";
import {
  clearAuthFlowCookies,
  getInviteCookie,
  getOnboardingCookie,
} from "@/lib/auth/cookies";
import type { ResolvedStaff, StaffRecord } from "@/lib/auth/types";
import { getRoleHomePath } from "@/lib/auth/types";
import { createHospital, getHospitalById } from "@/lib/db/hospitals";
import {
  getValidInvitationByRawToken,
  markInvitationAccepted,
} from "@/lib/db/invitations";
import {
  getValidOnboardingByRawToken,
  markOnboardingUsed,
} from "@/lib/db/onboarding";
import {
  activateStaffFromAuth0,
  createStaff,
  ensureSuperadminBootstrap,
  getStaffByAuth0UserId,
  getStaffByEmail,
  linkAuth0ToPendingStaffByEmail,
} from "@/lib/db/staff";

function sessionEmail(session: SessionData): string {
  const email = session.user.email;
  if (!email) {
    throw new Error("Adresse e-mail absente du profil Auth0.");
  }
  return email.toLowerCase();
}

function sessionAuth0Id(session: SessionData): string {
  const sub = session.user.sub;
  if (!sub) {
    throw new Error("Identifiant Auth0 absent de la session.");
  }
  return sub;
}

async function toResolved(staff: StaffRecord): Promise<ResolvedStaff> {
  const hospital =
    staff.hospital_id != null
      ? await getHospitalById(staff.hospital_id)
      : null;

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

async function provisionFromOnboarding(
  session: SessionData,
  rawToken: string,
): Promise<ResolvedStaff | null> {
  const onboarding = await getValidOnboardingByRawToken(rawToken);
  if (!onboarding?.submitted_at || !onboarding.draft_email) {
    return null;
  }

  const email = sessionEmail(session);
  if (email !== onboarding.draft_email.toLowerCase()) {
    throw new Error(
      "L'e-mail Auth0 ne correspond pas à celui saisi lors de l'onboarding.",
    );
  }

  const auth0UserId = sessionAuth0Id(session);
  let hospitalId = onboarding.hospital_id;

  if (!hospitalId) {
    if (!onboarding.draft_hospital_name || !onboarding.draft_slug) {
      throw new Error("Données d'onboarding incomplètes.");
    }
    const hospital = await createHospital({
      name: onboarding.draft_hospital_name,
      slug: onboarding.draft_slug,
      status: "active",
    });
    hospitalId = hospital.id;
  }

  let staff = await getStaffByEmail(email, hospitalId);

  if (!staff) {
    staff = await createStaff({
      hospitalId,
      email,
      role: "hospital_admin",
      firstName: onboarding.draft_first_name,
      lastName: onboarding.draft_last_name,
      auth0UserId,
      status: "active",
    });
  } else if (staff.status !== "active" || staff.auth0_user_id !== auth0UserId) {
    if (staff.auth0_user_id && staff.auth0_user_id !== auth0UserId) {
      throw new Error("Ce compte est déjà associé à un autre utilisateur Auth0.");
    }
    staff = await activateStaffFromAuth0({
      staffId: staff.id,
      auth0UserId,
      firstName: onboarding.draft_first_name,
      lastName: onboarding.draft_last_name,
    });
  }

  await markOnboardingUsed(onboarding.id, hospitalId);
  await clearAuthFlowCookies();

  return toResolved(staff);
}

async function provisionFromInvite(
  session: SessionData,
  rawToken: string,
): Promise<ResolvedStaff | null> {
  const invitation = await getValidInvitationByRawToken(rawToken);
  if (!invitation?.submitted_at || !invitation.draft_email) {
    return null;
  }

  const email = sessionEmail(session);
  if (email !== invitation.draft_email.toLowerCase()) {
    throw new Error(
      "L'e-mail Auth0 ne correspond pas à celui saisi lors de l'invitation.",
    );
  }
  if (email !== invitation.email.toLowerCase()) {
    throw new Error("L'e-mail ne correspond pas à l'invitation émise.");
  }

  const auth0UserId = sessionAuth0Id(session);
  let staff = await getStaffByEmail(email, invitation.hospital_id);

  if (!staff) {
    staff = await createStaff({
      hospitalId: invitation.hospital_id,
      email,
      role: invitation.role,
      firstName: invitation.draft_first_name,
      lastName: invitation.draft_last_name,
      auth0UserId,
      status: "active",
    });
  } else if (staff.status !== "active" || staff.auth0_user_id !== auth0UserId) {
    if (staff.auth0_user_id && staff.auth0_user_id !== auth0UserId) {
      throw new Error("Ce compte est déjà associé à un autre utilisateur Auth0.");
    }
    staff = await activateStaffFromAuth0({
      staffId: staff.id,
      auth0UserId,
      firstName: invitation.draft_first_name,
      lastName: invitation.draft_last_name,
    });
  }

  await markInvitationAccepted(invitation.id);
  await clearAuthFlowCookies();

  return toResolved(staff);
}

export async function resolveStaff(
  session: SessionData,
): Promise<ResolvedStaff | null> {
  const onboardingToken = await getOnboardingCookie();
  if (onboardingToken) {
    try {
      const fromOnboarding = await provisionFromOnboarding(
        session,
        onboardingToken,
      );
      if (fromOnboarding) {
        return fromOnboarding;
      }
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes("e-mail Auth0 ne correspond pas")
      ) {
        throw error;
      }
      await clearAuthFlowCookies();
    }
  }

  const inviteToken = await getInviteCookie();
  if (inviteToken) {
    try {
      const fromInvite = await provisionFromInvite(session, inviteToken);
      if (fromInvite) {
        return fromInvite;
      }
    } catch {
      await clearAuthFlowCookies();
    }
  }

  const auth0UserId = sessionAuth0Id(session);
  const email = sessionEmail(session);

  let staff = await getStaffByAuth0UserId(auth0UserId);
  if (staff?.status === "active") {
    return toResolved(staff);
  }

  const linked = await linkAuth0ToPendingStaffByEmail({
    email,
    auth0UserId,
    firstName: session.user.given_name ?? null,
    lastName: session.user.family_name ?? null,
  });
  if (linked) {
    return toResolved(linked);
  }

  const bootstrapped = await ensureSuperadminBootstrap({
    auth0UserId,
    email,
    firstName: session.user.given_name ?? null,
    lastName: session.user.family_name ?? null,
  });
  if (bootstrapped) {
    return toResolved(bootstrapped);
  }

  staff = await getStaffByAuth0UserId(auth0UserId);
  if (staff?.status === "active") {
    return toResolved(staff);
  }

  return null;
}

export function redirectPathForResolved(resolved: ResolvedStaff): string {
  if (resolved.staff.status !== "active") {
    return "/auth/error?code=inactive";
  }
  if (resolved.staff.role !== "superadmin") {
    if (!resolved.hospital || resolved.hospital.status !== "active") {
      return "/auth/error?code=hospital";
    }
  }
  return getRoleHomePath(resolved.staff.role);
}
