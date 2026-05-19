import { redirect } from "next/navigation";
import { PlatformShell } from "@/components/platform/platform-shell";
import { requireSuperadmin } from "@/lib/auth/require-role";
import { auth0 } from "@/lib/auth0";

export default async function PlatformLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth0.getSession();
  if (!session?.user) {
    redirect("/auth/login");
  }

  const resolved = await requireSuperadmin();

  return (
    <PlatformShell user={session.user} staff={resolved.staff}>
      {children}
    </PlatformShell>
  );
}
