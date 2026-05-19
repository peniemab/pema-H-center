export function isPlatformSuperadminEmail(email: string): boolean {
  const allowlist = (process.env.PLATFORM_SUPERADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return allowlist.includes(email.trim().toLowerCase());
}
