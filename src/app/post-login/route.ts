import { NextResponse } from "next/server";
import {
  redirectPathForResolved,
  resolveStaff,
} from "@/lib/auth/resolve-staff";
import {
  clearAuthFlowCookies,
  getOnboardingCookie,
} from "@/lib/auth/cookies";
import { buildAuthLoginPath } from "@/lib/auth/auth-urls";
import { getOnboardingTokenByRaw } from "@/lib/db/onboarding";
import { auth0 } from "@/lib/auth0";

function isSupabaseConfigError(error: unknown): boolean {
  return (
    error instanceof Error && error.message.includes("Supabase (serveur)")
  );
}

export async function GET(request: Request) {
  const session = await auth0.getSession();
  const origin = new URL(request.url).origin;

  if (!session?.user) {
    return NextResponse.redirect(new URL(buildAuthLoginPath(), origin));
  }

  try {
    const resolved = await resolveStaff(session);

    if (!resolved) {
      await clearAuthFlowCookies();
      return NextResponse.redirect(new URL("/", origin));
    }

    return NextResponse.redirect(
      new URL(redirectPathForResolved(resolved), origin),
    );
  } catch (error) {
    if (isSupabaseConfigError(error)) {
      await clearAuthFlowCookies();
      return NextResponse.redirect(new URL("/auth/error?code=config", origin));
    }
    if (
      error instanceof Error &&
      error.message.includes("e-mail Auth0 ne correspond pas")
    ) {
      const params = new URLSearchParams({ code: "onboarding_email" });
      const connected = session.user.email?.toLowerCase();
      if (connected) {
        params.set("connected", connected);
      }
      const onboardingToken = await getOnboardingCookie();
      if (onboardingToken) {
        const row = await getOnboardingTokenByRaw(onboardingToken);
        if (row?.draft_email) {
          params.set("expected", row.draft_email.toLowerCase());
        }
      }
      return NextResponse.redirect(
        new URL(`/auth/error?${params.toString()}`, origin),
      );
    }
    await clearAuthFlowCookies();
    console.error("[post-login] resolveStaff:", error);
    return NextResponse.redirect(
      new URL("/auth/error?code=provision", origin),
    );
  }
}
