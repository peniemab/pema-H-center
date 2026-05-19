import { NextResponse } from "next/server";
import {
  getInviteCookie,
  getOnboardingCookie,
} from "@/lib/auth/cookies";
import { buildAuthLoginPath, buildAuthSignupPath } from "@/lib/auth/auth-urls";
import { getValidInvitationByRawToken } from "@/lib/db/invitations";
import { getOnboardingTokenByRaw } from "@/lib/db/onboarding";

/**
 * Cible stable après /auth/logout (à whitelister dans Auth0).
 * Relance Universal Login avec Google / prompt login + e-mail du brouillon.
 */
export async function GET(request: Request) {
  const origin = new URL(request.url).origin;

  const onboardingToken = await getOnboardingCookie();
  if (onboardingToken) {
    const row = await getOnboardingTokenByRaw(onboardingToken);
    const email = row?.draft_email ?? row?.email ?? undefined;
    return NextResponse.redirect(
      new URL(buildAuthSignupPath(email), origin),
    );
  }

  const inviteToken = await getInviteCookie();
  if (inviteToken) {
    const invitation = await getValidInvitationByRawToken(inviteToken);
    const email =
      invitation?.draft_email ?? invitation?.email ?? undefined;
    return NextResponse.redirect(
      new URL(buildAuthSignupPath(email), origin),
    );
  }

  return NextResponse.redirect(new URL(buildAuthLoginPath(), origin));
}
