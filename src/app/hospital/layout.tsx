import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { requireHospitalDirection } from "@/lib/auth/require-role";
import { createClient } from "@/lib/supabase/server";

export default async function HospitalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    redirect("/");
  }

  const resolved = await requireHospitalDirection();

  return (
    <AppShell
      user={{
        email: data.user.email,
        name: [resolved.staff.first_name, resolved.staff.last_name]
          .filter(Boolean)
          .join(" "),
      }}
    >
      {children}
    </AppShell>
  );
}
