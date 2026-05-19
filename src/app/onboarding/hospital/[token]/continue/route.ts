import { NextResponse } from "next/server";
import { setOnboardingCookie } from "@/lib/auth/cookies";
import { getOnboardingTokenByRaw } from "@/lib/db/onboarding";

type RouteContext = {
  params: Promise<{ token: string }>;
};

/** Après formulaire : cookie + activation (session Google déjà ouverte). */
export async function GET(request: Request, context: RouteContext) {
  const { token } = await context.params;
  const origin = new URL(request.url).origin;
  const row = await getOnboardingTokenByRaw(token);

  if (!row?.submitted_at || row.used_at) {
    return NextResponse.redirect(
      new URL(`/onboarding/hospital/${token}/start`, origin),
    );
  }

  await setOnboardingCookie(token);
  return NextResponse.redirect(new URL("/post-login", origin));
}
