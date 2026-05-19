import { redirect } from "next/navigation";
import { PlatformShell } from "@/components/platform/platform-shell";
import { requireSuperadmin } from "@/lib/auth/require-role";
import { createClient } from "@/lib/supabase/server";

export default async function PlatformLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    redirect("/");
  }

  const resolved = await requireSuperadmin();

  return (
    <PlatformShell staff={resolved.staff}>
      {children}
    </PlatformShell>
  );
}
