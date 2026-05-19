import { NextResponse } from "next/server";
import { setInviteCookie } from "@/lib/auth/cookies";
import { authSignupViaLogoutUrl } from "@/lib/brand";
import { getValidInvitationByRawToken } from "@/lib/db/invitations";

type RouteContext = {
  params: Promise<{ token: string }>;
};

export async function GET(request: Request, context: RouteContext) {
  const { token } = await context.params;
  const origin = new URL(request.url).origin;
  const invitation = await getValidInvitationByRawToken(token);

  if (!invitation?.submitted_at) {
    return NextResponse.redirect(new URL(`/invite/${token}`, origin));
  }

  await setInviteCookie(token);
  return NextResponse.redirect(new URL(authSignupViaLogoutUrl(), origin));
}
