export function buildOnboardingUrl(rawToken: string): string {
  const baseUrl = process.env.APP_BASE_URL ?? "http://localhost:3000";
  return `${baseUrl}/onboarding/hospital/${rawToken}/start`;
}
