import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { requireOperationalStaff } from "@/lib/auth/require-role";
import { auth0 } from "@/lib/auth0";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth0.getSession();

  if (!session?.user) {
    redirect("/auth/login");
  }

  const resolved = await requireOperationalStaff();

  if (resolved.staff.role === "superadmin") {
    redirect("/platform");
  }
  if (
    resolved.staff.role === "hospital_admin" ||
    resolved.staff.role === "admin"
  ) {
    redirect("/hospital");
  }

  return <AppShell user={session.user}>{children}</AppShell>;
}
