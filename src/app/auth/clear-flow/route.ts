import { NextResponse } from "next/server";
import { clearAuthFlowCookies } from "@/lib/auth/cookies";

/** Efface les cookies onboarding/invite (liens expirés) puis retour accueil. */
export async function GET(request: Request) {
  await clearAuthFlowCookies();
  return NextResponse.redirect(new URL("/", new URL(request.url).origin));
}
