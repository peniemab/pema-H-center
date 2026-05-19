import { NextResponse } from "next/server";
import { setOnboardingCookie } from "@/lib/auth/cookies";
import { buildAuthLoginPath } from "@/lib/auth/auth-urls";
import { auth0 } from "@/lib/auth0";
import {
  getOnboardingTokenByRaw,
  getValidOnboardingByRawToken,
} from "@/lib/db/onboarding";

type RouteContext = {
  params: Promise<{ token: string }>;
};

/**
 * Entrée du lien d'invitation (façon Slack) : cookie + connexion Google, puis formulaire.
 */
export async function GET(request: Request, context: RouteContext) {
  const { token } = await context.params;
  const origin = new URL(request.url).origin;
  const onboardingPath = `/onboarding/hospital/${token}`;

  const valid = await getValidOnboardingByRawToken(token);
  const row = valid ?? (await getOnboardingTokenByRaw(token));

  if (!row || row.used_at) {
    return NextResponse.redirect(new URL("/auth/error?code=invalid", origin));
  }

  await setOnboardingCookie(token);

  const session = await auth0.getSession();
  if (session?.user) {
    return NextResponse.redirect(new URL(onboardingPath, origin));
  }

  const loginUrl = buildAuthLoginPath(onboardingPath);
  return NextResponse.redirect(new URL(loginUrl, origin));
}
