import { cookies } from "next/headers";
import { INVITE_COOKIE, ONBOARDING_COOKIE } from "@/lib/auth/cookie-names";

export { INVITE_COOKIE, ONBOARDING_COOKIE };

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 2,
};

export async function setOnboardingCookie(token: string) {
  const store = await cookies();
  store.set(ONBOARDING_COOKIE, token, cookieOptions);
}

export async function setInviteCookie(token: string) {
  const store = await cookies();
  store.set(INVITE_COOKIE, token, cookieOptions);
}

export async function getOnboardingCookie(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(ONBOARDING_COOKIE)?.value;
}

export async function getInviteCookie(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(INVITE_COOKIE)?.value;
}

export async function clearAuthFlowCookies() {
  const store = await cookies();
  store.delete(ONBOARDING_COOKIE);
  store.delete(INVITE_COOKIE);
}
